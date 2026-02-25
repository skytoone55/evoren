import {
  PRICE_CAPS, FINANCING_RATES, BATTERY_RATES, BATTERY_PRICE_PER_KWH,
  TVA_RATE, SOLVABILITY_THRESHOLDS, REVENUE_THRESHOLDS, MIN_INITIAL,
  AVAILABLE_DURATIONS, BATTERY_DURATIONS,
  PANEL_RESIDUAL_VALUES, BATTERY_RESIDUAL_VALUES,
} from './pricing';

export interface SimulationInput {
  power: number;        // kWc
  priceHT: number;      // EUR HT
  clientType: 'particulier' | 'entreprise';
  batteryCapacity: number; // kWh (0 = pas de batterie)
}

export interface DurationResult {
  duration: number;     // annees
  monthlyHT: number;
  monthlyTTC: number;
  annualRate: number;
  totalCost: number;
  minRevenue: number;
  solvability: 'excellent' | 'bon' | 'acceptable' | 'difficile';
  residualValues: { year: number; percent: number; value: number }[];
  batteryResidualValues?: { year: number; percent: number; value: number }[];
}

export interface SimulationResult {
  input: SimulationInput;
  priceCap: number;
  batteryPriceHT: number;
  totalCapitalHT: number;
  durations: DurationResult[];
  error?: string;
}

// Taux par puissance — indexation directe (methode SunLib)
// index = Math.floor((kWc - 2) / 0.5), clamp [0, 25]
function getRate(duration: number, power: number): number {
  const rates = FINANCING_RATES[duration];
  if (!rates) return 0;
  let index = Math.floor((power - 2) / 0.5);
  index = Math.max(0, Math.min(index, rates.length - 1));
  return rates[index];
}

// Trouver le plafond de prix pour une puissance
function getPriceCap(power: number): number {
  const caps = Object.entries(PRICE_CAPS)
    .map(([k, v]) => ({ power: Number(k), cap: v }))
    .sort((a, b) => a.power - b.power);

  // Trouver la puissance exacte ou la plus proche superieure
  const exact = caps.find(c => c.power === power);
  if (exact) return exact.cap;

  // Interpolation
  for (let i = 0; i < caps.length - 1; i++) {
    if (power > caps[i].power && power < caps[i + 1].power) {
      const ratio = (power - caps[i].power) / (caps[i + 1].power - caps[i].power);
      return Math.round(caps[i].cap + ratio * (caps[i + 1].cap - caps[i].cap));
    }
  }
  return caps[caps.length - 1].cap;
}

// Calcul de mensualite (annuite constante)
function computeMonthly(capital: number, annualRate: number, months: number): number {
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return capital / months;
  return capital * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
}

// Calcul des valeurs residuelles
function getResidualValues(
  capital: number,
  duration: number,
  clientType: 'particulier' | 'entreprise',
  table: Record<string, Record<number, Record<number, number>>>
): { year: number; percent: number; value: number }[] {
  const durationTable = table[clientType]?.[duration];
  if (!durationTable) return [];

  return Object.entries(durationTable)
    .map(([year, percent]) => ({
      year: Number(year),
      percent,
      value: Math.round(capital * percent / 100),
    }))
    .sort((a, b) => a.year - b.year);
}

export function simulate(input: SimulationInput): SimulationResult {
  const { power, priceHT, clientType, batteryCapacity } = input;
  const hasBattery = batteryCapacity > 0;

  const priceCap = getPriceCap(power);
  const batteryPriceHT = hasBattery ? batteryCapacity * BATTERY_PRICE_PER_KWH : 0;
  const totalCapitalHT = priceHT + batteryPriceHT;

  // Verification plafond
  if (priceHT > priceCap) {
    return {
      input, priceCap, batteryPriceHT, totalCapitalHT, durations: [],
      error: `Prix HT dépasse le plafond autorisé (${priceCap.toLocaleString('fr-FR')} €). Hors tarif.`,
    };
  }

  // Verification montant minimum
  const minAmount = clientType === 'particulier' ? MIN_INITIAL.particulier : MIN_INITIAL.entreprise;
  const checkAmount = clientType === 'particulier' ? priceHT * (1 + TVA_RATE) : priceHT;
  if (checkAmount < minAmount) {
    return {
      input, priceCap, batteryPriceHT, totalCapitalHT, durations: [],
      error: `Montant insuffisant. Minimum : ${minAmount.toLocaleString('fr-FR')} € ${clientType === 'particulier' ? 'TTC' : 'HT'}.`,
    };
  }

  const durations: DurationResult[] = [];

  for (const duration of AVAILABLE_DURATIONS) {
    // Taux panneaux
    const panelRate = getRate(duration, power);
    const panelMonthlyHT = computeMonthly(priceHT, panelRate, duration * 12);

    // Taux batterie (si applicable)
    let batteryMonthlyHT = 0;
    if (hasBattery && BATTERY_DURATIONS.includes(duration)) {
      const batteryRate = BATTERY_RATES[duration] || 0;
      batteryMonthlyHT = computeMonthly(batteryPriceHT, batteryRate, duration * 12);
    } else if (hasBattery && !BATTERY_DURATIONS.includes(duration)) {
      continue; // Batterie non disponible pour cette duree
    }

    const monthlyHT = panelMonthlyHT + batteryMonthlyHT;
    const monthlyTTC = monthlyHT * (1 + TVA_RATE);
    const totalCost = monthlyTTC * duration * 12;

    // Revenu minimum
    const threshold = hasBattery ? REVENUE_THRESHOLDS.withBattery : REVENUE_THRESHOLDS.withoutBattery;
    const minRevenue = Math.round((monthlyTTC * 12) / threshold);

    // Solvabilite
    let solvability: DurationResult['solvability'] = 'difficile';
    if (monthlyTTC <= SOLVABILITY_THRESHOLDS.excellent) solvability = 'excellent';
    else if (monthlyTTC <= SOLVABILITY_THRESHOLDS.bon) solvability = 'bon';
    else if (monthlyTTC <= SOLVABILITY_THRESHOLDS.acceptable) solvability = 'acceptable';

    // Valeurs residuelles
    const residualValues = getResidualValues(priceHT, duration, clientType, PANEL_RESIDUAL_VALUES);
    const batteryResidualValues = hasBattery
      ? getResidualValues(batteryPriceHT, duration, clientType, BATTERY_RESIDUAL_VALUES)
      : undefined;

    durations.push({
      duration,
      monthlyHT: Math.round(monthlyHT * 100) / 100,
      monthlyTTC: Math.round(monthlyTTC * 100) / 100,
      annualRate: Math.round(panelRate * 100) / 100,
      totalCost: Math.round(totalCost),
      minRevenue,
      solvability,
      residualValues,
      batteryResidualValues,
    });
  }

  return { input, priceCap, batteryPriceHT, totalCapitalHT, durations };
}

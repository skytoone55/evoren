// Grille tarifaire SunLib - 26 Mai 2025 (validite: 30 sept 2025)
// Source: GrilleSunLib-26Mai2025.pdf + code JS aidealavente2.vercel.app

// Prix d'achat HT maximum par puissance (kWc)
export const PRICE_CAPS: Record<number, number> = {
  2.0: 5200, 2.5: 5620, 3.0: 6290, 3.5: 6790, 4.0: 7440,
  4.5: 7920, 5.0: 9250, 5.5: 9670, 6.0: 10833, 6.5: 11417,
  7.0: 11900, 7.5: 12350, 8.0: 12800, 8.5: 13250, 9.0: 13700,
  9.5: 14150, 10.0: 15170, 10.5: 15620, 11.0: 16070, 11.5: 16520,
  12.0: 16970, 12.5: 17420, 13.0: 17870, 13.5: 18320, 14.0: 18770,
  14.5: 19220, 15.0: 20700, 16.0: 22080, 17.0: 23460, 18.0: 24840,
  19.0: 26220, 20.0: 27600, 21.0: 28980, 22.0: 30360, 23.0: 31740,
  24.0: 33120, 25.0: 34500, 26.0: 35880, 27.0: 37260, 28.0: 38640,
  29.0: 40020, 30.0: 41400, 31.0: 42780, 32.0: 44160, 33.0: 45540,
  34.0: 46920, 35.0: 48300, 36.0: 49680,
};

// Taux de financement annuels par duree et puissance (kWc)
// Source: extraction directe bundle JS SunLib aidealavente2.vercel.app
// Methode: tableau indexe, index = Math.floor((kWc - 2) / 0.5), clamp [0, 25]
// Paliers: 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5 kWc
export const FINANCING_RATES: Record<number, number[]> = {
  25: [8.5, 8.5, 8.5, 9.1, 9.2, 9.3, 9.34, 9.39, 9.5, 9.6, 9.71, 9.8, 9.85, 9.89, 10, 10.1, 10.22, 10.3, 10.35, 10.4, 10.48, 10.6, 10.7, 10.8, 10.9, 11],
  20: [8.75, 8.75, 8.75, 9.35, 9.45, 9.55, 9.59, 9.64, 9.75, 9.85, 9.96, 10.05, 10.1, 10.14, 10.25, 10.35, 10.47, 10.55, 10.6, 10.65, 10.73, 10.85, 10.95, 11.05, 11.15, 11.25],
  15: [9.1, 9.1, 9.1, 9.7, 9.8, 9.9, 9.94, 9.99, 10.1, 10.2, 10.31, 10.4, 10.45, 10.49, 10.6, 10.7, 10.82, 10.9, 10.95, 11, 11.08, 11.2, 11.3, 11.4, 11.5, 11.6],
  10: [10, 10, 10, 10.6, 10.7, 10.8, 10.84, 10.89, 11, 11.1, 11.21, 11.3, 11.35, 11.39, 11.5, 11.6, 11.72, 11.8, 11.85, 11.9, 11.98, 12.1, 12.2, 12.3, 12.4, 12.5],
};

// Taux batterie (fixes, pas de palier par puissance)
export const BATTERY_RATES: Record<number, number> = {
  15: 10.6,
  10: 11.5,
};

// Prix batterie HT par kWh
export const BATTERY_PRICE_PER_KWH = 500;

// Valeurs residuelles panneaux (% du capital initial)
// Par type de client et duree
export const PANEL_RESIDUAL_VALUES: Record<string, Record<number, Record<number, number>>> = {
  particulier: {
    10: { 2: 65, 3: 60, 4: 55, 5: 50, 6: 45, 7: 40, 8: 35 },
    15: { 2: 55, 3: 50, 4: 45, 5: 40, 6: 35, 7: 30, 8: 25, 9: 20, 10: 15, 11: 10, 12: 5, 13: 3 },
    20: { 2: 45, 3: 40, 4: 35, 5: 30, 6: 25, 7: 20, 8: 15, 9: 12, 10: 10, 11: 8, 12: 6, 13: 5, 14: 4, 15: 3, 16: 2, 17: 1, 18: 1 },
    25: { 2: 35, 3: 30, 4: 25, 5: 22, 6: 20, 7: 18, 8: 15, 9: 12, 10: 10, 11: 8, 12: 7, 13: 6, 14: 5, 15: 4, 16: 3, 17: 2, 18: 2, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1 },
  },
  entreprise: {
    10: { 2: 60, 3: 55, 4: 50, 5: 45, 6: 40, 7: 35, 8: 30 },
    15: { 2: 50, 3: 45, 4: 40, 5: 35, 6: 30, 7: 25, 8: 20, 9: 15, 10: 10, 11: 8, 12: 5, 13: 3 },
    20: { 2: 40, 3: 35, 4: 30, 5: 25, 6: 22, 7: 18, 8: 14, 9: 11, 10: 9, 11: 7, 12: 5, 13: 4, 14: 3, 15: 2, 16: 2, 17: 1, 18: 1 },
    25: { 2: 30, 3: 25, 4: 22, 5: 20, 6: 18, 7: 15, 8: 12, 9: 10, 10: 8, 11: 7, 12: 6, 13: 5, 14: 4, 15: 3, 16: 2, 17: 2, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1 },
  },
};

// Valeurs residuelles batteries (% du capital batterie)
export const BATTERY_RESIDUAL_VALUES: Record<string, Record<number, Record<number, number>>> = {
  particulier: {
    10: { 2: 50, 3: 45, 4: 40, 5: 35, 6: 30, 7: 25, 8: 20 },
    15: { 2: 40, 3: 35, 4: 30, 5: 25, 6: 20, 7: 15, 8: 10, 9: 8, 10: 5, 11: 3, 12: 2, 13: 1 },
  },
  entreprise: {
    10: { 2: 45, 3: 40, 4: 35, 5: 30, 6: 25, 7: 20, 8: 15 },
    15: { 2: 35, 3: 30, 4: 25, 5: 20, 6: 15, 7: 12, 8: 8, 9: 5, 10: 3, 11: 2, 12: 1, 13: 1 },
  },
};

// TVA
export const TVA_RATE = 0.20;

// Seuils de solvabilite (mensualite TTC)
export const SOLVABILITY_THRESHOLDS = {
  excellent: 150,
  bon: 250,
  acceptable: 400,
};

// Seuils de revenu minimum
export const REVENUE_THRESHOLDS = {
  withBattery: 0.07,
  withoutBattery: 0.04,
};

// Montant minimum initial
export const MIN_INITIAL = {
  particulier: 500,  // TTC
  entreprise: 5000,  // HT
};

// Durees disponibles
export const AVAILABLE_DURATIONS = [10, 15, 20, 25];
export const BATTERY_DURATIONS = [10, 15];

// Puissances disponibles (kWc)
export const AVAILABLE_POWERS = Object.keys(PRICE_CAPS).map(Number).sort((a, b) => a - b);

// Capacites batterie disponibles (kWh)
export const AVAILABLE_BATTERY_CAPACITIES = [0, 5, 7, 10, 14, 21];

import { useState } from 'react';
import { simulate } from '../data/calculator';
import type { SimulationResult } from '../data/calculator';
import { AVAILABLE_POWERS, AVAILABLE_BATTERY_CAPACITIES } from '../data/pricing';

interface SimulatorFormProps {
  onResult: (result: SimulationResult) => void;
}

export default function SimulatorForm({ onResult }: SimulatorFormProps) {
  const [power, setPower] = useState<number>(3);
  const [priceHT, setPriceHT] = useState<string>('');
  const [clientType, setClientType] = useState<'particulier' | 'entreprise'>('particulier');
  const [batteryCapacity, setBatteryCapacity] = useState<number>(0);
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const price = parseFloat(priceHT);
    if (!price || price <= 0) {
      setError('Veuillez saisir un prix HT valide.');
      return;
    }

    const result = simulate({ power, priceHT: price, clientType, batteryCapacity });

    if (result.error) {
      setError(result.error);
      return;
    }

    onResult(result);
  };

  return (
    <div className="sim-card">
      <h2>Simulation de financement solaire</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Puissance (kWc)</label>
            <select value={power} onChange={e => setPower(Number(e.target.value))}>
              {AVAILABLE_POWERS.map(p => (
                <option key={p} value={p}>{p} kWc</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Prix HT (€)</label>
            <input
              type="number"
              value={priceHT}
              onChange={e => setPriceHT(e.target.value)}
              placeholder="Ex: 8500"
              min="0"
              step="100"
            />
            <span className="form-hint">Prix d'achat hors taxes de l'installation</span>
          </div>

          <div className="form-group">
            <label>Type de client</label>
            <select value={clientType} onChange={e => setClientType(e.target.value as 'particulier' | 'entreprise')}>
              <option value="particulier">Particulier</option>
              <option value="entreprise">Entreprise</option>
            </select>
          </div>

          <div className="form-group">
            <label>Batterie (kWh)</label>
            <select value={batteryCapacity} onChange={e => setBatteryCapacity(Number(e.target.value))}>
              {AVAILABLE_BATTERY_CAPACITIES.map(c => (
                <option key={c} value={c}>{c === 0 ? 'Sans batterie' : `${c} kWh`}</option>
              ))}
            </select>
            <span className="form-hint">Optionnel — durées 10 et 15 ans uniquement</span>
          </div>
        </div>

        <button type="submit" className="sim-submit">
          Calculer les mensualités →
        </button>

        {error && <div className="sim-error">{error}</div>}
      </form>
    </div>
  );
}

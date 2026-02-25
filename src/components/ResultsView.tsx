import { useState } from 'react';
import type { SimulationResult, DurationResult } from '../data/calculator';

interface ResultsViewProps {
  result: SimulationResult;
  onBack: () => void;
  onSelectDuration: (duration: DurationResult) => void;
}

export default function ResultsView({ result, onBack, onSelectDuration }: ResultsViewProps) {
  const [residualModal, setResidualModal] = useState<DurationResult | null>(null);
  const { input, priceCap, batteryPriceHT, totalCapitalHT, durations } = result;

  const fmt = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = (n: number) => n.toLocaleString('fr-FR');

  return (
    <div>
      <button className="btn-back" onClick={onBack}>← Nouvelle simulation</button>

      <div className="sim-card">
        <h2>Récapitulatif</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Puissance</label>
            <div style={{ fontWeight: 600 }}>{input.power} kWc</div>
          </div>
          <div className="form-group">
            <label>Prix panneaux HT</label>
            <div style={{ fontWeight: 600 }}>{fmtInt(input.priceHT)} €</div>
          </div>
          <div className="form-group">
            <label>Plafond autorisé</label>
            <div style={{ fontWeight: 600 }}>{fmtInt(priceCap)} €</div>
          </div>
          <div className="form-group">
            <label>Client</label>
            <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>{input.clientType}</div>
          </div>
          {input.batteryCapacity > 0 && (
            <>
              <div className="form-group">
                <label>Batterie</label>
                <div style={{ fontWeight: 600 }}>{input.batteryCapacity} kWh</div>
              </div>
              <div className="form-group">
                <label>Coût batterie HT</label>
                <div style={{ fontWeight: 600 }}>{fmtInt(batteryPriceHT)} €</div>
              </div>
              <div className="form-group">
                <label>Capital total HT</label>
                <div style={{ fontWeight: 600 }}>{fmtInt(totalCapitalHT)} €</div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="sim-card">
        <h2>Options de financement</h2>
        <div className="results-grid">
          {durations.map(d => (
            <div key={d.duration} className="duration-card">
              <div className="duration-card-header">
                <h3>{d.duration} ans</h3>
                <span>{d.duration * 12} mensualités</span>
              </div>
              <div className="duration-card-body">
                <div className="duration-card-price">
                  <div className="amount">{fmt(d.monthlyTTC)} €</div>
                  <div className="unit">/ mois TTC</div>
                  <div className="ht">{fmt(d.monthlyHT)} € HT</div>
                </div>
                <div className="duration-card-details">
                  <div className="detail-row">
                    <span className="label">Taux annuel</span>
                    <span className="value">{d.annualRate.toFixed(2)} %</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Coût total TTC</span>
                    <span className="value">{fmtInt(d.totalCost)} €</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Revenu min. annuel</span>
                    <span className="value">{fmtInt(d.minRevenue)} €</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Solvabilité</span>
                    <span className={`solvability ${d.solvability}`}>{d.solvability}</span>
                  </div>
                </div>
                <div className="duration-card-actions">
                  <button className="btn-outline" onClick={() => setResidualModal(d)}>
                    Valeurs résiduelles
                  </button>
                  <button className="btn-outline" onClick={() => onSelectDuration(d)}>
                    Générer l'offre
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {residualModal && (
        <div className="modal-overlay" onClick={() => setResidualModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setResidualModal(null)}>×</button>
            <h3>Valeurs résiduelles — {residualModal.duration} ans</h3>

            <h4 style={{ fontSize: '0.9rem', marginBottom: 12 }}>Panneaux solaires</h4>
            <table className="residual-table">
              <thead>
                <tr>
                  <th>Année</th>
                  <th>% résiduel</th>
                  <th>Valeur (€)</th>
                </tr>
              </thead>
              <tbody>
                {residualModal.residualValues.map(rv => (
                  <tr key={rv.year}>
                    <td>Année {rv.year}</td>
                    <td>{rv.percent} %</td>
                    <td>{fmtInt(rv.value)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {residualModal.batteryResidualValues && residualModal.batteryResidualValues.length > 0 && (
              <>
                <h4 style={{ fontSize: '0.9rem', margin: '20px 0 12px' }}>Batterie</h4>
                <table className="residual-table">
                  <thead>
                    <tr>
                      <th>Année</th>
                      <th>% résiduel</th>
                      <th>Valeur (€)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {residualModal.batteryResidualValues.map(rv => (
                      <tr key={rv.year}>
                        <td>Année {rv.year}</td>
                        <td>{rv.percent} %</td>
                        <td>{fmtInt(rv.value)} €</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

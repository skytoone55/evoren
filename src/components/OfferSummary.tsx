import type { SimulationResult, DurationResult } from '../data/calculator';

interface OfferSummaryProps {
  result: SimulationResult;
  duration: DurationResult;
  onBack: () => void;
}

export default function OfferSummary({ result, duration, onBack }: OfferSummaryProps) {
  const { input, batteryPriceHT, totalCapitalHT } = result;
  const fmtInt = (n: number) => n.toLocaleString('fr-FR');
  const fmt = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  const handlePrint = () => window.print();

  return (
    <div>
      <div className="no-print" style={{ marginBottom: 16 }}>
        <button className="btn-back" onClick={onBack}>← Retour aux résultats</button>
      </div>

      <div className="offer-page">
        <div className="offer-header">
          <div>
            <h2>Proposition de financement</h2>
            <p style={{ opacity: 0.7, marginTop: 4 }}>Évoren Énergie — {today}</p>
          </div>
          <img src="/evoren-logo.png" alt="Evoren" />
        </div>

        <div className="offer-section">
          <h3>Installation</h3>
          <div className="offer-details-grid">
            <div className="offer-detail">
              <span className="label">Puissance</span>
              <span className="value">{input.power} kWc</span>
            </div>
            <div className="offer-detail">
              <span className="label">Type de client</span>
              <span className="value" style={{ textTransform: 'capitalize' }}>{input.clientType}</span>
            </div>
            <div className="offer-detail">
              <span className="label">Prix panneaux HT</span>
              <span className="value">{fmtInt(input.priceHT)} €</span>
            </div>
            {input.batteryCapacity > 0 && (
              <>
                <div className="offer-detail">
                  <span className="label">Batterie</span>
                  <span className="value">{input.batteryCapacity} kWh</span>
                </div>
                <div className="offer-detail">
                  <span className="label">Coût batterie HT</span>
                  <span className="value">{fmtInt(batteryPriceHT)} €</span>
                </div>
                <div className="offer-detail">
                  <span className="label">Capital total HT</span>
                  <span className="value">{fmtInt(totalCapitalHT)} €</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="offer-section" style={{ background: '#FAF8F5' }}>
          <h3>Financement retenu — {duration.duration} ans</h3>
          <div className="offer-details-grid">
            <div className="offer-detail">
              <span className="label">Mensualité TTC</span>
              <span className="value" style={{ color: '#C85850', fontSize: '1.1rem' }}>{fmt(duration.monthlyTTC)} €</span>
            </div>
            <div className="offer-detail">
              <span className="label">Mensualité HT</span>
              <span className="value">{fmt(duration.monthlyHT)} €</span>
            </div>
            <div className="offer-detail">
              <span className="label">Taux annuel</span>
              <span className="value">{duration.annualRate.toFixed(2)} %</span>
            </div>
            <div className="offer-detail">
              <span className="label">Nombre de mensualités</span>
              <span className="value">{duration.duration * 12}</span>
            </div>
            <div className="offer-detail">
              <span className="label">Coût total TTC</span>
              <span className="value">{fmtInt(duration.totalCost)} €</span>
            </div>
            <div className="offer-detail">
              <span className="label">Revenu min. annuel</span>
              <span className="value">{fmtInt(duration.minRevenue)} €</span>
            </div>
            <div className="offer-detail">
              <span className="label">Solvabilité</span>
              <span className={`solvability ${duration.solvability}`}>{duration.solvability}</span>
            </div>
          </div>
        </div>

        <div className="offer-section">
          <h3>Pourquoi choisir le solaire ?</h3>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="icon">☀️</div>
              <h4>Énergie propre</h4>
              <p>Réduisez votre empreinte carbone avec une énergie 100% renouvelable</p>
            </div>
            <div className="advantage-card">
              <div className="icon">💰</div>
              <h4>Économies durables</h4>
              <p>Jusqu'à 70% d'économies sur votre facture d'électricité</p>
            </div>
            <div className="advantage-card">
              <div className="icon">📈</div>
              <h4>Valorisation</h4>
              <p>Augmentez la valeur de votre bien immobilier</p>
            </div>
            <div className="advantage-card">
              <div className="icon">🔧</div>
              <h4>Maintenance incluse</h4>
              <p>Suivi et entretien assurés pendant toute la durée du contrat</p>
            </div>
          </div>
        </div>

        <div className="offer-section">
          <h3>Prochaines étapes</h3>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h4>Étude technique</h4>
              <p>Visite sur site et dimensionnement</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h4>Validation</h4>
              <p>Accord de financement sous 48h</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h4>Installation</h4>
              <p>Pose par nos équipes certifiées</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h4>Mise en service</h4>
              <p>Raccordement et suivi de production</p>
            </div>
          </div>
        </div>

        <div className="offer-actions no-print">
          <button className="btn-primary" onClick={handlePrint}>
            Imprimer / PDF
          </button>
          <button className="btn-secondary" onClick={onBack}>
            Retour aux résultats
          </button>
        </div>
      </div>
    </div>
  );
}

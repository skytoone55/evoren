import { useState } from 'react';
import './styles/simulator.css';
import SimulatorForm from './components/SimulatorForm';
import ResultsView from './components/ResultsView';
import OfferSummary from './components/OfferSummary';
import type { SimulationResult, DurationResult } from './data/calculator';

type View = 'form' | 'results' | 'offer';

export default function App() {
  const [view, setView] = useState<View>('form');
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<DurationResult | null>(null);

  const handleResult = (r: SimulationResult) => {
    setResult(r);
    setView('results');
  };

  const handleSelectDuration = (d: DurationResult) => {
    setSelectedDuration(d);
    setView('offer');
  };

  const handleBackToForm = () => {
    setResult(null);
    setSelectedDuration(null);
    setView('form');
  };

  const handleBackToResults = () => {
    setSelectedDuration(null);
    setView('results');
  };

  return (
    <div className="simulator">
      <header className="sim-header">
        <img src="/evoren-logo.png" alt="Evoren" />
        <div>
          <h1>Simulateur Evoren</h1>
          <p>Financez votre installation solaire en toute sérénité</p>
        </div>
      </header>

      <main className="sim-container">
        {view === 'form' && (
          <SimulatorForm onResult={handleResult} />
        )}

        {view === 'results' && result && (
          <ResultsView
            result={result}
            onBack={handleBackToForm}
            onSelectDuration={handleSelectDuration}
          />
        )}

        {view === 'offer' && result && selectedDuration && (
          <OfferSummary
            result={result}
            duration={selectedDuration}
            onBack={handleBackToResults}
          />
        )}
      </main>
    </div>
  );
}

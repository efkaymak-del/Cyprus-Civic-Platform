import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { useLanguage } from '../../context/LanguageContext';
import { ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

interface ConsequencePanelProps {
  activeTab: string;
}

export const ConsequencePanel: React.FC<ConsequencePanelProps> = ({ activeTab }) => {
  const { state } = useSimulation();
  const { t } = useLanguage();

  // Mock logic for assessment - in a real app this would be more data-driven
  const getAssessment = (perspective: string) => {
    let score = 'neutral'; // green, yellow, orange, red
    let reasons: string[] = [];

    if (perspective === 'greek-cypriot') {
      if (state.territory.northPercentage > 29.2) score = 'red';
      else if (state.territory.northPercentage < 28.5) score = 'green';
      else score = 'yellow';

      if (state.security.guarantorSystem === 'maintained') {
        score = 'red';
        reasons.push('Maintaining unilateral intervention rights is a red line.');
      }
    }

    if (perspective === 'turkish-cypriot') {
      if (state.territory.northPercentage < 28.2) score = 'red';
      else if (state.territory.northPercentage > 29.2) score = 'green';
      else score = 'yellow';

      if (state.security.guarantorSystem === 'abolished') {
        score = 'red';
        reasons.push('Abolishing guarantees without transition is unacceptable.');
      }
    }

    return { score, reasons };
  };

  const perspectives = [
    { id: 'greek-cypriot', label: 'Greek Cypriot Community' },
    { id: 'turkish-cypriot', label: 'Turkish Cypriot Community' },
    { id: 'un', label: 'United Nations' },
    { id: 'eu', label: 'European Union' },
  ];

  const getStatusColor = (score: string) => {
    switch (score) {
      case 'green': return 'bg-green-100 text-green-800';
      case 'yellow': return 'bg-yellow-100 text-yellow-800';
      case 'orange': return 'bg-orange-100 text-orange-800';
      case 'red': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-stone-100 text-stone-800';
    }
  };

  return (
    <div className="bg-white border border-stone-200 p-6 sticky top-24">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-stone-400 mb-6 flex items-center">
        <Shield className="w-4 h-4 mr-2" />
        {t('simulate.consequences.title')}
      </h3>

      <div className="space-y-4">
        {perspectives.map((p) => {
          const { score, reasons } = getAssessment(p.id);
          return (
            <div key={p.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-stone-600">{p.label}</span>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${getStatusColor(score)}`}>
                  {score === 'green' && 'Viable'}
                  {score === 'yellow' && 'Potentially'}
                  {score === 'orange' && 'Difficult'}
                  {score === 'red' && 'Unacceptable'}
                  {score === 'neutral' && 'Neutral'}
                </span>
              </div>
              {reasons.length > 0 && (
                <div className="bg-stone-50 p-2 border-l-2 border-stone-200">
                   {reasons.map((r, i) => (
                     <p key={i} className="text-[10px] text-stone-500 italic">"{r}"</p>
                   ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-stone-100">
        <p className="text-[10px] text-stone-400 leading-relaxed italic">
          {t('simulate.consequences.note')}
        </p>
      </div>
    </div>
  );
};

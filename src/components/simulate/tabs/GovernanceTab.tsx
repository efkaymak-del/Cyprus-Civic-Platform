import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { useLanguage } from '../../../context/LanguageContext';

export const GovernanceTab: React.FC = () => {
  const { state, dispatch } = useSimulation();
  const { t } = useLanguage();

  const handleFieldChange = (field: any, value: string) => {
    dispatch({ type: 'SET_GOVERNANCE_FIELD', field, payload: value });
  };

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-xl font-medium text-stone-900 mb-2">Governance Framework</h3>
        <p className="text-stone-500 text-sm leading-relaxed max-w-2xl">
          Select the overarching political model and its institutional details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-4">Political Model</label>
            <div className="grid grid-cols-1 gap-3">
              {['federation', 'confederation', 'unitary'].map((model) => (
                <button
                  key={model}
                  onClick={() => handleFieldChange('model', model)}
                  className={`p-4 text-left border rounded-sm transition-all ${
                    state.governance.model === model 
                      ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-sm' 
                      : 'border-stone-200 text-stone-600 hover:border-stone-400'
                  }`}
                >
                  <span className="block font-medium capitalize">{model}</span>
                  <span className="text-xs opacity-70">
                    {model === 'federation' && 'Bi-zonal, bi-communal federal structure.'}
                    {model === 'confederation' && 'Loose association between two constituent states.'}
                    {model === 'unitary' && 'Decentralized unitary system.'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-4">Presidency Model</label>
            <select
              value={state.governance.presidency}
              onChange={(e) => handleFieldChange('presidency', e.target.value)}
              className="w-full border-stone-200 rounded-sm text-sm p-3"
            >
              <option value="rotating">Rotating Presidency (ratio-based)</option>
              <option value="co-presidency">Co-Presidency (simultaneous)</option>
              <option value="single">Single President (with VP)</option>
            </select>
          </div>

          <div>
             <label className="block text-sm font-medium text-stone-700 mb-4">Legislative Structure</label>
             <div className="flex gap-4">
               {['bicameral', 'unicameral'].map((type) => (
                 <button
                   key={type}
                   onClick={() => handleFieldChange('legislature', type)}
                   className={`flex-1 py-3 px-4 border text-sm font-medium transition-all ${
                     state.governance.legislature === type 
                       ? 'border-stone-900 bg-stone-900 text-white' 
                       : 'border-stone-200 text-stone-600 hover:border-stone-400'
                   }`}
                 >
                   {type === 'bicameral' ? 'Bicameral' : 'Unicameral'}
                 </button>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

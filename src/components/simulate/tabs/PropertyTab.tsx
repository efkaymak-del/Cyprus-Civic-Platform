import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { useLanguage } from '../../../context/LanguageContext';

export const PropertyTab: React.FC = () => {
  const { state, dispatch } = useSimulation();
  const { t } = useLanguage();

  const handleSliderChange = (field: any, value: number) => {
    dispatch({ type: 'SET_PROPERTY_FIELD', field, payload: value });
  };

  const handleFieldChange = (field: any, value: string) => {
    dispatch({ type: 'SET_PROPERTY_FIELD', field, payload: value });
  };

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-xl font-medium text-stone-900 mb-2">Property & Restitution</h3>
        <p className="text-stone-500 text-sm leading-relaxed max-w-2xl">
          Balance the rights of original owners with the rights of current occupants.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-end mb-4">
              <label className="text-sm font-medium text-stone-700">Restitution Rate</label>
              <span className="text-xl font-medium text-amber-600">{state.property.restitutionPercentage}%</span>
            </div>
            <input 
              type="range"
              min="0"
              max="100"
              value={state.property.restitutionPercentage}
              onChange={(e) => handleSliderChange('restitutionPercentage', parseInt(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
            <p className="text-[11px] text-stone-400 mt-2 italic leading-tight">
              Higher percentages favor return/justice for original owners but increase displacement of current occupants.
            </p>
          </div>

          <div>
             <label className="block text-sm font-medium text-stone-700 mb-4">Implementation Timeline</label>
             <div className="flex justify-between items-center bg-stone-50 p-4 border border-stone-200">
               <button 
                 onClick={() => handleSliderChange('timelineYears', Math.max(5, state.property.timelineYears - 5))}
                 className="w-10 h-10 flex items-center justify-center border border-stone-200 text-stone-600 bg-white"
               > - </button>
               <span className="text-lg font-medium text-stone-900">{state.property.timelineYears} Years</span>
               <button 
                 onClick={() => handleSliderChange('timelineYears', Math.min(30, state.property.timelineYears + 5))}
                 className="w-10 h-10 flex items-center justify-center border border-stone-200 text-stone-600 bg-white"
               > + </button>
             </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-4">Current Occupant Protection</label>
            <div className="space-y-2">
              {[
                { id: 'full', label: 'Maximum Protection', desc: 'Occupants cannot be displaced without consent.' },
                { id: 'transitional', label: 'Transitional Period', desc: 'Secure period followed by gradual relocation.' },
                { id: 'minimal', label: 'Minimal Protection', desc: 'Property rights prioritized over occupancy.' }
              ].map((opt) => (
                <label key={opt.id} className="flex items-start p-4 border border-stone-200 rounded-sm cursor-pointer hover:bg-stone-50 transition-colors">
                  <input 
                    type="radio" 
                    name="protection" 
                    checked={state.property.occupantProtection === opt.id}
                    onChange={() => handleFieldChange('occupantProtection', opt.id)}
                    className="mt-1 text-amber-600 focus:ring-amber-500"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-stone-900">{opt.label}</span>
                    <span className="block text-xs text-stone-500">{opt.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

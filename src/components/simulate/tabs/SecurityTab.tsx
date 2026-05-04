import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { useLanguage } from '../../../context/LanguageContext';

export const SecurityTab: React.FC = () => {
  const { state, dispatch } = useSimulation();
  const { t } = useLanguage();

  const handleFieldChange = (field: any, value: string) => {
    dispatch({ type: 'SET_SECURITY_FIELD', field, payload: value });
  };

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-xl font-medium text-stone-900 mb-2">Security & Guarantees</h3>
        <p className="text-stone-500 text-sm leading-relaxed max-w-2xl">
          Configure the future security architecture of the island.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-4">Guarantor System</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'maintained', label: 'Maintain 1960 Status' },
                { id: 'modified', label: 'Modified System' },
                { id: 'replaced', label: 'EU/International Guarantee' },
                { id: 'abolished', label: 'Abolish Entirely' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleFieldChange('guarantorSystem', opt.id)}
                  className={`p-3 text-left border rounded-sm text-xs font-medium transition-all ${
                    state.security.guarantorSystem === opt.id 
                      ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-sm' 
                      : 'border-stone-200 text-stone-600 hover:border-stone-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-stone-700 mb-4">Troop Presence (Turkey/Greece)</label>
             <select
              value={state.security.troopPresence}
              onChange={(e) => handleFieldChange('troopPresence', e.target.value)}
              className="w-full border-stone-200 rounded-sm text-sm p-3"
            >
              <option value="minimal">Minimal symbolic presence</option>
              <option value="reduced">Reduced presence over timeline</option>
              <option value="maintained">Maintain current levels</option>
              <option value="withdrawal">Complete withdrawal upon settlement</option>
            </select>
          </div>
        </div>

        <div className="space-y-8">
           <div>
            <label className="block text-sm font-medium text-stone-700 mb-4">Demilitarization Level</label>
            <div className="flex bg-stone-100 p-1 rounded-sm">
              {['full', 'partial', 'none'].map((level) => (
                <button
                  key={level}
                  onClick={() => handleFieldChange('demilitarization', level)}
                  className={`flex-1 py-2 text-xs font-medium rounded-sm transition-all ${
                    state.security.demilitarization === level 
                      ? 'bg-white text-stone-900 shadow-sm' 
                      : 'text-stone-500 hover:text-stone-700'
                  }`}
                >
                  {level.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-stone-200 p-6 bg-white rounded-sm">
             <h4 className="text-sm font-semibold text-stone-900 mb-2">EU Security Role</h4>
             <p className="text-xs text-stone-500 leading-relaxed mb-4">
               Should the European Union provide an additional layer of security monitoring?
             </p>
             <div className="flex items-center space-x-4">
                {['none', 'monitoring', 'active'].map((role) => (
                   <button 
                    key={role}
                    onClick={() => handleFieldChange('euRole', role)}
                    className={`px-4 py-2 text-[10px] uppercase font-bold border ${
                      state.security.euRole === role 
                        ? 'border-stone-900 bg-stone-900 text-white' 
                        : 'border-stone-200 text-stone-400'
                    }`}
                   >
                     {role}
                   </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

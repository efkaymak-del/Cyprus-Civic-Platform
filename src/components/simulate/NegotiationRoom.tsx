import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSimulation } from '../../context/SimulationContext';
import { DemographicData, Community } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { TerritoryTab } from './tabs/TerritoryTab';
import { GovernanceTab } from './tabs/GovernanceTab';
import { PropertyTab } from './tabs/PropertyTab';
import { SecurityTab } from './tabs/SecurityTab';
import { ConsequencePanel } from './ConsequencePanel';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const NegotiationRoom: React.FC = () => {
  const { t } = useLanguage();
  const { state, dispatch } = useSimulation();
  
  const [activeTab, setActiveTab] = useState<'territory' | 'governance' | 'property' | 'security'>('territory');
  const [showDemographics, setShowDemographics] = useState(true);
  const [demographics, setDemographics] = useState<DemographicData>({
    community: 'greek-cypriot',
    ageRange: '25-34',
    region: 'Nicosia',
    gender: 'prefer-not-to-say'
  });
  const [showSummary, setShowSummary] = useState(false);

  const handleDemographicsSubmit = () => {
    setShowDemographics(false);
  };

  const tabs = [
    { id: 'territory', label: t('simulate.tabs.territory') },
    { id: 'governance', label: t('simulate.tabs.governance') },
    { id: 'property', label: t('simulate.tabs.property') },
    { id: 'security', label: t('simulate.tabs.security') },
  ];

  if (showSummary) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <CheckCircle2 className="w-16 h-16 text-copper mx-auto mb-4" />
          <h2 className="text-3xl font-serif italic text-stone-900">Package Ready for Review</h2>
          <p className="text-stone-500 mt-2 font-sans">Proceed to see how your choices align with community perspectives.</p>
        </div>
        
        {/* Simple Summary */}
        <div className="bg-white border border-black/5 p-8 space-y-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-copper/5 rounded-bl-full pointer-events-none"></div>
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4">Final Configuration</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-stone-600 font-medium font-sans">
              <span>Territory (North %): {state.territory.northPercentage}%</span>
              <span>Governance Model: {state.governance.model}</span>
              <span>Property Restitution: {state.property.restitutionPercentage}%</span>
              <span>Security Guarantee: {state.security.guarantorSystem}</span>
            </div>
          </section>
          
          <div className="pt-8 border-t border-black/5">
            <button 
              onClick={() => window.location.reload()} // Reset or navigate away
              className="w-full bg-copper text-white py-3 px-6 hover:bg-copper/90 transition-colors font-bold uppercase tracking-widest text-xs"
            >
              Submit Anonymously
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <AnimatePresence>
        {showDemographics && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-900/40 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white max-w-lg w-full p-10 rounded-sm shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-copper"></div>
              <h2 className="text-3xl font-serif italic text-stone-900 mb-4">
                {t('simulate.demographicsTitle')}
              </h2>
              <p className="text-stone-500 text-sm mb-8 leading-relaxed font-sans">
                {t('simulate.demographicsDisclaimer')}
              </p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Community</label>
                  <select 
                    value={demographics.community}
                    onChange={(e) => setDemographics({...demographics, community: e.target.value as Community})}
                    className="w-full border-black/10 rounded-sm text-stone-700 text-sm p-3 focus:ring-1 focus:ring-copper focus:border-copper bg-canvas/30"
                  >
                    <option value="greek-cypriot">Greek Cypriot Community</option>
                    <option value="turkish-cypriot">Turkish Cypriot Community</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Age Range</label>
                    <select className="w-full border-black/10 rounded-sm text-stone-700 text-sm p-3 focus:ring-1 focus:ring-copper focus:border-copper bg-canvas/30">
                      <option>18-24</option>
                      <option>25-34</option>
                      <option>35-44</option>
                      <option>45-54</option>
                      <option>55-64</option>
                      <option>65+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Region</label>
                     <select className="w-full border-black/10 rounded-sm text-stone-700 text-sm p-3 focus:ring-1 focus:ring-copper focus:border-copper bg-canvas/30">
                      <option>Nicosia / Lefkoşa</option>
                      <option>Limassol / Leymosun</option>
                      <option>Larnaca / Larnaka</option>
                      <option>Famagusta / Mağusa</option>
                      <option>Paphos / Baf</option>
                      <option>Kyrenia / Girne</option>
                    </select>
                  </div>
                </div>

                <button 
                  onClick={handleDemographicsSubmit}
                  className="w-full bg-copper text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-copper/90 transition-all shadow-md mt-4"
                >
                  Enter Policy Suite
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1600px] mx-auto px-12 py-10 flex flex-col lg:flex-row gap-10">
        <div className="flex-1 min-w-0">
          <div className="bg-white border border-black/5 flex flex-col overflow-hidden shadow-sm">
            {/* Tabs */}
            <div className="flex border-b border-black/5 bg-canvas/30">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative ${
                    activeTab === tab.id 
                      ? 'bg-white text-copper' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 w-full h-1 bg-copper"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="p-10 min-h-[600px]">
               <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="h-full"
                >
                  {activeTab === 'territory' && <TerritoryTab />}
                  {activeTab === 'governance' && <GovernanceTab />}
                  {activeTab === 'property' && <PropertyTab />}
                  {activeTab === 'security' && <SecurityTab />}
                </motion.div>
               </AnimatePresence>
            </div>
            
            <div className="px-10 py-6 bg-canvas/20 border-t border-black/5 flex justify-between items-center">
              <button 
                className="text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-stone-600 disabled:opacity-30 flex items-center gap-2"
                disabled={activeTab === 'territory'}
                onClick={() => {
                   const index = tabs.findIndex(t => t.id === activeTab);
                   setActiveTab(tabs[index-1].id as any);
                }}
              >
                ← Back
              </button>
              <button 
                className="bg-copper text-white px-10 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-copper/90 transition-all shadow-md"
                onClick={() => {
                  const index = tabs.findIndex(t => t.id === activeTab);
                  if (index < tabs.length - 1) {
                    setActiveTab(tabs[index+1].id as any);
                  } else {
                    setShowSummary(true);
                  }
                }}
              >
                {activeTab === 'security' ? 'Finalize Package' : 'Continue Phase →'}
              </button>
            </div>
          </div>
        </div>

        <aside className="w-full lg:w-[400px]">
          <ConsequencePanel activeTab={activeTab} />
        </aside>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Info, History, Landmark, FileText, Scale, Globe2 } from 'lucide-react';

export const ExplorePage: React.FC = () => {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<'how' | 'chapters' | 'models'>('how');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16">
        <h1 className="text-4xl font-sans font-medium text-stone-900 mb-4">{t('explore.title')}</h1>
        <div className="flex space-x-8 border-b border-stone-200">
          {[
            { id: 'how', label: t('explore.howItWorks'), icon: <History size={16} /> },
            { id: 'chapters', label: t('explore.sixChapters'), icon: <FileText size={16} /> },
            { id: 'models', label: t('explore.politicalModels'), icon: <Landmark size={16} /> },
          ].map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`pb-4 text-sm font-medium flex items-center gap-2 transition-all ${
                activeSection === sec.id 
                  ? 'border-b-2 border-copper text-copper' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {sec.icon}
              {sec.label}
            </button>
          ))}
        </div>
      </header>

      <main>
        {activeSection === 'how' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16"
          >
            <section className="space-y-8">
              <div>
                <h3 className="text-xl font-medium text-stone-900 mb-4">Structure of Negotiations</h3>
                <p className="text-stone-600 leading-relaxed">
                  The Cyprus negotiations are conducted under the auspices of the UN Secretary-General's Good Offices mission. The process is leader-led, meaning the political leaders of the two communities sit directly across from each other.
                </p>
              </div>
              <div className="bg-stone-50 p-6 border border-stone-200">
                <h4 className="text-sm font-semibold text-stone-900 uppercase tracking-wider mb-3">Key Principle</h4>
                <p className="text-sm text-stone-600 italic">
                  "Nothing is agreed until everything is agreed."
                </p>
                <p className="mt-4 text-xs text-stone-500 leading-relaxed">
                  This means that tentative agreements on individual issues (convergences) are only binding as part of a final, comprehensive package.
                </p>
              </div>
            </section>
            
            <section className="space-y-12">
               <div className="flex gap-6">
                 <div className="w-12 h-12 bg-amber-100 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Globe2 className="text-amber-600" />
                 </div>
                 <div>
                    <h4 className="font-semibold text-stone-900 mb-2">The Guarantors</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Greece, Turkey, and the United Kingdom serve as guarantor powers under the 1960 Treaty of Guarantee. Their role in a future security architecture remains a central point of debate.
                    </p>
                 </div>
               </div>

               <div className="flex gap-6">
                 <div className="w-12 h-12 bg-amber-100 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Scale className="text-amber-600" />
                 </div>
                 <div>
                    <h4 className="font-semibold text-stone-900 mb-2">The Referendum</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Any agreement reached by the leaders must be put to separate, simultaneous referenda in both communities. For a settlement to be enacted, more than 50% of voters in each community must approve the plan.
                    </p>
                 </div>
               </div>
            </section>
          </motion.div>
        )}

        {activeSection === 'chapters' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <p className="text-stone-500 max-w-2xl mb-12">
              The negotiations are divided into six "chapters" that cover every dimension of the settlement.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Governance', desc: 'Power sharing, executive model, and legislative vetoes.' },
                { title: 'Property', desc: 'Rights of original owners and current occupants.' },
                { title: 'Territory', desc: 'The administration borders of the constituent states.' },
                { title: 'Security', desc: 'Troops, guarantees, and internal security architecture.' },
                { title: 'EU Matters', desc: 'The role of the federal state within the European Union.' },
                { title: 'Economy', desc: 'Fiscal policy, central bank, and economic integration.' }
              ].map((ch) => (
                <div key={ch.title} className="p-6 border border-stone-200 hover:border-copper transition-colors bg-white">
                  <h4 className="font-serif font-medium text-stone-900 mb-2">{ch.title}</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">{ch.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeSection === 'models' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl">
            <div className="space-y-12">
              <section className="border-l-4 border-copper pl-8 py-2">
                <h3 className="text-xl font-serif font-medium text-stone-900 mb-4">Bi-zonal, Bi-communal Federation</h3>
                <p className="text-stone-600 leading-relaxed mb-6">
                  The UN-established framework for a solution. It envisions a single federal state with two constituent states.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-stone-50 p-4">
                    <h5 className="text-xs font-bold text-stone-900 uppercase mb-2">Advocates Say</h5>
                    <p className="text-xs text-stone-500">It is the only realistic compromise that balances unity with communal security.</p>
                  </div>
                  <div className="bg-stone-50 p-4">
                    <h5 className="text-xs font-bold text-stone-900 uppercase mb-2">Critics Say</h5>
                    <p className="text-xs text-stone-500">The complex deadlock-solving mechanisms could lead to a dysfunctional state.</p>
                  </div>
                </div>
              </section>
              
              <section className="border-l-4 border-stone-300 pl-8 py-2">
                <h3 className="text-xl font-medium text-stone-900 mb-4">Two-State Solution</h3>
                <p className="text-stone-600 leading-relaxed mb-6">
                  Permanent partition with the recognition of two sovereign states on the island.
                </p>
                {/* Similar advocate/critic breakdown */}
              </section>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

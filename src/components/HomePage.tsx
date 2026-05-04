import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, MessageSquare, Microscope, MoveRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  const { t } = useLanguage();

  const cards = [
    {
      id: 'explore',
      title: t('common.explore'),
      desc: t('home.exploreDesc'),
      icon: <Compass className="w-8 h-8 text-amber-600" />,
      action: 'Explore issues'
    },
    {
      id: 'simulate',
      title: t('common.simulate'),
      desc: t('home.simulateDesc'),
      icon: <Microscope className="w-8 h-8 text-amber-600" />,
      action: 'Enter Negotiation Room'
    },
    {
      id: 'perspectives',
      title: t('common.perspectives'),
      desc: t('home.perspectivesDesc'),
      icon: <MessageSquare className="w-8 h-8 text-amber-600" />,
      action: 'View perspectives'
    }
  ];

  return (
    <div className="flex-1 flex max-w-7xl mx-auto px-12 py-10 gap-8 min-h-[calc(100vh-160px)]">
      {/* Left Column: Context & Identity */}
      <div className="w-1/3 flex flex-col justify-between">
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <p className="text-2xl font-serif italic leading-snug">
              {t('home.tagline')}
            </p>
            <p className="text-sm leading-relaxed opacity-70">
              {t('home.aboutText')}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="pt-8 border-t border-copper/30"
          >
            <div className="text-[11px] uppercase tracking-widest font-bold text-copper mb-4">Core Principles</div>
            <ul className="space-y-3 text-xs font-medium">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-copper"></span> Trilingual Foundations</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-copper"></span> Non-Prescriptive Analysis</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-copper"></span> Transparent Methodology</li>
            </ul>
          </motion.div>
        </div>

        <div className="pb-4">
          <div className="h-24 w-full border border-black/10 relative overflow-hidden bg-white/50 p-4">
            <div className="text-[10px] uppercase tracking-tighter opacity-40">Current Engagement</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-serif font-light">14,282</span>
              <span className="text-[10px] font-bold opacity-60 uppercase">Participants</span>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-16 opacity-20 pointer-events-none">
               <svg viewBox="0 0 100 50" className="w-full h-full fill-none stroke-copper stroke-2">
                 <path d="M0,45 Q25,10 50,30 T100,20" />
               </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Grid */}
      <div className="w-2/3 grid grid-cols-1 gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            className="group bg-white border border-black/5 hover:border-copper transition-all p-8 flex justify-between items-center cursor-pointer shadow-sm relative overflow-hidden"
            onClick={() => setCurrentPage(card.id)}
          >
            {card.id === 'simulate' && <div className="absolute inset-0 bg-copper/[0.02] pointer-events-none"></div>}
            <div className="space-y-2 relative z-10">
              <div className="text-[10px] font-bold tracking-widest uppercase text-copper opacity-0 group-hover:opacity-100 transition-opacity">
                0{index + 1} / {card.id.toUpperCase()}
              </div>
              <h3 className="text-3xl font-serif text-stone-900 group-hover:text-copper transition-colors">{card.title}</h3>
              <p className="text-sm opacity-60 max-w-sm leading-relaxed">{card.desc}</p>
            </div>
            <div className="w-12 h-12 relative z-10 flex items-center justify-center border border-black/10 group-hover:bg-copper group-hover:text-white transition-all">
              <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

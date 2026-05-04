import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="px-12 py-6 border-t border-black/5 flex justify-between items-center bg-white/30 max-w-7xl mx-auto w-full">
      <div className="flex flex-wrap gap-8 text-[10px] font-bold tracking-widest opacity-40 uppercase">
        <button className="hover:text-copper transition-colors">Methodology</button>
        <button className="hover:text-copper transition-colors">Our Sources</button>
        <button className="hover:text-copper transition-colors">Privacy & Anonymity</button>
        <button className="hover:text-copper transition-colors">Open Data</button>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        <span className="text-[10px] font-bold tracking-widest opacity-40 uppercase">Live Platform Active</span>
      </div>
    </footer>
  );
};

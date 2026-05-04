import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, Menu, X } from 'lucide-react';
import { Language } from '../../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: t('common.home') },
    { id: 'explore', label: t('common.explore') },
    { id: 'simulate', label: t('common.simulate') },
    { id: 'perspectives', label: t('common.perspectives') },
    { id: 'respond', label: t('common.respond') },
  ];

  return (
    <nav className="bg-canvas border-b border-black/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-12 py-8">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <h1 className="text-3xl font-serif italic tracking-tight text-copper leading-none">
              Cyprus Civic Platform
            </h1>
            <div className="flex gap-4 text-[10px] uppercase tracking-[0.2em] font-medium opacity-60">
              <span>Κυπριακή Πολιτική Πλατφόρμα</span>
              <span>•</span>
              <span>Kıbrıs Sivil Platformu</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-4 text-xs font-semibold">
              <button 
                onClick={() => setLanguage('el')}
                className={`${language === 'el' ? 'text-copper underline underline-offset-4' : 'opacity-40 hover:opacity-100'}`}
              >
                ΕΛ
              </button>
              <button 
                onClick={() => setLanguage('tr')}
                className={`${language === 'tr' ? 'text-copper underline underline-offset-4' : 'opacity-40 hover:opacity-100'}`}
              >
                TR
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`${language === 'en' ? 'text-copper underline underline-offset-4' : 'opacity-40 hover:opacity-100'}`}
              >
                EN
              </button>
            </div>
            <span className="text-[9px] uppercase tracking-widest opacity-40">Citizen-Owned • Independent</span>
            
            {/* Desktop Nav Items */}
            <div className="hidden md:flex items-center space-x-6 mt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-[10px] uppercase tracking-widest font-bold transition-colors hover:text-copper ${
                    currentPage === item.id ? 'text-copper' : 'text-stone-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button toggle would be here if needed, but I'll focus on the desktop style first as requested by the theme */}
        </div>
      </div>
    </nav>
  );
};

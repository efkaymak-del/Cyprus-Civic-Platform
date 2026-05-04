import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/HomePage';
import { ExplorePage } from './components/ExplorePage';
import { NegotiationRoom } from './components/simulate/NegotiationRoom';
import { PerspectivesPage } from './components/PerspectivesPage';
import { RespondPage } from './components/RespondPage';
import { LanguageProvider } from './context/LanguageContext';
import { SimulationProvider } from './context/SimulationContext';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'explore':
        return <ExplorePage />;
      case 'simulate':
        return <NegotiationRoom />;
      case 'perspectives':
        return <PerspectivesPage />;
      case 'respond':
        return <RespondPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <LanguageProvider>
      <SimulationProvider>
        <div className="min-h-screen flex flex-col bg-stone-50 font-sans selection:bg-amber-100 selection:text-amber-900">
          <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
          
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer />
        </div>
      </SimulationProvider>
    </LanguageProvider>
  );
}


import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import ServicesGrid from './components/ServicesGrid';
import IconicDestinations from './components/IconicDestinations';
import VisaForm from './components/VisaForm';
import AdminPanel from './components/AdminPanel';

type View = 'landing' | 'form' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<View>('landing');

  const handleStartVisa = () => {
    setCurrentView('form');
  };

  const handleBackFromForm = () => {
    setCurrentView('landing');
  };

  const handleAccessAdmin = () => {
    setCurrentView('admin');
  };

  return (
    <div className="font-sans overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.95,
              filter: 'blur(10px)',
            }}
            transition={{ duration: 0.5 }}
            className="bg-midnight-950"
          >
            <Hero onStartVisa={handleStartVisa} />
            <div className="h-20" />
            <BentoGrid />
            <div className="h-20" />
            <ServicesGrid />
            <div className="h-20" />
            <IconicDestinations />

            <footer className="relative py-20 border-t border-white/10">
              <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 to-midnight-950" />
              <div className="relative max-w-7xl mx-auto px-6 text-center">
                <p className="text-white/60 mb-6">
                  &copy; 2024 LuxVisa. Premium visa and travel services for discerning explorers.
                </p>
                <button
                  onClick={handleAccessAdmin}
                  className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors border border-white/20 rounded-lg"
                >
                  Admin Dashboard
                </button>
              </div>
            </footer>
          </motion.div>
        )}

        {currentView === 'form' && (
          <motion.div
            key="form"
            initial={{
              opacity: 0,
              scale: 1.05,
              filter: 'blur(10px)',
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
            }}
            transition={{
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1]
            }}
          >
            <VisaForm onBack={handleBackFromForm} />
          </motion.div>
        )}

        {currentView === 'admin' && (
          <motion.div
            key="admin"
            initial={{
              opacity: 0,
              filter: 'blur(10px)',
            }}
            animate={{
              opacity: 1,
              filter: 'blur(0px)',
            }}
            transition={{
              duration: 0.5,
            }}
          >
            <AdminPanel />
            <button
              onClick={() => setCurrentView('landing')}
              className="fixed top-6 left-6 px-4 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors z-40"
            >
              Back to Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

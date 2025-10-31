import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { Diagram } from './components/Diagram';
import { Equipment } from './components/Equipment';
import { Scheduling } from './components/Scheduling';
import { Comparison } from './components/Comparison';
import { Report } from './components/Report';
import { Alarm } from './components/Alarm';
import { Settings } from './components/Settings';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'diagram':
        return <Diagram />;
      case 'equipment':
        return <Equipment />;
      case 'scheduling':
        return <Scheduling />;
      case 'comparison':
        return <Comparison />;
      case 'report':
        return <Report />;
      case 'alarm':
        return <Alarm />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
        {/* Background decorative elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-300/30 to-yellow-300/30 dark:from-orange-600/20 dark:to-yellow-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-yellow-300/30 to-orange-300/30 dark:from-yellow-600/20 dark:to-orange-600/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative flex">
          <Sidebar activePage={activePage} setActivePage={setActivePage} />
          
          <div className="flex-1 ml-64">
            {/* Header with dark mode toggle */}
            <header className="sticky top-0 z-10 backdrop-blur-md bg-white/30 dark:bg-gray-900/30 border-b border-orange-200/50 dark:border-gray-700/50">
              <div className="px-8 py-4 flex justify-between items-center">
                <motion.h1 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-yellow-600 dark:from-orange-400 dark:to-yellow-400"
                >
                  Building Management System
                </motion.h1>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-3 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 dark:from-orange-500 dark:to-yellow-500 text-white shadow-lg hover:shadow-xl hover:shadow-orange-400/50 dark:hover:shadow-orange-500/50 transition-all duration-300"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </motion.button>
              </div>
            </header>

            {/* Main content */}
            <main className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

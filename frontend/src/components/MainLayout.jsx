import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-medical-background relative selection:bg-medical-primary/20">
      <Sidebar />
      <main className="ml-[20%] w-[80%] min-h-screen p-6 md:p-8 ml-auto flex-1 transition-all duration-300">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="max-w-6xl mx-auto h-full w-full bg-white/90 shadow-xl shadow-slate-200/40 rounded-2xl border border-white/70 p-6 md:p-8 overflow-y-auto backdrop-blur-sm"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

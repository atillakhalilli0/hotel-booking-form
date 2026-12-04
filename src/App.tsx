import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BookingProvider, useBooking } from './context/BookingContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { TripSummaryDrawer } from './components/TripSummaryDrawer';
import Step1_InitialConfiguration from './components/Step1_InitialConfiguration';
import Step2_DailyConfiguration from './components/Step2_DailyConfiguration';
import Step3_Summary from './components/Step3_Summary';
import { HomePage } from './components/HomePage';
import { pageTransitionVariants } from './lib/motion';
import { confirmAction, showToast } from './lib/swal';

const AppContent: React.FC = () => {
  const { currentStep, resetBooking, setCurrentStep } = useBooking();
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [showHomepage, setShowHomepage] = useState(true);

  if (showHomepage) {
    return (
      <HomePage
        onStartJourney={() => {
          setShowHomepage(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  const handleRequestReset = async () => {
    const confirmed = await confirmAction({
      title: 'Reset booking?',
      text: 'All selected dates, hotels, and meal choices will be cleared.',
      confirmText: 'Reset Booking',
      cancelText: 'Cancel',
      destructive: true,
    });
    if (confirmed) {
      resetBooking();
      setCurrentStep(1);
      showToast('Booking cleared', 'info');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text theme-transition">
      <Navbar
        onOpenSummary={() => setSummaryOpen(true)}
        onRequestReset={handleRequestReset}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {currentStep === 1 && <Step1_InitialConfiguration />}
            {currentStep === 2 && <Step2_DailyConfiguration />}
            {currentStep === 3 && <Step3_Summary />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-border bg-surface/60 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <span className="font-mono tracking-wider uppercase text-[11px]">
            Voyage Hotel &amp; Itinerary Planner
          </span>
          <span>Turkey · UAE · Italy — Real-time daily fare calculation</span>
        </div>
      </footer>

      <TripSummaryDrawer
        isOpen={summaryOpen}
        onClose={() => setSummaryOpen(false)}
      />
    </div>
  );
};

const App: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <ThemeProvider>
      <BookingProvider>
        <AppContent />
      </BookingProvider>
    </ThemeProvider>
  </MotionConfig>
);

export default App;

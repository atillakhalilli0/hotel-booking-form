import React from 'react';
import { BookingProvider, useBooking } from './context/BookingContext';
import Step1_InitialConfiguration from './components/Step1_InitialConfiguration';
import Step2_DailyConfiguration from './components/Step2_DailyConfiguration';
import Step3_Summary from './components/Step3_Summary';
import { FontStyles, IconCompass, IconCheck } from './components/TicketUI';

const STEP_META = [
  { label: 'Traveler Details' },
  { label: 'Daily Itinerary' },
  { label: 'Your Ticket' },
];

const AppContent: React.FC = () => {
  const { currentStep } = useBooking();

  return (
    <div className="min-h-screen font-body" style={{ backgroundColor: 'var(--parchment)' }}>
      <FontStyles />

      <header style={{ backgroundColor: 'var(--ink)' }}>
        <div className="max-w-5xl mx-auto px-4 py-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center border-2 shrink-0"
              style={{ borderColor: 'var(--brass)', color: 'var(--brass)' }}
            >
              <IconCompass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display italic text-2xl sm:text-3xl leading-none" style={{ color: 'var(--parchment)' }}>
                Voyage
              </h1>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase mt-1" style={{ color: 'var(--brass)' }}>
                Trip Planner &amp; Ticketing
              </p>
            </div>
          </div>
          <div className="hidden sm:block font-mono text-xs tracking-[0.2em]" style={{ color: 'var(--brass)' }}>
            STEP {currentStep} / 3
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 -mt-px">
        <div
          className="relative rounded-2xl shadow-sm mt-6"
          style={{ backgroundColor: 'var(--paper)', border: '2px solid var(--ink)' }}
        >
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: 'var(--parchment)' }} />
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: 'var(--parchment)' }} />

          <div className="flex">
            {STEP_META.map((s, i) => {
              const stepNum = i + 1;
              const state = currentStep === stepNum ? 'current' : currentStep > stepNum ? 'done' : 'upcoming';
              return (
                <React.Fragment key={s.label}>
                  <div className="flex-1 flex items-center gap-3 px-3 sm:px-6 py-4 min-w-0">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold shrink-0 transition-all"
                      style={{
                        backgroundColor: state === 'current' ? 'var(--coral)' : state === 'done' ? 'var(--pine)' : 'transparent',
                        color: state === 'upcoming' ? 'var(--muted)' : 'var(--paper)',
                        border: state === 'upcoming' ? '2px solid var(--muted)' : 'none',
                        opacity: state === 'upcoming' ? 0.5 : 1,
                      }}
                    >
                      {state === 'done' ? <IconCheck className="w-4 h-4" /> : stepNum}
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] tracking-[0.2em]" style={{ color: 'var(--brass)' }}>
                        GATE {String(stepNum).padStart(2, '0')}
                      </div>
                      <div
                        className="font-body font-semibold text-xs sm:text-sm truncate"
                        style={{ color: state === 'upcoming' ? 'var(--muted)' : 'var(--ink)' }}
                      >
                        {s.label}
                      </div>
                    </div>
                  </div>
                  {i < STEP_META.length - 1 && (
                    <div className="w-0 border-l-2 border-dashed my-3" style={{ borderColor: 'var(--brass)', opacity: 0.4 }} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-10">
        {currentStep === 1 && <Step1_InitialConfiguration />}
        {currentStep === 2 && <Step2_DailyConfiguration />}
        {currentStep === 3 && <Step3_Summary />}
      </main>

      <footer className="border-t-2 mt-8 print:hidden" style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--ink)' }}>
        <div className="max-w-5xl mx-auto px-4 py-6 text-center font-mono text-[11px] tracking-[0.15em] uppercase" style={{ color: 'var(--brass)' }}>
          Voyage Trip Planner · Non-transferable · Have a good journey
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <BookingProvider>
    <AppContent />
  </BookingProvider>
);

export default App;
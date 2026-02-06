import React from 'react';
import { BookingProvider, useBooking } from './context/BookingContext';
import Step1_InitialConfiguration from './components/Step1_InitialConfiguration';
import Step2_DailyConfiguration from './components/Step2_DailyConfiguration';
import Step3_Summary from './components/Step3_Summary';

const AppContent: React.FC = () => {
  const { currentStep } = useBooking();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-amber-50 to-slate-100">
      <header className="bg-white border-b-2 border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Hotel Booking System</h1>
              <p className="text-sm text-slate-600">Plan your perfect getaway</p>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <div className="flex items-center gap-2">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all
                      ${currentStep === step
                        ? 'bg-amber-500 text-white shadow-md scale-110'
                        : currentStep > step
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-200 text-slate-500'
                      }
                    `}
                  >
                    {currentStep > step ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      step
                    )}
                  </div>
                  <span
                    className={`
                      hidden sm:inline text-sm font-semibold
                      ${currentStep >= step ? 'text-slate-800' : 'text-slate-500'}
                    `}
                  >
                    {step === 1 && 'Configuration'}
                    {step === 2 && 'Daily Details'}
                    {step === 3 && 'Summary'}
                  </span>
                </div>
                {step < 3 && (
                  <div
                    className={`
                      w-12 sm:w-20 h-1 rounded transition-all
                      ${currentStep > step ? 'bg-green-500' : 'bg-slate-200'}
                    `}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentStep === 1 && <Step1_InitialConfiguration />}
        {currentStep === 2 && <Step2_DailyConfiguration />}
        {currentStep === 3 && <Step3_Summary />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-2 border-slate-200 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-600 text-sm">
          <p>© 2024 Hotel Booking System. Built with React & TypeScript.</p>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BookingProvider>
      <AppContent />
    </BookingProvider>
  );
};

export default App;
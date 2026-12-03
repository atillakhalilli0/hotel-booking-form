import React from 'react';
import { motion } from 'framer-motion';
import {
  TbCompass,
  TbCheck,
  TbReceipt,
  TbRotateClockwise,
} from 'react-icons/tb';
import { useBooking } from '../context/BookingContext';
import { ThemeToggle } from './ui/ThemeToggle';
import { AnimatedPrice } from './ui/AnimatedPrice';
import { SPRING_SNAPPY } from '../lib/motion';

const STEPS: { step: 1 | 2 | 3; label: string; shortLabel: string }[] = [
  { step: 1, label: 'Traveler Details', shortLabel: 'Details' },
  { step: 2, label: 'Daily Itinerary', shortLabel: 'Itinerary' },
  { step: 3, label: 'Booking Ticket', shortLabel: 'Ticket' },
];

interface NavbarProps {
  onOpenSummary: () => void;
  onRequestReset: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSummary,
  onRequestReset,
}) => {
  const {
    currentStep,
    setCurrentStep,
    getTotalPrice,
    citizenship,
    destination,
    startDate,
    boardType,
    dailySelections,
  } = useBooking();

  const totalPrice = getTotalPrice();
  const hasProgress = Boolean(
    citizenship || destination || startDate || boardType || dailySelections.length > 0,
  );
  const allHotelsSelected =
    dailySelections.length > 0 && dailySelections.every((d) => d.hotel !== null);

  const canNavigateTo = (target: 1 | 2 | 3) => {
    if (target === 1) return true;
    if (target === 2) return Boolean(citizenship && destination && startDate && boardType);
    if (target === 3) {
      return Boolean(
        citizenship && destination && startDate && boardType && allHotelsSelected,
      );
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/92 backdrop-blur-md border-b border-border print:hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className="flex items-center gap-2.5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-[var(--radius-sm)] pr-1"
        >
          <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-primary text-primary-contrast flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <TbCompass className="w-5 h-5" />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-text block">
              Voyage
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-text-muted hidden sm:block mt-0.5">
              Hotel &amp; Itinerary
            </span>
          </div>
        </button>

        {/* Stepper (Desktop) */}
        <nav
          aria-label="Booking progress"
          className="hidden md:flex items-center gap-1 p-1 rounded-[var(--radius-md)] bg-surface-2 border border-border"
        >
          {STEPS.map(({ step, label }) => {
            const isCurrent = currentStep === step;
            const isDone = currentStep > step;
            const clickable = canNavigateTo(step);

            return (
              <button
                key={step}
                type="button"
                disabled={!clickable}
                onClick={() => clickable && setCurrentStep(step)}
                className={[
                  'relative flex items-center gap-2 px-3.5 py-1.5 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors',
                  clickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-55',
                  isCurrent
                    ? 'text-primary-contrast'
                    : isDone
                      ? 'text-text hover:text-primary'
                      : 'text-text-muted',
                ].join(' ')}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="active-step-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[var(--radius-sm)] bg-primary shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={[
                    'relative z-10 w-4 h-4 rounded-full flex items-center justify-center font-mono text-[10px]',
                    isCurrent
                      ? 'bg-primary-contrast/20 text-primary-contrast'
                      : isDone
                        ? 'bg-success/15 text-success'
                        : 'bg-border/70 text-text-muted',
                  ].join(' ')}
                >
                  {isDone ? <TbCheck className="w-3 h-3" /> : step}
                </span>
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSummary}
            aria-label="Open trip summary"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-[var(--radius-sm)] border border-border bg-surface hover:bg-surface-2 text-text text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <TbReceipt className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline text-text-muted font-medium">Fare</span>
            <AnimatedPrice value={totalPrice} className="text-text font-semibold" />
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset booking"
              title="Reset booking"
              className="inline-flex items-center justify-center w-9 h-9 rounded-[var(--radius-sm)] border border-border bg-surface hover:bg-surface-2 text-text-muted hover:text-danger transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <TbRotateClockwise className="w-4 h-4" />
            </button>
          )}

          <ThemeToggle />
        </div>
      </div>

      {/* Mobile Stepper */}
      <div className="md:hidden border-t border-border bg-surface-2/60 px-4 py-2">
        <div className="flex items-center justify-between gap-2 max-w-6xl mx-auto">
          {STEPS.map(({ step, shortLabel }) => {
            const isCurrent = currentStep === step;
            const isDone = currentStep > step;
            const clickable = canNavigateTo(step);
            return (
              <button
                key={step}
                type="button"
                disabled={!clickable}
                onClick={() => clickable && setCurrentStep(step)}
                className={[
                  'flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors',
                  clickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-50',
                  isCurrent
                    ? 'bg-primary text-primary-contrast'
                    : isDone
                      ? 'bg-surface text-text border border-border'
                      : 'text-text-muted',
                ].join(' ')}
              >
                <span className="font-mono text-[10px]">
                  {isDone ? <TbCheck className="w-3.5 h-3.5 inline" /> : `${step}.`}
                </span>
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

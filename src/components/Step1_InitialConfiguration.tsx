import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  TbFlag,
  TbMapPin,
  TbCalendar,
  TbMinus,
  TbPlus,
  TbToolsKitchen2,
  TbSoup,
  TbMoon,
  TbChevronDown,
  TbArrowRight,
  TbBuildingSkyscraper,
  TbCheck,
  TbAlertCircle,
} from 'react-icons/tb';
import { useBooking } from '../context/BookingContext';
import { countries, boardTypes, hotels, meals } from '../data/mockData';
import { DESTINATION_IMAGES, IMAGES } from '../lib/images';
import { SmartImage } from './ui/SmartImage';
import { Button } from './ui/Button';
import { SPRING_SNAPPY, staggerContainer, staggerItem } from '../lib/motion';

const boardMeta: Record<
  'FB' | 'HB' | 'NB',
  { icon: React.ReactNode; desc: string; badge: string }
> = {
  FB: {
    icon: <TbToolsKitchen2 className="w-5 h-5" />,
    desc: 'Breakfast, lunch & dinner included',
    badge: 'All meals',
  },
  HB: {
    icon: <TbSoup className="w-5 h-5" />,
    desc: 'Breakfast plus lunch or dinner',
    badge: '1 main meal',
  },
  NB: {
    icon: <TbMoon className="w-5 h-5" />,
    desc: 'Accommodation only, no meals',
    badge: 'Room only',
  },
};

const Step1_InitialConfiguration: React.FC = () => {
  const {
    citizenship,
    startDate,
    numberOfDays,
    destination,
    boardType,
    updateCitizenship,
    updateStartDate,
    updateNumberOfDays,
    updateDestination,
    updateBoardType,
    setCurrentStep,
  } = useBooking();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!citizenship) newErrors.citizenship = 'Please select your citizenship';
    if (!startDate) newErrors.startDate = 'Please select a departure date';
    if (numberOfDays < 1 || numberOfDays > 30) {
      newErrors.numberOfDays = 'Stay length must be between 1 and 30 days';
    }
    if (!destination) newErrors.destination = 'Please select a destination';
    if (!boardType) newErrors.boardType = 'Please select a board class';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentStep(2);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  const previewImage = destination
    ? DESTINATION_IMAGES[destination.name] ?? IMAGES.heroSuite
    : IMAGES.heroSuite;

  const destHotels = destination ? hotels[destination.name] ?? [] : [];
  const destMeals = destination ? meals[destination.name] : null;
  const minRate =
    destHotels.length > 0 ? Math.min(...destHotels.map((h) => h.price)) : null;
  const maxRate =
    destHotels.length > 0 ? Math.max(...destHotels.map((h) => h.price)) : null;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start"
    >
      {/* Main Configuration Form */}
      <motion.form
        variants={staggerItem}
        onSubmit={handleContinue}
        noValidate
        className="lg:col-span-7 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-8 shadow-xs"
      >
        <div className="mb-7 pb-5 border-b border-border">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary font-medium">
            Step 01 · Trip Setup
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text mt-1.5">
            Traveler &amp; Stay Details
          </h1>
          <p className="text-sm text-text-muted mt-1.5">
            Configure your origin, destination, travel dates, and daily meal board.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {/* Citizenship */}
          <div>
            <label
              htmlFor="citizenship-select"
              className="block text-xs font-semibold text-text mb-1.5"
            >
              Citizenship
            </label>
            <div className="relative">
              <TbFlag className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="citizenship-select"
                value={citizenship?.id || ''}
                onChange={(e) => {
                  const country =
                    countries.find((c) => c.id === parseInt(e.target.value, 10)) ||
                    null;
                  updateCitizenship(country);
                  setErrors((prev) => ({ ...prev, citizenship: '' }));
                }}
                aria-invalid={Boolean(errors.citizenship)}
                className={[
                  'w-full h-11 pl-9 pr-9 rounded-[var(--radius-sm)] border bg-surface text-sm font-medium text-text appearance-none cursor-pointer transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  errors.citizenship
                    ? 'border-danger'
                    : 'border-border-strong hover:border-primary',
                ].join(' ')}
              >
                <option value="">Select your country</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <TbChevronDown className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <AnimatePresence>
              {errors.citizenship && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1.5 text-xs text-danger flex items-center gap-1"
                >
                  <TbAlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.citizenship}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Destination */}
          <div>
            <label
              htmlFor="destination-select"
              className="block text-xs font-semibold text-text mb-1.5"
            >
              Destination
            </label>
            <div className="relative">
              <TbMapPin className="w-4 h-4 text-accent absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="destination-select"
                value={destination?.id || ''}
                onChange={(e) => {
                  const country =
                    countries.find((c) => c.id === parseInt(e.target.value, 10)) ||
                    null;
                  updateDestination(country);
                  setErrors((prev) => ({ ...prev, destination: '' }));
                }}
                aria-invalid={Boolean(errors.destination)}
                className={[
                  'w-full h-11 pl-9 pr-9 rounded-[var(--radius-sm)] border bg-surface text-sm font-medium text-text appearance-none cursor-pointer transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  errors.destination
                    ? 'border-danger'
                    : 'border-border-strong hover:border-primary',
                ].join(' ')}
              >
                <option value="">Select destination</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <TbChevronDown className="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <AnimatePresence>
              {errors.destination && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1.5 text-xs text-danger flex items-center gap-1"
                >
                  <TbAlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.destination}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Departure Date */}
          <div>
            <label
              htmlFor="start-date-input"
              className="block text-xs font-semibold text-text mb-1.5"
            >
              Departure Date
            </label>
            <div className="relative">
              <TbCalendar className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="start-date-input"
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => {
                  updateStartDate(e.target.value);
                  setErrors((prev) => ({ ...prev, startDate: '' }));
                }}
                aria-invalid={Boolean(errors.startDate)}
                className={[
                  'w-full h-11 pl-9 pr-3 rounded-[var(--radius-sm)] border bg-surface text-sm font-medium text-text cursor-pointer transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  errors.startDate
                    ? 'border-danger'
                    : 'border-border-strong hover:border-primary',
                ].join(' ')}
              />
            </div>
            <AnimatePresence>
              {errors.startDate && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1.5 text-xs text-danger flex items-center gap-1"
                >
                  <TbAlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.startDate}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Length of Stay */}
          <div>
            <label
              htmlFor="stay-days-input"
              className="block text-xs font-semibold text-text mb-1.5"
            >
              Length of Stay (1–30 days)
            </label>
            <div
              className={[
                'flex items-center h-11 rounded-[var(--radius-sm)] border bg-surface overflow-hidden transition-colors',
                errors.numberOfDays ? 'border-danger' : 'border-border-strong',
              ].join(' ')}
            >
              <button
                type="button"
                aria-label="Decrease days"
                disabled={numberOfDays <= 1}
                onClick={() => {
                  updateNumberOfDays(Math.max(1, numberOfDays - 1));
                  setErrors((prev) => ({ ...prev, numberOfDays: '' }));
                }}
                className="w-11 h-full flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors border-r border-border"
              >
                <TbMinus className="w-4 h-4" />
              </button>
              <input
                id="stay-days-input"
                type="number"
                min={1}
                max={30}
                value={numberOfDays}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  const clamped = Number.isNaN(val)
                    ? 1
                    : Math.min(30, Math.max(1, val));
                  updateNumberOfDays(clamped);
                  setErrors((prev) => ({ ...prev, numberOfDays: '' }));
                }}
                className="flex-1 h-full text-center bg-transparent font-mono text-sm font-semibold text-text tabular-nums focus:outline-none"
              />
              <button
                type="button"
                aria-label="Increase days"
                disabled={numberOfDays >= 30}
                onClick={() => {
                  updateNumberOfDays(Math.min(30, numberOfDays + 1));
                  setErrors((prev) => ({ ...prev, numberOfDays: '' }));
                }}
                className="w-11 h-full flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors border-l border-border"
              >
                <TbPlus className="w-4 h-4" />
              </button>
            </div>
            <AnimatePresence>
              {errors.numberOfDays && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-1.5 text-xs text-danger flex items-center gap-1"
                >
                  <TbAlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.numberOfDays}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Board Type */}
        <div className="mt-7">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-text">Board Class</span>
            <span className="text-[11px] font-mono text-text-muted">
              Controls daily meal rules
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {boardTypes.map((bt) => {
              const selected = boardType?.code === bt.code;
              const meta = boardMeta[bt.code];

              return (
                <label
                  key={bt.code}
                  className={[
                    'relative flex flex-col justify-between p-4 rounded-[var(--radius-md)] border cursor-pointer transition-all',
                    selected
                      ? 'border-primary bg-primary/[0.06] ring-1 ring-primary'
                      : 'border-border bg-surface hover:border-border-strong hover:bg-surface-2/60',
                  ].join(' ')}
                >
                  <input
                    type="radio"
                    name="boardType"
                    checked={selected}
                    onChange={() => {
                      updateBoardType(bt);
                      setErrors((prev) => ({ ...prev, boardType: '' }));
                    }}
                    className="sr-only"
                  />

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`p-2 rounded-[var(--radius-sm)] ${
                        selected
                          ? 'bg-primary text-primary-contrast'
                          : 'bg-surface-2 text-text-muted'
                      } transition-colors`}
                    >
                      {meta.icon}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-surface-2 text-text-muted border border-border">
                      {bt.code}
                    </span>
                  </div>

                  <div>
                    <div className="font-semibold text-sm text-text flex items-center justify-between">
                      <span>{bt.name}</span>
                      {selected && (
                        <motion.span
                          layoutId="board-check"
                          transition={SPRING_SNAPPY}
                          className="text-primary"
                        >
                          <TbCheck className="w-4 h-4" />
                        </motion.span>
                      )}
                    </div>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">
                      {meta.desc}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          <AnimatePresence>
            {errors.boardType && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 text-xs text-danger flex items-center gap-1"
              >
                <TbAlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.boardType}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 pt-5 border-t border-border flex items-center justify-between gap-4">
          <span className="text-xs text-text-muted hidden sm:inline">
            Next: select hotels and daily meals for each day
          </span>
          <Button
            type="submit"
            size="lg"
            className="w-full sm:w-auto ml-auto"
            rightIcon={<TbArrowRight className="w-4 h-4" />}
          >
            Continue to Daily Itinerary
          </Button>
        </div>
      </motion.form>

      {/* Right Column: Live Destination & Property Preview */}
      <motion.aside
        variants={staggerItem}
        className="lg:col-span-5 rounded-[var(--radius-lg)] border border-border bg-surface overflow-hidden shadow-xs"
      >
        <div className="relative">
          <SmartImage
            key={previewImage.src}
            asset={previewImage}
            priority
            aspectClassName="aspect-[16/10]"
          />
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/80 block">
                {destination ? 'Selected Destination' : 'Featured Destinations'}
              </span>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {destination ? destination.name : 'Turkey · UAE · Italy'}
              </h2>
            </div>
            {minRate !== null && maxRate !== null && (
              <div className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-xs text-white font-mono text-xs tabular-nums">
                {minRate === maxRate
                  ? `$${minRate}/night`
                  : `$${minRate}–$${maxRate}/night`}
              </div>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {destination ? (
            <>
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                    <TbBuildingSkyscraper className="w-3.5 h-3.5 text-primary" />
                    Available Hotels ({destHotels.length})
                  </span>
                </div>
                <div className="space-y-2">
                  {destHotels.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center justify-between px-3 py-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-sm"
                    >
                      <span className="font-medium text-text">{h.name}</span>
                      <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                        ${h.price}/night
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {destMeals && (
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted block mb-2">
                    Sample Local Dining
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[...destMeals.lunch, ...destMeals.dinner].map((m) => (
                      <span
                        key={m.id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-2 border border-border text-xs text-text-muted"
                      >
                        <span>{m.name}</span>
                        <span className="font-mono text-[11px] text-text font-medium tabular-nums">
                          ${m.price}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-text">
                Plan a tailored multi-day itinerary
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Select a destination on the left to preview available hotels,
                nightly rates, and regional lunch and dinner menus.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {countries.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      updateDestination(c);
                      setErrors((prev) => ({ ...prev, destination: '' }));
                    }}
                    className="px-3 py-2 rounded-[var(--radius-sm)] border border-border bg-surface-2 hover:border-primary text-xs font-semibold text-text transition-colors cursor-pointer"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.aside>
    </motion.div>
  );
};

export default Step1_InitialConfiguration;

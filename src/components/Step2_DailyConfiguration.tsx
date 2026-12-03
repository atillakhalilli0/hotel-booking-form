import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TbBed,
  TbChevronDown,
  TbArrowLeft,
  TbArrowRight,
  TbBuildingSkyscraper,
  TbInfoCircle,
  TbSparkles,
  TbCheck,
} from 'react-icons/tb';
import { useBooking } from '../context/BookingContext';
import { hotels, meals } from '../data/mockData';
import type { Hotel, Meal } from '../types';
import MealSelector from './MealSelector';
import { HotelPickerModal } from './HotelPickerModal';
import { Button } from './ui/Button';
import { AnimatedPrice } from './ui/AnimatedPrice';
import { SmartImage } from './ui/SmartImage';
import { DESTINATION_IMAGES, IMAGES } from '../lib/images';
import { formatDate, formatPrice } from '../utils/calculations';
import { showToast } from '../lib/swal';
import { staggerContainer, staggerItem } from '../lib/motion';

const Step2_DailyConfiguration: React.FC = () => {
  const {
    citizenship,
    destination,
    boardType,
    dailySelections,
    updateDaySelection,
    setCurrentStep,
    getDayPrice,
    getTotalPrice,
  } = useBooking();

  const [pickerDayIndex, setPickerDayIndex] = useState<number | null>(null);
  const [quickHotelId, setQuickHotelId] = useState<string>('');

  if (!destination || !boardType) return null;

  const availableHotels = hotels[destination.name] || [];
  const availableMeals = meals[destination.name] || { lunch: [], dinner: [] };
  const canSelectLunch = boardType.code === 'FB' || boardType.code === 'HB';
  const canSelectDinner = boardType.code === 'FB' || boardType.code === 'HB';
  const isHalfBoard = boardType.code === 'HB';

  const handleMealSelection = (
    dayIndex: number,
    mealType: 'lunch' | 'dinner',
    meal: Meal | null,
  ) => {
    if (isHalfBoard) {
      updateDaySelection(
        dayIndex,
        mealType === 'lunch'
          ? { lunch: meal, dinner: null }
          : { lunch: null, dinner: meal },
      );
    } else {
      updateDaySelection(dayIndex, { [mealType]: meal });
    }
  };

  const applyHotelToAllDays = (hotel: Hotel) => {
    dailySelections.forEach((_, idx) => {
      updateDaySelection(idx, { hotel });
    });
    showToast(`Applied ${hotel.name} to all ${dailySelections.length} days`);
  };

  const configuredCount = dailySelections.filter((d) => d.hotel !== null).length;
  const hasAllRequiredSelections = configuredCount === dailySelections.length;
  const destImage = DESTINATION_IMAGES[destination.name] ?? IMAGES.heroSuite;

  const renderHotelSelect = (dayIndex: number, hotel: Hotel | null) => (
    <div className="flex items-center gap-1.5">
      <div className="relative flex-1 min-w-0">
        <TbBed className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
        <select
          aria-label={`Hotel for Day ${dayIndex + 1}`}
          value={hotel?.id || ''}
          onChange={(e) => {
            const h =
              availableHotels.find(
                (x) => x.id === parseInt(e.target.value, 10),
              ) || null;
            updateDaySelection(dayIndex, { hotel: h });
          }}
          className={[
            'w-full appearance-none pl-8 pr-7 h-10 rounded-[var(--radius-sm)] border text-xs sm:text-sm font-medium transition-colors cursor-pointer',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
            hotel
              ? 'bg-surface border-border-strong text-text hover:border-primary'
              : 'bg-surface border-accent/60 text-text hover:border-accent',
          ].join(' ')}
        >
          <option value="">Select hotel</option>
          {availableHotels.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name} (${h.price})
            </option>
          ))}
        </select>
        <TbChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
      </div>

      <button
        type="button"
        onClick={() => setPickerDayIndex(dayIndex)}
        aria-label={`Browse hotel photos for Day ${dayIndex + 1}`}
        title="Browse hotel photos"
        className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-border-strong bg-surface hover:bg-surface-2 text-text-muted hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <TbBuildingSkyscraper className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Top Context Card */}
      <motion.div
        variants={staggerItem}
        className="rounded-[var(--radius-lg)] border border-border bg-surface overflow-hidden shadow-xs"
      >
        <div className="grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-4 relative min-h-[140px]">
            <SmartImage
              asset={destImage}
              aspectClassName="h-full w-full min-h-[140px]"
            />
            <div className="absolute bottom-3 left-4 text-white">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/80">
                {citizenship?.name ? `From ${citizenship.name}` : 'Itinerary'}
              </div>
              <div className="font-display text-xl font-semibold">
                {destination.name}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary font-medium">
                  Step 02 · Daily Configuration
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text mt-1">
                  Daily Itinerary
                </h1>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-border text-xs font-medium text-text">
                <TbInfoCircle className="w-4 h-4 text-primary shrink-0" />
                <span>
                  <strong className="font-semibold">{boardType.name}:</strong>{' '}
                  {boardType.code === 'FB' && 'Lunch & dinner available'}
                  {boardType.code === 'HB' && 'Choose lunch OR dinner per day'}
                  {boardType.code === 'NB' && 'No meals included'}
                </span>
              </div>
            </div>

            {/* Quick-Fill Toolbar */}
            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <TbSparkles className="w-4 h-4 text-accent shrink-0" />
                <span>Quick-fill hotel across all {dailySelections.length} days:</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Quick-fill hotel"
                  value={quickHotelId}
                  onChange={(e) => setQuickHotelId(e.target.value)}
                  className="h-9 px-3 rounded-[var(--radius-sm)] border border-border-strong bg-surface text-xs font-medium text-text cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <option value="">Choose hotel...</option>
                  {availableHotels.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} (${h.price}/night)
                    </option>
                  ))}
                </select>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!quickHotelId}
                  onClick={() => {
                    const h = availableHotels.find(
                      (x) => x.id === parseInt(quickHotelId, 10),
                    );
                    if (h) applyHotelToAllDays(h);
                  }}
                >
                  Apply to All
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setPickerDayIndex(0)}
                >
                  Browse Photos
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop Sticky Table */}
      <motion.div
        variants={staggerItem}
        className="hidden md:block rounded-[var(--radius-lg)] border border-border bg-surface shadow-xs overflow-visible"
      >
        <table className="w-full border-collapse">
          <thead className="sticky top-16 z-10 bg-surface-2/95 backdrop-blur-sm border-b border-border">
            <tr>
              <th className="py-3.5 px-5 text-left font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted rounded-tl-[var(--radius-lg)]">
                Day &amp; Date
              </th>
              <th className="py-3.5 px-4 text-left font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted">
                Hotel (Required)
              </th>
              <th className="py-3.5 px-4 text-left font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted">
                Lunch
              </th>
              <th className="py-3.5 px-4 text-left font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted">
                Dinner
              </th>
              <th className="py-3.5 px-5 text-right font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted rounded-tr-[var(--radius-lg)]">
                Day Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {dailySelections.map((day, index) => {
              const lunchDisabled =
                !canSelectLunch || (isHalfBoard && Boolean(day.dinner));
              const dinnerDisabled =
                !canSelectDinner || (isHalfBoard && Boolean(day.lunch));

              return (
                <tr
                  key={day.date}
                  className="hover:bg-surface-2/45 transition-colors"
                >
                  <td className="py-4 px-5 align-middle whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={[
                          'inline-flex items-center justify-center w-9 h-7 rounded-[var(--radius-sm)] font-mono text-xs font-semibold tabular-nums',
                          day.hotel
                            ? 'bg-primary text-primary-contrast'
                            : 'bg-surface-2 text-text border border-border',
                        ].join(' ')}
                      >
                        D{String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-text">
                          {formatDate(day.date)}
                        </div>
                        <div className="text-[11px] text-text-muted">
                          {day.hotel ? (
                            <span className="text-success inline-flex items-center gap-1">
                              <TbCheck className="w-3 h-3" /> Configured
                            </span>
                          ) : (
                            <span className="text-accent">Select hotel</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 align-middle min-w-[230px]">
                    {renderHotelSelect(index, day.hotel)}
                  </td>

                  <td className="py-4 px-4 align-middle min-w-[180px]">
                    <MealSelector
                      label="Lunch"
                      meals={availableMeals.lunch}
                      selectedMeal={day.lunch}
                      onSelect={(meal) =>
                        handleMealSelection(index, 'lunch', meal)
                      }
                      disabled={lunchDisabled}
                      disabledReason={
                        isHalfBoard && day.dinner
                          ? 'Half Board: clear dinner to select lunch'
                          : 'Meals not included in No Board'
                      }
                    />
                  </td>

                  <td className="py-4 px-4 align-middle min-w-[180px]">
                    <MealSelector
                      label="Dinner"
                      meals={availableMeals.dinner}
                      selectedMeal={day.dinner}
                      onSelect={(meal) =>
                        handleMealSelection(index, 'dinner', meal)
                      }
                      disabled={dinnerDisabled}
                      disabledReason={
                        isHalfBoard && day.lunch
                          ? 'Half Board: clear lunch to select dinner'
                          : 'Meals not included in No Board'
                      }
                    />
                  </td>

                  <td className="py-4 px-5 align-middle text-right whitespace-nowrap">
                    <span className="font-mono text-sm font-semibold text-text tabular-nums">
                      {formatPrice(getDayPrice(index))}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>

      {/* Mobile Card List */}
      <div className="md:hidden space-y-3.5">
        {dailySelections.map((day, index) => {
          const lunchDisabled =
            !canSelectLunch || (isHalfBoard && Boolean(day.dinner));
          const dinnerDisabled =
            !canSelectDinner || (isHalfBoard && Boolean(day.lunch));

          return (
            <motion.div
              key={day.date}
              variants={staggerItem}
              className="p-4 rounded-[var(--radius-md)] border border-border bg-surface space-y-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-1 rounded-[var(--radius-sm)] font-mono text-xs font-semibold tabular-nums ${
                      day.hotel
                        ? 'bg-primary text-primary-contrast'
                        : 'bg-surface-2 text-text border border-border'
                    }`}
                  >
                    DAY {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium text-text-muted">
                    {formatDate(day.date)}
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-primary tabular-nums">
                  {formatPrice(getDayPrice(index))}
                </span>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted mb-1">
                  Hotel
                </label>
                {renderHotelSelect(index, day.hotel)}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MealSelector
                  label="Lunch"
                  meals={availableMeals.lunch}
                  selectedMeal={day.lunch}
                  onSelect={(meal) => handleMealSelection(index, 'lunch', meal)}
                  disabled={lunchDisabled}
                />
                <MealSelector
                  label="Dinner"
                  meals={availableMeals.dinner}
                  selectedMeal={day.dinner}
                  onSelect={(meal) =>
                    handleMealSelection(index, 'dinner', meal)
                  }
                  disabled={dinnerDisabled}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Sticky Action Bar */}
      <motion.div
        variants={staggerItem}
        className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs"
      >
        <div className="flex items-center justify-between sm:justify-start gap-6">
          <Button
            variant="outline"
            leftIcon={<TbArrowLeft className="w-4 h-4" />}
            onClick={() => setCurrentStep(1)}
          >
            Back
          </Button>
          <div className="text-xs sm:text-sm">
            <span className="text-text-muted block">
              {configuredCount} of {dailySelections.length} hotels selected
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs text-text-muted">Total:</span>
              <AnimatedPrice
                value={getTotalPrice()}
                className="text-base font-bold text-primary"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-1.5">
          <Button
            size="lg"
            disabled={!hasAllRequiredSelections}
            rightIcon={<TbArrowRight className="w-4 h-4" />}
            onClick={() => setCurrentStep(3)}
          >
            Review Booking Ticket
          </Button>
          {!hasAllRequiredSelections && (
            <span className="text-xs text-accent text-center sm:text-right">
              Select a hotel for every day to continue
            </span>
          )}
        </div>
      </motion.div>

      <HotelPickerModal
        isOpen={pickerDayIndex !== null}
        onClose={() => setPickerDayIndex(null)}
        destinationName={destination.name}
        hotels={availableHotels}
        selectedHotelId={
          pickerDayIndex !== null
            ? dailySelections[pickerDayIndex]?.hotel?.id
            : null
        }
        targetLabel={
          pickerDayIndex !== null ? `Day ${pickerDayIndex + 1}` : 'Selected Day'
        }
        onSelectHotel={(hotel) => {
          if (pickerDayIndex !== null) {
            updateDaySelection(pickerDayIndex, { hotel });
          }
        }}
        onApplyToAll={applyHotelToAllDays}
      />
    </motion.div>
  );
};

export default Step2_DailyConfiguration;

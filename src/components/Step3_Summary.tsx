import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  TbArrowLeft,
  TbPrinter,
  TbCopy,
  TbPlus,
  TbCheck,
  TbCalendar,
  TbFlag,
  TbToolsKitchen2,
  TbTicket,
} from 'react-icons/tb';
import { useBooking } from '../context/BookingContext';
import { formatDate, formatPrice } from '../utils/calculations';
import { DESTINATION_IMAGES, HOTEL_IMAGES, IMAGES } from '../lib/images';
import { SmartImage } from './ui/SmartImage';
import { Button } from './ui/Button';
import { AnimatedPrice } from './ui/AnimatedPrice';
import { ChartSkeleton } from './ui/Skeleton';
import { confirmAction, showToast } from '../lib/swal';
import { staggerContainer, staggerItem } from '../lib/motion';

const CostBreakdownChart = lazy(() => import('./CostBreakdownChart'));

const Step3_Summary: React.FC = () => {
  const {
    citizenship,
    startDate,
    numberOfDays,
    destination,
    boardType,
    dailySelections,
    setCurrentStep,
    getTotalPrice,
    getDayPrice,
    resetBooking,
  } = useBooking();

  if (!citizenship || !destination || !boardType) return null;

  const totalPrice = getTotalPrice();
  const endDate = dailySelections[dailySelections.length - 1]?.date ?? startDate;
  const ticketRef = `VYG-${String(citizenship.id).padStart(2, '0')}${String(
    destination.id,
  ).padStart(2, '0')}-${String(numberOfDays).padStart(2, '0')}`;
  const destImage = DESTINATION_IMAGES[destination.name] ?? IMAGES.heroSuite;

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = async () => {
    const lines = [
      `Voyage Booking Ticket (${ticketRef})`,
      `Route: ${citizenship.name} -> ${destination.name}`,
      `Dates: ${formatDate(startDate)} to ${formatDate(endDate)} (${numberOfDays} days)`,
      `Board: ${boardType.name} (${boardType.code})`,
      '',
      ...dailySelections.map((d, i) => {
        const parts = [`Day ${i + 1} (${formatDate(d.date)}): ${d.hotel?.name ?? 'No hotel'}`];
        if (d.lunch) parts.push(`Lunch: ${d.lunch.name}`);
        if (d.dinner) parts.push(`Dinner: ${d.dinner.name}`);
        parts.push(`Subtotal: ${formatPrice(getDayPrice(i))}`);
        return parts.join(' | ');
      }),
      '',
      `Total Fare: ${formatPrice(totalPrice)}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast('Itinerary copied to clipboard');
    } catch {
      showToast('Unable to copy automatically', 'warning');
    }
  };

  const handleNewBooking = async () => {
    const confirmed = await confirmAction({
      title: 'Start a new booking?',
      text: 'Your current itinerary and hotel selections will be cleared.',
      confirmText: 'Start New Trip',
      cancelText: 'Keep Ticket',
      destructive: true,
    });
    if (confirmed) {
      resetBooking();
      setCurrentStep(1);
      showToast('Ready for a new trip', 'info');
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Boarding Pass Header Card */}
      <motion.div
        variants={staggerItem}
        className="rounded-[var(--radius-lg)] border border-border bg-surface overflow-hidden shadow-sm print:shadow-none"
      >
        <div className="relative">
          <SmartImage
            asset={destImage}
            aspectClassName="aspect-[21/7] min-h-[160px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15" />
          <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs font-mono text-[11px] tracking-[0.16em] uppercase">
                <TbTicket className="w-3.5 h-3.5" />
                {ticketRef}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success text-white font-mono text-[11px] font-semibold tracking-wider uppercase">
                <TbCheck className="w-3.5 h-3.5" />
                Confirmed
              </span>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
                  {citizenship.name} Citizen · Itinerary
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-0.5">
                  {citizenship.name} &rarr; {destination.name}
                </h1>
              </div>

              <div className="text-left sm:text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                  Total Fare
                </div>
                <AnimatedPrice
                  value={totalPrice}
                  className="text-2xl sm:text-3xl font-bold text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border bg-surface-2/60">
          <div className="p-4 sm:px-6 flex items-start gap-3">
            <TbCalendar className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Travel Dates
              </div>
              <div className="text-sm font-semibold text-text mt-0.5">
                {formatDate(startDate)} – {formatDate(endDate)}
              </div>
              <div className="text-xs text-text-muted mt-0.5 tabular-nums">
                {numberOfDays} {numberOfDays === 1 ? 'day' : 'days'}
              </div>
            </div>
          </div>

          <div className="p-4 sm:px-6 flex items-start gap-3">
            <TbToolsKitchen2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Board Class
              </div>
              <div className="text-sm font-semibold text-text mt-0.5">
                {boardType.name} ({boardType.code})
              </div>
              <div className="text-xs text-text-muted mt-0.5">
                {boardType.code === 'FB' && 'Breakfast, lunch & dinner'}
                {boardType.code === 'HB' && 'Breakfast & one main meal'}
                {boardType.code === 'NB' && 'Accommodation only'}
              </div>
            </div>
          </div>

          <div className="p-4 sm:px-6 flex items-start gap-3">
            <TbFlag className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Passenger
              </div>
              <div className="text-sm font-semibold text-text mt-0.5">
                {citizenship.name} Passport
              </div>
              <div className="text-xs text-text-muted mt-0.5">
                Non-transferable ticket
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Spend Breakdown Chart */}
      <motion.div variants={staggerItem} className="print:hidden">
        <Suspense fallback={<ChartSkeleton />}>
          <CostBreakdownChart dailySelections={dailySelections} />
        </Suspense>
      </motion.div>

      {/* Itemized Daily Ledger */}
      <motion.div
        variants={staggerItem}
        className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-text">
            Itemized Daily Itinerary
          </h2>
          <span className="font-mono text-xs text-text-muted tabular-nums">
            {dailySelections.length}{' '}
            {dailySelections.length === 1 ? 'day' : 'days'}
          </span>
        </div>

        <div className="space-y-3">
          {dailySelections.map((day, index) => {
            const hotelImg = day.hotel
              ? HOTEL_IMAGES[day.hotel.id] ?? IMAGES.heroSuite
              : IMAGES.heroSuite;

            return (
              <div
                key={day.date}
                className="p-4 rounded-[var(--radius-md)] border border-border bg-surface-2/40 flex flex-col sm:flex-row gap-4 justify-between"
              >
                <div className="flex gap-3.5 min-w-0">
                  <div className="w-20 h-16 rounded-[var(--radius-sm)] overflow-hidden shrink-0 hidden sm:block border border-border">
                    <SmartImage
                      asset={hotelImg}
                      aspectClassName="w-full h-full"
                      darkOverlay={false}
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-primary text-primary-contrast font-mono text-[11px] font-semibold tabular-nums">
                        DAY {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-medium text-text-muted">
                        {formatDate(day.date)}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-text">
                      {day.hotel?.name || 'No hotel selected'}
                      {day.hotel && (
                        <span className="ml-2 font-mono text-xs font-normal text-text-muted tabular-nums">
                          ({formatPrice(day.hotel.price)}/night)
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
                      {day.lunch && (
                        <span>
                          Lunch:{' '}
                          <strong className="text-text font-medium">
                            {day.lunch.name}
                          </strong>{' '}
                          <span className="font-mono tabular-nums">
                            ({formatPrice(day.lunch.price)})
                          </span>
                        </span>
                      )}
                      {day.dinner && (
                        <span>
                          Dinner:{' '}
                          <strong className="text-text font-medium">
                            {day.dinner.name}
                          </strong>{' '}
                          <span className="font-mono tabular-nums">
                            ({formatPrice(day.dinner.price)})
                          </span>
                        </span>
                      )}
                      {!day.lunch && !day.dinner && (
                        <span className="italic">No meals selected</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2.5 sm:pt-0 border-border shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Day Subtotal
                  </span>
                  <span className="font-mono text-base font-bold text-primary tabular-nums">
                    {formatPrice(getDayPrice(index))}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        variants={staggerItem}
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 print:hidden"
      >
        <Button
          variant="outline"
          leftIcon={<TbArrowLeft className="w-4 h-4" />}
          onClick={() => setCurrentStep(2)}
        >
          Edit Itinerary
        </Button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            leftIcon={<TbCopy className="w-4 h-4" />}
            onClick={handleCopySummary}
          >
            Copy Summary
          </Button>
          <Button
            variant="outline"
            leftIcon={<TbPrinter className="w-4 h-4" />}
            onClick={handlePrint}
          >
            Print Ticket
          </Button>
          <Button
            variant="primary"
            leftIcon={<TbPlus className="w-4 h-4" />}
            onClick={handleNewBooking}
          >
            Book Another Trip
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Step3_Summary;

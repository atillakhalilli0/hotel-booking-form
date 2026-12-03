import React from 'react';
import {
  TbMapPin,
  TbCalendar,
  TbToolsKitchen2,
  TbFlag,
  TbArrowRight,
} from 'react-icons/tb';
import { useBooking } from '../context/BookingContext';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { AnimatedPrice } from './ui/AnimatedPrice';
import { formatDate, formatPrice } from '../utils/calculations';

interface TripSummaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TripSummaryDrawer: React.FC<TripSummaryDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    citizenship,
    destination,
    startDate,
    numberOfDays,
    boardType,
    dailySelections,
    getTotalPrice,
    getDayPrice,
    setCurrentStep,
  } = useBooking();

  const totalPrice = getTotalPrice();
  const configuredHotels = dailySelections.filter((d) => d.hotel !== null).length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant="drawer"
      title="Trip Fare & Summary"
      subtitle="Live itemized breakdown of your current itinerary"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
              <TbFlag className="w-3.5 h-3.5 text-primary" />
              Citizenship
            </div>
            <div className="mt-1 text-sm font-semibold text-text">
              {citizenship?.name || 'Not selected'}
            </div>
          </div>

          <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
              <TbMapPin className="w-3.5 h-3.5 text-accent" />
              Destination
            </div>
            <div className="mt-1 text-sm font-semibold text-text">
              {destination?.name || 'Not selected'}
            </div>
          </div>

          <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
              <TbCalendar className="w-3.5 h-3.5 text-primary" />
              Departure
            </div>
            <div className="mt-1 text-sm font-semibold text-text">
              {startDate ? formatDate(startDate) : 'Not set'}
            </div>
            <div className="text-xs text-text-muted mt-0.5 tabular-nums">
              {numberOfDays} {numberOfDays === 1 ? 'day' : 'days'}
            </div>
          </div>

          <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
              <TbToolsKitchen2 className="w-3.5 h-3.5 text-accent" />
              Board Class
            </div>
            <div className="mt-1 text-sm font-semibold text-text">
              {boardType?.name || 'Not selected'}
            </div>
            {boardType && (
              <div className="text-xs font-mono text-text-muted mt-0.5">
                {boardType.code}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
              Daily Breakdown ({configuredHotels}/{dailySelections.length} hotels)
            </h3>
          </div>

          {dailySelections.length === 0 ? (
            <div className="p-6 text-center rounded-[var(--radius-md)] border border-dashed border-border text-sm text-text-muted">
              Select a departure date in Step 1 to generate your daily itinerary.
            </div>
          ) : (
            <div className="space-y-2.5">
              {dailySelections.map((day, i) => (
                <div
                  key={day.date}
                  className="p-3 rounded-[var(--radius-sm)] border border-border bg-surface flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-surface-2 text-text">
                        D{String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs text-text-muted truncate">
                        {formatDate(day.date)}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-text truncate">
                      {day.hotel ? day.hotel.name : 'No hotel selected'}
                    </div>
                    {(day.lunch || day.dinner) && (
                      <div className="mt-1 text-xs text-text-muted space-y-0.5">
                        {day.lunch && <div>Lunch: {day.lunch.name}</div>}
                        {day.dinner && <div>Dinner: {day.dinner.name}</div>}
                      </div>
                    )}
                  </div>
                  <div className="font-mono text-sm font-semibold text-text tabular-nums shrink-0">
                    {formatPrice(getDayPrice(i))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-border space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-text-muted">Estimated Total</span>
            <AnimatedPrice
              value={totalPrice}
              className="text-2xl font-bold text-primary"
            />
          </div>

          {citizenship && destination && startDate && boardType && (
            <Button
              variant="primary"
              className="w-full"
              rightIcon={<TbArrowRight className="w-4 h-4" />}
              onClick={() => {
                setCurrentStep(2);
                onClose();
              }}
            >
              Go to Daily Itinerary
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

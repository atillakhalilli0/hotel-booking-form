import React from 'react';
import { useBooking } from '../context/BookingContext';
import { formatDate, formatPrice } from '../utils/calculations';
import { CornerMarks, Perforation, StampBadge, IconPrint, IconSparkle, IconArrowLeft } from './TicketUI';

const Step3_Summary: React.FC = () => {
  const {
    citizenship, startDate, numberOfDays, destination, boardType,
    dailySelections, setCurrentStep, getTotalPrice, getDayPrice, resetBooking,
  } = useBooking();

  if (!citizenship || !destination || !boardType) return null;

  const totalPrice = getTotalPrice();
  const endDate = dailySelections[dailySelections.length - 1]?.date;
  const handleNewBooking = () => { resetBooking(); setCurrentStep(1); };
  const handlePrint = () => window.print();

  return (
    <div className="rounded-2xl shadow-lg overflow-hidden print:shadow-none" style={{ border: '2px solid var(--ink)' }}>
      {/* Boarding-pass header */}
      <div className="relative px-6 sm:px-10 py-8" style={{ backgroundColor: 'var(--ink)' }}>
        <CornerMarks color="var(--brass)" />
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--brass)' }}>Boarding Pass · Ticket #{String(citizenship.id).padStart(3, '0')}{String(destination.id).padStart(3, '0')}</p>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
          <div>
            <div className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--brass)' }}>From</div>
            <div className="font-display text-xl sm:text-2xl" style={{ color: 'var(--parchment)' }}>{citizenship.name}</div>
          </div>
          <div className="font-display italic text-2xl pb-1" style={{ color: 'var(--brass)' }}>→</div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--brass)' }}>Destination</div>
            <div className="font-display text-2xl sm:text-3xl" style={{ color: 'var(--parchment)' }}>{destination.name}</div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-10" style={{ backgroundColor: 'var(--paper)' }}>
        <section className="mb-8">
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: 'var(--brass)' }}>Travel Dates</div>
              <div className="font-semibold" style={{ color: 'var(--ink)' }}>{formatDate(startDate)} – {formatDate(endDate)}</div>
              <div className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>{numberOfDays} {numberOfDays === 1 ? 'day' : 'days'}</div>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: 'var(--brass)' }}>Board Class</div>
              <div className="font-semibold" style={{ color: 'var(--ink)' }}>{boardType.name}</div>
              <div className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
                {boardType.code === 'FB' && 'Breakfast, lunch & dinner'}
                {boardType.code === 'HB' && 'Breakfast & one meal'}
                {boardType.code === 'NB' && 'No meals included'}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: 'var(--brass)' }}>Passenger</div>
              <div className="font-semibold" style={{ color: 'var(--ink)' }}>{citizenship.name} citizen</div>
            </div>
          </div>
        </section>

        <Perforation notchColor="var(--paper)" className="my-8" />

        <section className="mb-8">
          <h3 className="font-display text-xl mb-4" style={{ color: 'var(--ink)' }}>Daily Itinerary</h3>
          <div className="space-y-4">
            {dailySelections.map((day, index) => (
              <div key={day.date} className="p-5 rounded-lg border-2" style={{ borderColor: 'rgba(173,144,70,0.4)' }}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded font-mono text-xs font-semibold" style={{ backgroundColor: 'var(--ink)', color: 'var(--parchment)' }}>
                      DAY {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="text-xs mt-1.5" style={{ color: 'var(--muted)' }}>{formatDate(day.date)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--brass)' }}>Day Total</div>
                    <div className="font-mono text-lg font-semibold" style={{ color: 'var(--coral)' }}>{formatPrice(getDayPrice(index))}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: 'rgba(173,144,70,0.25)' }}>
                    <div>
                      <div className="text-xs" style={{ color: 'var(--muted)' }}>Hotel</div>
                      <div className="font-medium" style={{ color: 'var(--ink)' }}>{day.hotel?.name || 'No hotel selected'}</div>
                    </div>
                    {day.hotel && <div className="font-mono text-sm" style={{ color: 'var(--ink-soft)' }}>{formatPrice(day.hotel.price)}</div>}
                  </div>
                  {day.lunch && (
                    <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: 'rgba(173,144,70,0.25)' }}>
                      <div>
                        <div className="text-xs" style={{ color: 'var(--muted)' }}>Lunch</div>
                        <div className="font-medium" style={{ color: 'var(--ink)' }}>{day.lunch.name}</div>
                      </div>
                      <div className="font-mono text-sm" style={{ color: 'var(--ink-soft)' }}>{formatPrice(day.lunch.price)}</div>
                    </div>
                  )}
                  {day.dinner && (
                    <div className="flex justify-between items-center py-2">
                      <div>
                        <div className="text-xs" style={{ color: 'var(--muted)' }}>Dinner</div>
                        <div className="font-medium" style={{ color: 'var(--ink)' }}>{day.dinner.name}</div>
                      </div>
                      <div className="font-mono text-sm" style={{ color: 'var(--ink-soft)' }}>{formatPrice(day.dinner.price)}</div>
                    </div>
                  )}
                  {!day.lunch && !day.dinner && boardType.code !== 'NB' && (
                    <div className="text-sm italic" style={{ color: 'var(--muted)' }}>No meals selected</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Perforation notchColor="var(--paper)" className="my-8" />

        <section className="mb-8">
          <div className="relative rounded-xl p-8 overflow-hidden" style={{ backgroundColor: 'var(--ink)' }}>
            <div className="flex flex-wrap justify-between items-center gap-6">
              <div>
                <div className="font-mono text-[11px] tracking-[0.25em] uppercase mb-2" style={{ color: 'var(--brass)' }}>Total Fare</div>
                <div className="font-display text-4xl sm:text-5xl" style={{ color: 'var(--parchment)' }}>{formatPrice(totalPrice)}</div>
                <div className="text-sm mt-2" style={{ color: 'var(--brass)' }}>
                  {numberOfDays} {numberOfDays === 1 ? 'day' : 'days'} in {destination.name}
                </div>
              </div>
              <StampBadge text="CONFIRMED" color="var(--pine)" className="bg-[color:var(--parchment)]" />
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3 print:hidden">
          <button
            onClick={() => setCurrentStep(2)}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border-2 transition-all"
            style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
          >
            <IconArrowLeft /> Edit Itinerary
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border-2 transition-all"
            style={{ borderColor: 'var(--brass)', color: 'var(--brass)' }}
          >
            <IconPrint /> Print Ticket
          </button>
          <button
            onClick={handleNewBooking}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-sm transition-all hover:opacity-90"
            style={{ backgroundColor: 'var(--coral)', color: 'var(--paper)' }}
          >
            <IconSparkle /> Book Another Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3_Summary;
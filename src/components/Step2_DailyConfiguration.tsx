import React from 'react';
import { useBooking } from '../context/BookingContext';
import { hotels, meals } from '../data/mockData';
import MealSelector from './MealSelector';
import { formatDate, formatPrice } from '../utils/calculations';
import { IconBed, IconChevron, IconArrowLeft } from './TicketUI';

const Step2_DailyConfiguration: React.FC = () => {
  const { destination, boardType, dailySelections, updateDaySelection, setCurrentStep, getDayPrice } = useBooking();

  if (!destination || !boardType) return null;

  const availableHotels = hotels[destination.name] || [];
  const availableMeals = meals[destination.name] || { lunch: [], dinner: [] };
  const canSelectLunch = boardType.code === 'FB' || boardType.code === 'HB';
  const canSelectDinner = boardType.code === 'FB' || boardType.code === 'HB';
  const isHalfBoard = boardType.code === 'HB';

  const handleMealSelection = (dayIndex: number, mealType: 'lunch' | 'dinner', meal: any) => {
    if (isHalfBoard) {
      updateDaySelection(dayIndex, mealType === 'lunch' ? { lunch: meal, dinner: null } : { lunch: null, dinner: meal });
    } else {
      updateDaySelection(dayIndex, { [mealType]: meal });
    }
  };

  const hasAllRequiredSelections = dailySelections.every((day) => day.hotel !== null);

  const HotelSelect: React.FC<{ dayIndex: number; hotel: any }> = ({ dayIndex, hotel }) => (
    <div className="relative">
      <IconBed className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--brass)' }} />
      <select
        value={hotel?.id || ''}
        onChange={(e) => {
          const h = availableHotels.find((x) => x.id === parseInt(e.target.value)) || null;
          updateDaySelection(dayIndex, { hotel: h });
        }}
        className="w-full appearance-none pl-9 pr-8 py-2.5 rounded-lg border-2 font-body text-sm focus:outline-none transition-colors"
        style={{ borderColor: 'var(--ink)', color: 'var(--ink)', backgroundColor: 'var(--paper)' }}
      >
        <option value="">Select hotel</option>
        {availableHotels.map((h) => <option key={h.id} value={h.id}>{h.name} — ${h.price}</option>)}
      </select>
      <IconChevron className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--brass)' }} />
    </div>
  );

  return (
    <div className="relative rounded-2xl shadow-sm p-4 sm:p-10" style={{ backgroundColor: 'var(--paper)', border: '2px solid var(--ink)' }}>
      <div className="mb-6">
        <p className="font-mono text-[11px] tracking-[0.25em] uppercase mb-2" style={{ color: 'var(--brass)' }}>Itinerary · Part Two</p>
        <h2 className="font-display text-2xl sm:text-4xl" style={{ color: 'var(--ink)' }}>Daily Itinerary</h2>
        <p className="mt-2" style={{ color: 'var(--muted)' }}>Choose a hotel and meals for each day of the trip.</p>
      </div>

      <div className="mb-6 p-4 rounded-lg border-2" style={{ borderColor: 'var(--brass)', backgroundColor: 'rgba(173,144,70,0.08)' }}>
        <p className="font-mono text-[11px] tracking-[0.15em] uppercase mb-1" style={{ color: 'var(--brass)' }}>Board class: {boardType.name}</p>
        <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
          {boardType.code === 'FB' && 'Both lunch and dinner are included each day.'}
          {boardType.code === 'HB' && 'Choose either lunch or dinner for each day.'}
          {boardType.code === 'NB' && 'No meal selections are available for this board type.'}
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2" style={{ borderColor: 'var(--ink)' }}>
              {['Day', 'Hotel', 'Lunch', 'Dinner', ''].map((h, i) => (
                <th key={h + i} className={`py-3 px-4 font-mono text-[11px] tracking-[0.18em] uppercase ${i === 4 ? 'text-right' : 'text-left'}`} style={{ color: 'var(--brass)' }}>
                  {h || 'Day Total'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dailySelections.map((day, index) => (
              <tr key={day.date} className="border-b" style={{ borderColor: 'rgba(173,144,70,0.3)' }}>
                <td className="py-4 px-4">
                  <span
                    className="inline-block px-2.5 py-1 rounded font-mono text-xs font-semibold"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--parchment)', transform: `rotate(${index % 2 === 0 ? '-1.5deg' : '1.5deg'})` }}
                  >
                    DAY {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="text-xs mt-1.5" style={{ color: 'var(--muted)' }}>{formatDate(day.date)}</div>
                </td>
                <td className="py-4 px-4"><HotelSelect dayIndex={index} hotel={day.hotel} /></td>
                <td className="py-4 px-4">
                  <MealSelector label="Lunch" meals={availableMeals.lunch} selectedMeal={day.lunch}
                    onSelect={(meal) => handleMealSelection(index, 'lunch', meal)}
                    disabled={!canSelectLunch || (isHalfBoard && !!day.dinner)} />
                </td>
                <td className="py-4 px-4">
                  <MealSelector label="Dinner" meals={availableMeals.dinner} selectedMeal={day.dinner}
                    onSelect={(meal) => handleMealSelection(index, 'dinner', meal)}
                    disabled={!canSelectDinner || (isHalfBoard && !!day.lunch)} />
                </td>
                <td className="py-4 px-4 text-right font-mono font-semibold" style={{ color: 'var(--coral)' }}>
                  {formatPrice(getDayPrice(index))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-4">
        {dailySelections.map((day, index) => (
          <div key={day.date} className="p-4 rounded-xl border-2 space-y-4" style={{ borderColor: 'var(--ink)' }}>
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded font-mono text-xs font-semibold" style={{ backgroundColor: 'var(--ink)', color: 'var(--parchment)' }}>
                  DAY {String(index + 1).padStart(2, '0')}
                </span>
                <div className="text-xs mt-1.5" style={{ color: 'var(--muted)' }}>{formatDate(day.date)}</div>
              </div>
              <div className="font-mono font-semibold" style={{ color: 'var(--coral)' }}>{formatPrice(getDayPrice(index))}</div>
            </div>
            <div>
              <label className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: 'var(--brass)' }}>Hotel</label>
              <div className="mt-1.5"><HotelSelect dayIndex={index} hotel={day.hotel} /></div>
            </div>
            <MealSelector label="Lunch" meals={availableMeals.lunch} selectedMeal={day.lunch}
              onSelect={(meal) => handleMealSelection(index, 'lunch', meal)}
              disabled={!canSelectLunch || (isHalfBoard && !!day.dinner)} />
            <MealSelector label="Dinner" meals={availableMeals.dinner} selectedMeal={day.dinner}
              onSelect={(meal) => handleMealSelection(index, 'dinner', meal)}
              disabled={!canSelectDinner || (isHalfBoard && !!day.lunch)} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col-reverse md:flex-row gap-3 md:justify-between md:items-center">
        <button
          onClick={() => setCurrentStep(1)}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold border-2 transition-all"
          style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
        >
          <IconArrowLeft /> Back
        </button>
        <div>
          <button
            onClick={() => setCurrentStep(3)}
            disabled={!hasAllRequiredSelections}
            className="w-full md:w-auto px-8 py-3 font-semibold rounded-lg shadow-sm transition-all"
            style={hasAllRequiredSelections
              ? { backgroundColor: 'var(--coral)', color: 'var(--paper)' }
              : { backgroundColor: 'rgba(107,100,89,0.2)', color: 'var(--muted)', cursor: 'not-allowed' }}
          >
            Continue to Ticket →
          </button>
          {!hasAllRequiredSelections && (
            <p className="mt-2 text-sm text-right md:text-right" style={{ color: 'var(--coral)' }}>Select a hotel for every day to continue</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step2_DailyConfiguration;
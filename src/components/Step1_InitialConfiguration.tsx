import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { countries, boardTypes } from '../data/mockData';
import { CornerMarks, IconUtensils, IconMoon, IconChevron } from './TicketUI';

const boardIcon = (code: string) => {
  if (code === 'FB') return <IconUtensils className="w-6 h-6" />;
  if (code === 'HB') return <IconUtensils className="w-6 h-6" half />;
  return <IconMoon className="w-6 h-6" />;
};

const fieldLabel = 'block font-mono text-[11px] tracking-[0.18em] uppercase mb-2';
const underline =
  'w-full bg-transparent border-0 border-b-2 pb-2.5 pt-1 font-body text-base sm:text-lg focus:outline-none transition-colors appearance-none';

const Step1_InitialConfiguration: React.FC = () => {
  const {
    citizenship, startDate, numberOfDays, destination, boardType,
    updateCitizenship, updateStartDate, updateNumberOfDays, updateDestination, updateBoardType,
    setCurrentStep,
  } = useBooking();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!citizenship) newErrors.citizenship = 'Please select your citizenship';
    if (!startDate) newErrors.startDate = 'Please select a start date';
    if (numberOfDays < 1) newErrors.numberOfDays = 'Number of days must be at least 1';
    if (!destination) newErrors.destination = 'Please select a destination';
    if (!boardType) newErrors.boardType = 'Please select a board type';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => { if (validateForm()) setCurrentStep(2); };
  const today = new Date().toISOString().split('T')[0];

  const borderColor = (key: string) => (errors[key] ? 'var(--coral)' : 'var(--ink)');

  return (
    <div className="relative rounded-2xl shadow-sm p-6 sm:p-10" style={{ backgroundColor: 'var(--paper)', border: '2px solid var(--ink)' }}>
      <CornerMarks />

      <div className="mb-9">
        <p className="font-mono text-[11px] tracking-[0.25em] uppercase mb-2" style={{ color: 'var(--brass)' }}>Declaration · Part One</p>
        <h2 className="font-display text-3xl sm:text-4xl" style={{ color: 'var(--ink)' }}>Traveler Details</h2>
        <p className="mt-2" style={{ color: 'var(--muted)' }}>Tell us who's traveling and where you're headed.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
        <div>
          <label className={fieldLabel} style={{ color: 'var(--brass)' }}>Citizenship</label>
          <div className="relative">
            <select
              value={citizenship?.id || ''}
              onChange={(e) => {
                const country = countries.find(c => c.id === parseInt(e.target.value)) || null;
                updateCitizenship(country);
                setErrors(prev => ({ ...prev, citizenship: '' }));
              }}
              className={underline}
              style={{ borderColor: borderColor('citizenship'), color: 'var(--ink)' }}
            >
              <option value="">Select your country</option>
              {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <IconChevron className="absolute right-0 bottom-3 w-4 h-4 pointer-events-none" />
          </div>
          {errors.citizenship && <p className="mt-2 text-sm" style={{ color: 'var(--coral)' }}>{errors.citizenship}</p>}
        </div>

        <div>
          <label className={fieldLabel} style={{ color: 'var(--brass)' }}>Destination</label>
          <div className="relative">
            <select
              value={destination?.id || ''}
              onChange={(e) => {
                const country = countries.find(c => c.id === parseInt(e.target.value)) || null;
                updateDestination(country);
                setErrors(prev => ({ ...prev, destination: '' }));
              }}
              className={underline}
              style={{ borderColor: borderColor('destination'), color: 'var(--ink)' }}
            >
              <option value="">Select destination</option>
              {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <IconChevron className="absolute right-0 bottom-3 w-4 h-4 pointer-events-none" />
          </div>
          {errors.destination && <p className="mt-2 text-sm" style={{ color: 'var(--coral)' }}>{errors.destination}</p>}
        </div>

        <div>
          <label className={fieldLabel} style={{ color: 'var(--brass)' }}>Departure Date</label>
          <input
            type="date"
            min={today}
            value={startDate}
            onChange={(e) => { updateStartDate(e.target.value); setErrors(prev => ({ ...prev, startDate: '' })); }}
            className={underline}
            style={{ borderColor: borderColor('startDate'), color: 'var(--ink)' }}
          />
          {errors.startDate && <p className="mt-2 text-sm" style={{ color: 'var(--coral)' }}>{errors.startDate}</p>}
        </div>

        <div>
          <label className={fieldLabel} style={{ color: 'var(--brass)' }}>Length of Stay (days)</label>
          <input
            type="number"
            min="1"
            max="30"
            value={numberOfDays}
            onChange={(e) => { updateNumberOfDays(parseInt(e.target.value) || 1); setErrors(prev => ({ ...prev, numberOfDays: '' })); }}
            className={underline}
            style={{ borderColor: borderColor('numberOfDays'), color: 'var(--ink)' }}
          />
          {errors.numberOfDays && <p className="mt-2 text-sm" style={{ color: 'var(--coral)' }}>{errors.numberOfDays}</p>}
        </div>
      </div>

      <div className="mt-10">
        <label className={fieldLabel} style={{ color: 'var(--brass)' }}>Board Type</label>
        <div className="grid sm:grid-cols-3 gap-4">
          {boardTypes.map(bt => {
            const selected = boardType?.code === bt.code;
            return (
              <label
                key={bt.code}
                className="relative flex flex-col gap-3 p-5 rounded-xl border-2 cursor-pointer transition-all"
                style={{
                  borderColor: selected ? 'var(--coral)' : 'var(--ink)',
                  backgroundColor: selected ? 'rgba(225,97,61,0.06)' : 'transparent',
                  opacity: selected ? 1 : 0.85,
                }}
              >
                <input
                  type="radio"
                  name="boardType"
                  checked={selected}
                  onChange={() => { updateBoardType(bt); setErrors(prev => ({ ...prev, boardType: '' })); }}
                  className="sr-only"
                />
                <div style={{ color: selected ? 'var(--coral)' : 'var(--brass)' }}>{boardIcon(bt.code)}</div>
                <div>
                  <div className="font-display text-lg" style={{ color: 'var(--ink)' }}>{bt.name}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                    {bt.code === 'FB' && 'Breakfast, lunch & dinner'}
                    {bt.code === 'HB' && 'Breakfast & one main meal'}
                    {bt.code === 'NB' && 'No meals included'}
                  </div>
                </div>
                {selected && (
                  <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--coral)' }} />
                )}
              </label>
            );
          })}
        </div>
        {errors.boardType && <p className="mt-3 text-sm" style={{ color: 'var(--coral)' }}>{errors.boardType}</p>}
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={handleContinue}
          className="px-8 py-3.5 rounded-lg font-semibold shadow-sm transition-all hover:opacity-90"
          style={{ backgroundColor: 'var(--coral)', color: 'var(--paper)' }}
        >
          Continue to Itinerary →
        </button>
      </div>
    </div>
  );
};

export default Step1_InitialConfiguration;
import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import { countries, boardTypes } from '../data/mockData';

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
    if (!startDate) newErrors.startDate = 'Please select a start date';
    if (numberOfDays < 1) newErrors.numberOfDays = 'Number of days must be at least 1';
    if (!destination) newErrors.destination = 'Please select a destination';
    if (!boardType) newErrors.boardType = 'Please select a board type';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setCurrentStep(2);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Plan Your Journey</h2>
          <p className="text-slate-600">Let's start with the basics of your trip</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Citizenship <span className="text-red-500">*</span>
            </label>
            <select
              value={citizenship?.id || ''}
              onChange={(e) => {
                const country = countries.find(c => c.id === parseInt(e.target.value)) || null;
                updateCitizenship(country);
                setErrors(prev => ({ ...prev, citizenship: '' }));
              }}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-all
                ${errors.citizenship 
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
                  : 'border-slate-300 hover:border-amber-400 focus:border-amber-500 focus:ring-amber-200'
                }
                focus:ring-2 outline-none bg-white
              `}
            >
              <option value="">Select your country</option>
              {countries.map(country => (
                <option key={country.id} value={country.id}>{country.name}</option>
              ))}
            </select>
            {errors.citizenship && (
              <p className="mt-1.5 text-sm text-red-600">{errors.citizenship}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => {
                  updateStartDate(e.target.value);
                  setErrors(prev => ({ ...prev, startDate: '' }));
                }}
                className={`
                  w-full px-4 py-3 rounded-lg border-2 transition-all
                  ${errors.startDate 
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
                    : 'border-slate-300 hover:border-amber-400 focus:border-amber-500 focus:ring-amber-200'
                  }
                  focus:ring-2 outline-none bg-white
                `}
              />
              {errors.startDate && (
                <p className="mt-1.5 text-sm text-red-600">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Number of Days <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={numberOfDays}
                onChange={(e) => {
                  updateNumberOfDays(parseInt(e.target.value) || 1);
                  setErrors(prev => ({ ...prev, numberOfDays: '' }));
                }}
                className={`
                  w-full px-4 py-3 rounded-lg border-2 transition-all
                  ${errors.numberOfDays 
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
                    : 'border-slate-300 hover:border-amber-400 focus:border-amber-500 focus:ring-amber-200'
                  }
                  focus:ring-2 outline-none bg-white
                `}
              />
              {errors.numberOfDays && (
                <p className="mt-1.5 text-sm text-red-600">{errors.numberOfDays}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Destination <span className="text-red-500">*</span>
            </label>
            <select
              value={destination?.id || ''}
              onChange={(e) => {
                const country = countries.find(c => c.id === parseInt(e.target.value)) || null;
                updateDestination(country);
                setErrors(prev => ({ ...prev, destination: '' }));
              }}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-all
                ${errors.destination 
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
                  : 'border-slate-300 hover:border-amber-400 focus:border-amber-500 focus:ring-amber-200'
                }
                focus:ring-2 outline-none bg-white
              `}
            >
              <option value="">Select destination</option>
              {countries.map(country => (
                <option key={country.id} value={country.id}>{country.name}</option>
              ))}
            </select>
            {errors.destination && (
              <p className="mt-1.5 text-sm text-red-600">{errors.destination}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Board Type <span className="text-red-500">*</span>
            </label>
            <div className="grid md:grid-cols-3 gap-4">
              {boardTypes.map(bt => (
                <label
                  key={bt.code}
                  className={`
                    relative flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all
                    ${boardType?.code === bt.code
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-slate-300 hover:border-amber-400 bg-white'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="boardType"
                    checked={boardType?.code === bt.code}
                    onChange={() => {
                      updateBoardType(bt);
                      setErrors(prev => ({ ...prev, boardType: '' }));
                    }}
                    className="w-4 h-4 text-amber-600 border-slate-300 focus:ring-amber-500"
                  />
                  <div>
                    <div className="font-semibold text-slate-800">{bt.name}</div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {bt.code === 'FB' && 'Breakfast, Lunch & Dinner'}
                      {bt.code === 'HB' && 'Breakfast & One Meal'}
                      {bt.code === 'NB' && 'No Meals Included'}
                    </div>
                  </div>
                </label>
              ))}
            </div>
            {errors.boardType && (
              <p className="mt-2 text-sm text-red-600">{errors.boardType}</p>
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleContinue}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Continue to Daily Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step1_InitialConfiguration;
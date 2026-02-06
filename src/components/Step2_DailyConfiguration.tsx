import React from 'react';
import { useBooking } from '../context/BookingContext';
import { hotels, meals } from '../data/mockData';
import MealSelector from './MealSelector';
import { formatDate, formatPrice } from '../utils/calculations';

const Step2_DailyConfiguration: React.FC = () => {
  const {
    destination,
    boardType,
    dailySelections,
    updateDaySelection,
    setCurrentStep,
    getDayPrice,
  } = useBooking();

  if (!destination || !boardType) return null;

  const availableHotels = hotels[destination.name] || [];
  const availableMeals = meals[destination.name] || { lunch: [], dinner: [] };

  const canSelectLunch = boardType.code === 'FB' || boardType.code === 'HB';
  const canSelectDinner = boardType.code === 'FB' || boardType.code === 'HB';
  const isHalfBoard = boardType.code === 'HB';

  const handleMealSelection = (
    dayIndex: number,
    mealType: 'lunch' | 'dinner',
    meal: any
  ) => {
    if (isHalfBoard) {
      if (mealType === 'lunch') {
        updateDaySelection(dayIndex, { lunch: meal, dinner: null });
      } else {
        updateDaySelection(dayIndex, { lunch: null, dinner: meal });
      }
    } else {
      updateDaySelection(dayIndex, { [mealType]: meal });
    }
  };

  const hasAllRequiredSelections = dailySelections.every(
    (day) => day.hotel !== null
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-800 mb-2">
            Daily Configuration
          </h2>
          <p className="text-slate-600">
            Choose your hotel and meals for each day
          </p>
        </div>

        {/* Board Type Info */}
        <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-blue-600 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <p className="font-semibold text-blue-900 mb-1">
                Board Type: {boardType.name}
              </p>
              <p className="text-sm text-blue-800">
                {boardType.code === 'FB' &&
                  'You can select both lunch and dinner for each day'}
                {boardType.code === 'HB' &&
                  'You can select either lunch OR dinner for each day'}
                {boardType.code === 'NB' &&
                  'No meal selections available with this board type'}
              </p>
            </div>
          </div>
        </div>

        {/* ---------------- Desktop Table ---------------- */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-4 px-4">Day</th>
                <th className="text-left py-4 px-4">Hotel</th>
                <th className="text-left py-4 px-4">Lunch</th>
                <th className="text-left py-4 px-4">Dinner</th>
                <th className="text-right py-4 px-4">Day Total</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {dailySelections.map((day, index) => (
                <tr key={day.date} className="hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="font-medium">Day {index + 1}</div>
                    <div className="text-sm text-slate-600">
                      {formatDate(day.date)}
                    </div>
                  </td>

                  {/* Hotel */}
                  <td className="py-4 px-4">
                    <select
                      value={day.hotel?.id || ''}
                      onChange={(e) => {
                        const hotel =
                          availableHotels.find(
                            (h) => h.id === parseInt(e.target.value)
                          ) || null;
                        updateDaySelection(index, { hotel });
                      }}
                      className="w-full px-3 py-2.5 rounded-lg border-2 border-slate-300"
                    >
                      <option value="">Select Hotel</option>
                      {availableHotels.map((hotel) => (
                        <option key={hotel.id} value={hotel.id}>
                          {hotel.name} - ${hotel.price}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="py-4 px-4">
                    <MealSelector
                      label="Lunch"
                      meals={availableMeals.lunch}
                      selectedMeal={day.lunch}
                      onSelect={(meal) =>
                        handleMealSelection(index, 'lunch', meal)
                      }
                      disabled={
                        !canSelectLunch || (isHalfBoard && !!day.dinner)
                      }
                    />
                  </td>

                  <td className="py-4 px-4">
                    <MealSelector
                      label="Dinner"
                      meals={availableMeals.dinner}
                      selectedMeal={day.dinner}
                      onSelect={(meal) =>
                        handleMealSelection(index, 'dinner', meal)
                      }
                      disabled={
                        !canSelectDinner || (isHalfBoard && !!day.lunch)
                      }
                    />
                  </td>

                  <td className="py-4 px-4 text-right font-bold text-amber-600">
                    {formatPrice(getDayPrice(index))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ---------------- Mobile Cards ---------------- */}
        <div className="md:hidden space-y-6">
          {dailySelections.map((day, index) => (
            <div
              key={day.date}
              className="p-4 border rounded-xl shadow-sm bg-white space-y-4"
            >
              <div>
                <div className="font-semibold text-lg">
                  Day {index + 1}
                </div>
                <div className="text-sm text-slate-500">
                  {formatDate(day.date)}
                </div>
              </div>

              {/* Hotel */}
              <div>
                <label className="text-sm font-medium">Hotel</label>
                <select
                  value={day.hotel?.id || ''}
                  onChange={(e) => {
                    const hotel =
                      availableHotels.find(
                        (h) => h.id === parseInt(e.target.value)
                      ) || null;
                    updateDaySelection(index, { hotel });
                  }}
                  className="w-full mt-1 px-3 py-3 rounded-lg border-2 border-slate-300"
                >
                  <option value="">Select Hotel</option>
                  {availableHotels.map((hotel) => (
                    <option key={hotel.id} value={hotel.id}>
                      {hotel.name} - ${hotel.price}
                    </option>
                  ))}
                </select>
              </div>

              <MealSelector
                label="Lunch"
                meals={availableMeals.lunch}
                selectedMeal={day.lunch}
                onSelect={(meal) =>
                  handleMealSelection(index, 'lunch', meal)
                }
                disabled={!canSelectLunch || (isHalfBoard && !!day.dinner)}
              />

              <MealSelector
                label="Dinner"
                meals={availableMeals.dinner}
                selectedMeal={day.dinner}
                onSelect={(meal) =>
                  handleMealSelection(index, 'dinner', meal)
                }
                disabled={!canSelectDinner || (isHalfBoard && !!day.lunch)}
              />

              <div className="text-right font-bold text-amber-600">
                {formatPrice(getDayPrice(index))}
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col md:flex-row gap-3 md:justify-between">
          <button
            onClick={() => setCurrentStep(1)}
            className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg"
          >
            ← Back
          </button>

          <button
            onClick={() => setCurrentStep(3)}
            disabled={!hasAllRequiredSelections}
            className={`px-8 py-3 font-semibold rounded-lg shadow-md ${
              hasAllRequiredSelections
                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            Continue to Summary
          </button>
        </div>

        {!hasAllRequiredSelections && (
          <p className="mt-4 text-sm text-red-600 text-right">
            Please select a hotel for all days to continue
          </p>
        )}
      </div>
    </div>
  );
};

export default Step2_DailyConfiguration;

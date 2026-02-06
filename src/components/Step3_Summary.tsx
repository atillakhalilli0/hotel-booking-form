import React from 'react';
import { useBooking } from '../context/BookingContext';
import { formatDate, formatPrice } from '../utils/calculations';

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

  if (!citizenship || !destination || !boardType) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const endDate = dailySelections[dailySelections.length - 1]?.date;

  const handleNewBooking = () => {
    resetBooking();
    setCurrentStep(1);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-8 print:shadow-none print:border-0">
        <div className="mb-8 pb-6 border-b-2 border-slate-200">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Booking Summary</h2>
          <p className="text-slate-600">Review your trip details</p>
        </div>

        <section className="mb-8">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Trip Configuration</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="text-sm font-semibold text-slate-600 mb-1">Citizenship</div>
              <div className="text-lg font-bold text-slate-800">{citizenship.name}</div>
            </div>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="text-sm font-semibold text-slate-600 mb-1">Destination</div>
              <div className="text-lg font-bold text-slate-800">{destination.name}</div>
            </div>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="text-sm font-semibold text-slate-600 mb-1">Travel Dates</div>
              <div className="text-lg font-bold text-slate-800">
                {formatDate(startDate)} - {formatDate(endDate)}
              </div>
              <div className="text-sm text-slate-600 mt-1">{numberOfDays} {numberOfDays === 1 ? 'day' : 'days'}</div>
            </div>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="text-sm font-semibold text-slate-600 mb-1">Board Type</div>
              <div className="text-lg font-bold text-slate-800">{boardType.name}</div>
              <div className="text-sm text-slate-600 mt-1">
                {boardType.code === 'FB' && 'Breakfast, Lunch & Dinner'}
                {boardType.code === 'HB' && 'Breakfast & One Meal'}
                {boardType.code === 'NB' && 'No Meals Included'}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Daily Breakdown</h3>
          <div className="space-y-4">
            {dailySelections.map((day, index) => (
              <div 
                key={day.date} 
                className="bg-linear-to-r from-slate-50 to-white p-5 rounded-lg border-2 border-slate-200"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="font-bold text-slate-800">Day {index + 1}</div>
                    <div className="text-sm text-slate-600">{formatDate(day.date)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">Day Total</div>
                    <div className="text-xl font-bold text-amber-600">
                      {formatPrice(getDayPrice(index))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <div>
                      <div className="text-sm text-slate-600">Hotel</div>
                      <div className="font-semibold text-slate-800">
                        {day.hotel?.name || 'No hotel selected'}
                      </div>
                    </div>
                    {day.hotel && (
                      <div className="font-semibold text-slate-700">
                        {formatPrice(day.hotel.price)}
                      </div>
                    )}
                  </div>

                  {day.lunch && (
                    <div className="flex justify-between items-center py-2 border-b border-slate-200">
                      <div>
                        <div className="text-sm text-slate-600">Lunch</div>
                        <div className="font-semibold text-slate-800">{day.lunch.name}</div>
                      </div>
                      <div className="font-semibold text-slate-700">
                        {formatPrice(day.lunch.price)}
                      </div>
                    </div>
                  )}

                  {day.dinner && (
                    <div className="flex justify-between items-center py-2">
                      <div>
                        <div className="text-sm text-slate-600">Dinner</div>
                        <div className="font-semibold text-slate-800">{day.dinner.name}</div>
                      </div>
                      <div className="font-semibold text-slate-700">
                        {formatPrice(day.dinner.price)}
                      </div>
                    </div>
                  )}

                  {!day.lunch && !day.dinner && boardType.code !== 'NB' && (
                    <div className="text-sm text-slate-500 italic">No meals selected</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="bg-linear-to-br from-amber-500 to-amber-600 text-white p-8 rounded-xl shadow-xl">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-amber-100 mb-2">Grand Total</div>
                <div className="text-4xl font-bold">{formatPrice(totalPrice)}</div>
                <div className="text-sm text-amber-100 mt-2">
                  For {numberOfDays} {numberOfDays === 1 ? 'day' : 'days'} in {destination.name}
                </div>
              </div>
              <div className="hidden md:block">
                <svg className="w-24 h-24 text-amber-400 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-4 print:hidden">
          <button
            onClick={() => setCurrentStep(2)}
            className="flex-1 px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg transition-all"
          >
            ← Edit Configuration
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all"
          >
            🖨️ Print Summary
          </button>
          <button
            onClick={handleNewBooking}
            className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all"
          >
            ✨ New Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3_Summary;
import React, { createContext, useContext, useState, useCallback } from 'react';
import type {ReactNode} from 'react';
import type { BookingState, BookingContextType, Country, BoardType, DaySelection } from '../types';
import { generateDateRange, calculateTotalPrice, calculateDayPrice } from '../utils/calculations';

const initialState: BookingState = {
  citizenship: null,
  startDate: '',
  numberOfDays: 1,
  destination: null,
  boardType: null,
  dailySelections: [],
  currentStep: 1,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<BookingState>(initialState);

  const updateCitizenship = useCallback((country: Country | null) => {
    setState(prev => ({ ...prev, citizenship: country }));
  }, []);

  const updateStartDate = useCallback((date: string) => {
    setState(prev => {
      const dates = generateDateRange(date, prev.numberOfDays);
      const dailySelections = dates.map(d => ({
        date: d,
        hotel: null,
        lunch: null,
        dinner: null,
      }));
      return { ...prev, startDate: date, dailySelections };
    });
  }, []);

  const updateNumberOfDays = useCallback((days: number) => {
    setState(prev => {
      if (!prev.startDate) {
        return { ...prev, numberOfDays: days };
      }
      const dates = generateDateRange(prev.startDate, days);
      const dailySelections = dates.map((d, index) => {
        if (index < prev.dailySelections.length) {
          return { ...prev.dailySelections[index], date: d };
        }
        return {
          date: d,
          hotel: null,
          lunch: null,
          dinner: null,
        };
      });
      return { ...prev, numberOfDays: days, dailySelections };
    });
  }, []);

  const updateDestination = useCallback((country: Country | null) => {
    setState(prev => ({
      ...prev,
      destination: country,
      dailySelections: prev.dailySelections.map(day => ({
        ...day,
        hotel: null,
        lunch: null,
        dinner: null,
      })),
    }));
  }, []);

  const updateBoardType = useCallback((boardType: BoardType | null) => {
    setState(prev => ({
      ...prev,
      boardType,
      dailySelections: prev.dailySelections.map(day => ({
        ...day,
        lunch: null,
        dinner: null,
      })),
    }));
  }, []);

  const updateDaySelection = useCallback((dayIndex: number, selection: Partial<DaySelection>) => {
    setState(prev => {
      const newDailySelections = [...prev.dailySelections];
      newDailySelections[dayIndex] = {
        ...newDailySelections[dayIndex],
        ...selection,
      };
      return { ...prev, dailySelections: newDailySelections };
    });
  }, []);

  const setCurrentStep = useCallback((step: 1 | 2 | 3) => {
    setState(prev => ({ ...prev, currentStep: step }));
  }, []);

  const resetBooking = useCallback(() => {
    setState(initialState);
  }, []);

  const getTotalPrice = useCallback(() => {
    return calculateTotalPrice(state.dailySelections);
  }, [state.dailySelections]);

  const getDayPrice = useCallback((dayIndex: number) => {
    return calculateDayPrice(state.dailySelections[dayIndex]);
  }, [state.dailySelections]);

  const value: BookingContextType = {
    ...state,
    updateCitizenship,
    updateStartDate,
    updateNumberOfDays,
    updateDestination,
    updateBoardType,
    updateDaySelection,
    setCurrentStep,
    resetBooking,
    getTotalPrice,
    getDayPrice,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
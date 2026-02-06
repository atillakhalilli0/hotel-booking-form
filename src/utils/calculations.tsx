import type { DaySelection } from '../types';

export const calculateDayPrice = (day: DaySelection): number => {
  let total = 0;
  
  if (day.hotel) {
    total += day.hotel.price;
  }
  
  if (day.lunch) {
    total += day.lunch.price;
  }
  
  if (day.dinner) {
    total += day.dinner.price;
  }
  
  return total;
};

export const calculateTotalPrice = (dailySelections: DaySelection[]): number => {
  return dailySelections.reduce((total, day) => total + calculateDayPrice(day), 0);
};

export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

export const generateDateRange = (startDate: string, numberOfDays: number): string[] => {
  const dates: string[] = [];
  const start = new Date(startDate);
  
  for (let i = 0; i < numberOfDays; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    dates.push(currentDate.toISOString().split('T')[0]);
  }
  
  return dates;
};
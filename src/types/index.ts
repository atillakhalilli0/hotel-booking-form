export interface Country {
  id: number;
  name: string;
}

export interface Hotel {
  id: number;
  name: string;
  price: number;
}

export interface BoardType {
  code: 'FB' | 'HB' | 'NB';
  name: string;
}

export interface Meal {
  id: number;
  name: string;
  price: number;
}

export interface MealOptions {
  dinner: Meal[];
  lunch: Meal[];
}

export interface DaySelection {
  date: string;
  hotel: Hotel | null;
  lunch: Meal | null;
  dinner: Meal | null;
}

export interface BookingState {
  citizenship: Country | null;
  startDate: string;
  numberOfDays: number;
  destination: Country | null;
  boardType: BoardType | null;
  
  dailySelections: DaySelection[];
  
  currentStep: 1 | 2 | 3;
}

export interface BookingContextType extends BookingState {
  updateCitizenship: (country: Country | null) => void;
  updateStartDate: (date: string) => void;
  updateNumberOfDays: (days: number) => void;
  updateDestination: (country: Country | null) => void;
  updateBoardType: (boardType: BoardType | null) => void;
  updateDaySelection: (dayIndex: number, selection: Partial<DaySelection>) => void;
  setCurrentStep: (step: 1 | 2 | 3) => void;
  resetBooking: () => void;
  getTotalPrice: () => number;
  getDayPrice: (dayIndex: number) => number;
}
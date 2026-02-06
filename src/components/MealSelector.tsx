import React from 'react';
import type { Meal } from '../types';

interface MealSelectorProps {
  label: string;
  meals: Meal[];
  selectedMeal: Meal | null;
  onSelect: (meal: Meal | null) => void;
  disabled?: boolean;
}

const MealSelector: React.FC<MealSelectorProps> = ({
  label,
  meals,
  selectedMeal,
  onSelect,
  disabled = false,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <select
        value={selectedMeal?.id || ''}
        onChange={(e) => {
          const mealId = parseInt(e.target.value);
          const meal = meals.find((m) => m.id === mealId) || null;
          onSelect(meal);
        }}
        disabled={disabled}
        className={`
          px-3 py-3 md:py-2.5 rounded-lg border-2 transition-all outline-none
          ${
            disabled
              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-white border-slate-300 hover:border-amber-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200'
          }
        `}
      >
        <option value="">Select {label}</option>
        {meals.map((meal) => (
          <option key={meal.id} value={meal.id}>
            {meal.name} - ${meal.price}
          </option>
        ))}
      </select>
    </div>
  );
};

export default MealSelector;

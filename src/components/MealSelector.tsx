import React from 'react';
import { TbSun, TbMoon, TbChevronDown, TbX } from 'react-icons/tb';
import type { Meal } from '../types';

interface MealSelectorProps {
  label: string;
  meals: Meal[];
  selectedMeal: Meal | null;
  onSelect: (meal: Meal | null) => void;
  disabled?: boolean;
  disabledReason?: string;
}

const MealSelector: React.FC<MealSelectorProps> = ({
  label,
  meals,
  selectedMeal,
  onSelect,
  disabled = false,
  disabledReason,
}) => {
  const isDinner = label.toLowerCase().includes('dinner');

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <label className="font-mono text-[10px] tracking-[0.14em] uppercase text-text-muted">
          {label}
        </label>
        {selectedMeal && !disabled && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            aria-label={`Clear ${label}`}
            title={`Clear ${label}`}
            className="text-[11px] text-text-muted hover:text-danger inline-flex items-center gap-0.5 cursor-pointer transition-colors"
          >
            <TbX className="w-3 h-3" />
            <span>Clear</span>
          </button>
        )}
      </div>
      <div className="relative">
        <span
          className={`absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
            disabled ? 'text-text-muted/50' : 'text-primary'
          }`}
        >
          {isDinner ? (
            <TbMoon className="w-4 h-4" />
          ) : (
            <TbSun className="w-4 h-4" />
          )}
        </span>
        <select
          aria-label={label}
          title={disabled && disabledReason ? disabledReason : undefined}
          value={selectedMeal?.id || ''}
          onChange={(e) => {
            const mealId = parseInt(e.target.value, 10);
            onSelect(meals.find((m) => m.id === mealId) || null);
          }}
          disabled={disabled}
          className={[
            'w-full appearance-none pl-8 pr-7 h-10 rounded-[var(--radius-sm)] border text-xs sm:text-sm font-medium transition-colors',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
            disabled
              ? 'bg-surface-2/70 border-border text-text-muted/60 cursor-not-allowed'
              : 'bg-surface border-border-strong text-text hover:border-primary cursor-pointer',
          ].join(' ')}
        >
          <option value="">
            {disabled ? 'Unavailable' : `Select ${label.toLowerCase()}`}
          </option>
          {meals.map((meal) => (
            <option key={meal.id} value={meal.id}>
              {meal.name} (${meal.price})
            </option>
          ))}
        </select>
        <TbChevronDown
          className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${
            disabled ? 'text-text-muted/40' : 'text-text-muted'
          }`}
        />
      </div>
    </div>
  );
};

export default MealSelector;

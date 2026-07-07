import React from 'react';
import type { Meal } from '../types';
import { IconUtensils, IconMoon, IconChevron } from './TicketUI';

interface MealSelectorProps {
  label: string;
  meals: Meal[];
  selectedMeal: Meal | null;
  onSelect: (meal: Meal | null) => void;
  disabled?: boolean;
}

const MealSelector: React.FC<MealSelectorProps> = ({ label, meals, selectedMeal, onSelect, disabled = false }) => {
  const isDinner = label.toLowerCase().includes('dinner');

  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: disabled ? 'var(--muted)' : 'var(--brass)' }}>
        {label}
      </label>
      <div className="relative">
        {isDinner ? (
          <IconMoon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: disabled ? 'var(--muted)' : 'var(--brass)' }} />
        ) : (
          <IconUtensils className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" half style={{ color: disabled ? 'var(--muted)' : 'var(--brass)' } as any} />
        )}
        <select
          value={selectedMeal?.id || ''}
          onChange={(e) => {
            const mealId = parseInt(e.target.value);
            onSelect(meals.find((m) => m.id === mealId) || null);
          }}
          disabled={disabled}
          className="w-full appearance-none pl-9 pr-8 py-2.5 rounded-lg border-2 font-body text-sm transition-colors focus:outline-none"
          style={{
            borderColor: disabled ? 'rgba(107,100,89,0.25)' : 'var(--ink)',
            color: disabled ? 'var(--muted)' : 'var(--ink)',
            backgroundColor: disabled ? 'rgba(107,100,89,0.06)' : 'var(--paper)',
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        >
          <option value="">Select {label}</option>
          {meals.map((meal) => (
            <option key={meal.id} value={meal.id}>{meal.name} — ${meal.price}</option>
          ))}
        </select>
        <IconChevron className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: disabled ? 'var(--muted)' : 'var(--brass)' }} />
      </div>
    </div>
  );
};

export default MealSelector;
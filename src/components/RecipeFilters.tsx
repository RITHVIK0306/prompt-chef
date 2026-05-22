'use client';

import { useState, useCallback } from 'react';
import { ChevronDown, UtensilsCrossed, Leaf, Globe, Clock } from 'lucide-react';
import type { DietaryPreference, MealType, CuisineStyle } from '@/types/recipe';

interface RecipeFiltersProps {
  onFiltersChange: (filters: {
    dietary: DietaryPreference[];
    cuisine: CuisineStyle;
    mealType: MealType | '';
  }) => void;
}

const DIETARY_OPTIONS: DietaryPreference[] = [
  'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Low-Carb', 'High-Protein',
];

const CUISINE_OPTIONS: CuisineStyle[] = [
  'Any', 'Italian', 'Asian', 'Mexican', 'Mediterranean', 'American', 'Indian', 'French', 'Thai',
];

const MEAL_TYPES: MealType[] = [
  'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Appetizer',
];

export default function RecipeFilters({ onFiltersChange }: RecipeFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDietary, setSelectedDietary] = useState<DietaryPreference[]>([]);
  const [selectedCuisine, setSelectedCuisine] = useState<CuisineStyle>('Any');
  const [selectedMealType, setSelectedMealType] = useState<MealType | ''>('');

  const toggleDietary = useCallback((pref: DietaryPreference) => {
    setSelectedDietary(prev => {
      const next = prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref];
      onFiltersChange({ dietary: next, cuisine: selectedCuisine, mealType: selectedMealType });
      return next;
    });
  }, [selectedCuisine, selectedMealType, onFiltersChange]);

  const handleCuisineChange = (cuisine: CuisineStyle) => {
    setSelectedCuisine(cuisine);
    onFiltersChange({ dietary: selectedDietary, cuisine, mealType: selectedMealType });
  };

  const handleMealTypeChange = (meal: MealType | '') => {
    setSelectedMealType(meal);
    onFiltersChange({ dietary: selectedDietary, cuisine: selectedCuisine, mealType: meal });
  };

  const activeCount = selectedDietary.length + (selectedCuisine !== 'Any' ? 1 : 0) + (selectedMealType ? 1 : 0);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors group"
        aria-expanded={isOpen}
        id="filter-toggle-btn"
      >
        <UtensilsCrossed size={15} className="group-hover:text-amber-400 transition-colors" />
        <span>Customize preferences</span>
        {activeCount > 0 && (
          <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
            {activeCount}
          </span>
        )}
        <ChevronDown
          size={14}
          className={`ml-auto transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="mt-3 glass-card rounded-2xl p-5 space-y-5 fade-in-up">
          {/* Dietary */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Leaf size={14} className="text-amber-400" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Dietary</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleDietary(opt)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 font-medium ${
                    selectedDietary.includes(opt)
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700/50 text-slate-400 hover:border-amber-500/30 hover:text-amber-400'
                  }`}
                  id={`dietary-${opt.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Globe size={14} className="text-amber-400" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Cuisine</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CUISINE_OPTIONS.map(c => (
                <button
                  key={c}
                  onClick={() => handleCuisineChange(c)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 font-medium ${
                    selectedCuisine === c
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700/50 text-slate-400 hover:border-amber-500/30 hover:text-amber-400'
                  }`}
                  id={`cuisine-${c.toLowerCase()}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Meal type */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Clock size={14} className="text-amber-400" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Meal Type</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {MEAL_TYPES.map(m => (
                <button
                  key={m}
                  onClick={() => handleMealTypeChange(selectedMealType === m ? '' : m)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 font-medium ${
                    selectedMealType === m
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700/50 text-slate-400 hover:border-amber-500/30 hover:text-amber-400'
                  }`}
                  id={`meal-${m.toLowerCase()}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

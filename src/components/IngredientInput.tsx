'use client';

import { useState, useCallback } from 'react';
import { X, Plus, ChefHat } from 'lucide-react';

interface IngredientInputProps {
  onGenerate: (ingredients: string[]) => void;
  isLoading: boolean;
}

const SUGGESTIONS = [
  'chicken', 'pasta', 'tomatoes', 'garlic', 'onion', 'eggs',
  'rice', 'spinach', 'mushrooms', 'cheese', 'lemon', 'olive oil',
  'potatoes', 'salmon', 'broccoli', 'avocado', 'beans', 'ginger',
];

export default function IngredientInput({ onGenerate, isLoading }: IngredientInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [focusSuggestions, setFocusSuggestions] = useState(false);

  const addIngredient = useCallback((value: string) => {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed || ingredients.includes(trimmed) || ingredients.length >= 20) return;
    setIngredients(prev => [...prev, trimmed]);
    setInputValue('');
  }, [ingredients]);

  const removeIngredient = useCallback((index: number) => {
    setIngredients(prev => prev.filter((_, i) => i !== index));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addIngredient(inputValue);
    }
    if (e.key === 'Backspace' && inputValue === '' && ingredients.length > 0) {
      setIngredients(prev => prev.slice(0, -1));
    }
  };

  const filteredSuggestions = SUGGESTIONS.filter(
    s => s.includes(inputValue.toLowerCase()) && !ingredients.includes(s)
  ).slice(0, 8);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Tag input area */}
      <div
        className="glass-card rounded-2xl p-4 min-h-[72px] flex flex-wrap gap-2 items-center cursor-text transition-all duration-200 input-glow"
        onClick={() => document.getElementById('ingredient-input')?.focus()}
      >
        {ingredients.map((ing, i) => (
          <span
            key={ing}
            className="ingredient-tag flex items-center gap-1 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm font-medium px-3 py-1 rounded-full"
          >
            {ing}
            <button
              onClick={(e) => { e.stopPropagation(); removeIngredient(i); }}
              className="text-amber-400/70 hover:text-amber-300 transition-colors ml-0.5"
              aria-label={`Remove ${ing}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          id="ingredient-input"
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocusSuggestions(true)}
          onBlur={() => setTimeout(() => setFocusSuggestions(false), 150)}
          placeholder={ingredients.length === 0 ? 'Type an ingredient and press Enter…' : 'Add more…'}
          className="flex-1 min-w-[180px] bg-transparent text-slate-200 placeholder-slate-500 text-sm focus:outline-none"
          disabled={isLoading}
          aria-label="Ingredient input"
        />
        {inputValue && (
          <button
            onClick={() => addIngredient(inputValue)}
            className="p-1 rounded-full bg-amber-500/20 hover:bg-amber-500/40 text-amber-400 transition-all"
            aria-label="Add ingredient"
          >
            <Plus size={14} />
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {focusSuggestions && filteredSuggestions.length > 0 && inputValue.length > 0 && (
        <div className="mt-1 glass-card rounded-xl p-2 flex flex-wrap gap-2">
          {filteredSuggestions.map(s => (
            <button
              key={s}
              onMouseDown={() => addIngredient(s)}
              className="text-xs px-3 py-1.5 rounded-full bg-slate-700/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-600/50 hover:border-amber-500/40 transition-all duration-150"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Quick-add popular */}
      {ingredients.length === 0 && !inputValue && (
        <div className="mt-3">
          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-medium">Quick-add popular</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.slice(0, 10).map(s => (
              <button
                key={s}
                onClick={() => addIngredient(s)}
                className="text-xs px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-amber-500/20 text-slate-400 hover:text-amber-300 border border-slate-700/50 hover:border-amber-500/40 transition-all duration-150"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Counter + Generate */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {ingredients.length === 0
            ? 'Add at least 2 ingredients to generate a recipe'
            : `${ingredients.length} ingredient${ingredients.length > 1 ? 's' : ''} added`}
        </p>
        <button
          onClick={() => onGenerate(ingredients)}
          disabled={ingredients.length < 2 || isLoading}
          className="btn-amber flex items-center gap-2 px-6 py-2.5 rounded-xl text-slate-900 font-semibold text-sm"
          id="generate-recipe-btn"
          aria-label="Generate recipe"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full spin-slow" />
              Cooking…
            </>
          ) : (
            <>
              <ChefHat size={16} />
              Generate Recipe
            </>
          )}
        </button>
      </div>
    </div>
  );
}

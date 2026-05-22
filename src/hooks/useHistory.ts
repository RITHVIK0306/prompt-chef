'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Recipe } from '@/types/recipe';

const STORAGE_KEY = 'promptchef_history';
const MAX_HISTORY_ITEMS = 30;

function loadHistory(): Recipe[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Recipe[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(recipes: Recipe[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  } catch {
    // Storage quota exceeded or private mode
  }
}

export function useHistory() {
  const [history, setHistory] = useState<Recipe[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const saveToHistory = useCallback((recipe: Recipe) => {
    setHistory(prev => {
      // Remove any existing duplicate by ID
      const filtered = prev.filter(r => r.id !== recipe.id);
      // Put the new recipe at the top and cap the length
      const next = [recipe, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(next);
      return next;
    });
  }, []);

  const updateHistoryRecipe = useCallback((id: string, updates: Partial<Recipe>) => {
    setHistory(prev => {
      const next = prev.map(r => r.id === id ? { ...r, ...updates } : r);
      saveHistory(next);
      return next;
    });
  }, []);

  const removeFromHistory = useCallback((id: string) => {
    setHistory(prev => {
      const next = prev.filter(r => r.id !== id);
      saveHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return { 
    history, 
    setHistory, 
    saveToHistory, 
    updateHistoryRecipe, 
    removeFromHistory, 
    clearHistory 
  };
}

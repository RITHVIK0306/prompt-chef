'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Recipe } from '@/types/recipe';

const STORAGE_KEY = 'promptchef_favorites';

function loadFavorites(): Recipe[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Recipe[]) : [];
  } catch {
    return [];
  }
}

function saveFavorites(recipes: Recipe[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  } catch {
    // Storage quota exceeded or private mode
  }
}

export function useFavorites() {
  // Always start with [] on both server and client to match SSR output,
  // then hydrate from localStorage after mount.
  const [favorites, setFavorites] = useState<Recipe[]>([]);

  useEffect(() => {
    setFavorites(loadFavorites());
  }, []);

  const addFavorite = useCallback((recipe: Recipe) => {
    setFavorites(prev => {
      if (prev.some(r => r.id === recipe.id)) return prev;
      const next = [{ ...recipe, isFavorite: true }, ...prev];
      saveFavorites(next);
      return next;
    });
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const next = prev.filter(r => r.id !== id);
      saveFavorites(next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((recipe: Recipe) => {
    if (favorites.some(r => r.id === recipe.id)) {
      removeFavorite(recipe.id);
      return false;
    } else {
      addFavorite(recipe);
      return true;
    }
  }, [favorites, addFavorite, removeFavorite]);

  const isFavorite = useCallback((id: string) => {
    return favorites.some(r => r.id === id);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, toggleFavorite, isFavorite };
}

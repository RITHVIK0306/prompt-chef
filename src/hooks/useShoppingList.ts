'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Recipe } from '@/types/recipe';
import { scaleIngredient } from '@/lib/scaler';

export interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
  recipeId?: string;
  recipeTitle?: string;
}

const STORAGE_KEY = 'promptchef_shoppinglist';
const SYNC_EVENT = 'promptchef_shoppinglist_sync';

function loadShoppingList(): ShoppingItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ShoppingItem[]) : [];
  } catch {
    return [];
  }
}

function saveShoppingList(items: ShoppingItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(SYNC_EVENT));
    }
  } catch {
    // Storage quota exceeded or private mode
  }
}

export function useShoppingList() {
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);

  // Hydrate state after mounting & listen to synchronization events
  useEffect(() => {
    setShoppingList(loadShoppingList());

    const handleSync = () => {
      setShoppingList(loadShoppingList());
    };

    if (typeof window !== 'undefined') {
      window.addEventListener(SYNC_EVENT, handleSync);
      // Support cross-tab syncing
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          handleSync();
        }
      });
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener(SYNC_EVENT, handleSync);
      }
    };
  }, []);

  const addRecipeIngredients = useCallback((recipe: Recipe, targetServings: number) => {
    setShoppingList(prev => {
      const newItems: ShoppingItem[] = recipe.ingredients.map((ing, index) => {
        const scaledName = scaleIngredient(ing, recipe.servings, targetServings);
        return {
          id: `${recipe.id}-${index}-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
          name: scaledName,
          checked: false,
          recipeId: recipe.id,
          recipeTitle: recipe.title,
        };
      });

      const next = [...prev, ...newItems];
      saveShoppingList(next);
      return next;
    });
  }, []);

  const addCustomItem = useCallback((name: string) => {
    if (!name.trim()) return;
    setShoppingList(prev => {
      const newItem: ShoppingItem = {
        id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
        name: name.trim(),
        checked: false,
        recipeTitle: 'Custom Items',
      };
      const next = [...prev, newItem];
      saveShoppingList(next);
      return next;
    });
  }, []);

  const toggleItem = useCallback((itemId: string) => {
    setShoppingList(prev => {
      const next = prev.map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      );
      saveShoppingList(next);
      return next;
    });
  }, []);

  const deleteItem = useCallback((itemId: string) => {
    setShoppingList(prev => {
      const next = prev.filter(item => item.id !== itemId);
      saveShoppingList(next);
      return next;
    });
  }, []);

  const editItem = useCallback((itemId: string, newName: string) => {
    if (!newName.trim()) return;
    setShoppingList(prev => {
      const next = prev.map(item =>
        item.id === itemId ? { ...item, name: newName.trim() } : item
      );
      saveShoppingList(next);
      return next;
    });
  }, []);

  const clearChecked = useCallback(() => {
    setShoppingList(prev => {
      const next = prev.filter(item => !item.checked);
      saveShoppingList(next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setShoppingList([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(SYNC_EVENT));
      }
    } catch {}
  }, []);

  return {
    shoppingList,
    addRecipeIngredients,
    addCustomItem,
    toggleItem,
    deleteItem,
    editItem,
    clearChecked,
    clearAll,
  };
}

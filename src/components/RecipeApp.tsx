'use client';

import { useState, useCallback, useEffect } from 'react';
import { Heart, Sparkles, RefreshCw, Wand2, Trash2 } from 'lucide-react';
import IngredientInput from '@/components/IngredientInput';
import RecipeFilters from '@/components/RecipeFilters';
import RecipeCard from '@/components/RecipeCard';
import RecipeCardSkeleton from '@/components/RecipeCardSkeleton';
import { ToastContainer } from '@/components/Toast';
import { useFavorites } from '@/hooks/useFavorites';
import { useHistory } from '@/hooks/useHistory';
import { useToast } from '@/hooks/useToast';
import { useShoppingList } from '@/hooks/useShoppingList';
import { generateRecipeAction } from '@/app/actions/generateRecipe';
import type { Recipe, DietaryPreference, CuisineStyle, MealType } from '@/types/recipe';

type Tab = 'generate' | 'favorites';

export default function RecipeApp() {
  const [tab, setTab] = useState<Tab>('generate');
  const [isLoading, setIsLoading] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [filters, setFilters] = useState<{
    dietary: DietaryPreference[];
    cuisine: CuisineStyle;
    mealType: MealType | '';
  }>({ dietary: [], cuisine: 'Any', mealType: '' });

  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { history, saveToHistory, updateHistoryRecipe, removeFromHistory, clearHistory } = useHistory();
  const { toasts, addToast, removeToast } = useToast();
  const { addRecipeIngredients } = useShoppingList();

  const handleAddToShoppingList = useCallback((recipe: Recipe, servings: number) => {
    addRecipeIngredients(recipe, servings);
    addToast(`Added ingredients for ${recipe.title} to Shopping List! 🛒`, 'success');
  }, [addRecipeIngredients, addToast]);

  
  // Only use favorites and history in render after client mount to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const handleGenerate = useCallback(async (ingredients: string[]) => {
    setIsLoading(true);
    setTab('generate');
    try {
      const result = await generateRecipeAction({
        ingredients,
        dietaryPreferences: filters.dietary,
        cuisineStyle: filters.cuisine,
        mealType: filters.mealType || undefined,
      });

      if (result.success) {
        const recipe: Recipe = {
          ...result.recipe,
          isFavorite: isFavorite(result.recipe.id),
          rating: ratings[result.recipe.id],
        };
        saveToHistory(recipe);
        addToast('Recipe generated! Bon appétit 🍴', 'success');
      } else {
        addToast(result.error, 'error');
      }
    } catch {
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [filters, isFavorite, ratings, saveToHistory, addToast]);

  const handleFavoriteToggle = useCallback((id: string) => {
    const recipe = history.find(r => r.id === id) ?? favorites.find(r => r.id === id);
    if (!recipe) return;

    const added = toggleFavorite(recipe);
    updateHistoryRecipe(id, { isFavorite: added });
    addToast(
      added ? '❤️ Saved to your favorites!' : 'Removed from favorites',
      added ? 'success' : 'info'
    );
  }, [history, favorites, toggleFavorite, updateHistoryRecipe, addToast]);

  const handleRating = useCallback((id: string, rating: number) => {
    setRatings(prev => ({ ...prev, [id]: rating }));
    updateHistoryRecipe(id, { rating });
    addToast(`Rated ${rating} star${rating > 1 ? 's' : ''} ⭐`, 'info');
  }, [updateHistoryRecipe, addToast]);

  const handleDeleteRecipe = useCallback((id: string) => {
    removeFromHistory(id);
    addToast('Recipe deleted from history', 'info');
  }, [removeFromHistory, addToast]);

  const displayedRecipes = tab === 'favorites'
    ? favorites.map(r => ({
        ...r,
        isFavorite: true,
        rating: ratings[r.id] ?? r.rating,
      }))
    : history.map(r => ({
        ...r,
        isFavorite: isFavorite(r.id),
        rating: ratings[r.id] ?? r.rating,
      }));

  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Wand2 size={12} />
            AI-Powered Recipe Creation
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-100 leading-tight mb-4">
            Turn your ingredients into{' '}
            <span className="gradient-text">culinary masterpieces</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Tell us what&apos;s in your kitchen. Our AI chef will craft a personalized recipe
            just for you — complete with steps, tips, and nutritional notes.
          </p>

          {/* Ingredient Input */}
          <IngredientInput onGenerate={handleGenerate} isLoading={isLoading} />

          {/* Filters */}
          <div className="mt-4">
            <RecipeFilters onFiltersChange={setFilters} />
          </div>
        </div>
      </section>

      {/* Results section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Tabs */}
        {mounted && (history.length > 0 || favorites.length > 0) && (
          <div className="flex items-center justify-between border-b border-slate-800 mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setTab('generate')}
                className={`px-5 py-3 text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  tab === 'generate' ? 'tab-active text-amber-400' : 'text-slate-400 hover:text-slate-200'
                }`}
                id="tab-generate"
              >
                <Sparkles size={14} />
                Generated
                {history.length > 0 && (
                  <span className="bg-amber-500/15 text-amber-400 text-xs px-1.5 py-0.5 rounded-md font-bold animate-fade-in">
                    {history.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setTab('favorites')}
                className={`px-5 py-3 text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  tab === 'favorites' ? 'tab-active text-amber-400' : 'text-slate-400 hover:text-slate-200'
                }`}
                id="tab-favorites"
              >
                <Heart size={14} />
                Favorites
                {favorites.length > 0 && (
                  <span className="bg-rose-500/15 text-rose-400 text-xs px-1.5 py-0.5 rounded-md font-bold animate-fade-in">
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>
            {tab === 'generate' && history.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to clear your recipe history?')) {
                    clearHistory();
                    addToast('Recipe history cleared 🗑️', 'info');
                  }
                }}
                className="px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center gap-1.5 transition-all duration-200 border border-slate-800 hover:border-rose-500/20"
                title="Clear all generated history"
              >
                <Trash2 size={12} />
                Clear History
              </button>
            )}
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <RefreshCw size={14} className="spin-slow text-amber-400" />
              <span>Our AI chef is crafting your recipe…</span>
            </div>
            <RecipeCardSkeleton />
          </div>
        )}

        {/* Recipe Cards */}
        {!isLoading && mounted && displayedRecipes.length > 0 && (
          <div className="space-y-6">
            {displayedRecipes.map((recipe, i) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onFavoriteToggle={handleFavoriteToggle}
                onRating={handleRating}
                onDelete={tab === 'generate' ? handleDeleteRecipe : undefined}
                onAddToShoppingList={handleAddToShoppingList}
                animationDelay={i * 80}
              />
            ))}
          </div>
        )}

        {/* Empty states */}
        {!isLoading && mounted && displayedRecipes.length === 0 && (
          <div className="text-center py-16">
            {tab === 'favorites' ? (
              <>
                <div className="text-5xl mb-4">❤️</div>
                <p className="text-slate-400 text-lg font-medium">No favorites yet</p>
                <p className="text-slate-600 text-sm mt-1">
                  Generate a recipe and tap the heart icon to save it here.
                </p>
              </>
            ) : (
              <>
                <div className="text-5xl mb-4 float">🍳</div>
                <p className="text-slate-400 text-lg font-medium">Ready to cook something amazing?</p>
                <p className="text-slate-600 text-sm mt-1">
                  Add your ingredients above and hit &quot;Generate Recipe&quot; to get started.
                </p>
              </>
            )}
          </div>
        )}
      </section>
    </>
  );
}

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft, Clock, ChefHat, Users, Printer, Heart,
  Share2, Copy, Check, BookOpen, Lightbulb, Tag, Star,
  ShoppingBag, ShoppingCart
} from 'lucide-react';
import { MOCK_RECIPES } from '@/lib/mockRecipes';
import { scaleIngredient } from '@/lib/scaler';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/hooks/useToast';
import { ToastContainer } from '@/components/Toast';
import { useShoppingList } from '@/hooks/useShoppingList';
import ShoppingList from '@/components/ShoppingList';
import type { Recipe } from '@/types/recipe';

const DIFFICULTY_COLORS = {
  Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Hard: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
};

export default function RecipeDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [targetServings, setTargetServings] = useState<number>(4);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  
  const [copied, setCopied] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [canShare, setCanShare] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { isFavorite, toggleFavorite } = useFavorites();
  const { toasts, addToast, removeToast } = useToast();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const {
    shoppingList,
    addRecipeIngredients,
    addCustomItem,
    toggleItem,
    deleteItem,
    editItem,
    clearChecked,
    clearAll,
  } = useShoppingList();
  const activeCartCount = shoppingList.filter(item => !item.checked).length;

  const handleAddToShoppingList = useCallback(() => {
    if (!recipe) return;
    addRecipeIngredients(recipe, targetServings);
    addToast(`Added ingredients for ${recipe.title} to Shopping List! 🛒`, 'success');
  }, [recipe, targetServings, addRecipeIngredients, addToast]);

  // Load recipe client-side
  useEffect(() => {
    setMounted(true);
    setCanShare(typeof navigator !== 'undefined' && 'share' in navigator);

    if (!id) return;

    // Check localStorage history
    let foundRecipe: Recipe | null = null;
    try {
      const historyRaw = localStorage.getItem('promptchef_history');
      if (historyRaw) {
        const history = JSON.parse(historyRaw) as Recipe[];
        const item = history.find(r => r.id === id);
        if (item) foundRecipe = item;
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }

    // Check localStorage favorites
    if (!foundRecipe) {
      try {
        const favsRaw = localStorage.getItem('promptchef_favorites');
        if (favsRaw) {
          const favs = JSON.parse(favsRaw) as Recipe[];
          const item = favs.find(r => r.id === id);
          if (item) foundRecipe = item;
        }
      } catch (e) {
        console.error('Failed to load favorites', e);
      }
    }

    // Check pre-built recipes
    if (!foundRecipe) {
      const template = MOCK_RECIPES.find(r => r.id === id);
      if (template) {
        foundRecipe = {
          ...template,
          generatedAt: new Date().toISOString(),
        } as Recipe;
      }
    }

    if (foundRecipe) {
      setRecipe(foundRecipe);
      setTargetServings(foundRecipe.servings || 4);
    }
  }, [id]);

  const handleFavoriteToggle = useCallback(() => {
    if (!recipe) return;
    const added = toggleFavorite(recipe);
    setRecipe(prev => prev ? { ...prev, isFavorite: added } : null);
    addToast(
      added ? '❤️ Saved to your favorites!' : 'Removed from favorites',
      added ? 'success' : 'info'
    );
  }, [recipe, toggleFavorite, addToast]);

  const handleRating = useCallback((rating: number) => {
    if (!recipe) return;
    setRatings(prev => ({ ...prev, [recipe.id]: rating }));
    setRecipe(prev => prev ? { ...prev, rating } : null);
    addToast(`Rated ${rating} star${rating > 1 ? 's' : ''} ⭐`, 'info');
  }, [recipe, addToast]);

  const handleCopy = async () => {
    if (!recipe) return;
    const text = [
      `🍳 ${recipe.title}`,
      '',
      recipe.description,
      '',
      `⏱ Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Serves: ${targetServings} (Scaled)`,
      '',
      '📋 INGREDIENTS',
      ...recipe.ingredients.map(i => `• ${scaleIngredient(i, recipe.servings, targetServings)}`),
      '',
      '👨‍🍳 INSTRUCTIONS',
      ...recipe.instructions.map((s, i) => `${i + 1}. ${s}`),
      ...(recipe.tips?.length ? ['', '💡 TIPS', ...recipe.tips.map(t => `• ${t}`)] : []),
    ].join('\n');

    await navigator.clipboard.writeText(text);
    setCopied(true);
    addToast('Recipe copied to clipboard! 📋', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (recipe && navigator.share) {
      await navigator.share({
        title: recipe.title,
        text: recipe.description,
        url: window.location.href,
      });
    }
  };

  const toggleCheckedIngredient = (index: number) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-6xl mb-6 float">🔍</div>
        <h1 className="text-3xl font-bold mb-3">Recipe Not Found</h1>
        <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
          We couldn&apos;t find this recipe in your history, favorites, or our pre-built gourmet library. 
          It may have been generated on another browser or cleared.
        </p>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold rounded-xl transition-all duration-300 flex items-center gap-2 hover:shadow-lg hover:shadow-amber-500/20"
        >
          <ArrowLeft size={16} />
          Go Back Home
        </button>
      </div>
    );
  }

  const activeRating = hoveredStar ?? ratings[recipe.id] ?? recipe.rating ?? 0;
  const isRecipeFav = isFavorite(recipe.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 selection:bg-amber-500/30">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 print:hidden">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-slate-400 hover:text-amber-400 text-sm font-semibold transition-all duration-200"
          >
            <ArrowLeft size={18} />
            Back to Chef Feed
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl text-slate-400 bg-slate-900 border border-slate-800 hover:text-amber-400 hover:bg-amber-400/10 hover:border-amber-500/25 transition-all duration-200"
              title="Open Shopping List"
              id="cart-toggle-btn"
            >
              <ShoppingCart size={18} />
              {activeCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 animate-pulse-slow">
                  {activeCartCount}
                </span>
              )}
            </button>
            <button
              onClick={handleFavoriteToggle}
              className={`p-2 rounded-xl border transition-all duration-200 ${
                isRecipeFav
                  ? 'text-rose-400 bg-rose-400/10 border-rose-500/30'
                  : 'text-slate-500 bg-slate-900 border-slate-800 hover:text-rose-400 hover:bg-rose-400/5'
              }`}
              title={isRecipeFav ? 'Remove from favorites' : 'Save to favorites'}
            >
              <Heart size={18} fill={isRecipeFav ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl text-slate-400 bg-slate-900 border border-slate-800 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
              title="Copy formatted recipe"
            >
              {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            </button>
            {canShare && (
              <button
                onClick={handleShare}
                className="p-2 rounded-xl text-slate-400 bg-slate-900 border border-slate-800 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
                title="Share recipe link"
              >
                <Share2 size={18} />
              </button>
            )}
            <button
              onClick={() => window.print()}
              className="p-2 rounded-xl text-slate-400 bg-slate-900 border border-slate-800 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
              title="Print recipe layout"
            >
              <Printer size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Recipe Detail Container */}
      <main className="max-w-5xl mx-auto px-4 pt-8 print:pt-0">
        <article className="glass-card rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden print:bg-transparent print:border-none print:shadow-none print:p-0">
          {/* Ambient background accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none print:hidden" />
          
          {/* Recipe Headline */}
          <div className="border-b border-slate-800/80 pb-6 print:border-slate-300">
            <div className="flex items-center gap-2 mb-3 flex-wrap print:mb-1">
              <span className={`text-xs font-bold px-3 py-1 rounded-full border uppercase tracking-wider ${DIFFICULTY_COLORS[recipe.difficulty]}`}>
                {recipe.difficulty}
              </span>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider bg-slate-900 border border-slate-800 px-3 py-1 rounded-full print:bg-transparent print:border-slate-300 print:text-slate-700">
                {recipe.cuisine} Cuisine
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight print:text-slate-950">
              {recipe.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed max-w-3xl print:text-slate-600 print:mt-2">
              {recipe.description}
            </p>
          </div>

          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-slate-800/80 print:border-slate-300 print:py-4">
            <div className="flex items-center gap-3 p-3 bg-slate-900/40 rounded-2xl border border-slate-800/60 print:bg-transparent print:border-none print:p-0">
              <Clock className="text-amber-400 shrink-0 print:text-slate-700" size={20} />
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Prep Time</p>
                <p className="text-sm font-bold text-slate-200 print:text-slate-950">{recipe.prepTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-900/40 rounded-2xl border border-slate-800/60 print:bg-transparent print:border-none print:p-0">
              <ChefHat className="text-amber-400 shrink-0 print:text-slate-700" size={20} />
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Cook Time</p>
                <p className="text-sm font-bold text-slate-200 print:text-slate-950">{recipe.cookTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-900/40 rounded-2xl border border-slate-800/60 print:bg-transparent print:border-none print:p-0">
              <Users className="text-amber-400 shrink-0 print:text-slate-700" size={20} />
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Original Servings</p>
                <p className="text-sm font-bold text-slate-200 print:text-slate-950">{recipe.servings}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-900/40 rounded-2xl border border-slate-800/60 print:hidden">
              <Star className="text-amber-400 shrink-0" size={20} />
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">App Rating</p>
                <p className="text-sm font-bold text-slate-200">
                  {recipe.rating ? `${recipe.rating} / 5` : 'Not Rated'}
                </p>
              </div>
            </div>
          </div>

          {/* Servings Size Scaler Stepper */}
          <div className="flex items-center justify-between p-4 my-6 bg-amber-500/5 rounded-2xl border border-amber-500/10 print:hidden">
            <div className="flex items-center gap-2.5">
              <Users size={18} className="text-amber-400" />
              <div>
                <h4 className="text-sm font-bold text-slate-200">Adjust Servings</h4>
                <p className="text-xs text-slate-500">Ingredient amounts will recalculate automatically</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
              <button
                onClick={() => setTargetServings(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-lg flex items-center justify-center transition-colors"
                disabled={targetServings <= 1}
              >
                −
              </button>
              <span className="w-10 text-center font-bold text-amber-400">{targetServings}</span>
              <button
                onClick={() => setTargetServings(prev => Math.min(20, prev + 1))}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold text-lg flex items-center justify-center transition-colors"
                disabled={targetServings >= 20}
              >
                +
              </button>
            </div>
          </div>

          {/* Stepper display in printing */}
          <div className="hidden print:block py-3 border-b border-slate-300 text-sm font-bold text-slate-950">
            🥘 Target Servings: {targetServings} {targetServings !== recipe.servings && `(Scaled from ${recipe.servings})`}
          </div>

          {/* Two-Column Recipe Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mt-8">
            {/* Ingredients Left Column */}
            <div className="md:col-span-5">
              <h3 className="text-lg font-black text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2 print:text-slate-950">
                <BookOpen size={16} />
                Ingredients List
              </h3>
              
              <button
                onClick={handleAddToShoppingList}
                className="w-full mb-4 py-2.5 px-4 rounded-xl bg-slate-900/60 hover:bg-amber-500/10 text-slate-300 hover:text-amber-400 border border-slate-850 hover:border-amber-500/30 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 print:hidden"
                id="add-recipe-ingredients-btn"
              >
                <ShoppingBag size={15} />
                Add all to Shopping List
              </button>
              
              <ul className="space-y-3">
                {recipe.ingredients.map((ing, idx) => {
                  const scaled = scaleIngredient(ing, recipe.servings, targetServings);
                  const isChecked = !!checkedIngredients[idx];

                  return (
                    <li
                      key={idx}
                      onClick={() => toggleCheckedIngredient(idx)}
                      className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 border select-none print:p-1 print:border-none ${
                        isChecked
                          ? 'bg-slate-900/20 border-slate-800/40 opacity-50'
                          : 'bg-slate-900/50 hover:bg-slate-900 border-slate-800/80 hover:border-slate-800'
                      } print:bg-transparent print:opacity-100 print:text-slate-950`}
                    >
                      <div className="mt-0.5 print:hidden">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked 
                            ? 'bg-amber-500 border-amber-500 text-slate-950' 
                            : 'border-slate-600'
                        }`}>
                          {isChecked && <span className="text-[10px] font-black">✓</span>}
                        </div>
                      </div>
                      <span className={`text-sm leading-relaxed ${isChecked ? 'line-through text-slate-500' : 'text-slate-300 print:text-slate-950'}`}>
                        {scaled}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Preparation Steps Right Column */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="text-lg font-black text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2 print:text-slate-950">
                  <UtensilsIcon size={16} />
                  Step-by-Step Instructions
                </h3>

                <ol className="space-y-4">
                  {recipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex gap-4 p-4 bg-slate-900/20 border border-slate-850 rounded-2xl hover:border-slate-800/80 transition-all duration-200 print:p-2 print:border-none print:bg-transparent">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-black flex items-center justify-center mt-0.5 print:bg-transparent print:border-slate-400 print:text-slate-950">
                        {idx + 1}
                      </span>
                      <span className="text-sm sm:text-base text-slate-300 leading-relaxed print:text-slate-950">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Chef Tips Box */}
              {recipe.tips && recipe.tips.length > 0 && (
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 print:bg-transparent print:border-slate-300 print:p-3">
                  <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2 print:text-slate-950">
                    <Lightbulb size={14} />
                    Chef&apos;s Pro Tips
                  </h4>
                  <ul className="space-y-2.5">
                    {recipe.tips.map((tip, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2 print:text-slate-950">
                        <span className="text-amber-500 shrink-0 mt-0.5">✦</span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nutrition Summary Box */}
              {recipe.nutritionNotes && (
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 print:border-slate-300">
                  <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1 print:text-slate-950">
                    Nutrition Highlights
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed print:text-slate-800">
                    {recipe.nutritionNotes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Rating Section in Detail Page */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
            <div>
              <h4 className="text-sm font-bold text-slate-300">Did you make this recipe?</h4>
              <p className="text-xs text-slate-500">Rate it below and let us know how it turned out!</p>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  className="p-1 hover:scale-110 transition-transform duration-100"
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  onClick={() => handleRating(star)}
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    size={20}
                    className={`transition-colors duration-100 ${
                      activeRating >= star ? 'text-amber-400' : 'text-slate-800'
                    }`}
                    fill={activeRating >= star ? 'currentColor' : 'none'}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          {recipe.tags && recipe.tags.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap gap-2 print:hidden">
              {recipe.tags.map(tag => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-850"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </main>

      <ShoppingList
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={shoppingList}
        addCustomItem={addCustomItem}
        toggleItem={toggleItem}
        deleteItem={deleteItem}
        editItem={editItem}
        clearChecked={clearChecked}
        clearAll={clearAll}
      />
    </div>
  );
}

// Simple UtensilsIcon wrapper for lucide compatibility
function UtensilsIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 24}
      height={props.size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v8c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2Z" />
      <path d="M19 17v5" />
    </svg>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock, Users, ChefHat, BookOpen, Lightbulb, Heart,
  Share2, Star, Copy, Check, ChevronDown, ChevronUp, Tag, Trash2,
  ShoppingBag
} from 'lucide-react';
import type { Recipe } from '@/types/recipe';
import { scaleIngredient } from '@/lib/scaler';

interface RecipeCardProps {
  recipe: Recipe;
  onFavoriteToggle: (id: string) => void;
  onRating: (id: string, rating: number) => void;
  onDelete?: (id: string) => void;
  onAddToShoppingList?: (recipe: Recipe, servings: number) => void;
  animationDelay?: number;
}


const DIFFICULTY_COLORS = {
  Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Hard: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
};

export default function RecipeCard({
  recipe,
  onFavoriteToggle,
  onRating,
  onDelete,
  onAddToShoppingList,
  animationDelay = 0,
}: RecipeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [canShare, setCanShare] = useState(false);
  const [cardServings, setCardServings] = useState<number>(recipe.servings || 4);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && 'share' in navigator);
  }, []);

  const handleCopy = async () => {
    const text = [
      `🍳 ${recipe.title}`,
      '',
      recipe.description,
      '',
      `⏱ Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Serves: ${recipe.servings}`,
      '',
      '📋 INGREDIENTS',
      ...recipe.ingredients.map(i => `• ${i}`),
      '',
      '👨‍🍳 INSTRUCTIONS',
      ...recipe.instructions.map((s, i) => `${i + 1}. ${s}`),
      ...(recipe.tips?.length ? ['', '💡 TIPS', ...recipe.tips.map(t => `• ${t}`)] : []),
    ].join('\n');

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: recipe.title, text: recipe.description });
    }
  };

  const displayRating = hoveredStar ?? recipe.rating ?? 0;

  return (
    <article
      className="glass-card rounded-2xl overflow-hidden fade-in-up transition-all duration-300"
      style={{ animationDelay: `${animationDelay}ms`, opacity: 0 }}
      id={`recipe-${recipe.id}`}
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${DIFFICULTY_COLORS[recipe.difficulty]}`}>
                {recipe.difficulty}
              </span>
              <span className="text-xs text-slate-500 font-medium">{recipe.cuisine}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 leading-tight">{recipe.title}</h2>
            <p className="mt-1.5 text-sm text-slate-400 leading-relaxed line-clamp-2">{recipe.description}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <button
              onClick={() => onFavoriteToggle(recipe.id)}
              className={`p-2 rounded-xl transition-all duration-200 ${
                recipe.isFavorite
                  ? 'text-rose-400 bg-rose-400/15 hover:bg-rose-400/25'
                  : 'text-slate-500 bg-slate-800/60 hover:text-rose-400 hover:bg-rose-400/10'
              }`}
              aria-label={recipe.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              id={`favorite-btn-${recipe.id}`}
            >
              <Heart size={18} fill={recipe.isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl text-slate-500 bg-slate-800/60 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
              aria-label="Copy recipe"
              id={`copy-btn-${recipe.id}`}
            >
              {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            </button>
            {canShare && (
              <button
                onClick={handleShare}
                className="p-2 rounded-xl text-slate-500 bg-slate-800/60 hover:text-amber-400 hover:bg-amber-400/10 transition-all duration-200"
                aria-label="Share recipe"
              >
                <Share2 size={18} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => {
                  if (confirm(`Remove "${recipe.title}" from your history?`)) {
                    onDelete(recipe.id);
                  }
                }}
                className="p-2 rounded-xl text-slate-500 bg-slate-800/60 hover:text-rose-400 hover:bg-rose-400/10 transition-all duration-200"
                aria-label="Delete recipe from history"
                id={`delete-btn-${recipe.id}`}
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Meta row */}
        <div className="mt-4 flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-slate-400 text-sm">
            <Clock size={14} className="text-amber-400" />
            <span>Prep {recipe.prepTime}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 text-sm">
            <ChefHat size={14} className="text-amber-400" />
            <span>Cook {recipe.cookTime}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 text-sm">
            <Users size={14} className="text-amber-400" />
            <span>Serves {recipe.servings}</span>
          </div>
        </div>

        {/* Tags */}
        {recipe.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {recipe.tags.map(tag => (
              <span
                key={tag}
                className="flex items-center gap-1 text-xs text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full border border-slate-700/40"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Star Rating */}
      <div className="px-6 pb-4 flex items-center gap-2">
        <span className="text-xs text-slate-500 mr-1">Rate this recipe:</span>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            className="star-btn"
            onMouseEnter={() => setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(null)}
            onClick={() => onRating(recipe.id, star)}
            aria-label={`Rate ${star} stars`}
            id={`star-${recipe.id}-${star}`}
          >
            <Star
              size={16}
              className={`transition-colors ${
                displayRating >= star ? 'text-amber-400' : 'text-slate-700'
              }`}
              fill={displayRating >= star ? 'currentColor' : 'none'}
            />
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-slate-700/50" />

      {/* Collapsed preview: first 3 ingredients */}
      <div className="p-6 pt-4">
        {expanded && (
          <div className="mb-3 px-3 py-2 bg-slate-900/40 rounded-xl border border-slate-800/60 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Scale Servings:</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCardServings(prev => Math.max(1, prev - 1));
                  }}
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 font-bold text-xs flex items-center justify-center transition-colors text-slate-300"
                  disabled={cardServings <= 1}
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-amber-400 text-xs">{cardServings}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCardServings(prev => Math.min(20, prev + 1));
                  }}
                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 font-bold text-xs flex items-center justify-center transition-colors text-slate-300"
                  disabled={cardServings >= 20}
                >
                  +
                </button>
              </div>
            </div>
            {onAddToShoppingList && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToShoppingList(recipe, cardServings);
                }}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-800/60 hover:bg-amber-500/10 text-slate-300 hover:text-amber-400 border border-slate-850 hover:border-amber-500/30 text-xs font-semibold transition-all duration-200"
                id={`add-to-cart-btn-${recipe.id}`}
              >
                <ShoppingBag size={13} />
                Add ingredients to Shopping List
              </button>
            )}
          </div>
        )}

        <div className="mb-3">
          <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <BookOpen size={12} />
            Ingredients {cardServings !== recipe.servings && <span className="text-[10px] text-slate-500 font-normal lowercase">(scaled to {cardServings})</span>}
          </h3>
          <ul className="space-y-1">
            {(expanded ? recipe.ingredients : recipe.ingredients.slice(0, 4)).map((ing, i) => {
              const scaledIng = scaleIngredient(ing, recipe.servings, cardServings);
              return (
                <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5 shrink-0">•</span>
                  {scaledIng}
                </li>
              );
            })}
            {!expanded && recipe.ingredients.length > 4 && (
              <li className="text-xs text-slate-500 pl-4">
                +{recipe.ingredients.length - 4} more ingredients…
              </li>
            )}
          </ul>
        </div>

        {/* Expand/collapse/Link action buttons */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => setExpanded(prev => !prev)}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800/60 hover:bg-amber-500/10 text-slate-400 hover:text-amber-400 border border-slate-700/40 hover:border-amber-500/30 text-sm font-medium transition-all duration-200"
            id={`expand-btn-${recipe.id}`}
          >
            {expanded ? (
              <>Hide full recipe <ChevronUp size={15} /></>
            ) : (
              <>View full recipe <ChevronDown size={15} /></>
            )}
          </button>
          
          {expanded && (
            <Link
              href={`/recipe/${recipe.id}`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 text-sm font-bold transition-all duration-200 shadow-md hover:shadow-amber-500/10"
              id={`details-btn-${recipe.id}`}
            >
              View Details Page
            </Link>
          )}
        </div>

        {/* Expanded: full recipe */}
        {expanded && (
          <div className="mt-5 space-y-5 recipe-prose">
            <div>
              <h3>Step-by-Step Instructions</h3>
              <ol className="space-y-3">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-300 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {recipe.tips && recipe.tips.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2">
                  <Lightbulb size={14} /> Chef&apos;s Tips
                </h3>
                <ul className="space-y-1.5">
                  {recipe.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-slate-300 flex gap-2">
                      <span className="text-amber-500 shrink-0">✦</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recipe.nutritionNotes && (
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/40">
                <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">Nutrition Notes</p>
                <p className="text-sm text-slate-400">{recipe.nutritionNotes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

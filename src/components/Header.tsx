'use client';

import { ChefHat, Sparkles, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  onCartClick?: () => void;
  cartCount?: number;
}

export default function Header({ onCartClick, cartCount = 0 }: HeaderProps) {
  return (
    <header className="w-full border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative glow-pulse">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <ChefHat size={20} className="text-slate-900" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text leading-none">Prompt-Chef</h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-0.5">
              AI Recipe Generator
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-800/50 border border-slate-700/50 px-3 py-1.5 rounded-full hidden sm:flex">
            <Sparkles size={12} className="text-amber-400" />
            Powered by AI
          </div>

          {onCartClick && (
            <button
              onClick={onCartClick}
              className="relative p-2 rounded-xl text-slate-400 bg-slate-900 border border-slate-800 hover:text-amber-400 hover:bg-amber-400/10 hover:border-amber-500/25 transition-all duration-200"
              title="Open Shopping List"
              id="cart-toggle-btn"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 animate-pulse-slow">
                  {cartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}


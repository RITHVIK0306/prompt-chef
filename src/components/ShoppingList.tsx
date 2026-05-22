'use client';

import { useState, useRef, useEffect } from 'react';
import {
  X, ShoppingCart, Copy, Plus, Trash2, Edit2, Check,
  Square, CheckSquare, Trash, ShoppingBag
} from 'lucide-react';
import type { ShoppingItem } from '@/hooks/useShoppingList';

interface ShoppingListProps {
  isOpen: boolean;
  onClose: () => void;
  items: ShoppingItem[];
  addCustomItem: (name: string) => void;
  toggleItem: (itemId: string) => void;
  deleteItem: (itemId: string) => void;
  editItem: (itemId: string, newName: string) => void;
  clearChecked: () => void;
  clearAll: () => void;
}

export default function ShoppingList({
  isOpen,
  onClose,
  items,
  addCustomItem,
  toggleItem,
  deleteItem,
  editItem,
  clearChecked,
  clearAll,
}: ShoppingListProps) {
  const [customInput, setCustomInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [copied, setCopied] = useState(false);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Focus the edit input when it opens
  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editingId]);

  // Prevent scroll on body when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    addCustomItem(customInput);
    setCustomInput('');
  };

  const handleStartEdit = (item: ShoppingItem) => {
    setEditingId(item.id);
    setEditValue(item.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editValue.trim() && editValue.trim() !== items.find(i => i.id === id)?.name) {
      editItem(id, editValue);
    }
    setEditingId(null);
  };

  const handleCopyList = async () => {
    if (items.length === 0) return;

    // Group items for copying
    const groups: Record<string, ShoppingItem[]> = {};
    items.forEach(item => {
      const groupKey = item.recipeTitle || 'Custom Items';
      if (!groups[groupKey]) groups[groupKey] = [];
      groups[groupKey].push(item);
    });

    let text = '🛒 PROMPT-CHEF SHOPPING LIST\n\n';
    Object.entries(groups).forEach(([title, groupItems]) => {
      text += `📦 ${title.toUpperCase()}\n`;
      groupItems.forEach(item => {
        text += `${item.checked ? '[x]' : '[ ]'} ${item.name}\n`;
      });
      text += '\n';
    });

    try {
      await navigator.clipboard.writeText(text.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy list', err);
    }
  };

  // Group items by recipeTitle
  const groupedItems: Record<string, ShoppingItem[]> = {};
  items.forEach(item => {
    const key = item.recipeTitle || 'Custom Items';
    if (!groupedItems[key]) {
      groupedItems[key] = [];
    }
    groupedItems[key].push(item);
  });

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full z-50 w-full sm:max-w-md bg-slate-950/95 border-l border-slate-900/80 backdrop-blur-xl shadow-2xl flex flex-col transition-transform duration-300 transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-amber-400" size={22} />
            <h2 className="text-lg font-bold text-slate-100">Shopping List</h2>
            {items.length > 0 && (
              <span className="bg-amber-500/10 text-amber-400 text-xs font-semibold px-2 py-0.5 rounded-full border border-amber-500/20">
                {items.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900 transition-colors"
            aria-label="Close Shopping List"
          >
            <X size={20} />
          </button>
        </div>

        {/* Custom Item Form */}
        <div className="p-6 pb-4 border-b border-slate-900/60">
          <form onSubmit={handleAddCustom} className="flex gap-2">
            <input
              type="text"
              placeholder="Add custom grocery item..."
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              className="flex-1 bg-slate-900/80 border border-slate-800 focus:border-amber-500/50 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none transition-all placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 rounded-xl flex items-center justify-center transition-colors hover:shadow-lg hover:shadow-amber-500/10 shrink-0"
              aria-label="Add item"
            >
              <Plus size={18} className="stroke-[2.5]" />
            </button>
          </form>

          {/* Quick Actions */}
          {items.length > 0 && (
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={handleCopyList}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 hover:bg-amber-500/5 text-xs font-semibold transition-all"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    Copy List
                  </>
                )}
              </button>
              <button
                onClick={clearChecked}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 text-xs font-semibold transition-all"
              >
                <Trash2 size={13} />
                Clear Checked
              </button>
              <button
                onClick={() => {
                  if (confirm('Clear the entire shopping list?')) {
                    clearAll();
                  }
                }}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-500 hover:text-rose-500 hover:bg-rose-500/5 transition-all"
                title="Clear all items"
              >
                <Trash size={13} />
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Shopping items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-center">
                  <ShoppingCart size={28} className="text-slate-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center text-[10px] text-slate-950 font-bold">
                  !
                </div>
              </div>
              <h3 className="text-sm font-bold text-slate-400">Your shopping list is empty</h3>
              <p className="text-xs text-slate-600 max-w-[200px] mt-1 leading-relaxed">
                Add ingredients from any recipe card or custom-add items to compile your list!
              </p>
            </div>
          ) : (
            Object.entries(groupedItems).map(([recipeTitle, groupItems]) => (
              <div key={recipeTitle} className="space-y-2">
                <h4 className="text-xs font-bold text-amber-500/80 tracking-wider uppercase bg-slate-900/30 border border-slate-900/50 py-1.5 px-3 rounded-lg truncate">
                  {recipeTitle}
                </h4>
                <ul className="space-y-1.5 pl-1">
                  {groupItems.map(item => {
                    const isEditing = editingId === item.id;
                    return (
                      <li
                        key={item.id}
                        className={`group flex items-center justify-between p-2 rounded-xl border transition-all duration-150 ${
                          item.checked
                            ? 'bg-slate-900/10 border-slate-900/40 opacity-40'
                            : 'bg-slate-900/40 hover:bg-slate-900/80 border-slate-900/60 hover:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          {/* Checkbox button */}
                          <button
                            onClick={() => toggleItem(item.id)}
                            className="text-slate-500 hover:text-amber-400 transition-colors shrink-0"
                            aria-label={item.checked ? 'Mark unchecked' : 'Mark checked'}
                          >
                            {item.checked ? (
                              <CheckSquare size={17} className="text-amber-400" />
                            ) : (
                              <Square size={17} />
                            )}
                          </button>

                          {/* Editing state vs display text */}
                          {isEditing ? (
                            <input
                              ref={editInputRef}
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={() => handleSaveEdit(item.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(item.id);
                                if (e.key === 'Escape') setEditingId(null);
                              }}
                              className="flex-1 bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                            />
                          ) : (
                            <span
                              onClick={() => toggleItem(item.id)}
                              className={`text-sm leading-tight cursor-pointer truncate ${
                                item.checked ? 'line-through text-slate-500' : 'text-slate-300'
                              }`}
                            >
                              {item.name}
                            </span>
                          )}
                        </div>

                        {/* Inline Actions */}
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0">
                          {!item.checked && !isEditing && (
                            <button
                              onClick={() => handleStartEdit(item)}
                              className="p-1 rounded text-slate-500 hover:text-amber-400 hover:bg-slate-800 transition-all"
                              title="Edit item name"
                            >
                              <Edit2 size={13} />
                            </button>
                          )}
                          {isEditing && (
                            <button
                              onClick={() => handleSaveEdit(item.id)}
                              className="p-1 rounded text-emerald-400 hover:bg-slate-800 transition-all"
                              title="Save edit"
                            >
                              <Check size={13} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteItem(item.id)}
                            className="p-1 rounded text-slate-500 hover:text-rose-500 hover:bg-slate-800 transition-all"
                            title="Delete item"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import RecipeApp from '@/components/RecipeApp';
import ShoppingList from '@/components/ShoppingList';
import { useShoppingList } from '@/hooks/useShoppingList';

export default function HomePage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const {
    shoppingList,
    addCustomItem,
    toggleItem,
    deleteItem,
    editItem,
    clearChecked,
    clearAll,
  } = useShoppingList();

  const activeCartCount = shoppingList.filter(item => !item.checked).length;

  return (
    <main className="min-h-screen flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} cartCount={activeCartCount} />
      <RecipeApp />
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
    </main>
  );
}

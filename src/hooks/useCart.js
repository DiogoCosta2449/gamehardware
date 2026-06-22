import { useMemo } from 'react';
import { usePersistedState } from './usePersistedState';

export function useCart(key = 'gh_cart', initialItems = []) {
  const [cartItems, setCartItems] = usePersistedState(key, initialItems);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCartItems((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const total = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price || 0), 0).toFixed(2),
    [cartItems]
  );

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    total
  };
}

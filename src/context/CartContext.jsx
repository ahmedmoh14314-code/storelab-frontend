import { createContext, useContext, useMemo, useState } from 'react';

// Client-side cart state for the UI.
// When connecting the API, swap these functions for API calls.
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ product, quantity }]

  const value = useMemo(() => {
    const clampQty = (product, qty) => Math.max(1, Math.min(qty, product.stock));

    const addItem = (product, qty = 1) =>
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: clampQty(product, i.quantity + qty) }
              : i,
          );
        }
        return [...prev, { product, quantity: clampQty(product, qty) }];
      });

    const updateQty = (productId, qty) =>
      setItems((prev) =>
        prev.map((i) =>
          i.product.id === productId ? { ...i, quantity: clampQty(i.product, qty) } : i,
        ),
      );

    const removeItem = (productId) =>
      setItems((prev) => prev.filter((i) => i.product.id !== productId));

    const clear = () => setItems([]);

    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    return { items, addItem, updateQty, removeItem, clear, count, subtotal };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);

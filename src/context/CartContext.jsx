import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { notifications } from '@mantine/notifications';
import { useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from './AuthContext';
import * as cartApi from '../services/orders';

const CartContext = createContext(null);

const notifyError = (error) =>
  notifications.show({ color: 'red', title: 'Something went wrong', message: error.message });

// Server-backed cart. Items: [{ id, quantity, product }]
export function CartProvider({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      setItems(await cartApi.getCart());
    } catch (error) {
      notifyError(error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = useCallback(
    async (product, quantity = 1) => {
      if (!user) {
        notifications.show({ color: 'navy', title: 'Please sign in', message: 'Sign in to add products to your cart.' });
        navigate('/login', { state: { from: location.pathname } });
        return false;
      }
      try {
        await cartApi.addCartItem(product.id, quantity);
        await refresh();
        notifications.show({ color: 'teal', title: 'Added to cart', message: `${quantity} × ${product.name}` });
        return true;
      } catch (error) {
        notifyError(error);
        return false;
      }
    },
    [user, navigate, location.pathname, refresh],
  );

  const updateQty = useCallback(
    async (itemId, quantity) => {
      if (quantity < 1) return;
      try {
        await cartApi.updateCartItem(itemId, quantity);
        setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
      } catch (error) {
        notifyError(error);
      }
    },
    [],
  );

  const removeItem = useCallback(async (itemId) => {
    try {
      await cartApi.removeCartItem(itemId);
      setItems((prev) => prev.filter((i) => i.id !== itemId));
    } catch (error) {
      notifyError(error);
    }
  }, []);

  const clear = useCallback(async () => {
    try {
      await Promise.all(items.map((i) => cartApi.removeCartItem(i.id)));
    } catch (error) {
      notifyError(error);
    }
    await refresh();
  }, [items, refresh]);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    return { items, loading, count, subtotal, addItem, updateQty, removeItem, clear, refresh };
  }, [items, loading, addItem, updateQty, removeItem, clear, refresh]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);

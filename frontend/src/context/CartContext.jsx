import { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('mealnest_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2400);
  };

  useEffect(() => {
    if (!user) {
      localStorage.setItem('mealnest_cart', JSON.stringify(items));
    }
  }, [items, user]);

  useEffect(() => {
    const syncCart = async () => {
      if (!user) return;
      try {
        const res = await axiosClient.get('/cart');
        setItems(res.data?.items || []);
      } catch {
        // Keep current state if backend is unreachable
      }
    };
    syncCart();
  }, [user]);

  const addItem = async (food, quantity = 1) => {
    if (!food.available) return;

    if (user) {
      try {
        const res = await axiosClient.post('/cart/items', {
          foodItemId: food.id,
          quantity
        });
        setItems(res.data?.items || []);
        showToast(`${food.name} added to cart`);
      } catch (err) {
        showToast(err.response?.data?.message || 'Unable to add item to cart');
      }
      return;
    }

    setItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...food, foodItemId: food.id, quantity }];
    });
    showToast(`${food.name} added to cart`);
  };

  const updateQuantity = async (id, delta) => {
    const target = items.find((item) => item.id === id);
    if (!target) return;

    const nextQty = target.quantity + delta;

    if (user) {
      try {
        const res =
          nextQty <= 0
            ? await axiosClient.delete(`/cart/items/${id}`)
            : await axiosClient.put(`/cart/items/${id}`, { quantity: nextQty });
        setItems(res.data?.items || []);
      } catch (err) {
        showToast(err.response?.data?.message || 'Unable to update quantity');
      }
      return;
    }

    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = async (id) => {
    if (user) {
      try {
        const res = await axiosClient.delete(`/cart/items/${id}`);
        setItems(res.data?.items || []);
      } catch (err) {
        showToast(err.response?.data?.message || 'Unable to remove item');
      }
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('mealnest_cart');
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        setItems,
        itemCount,
        subtotal,
        drawerOpen,
        setDrawerOpen,
        toast,
        showToast,
        addItem,
        updateQuantity,
        removeItem,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

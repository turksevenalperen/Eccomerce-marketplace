import { create } from 'zustand';
import { Cart } from '@/lib/types';
import { cartAPI } from '@/lib/api';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  
  fetchCart: async () => {
    try {
      set({ isLoading: true });
      const { data } = await cartAPI.get();
      set({ cart: data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  
  addToCart: async (productId, quantity = 1) => {
    try {
      const { data } = await cartAPI.addItem(productId, quantity);
      set({ cart: data });
    } catch (error) {
      throw error;
    }
  },
  
  updateQuantity: async (itemId, quantity) => {
    try {
      const { data } = await cartAPI.updateItem(itemId, quantity);
      set({ cart: data });
    } catch (error) {
      throw error;
    }
  },
  
  removeItem: async (itemId) => {
    try {
      await cartAPI.removeItem(itemId);
      set((state) => ({
        cart: state.cart ? {
          ...state.cart,
          items: state.cart.items.filter(item => item.id !== itemId)
        } : null
      }));
    } catch (error) {
      throw error;
    }
  },
  
  clearCart: async () => {
    try {
      await cartAPI.clear();
      set({ cart: null });
    } catch (error) {
      throw error;
    }
  },
}));
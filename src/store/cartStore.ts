import { create } from 'zustand';

export interface CartState {
  items: Record<string, number>;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},
  addItem: (id: string) => set((state) => {
    const currentQuantity = state.items[id] || 0;
    return {
      items: {
        ...state.items,
        [id]: currentQuantity + 1
      }
    };
  }),
  removeItem: (id: string) => set((state) => {
    const currentQuantity = state.items[id] || 0;
    if (currentQuantity <= 1) {
      const newItems = { ...state.items };
      delete newItems[id];
      return { items: newItems };
    }
    return {
      items: {
        ...state.items,
        [id]: currentQuantity - 1
      }
    };
  })
}));

export const getTotalItems = (state: CartState) => {
  return Object.values(state.items).reduce((sum, qty) => sum + qty, 0);
};

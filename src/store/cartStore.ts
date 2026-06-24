import { create } from 'zustand';

interface CartState {
  count: number;
  items: string[];
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  count: 0,
  items: [],
  addItem: (id: string) => set((state) => ({ 
    items: [...state.items, id],
    count: state.count + 1 
  })),
  removeItem: (id: string) => set((state) => ({ 
    items: state.items.filter((item) => item !== id),
    count: state.count - 1 
  })),
}));

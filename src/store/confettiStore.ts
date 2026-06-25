import { create } from 'zustand';

interface ConfettiState {
  fire: number;
  triggerConfetti: () => void;
}

export const useConfettiStore = create<ConfettiState>((set) => ({
  fire: 0,
  triggerConfetti: () => set((state) => ({ fire: state.fire + 1 })),
}));

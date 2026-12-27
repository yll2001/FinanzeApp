import { create } from 'zustand';

const TOAST_MS = 3500;
let timer: ReturnType<typeof setTimeout> | undefined;

export const useToastStore = create<{ message: string; show: (message: string) => void }>()((set) => ({
  message: '',
  show: (message) => {
    clearTimeout(timer);
    set({ message });
    timer = setTimeout(() => set({ message: '' }), TOAST_MS);
  },
}));

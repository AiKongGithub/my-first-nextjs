import { create } from "zustand";

// 1. กำหนด Type ของ State
interface CounterState {
  count: number;
  // Actions
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (value: number) => void;
}

// 2. สร้าง Store
export const useCounterStore = create<CounterState>((set) => ({
  // Initial State
  count: 0,

  // Actions - ฟังก์ชันที่เปลี่ยนแปลง state
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
  setCount: (value) => set({ count: value }),
}));

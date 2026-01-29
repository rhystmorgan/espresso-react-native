import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ThemeStore = {
  selectedThemeIndex: number | null;
  setSelectedThemeIndex: (index: number) => void;
  reset: () => void;
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      selectedThemeIndex: null,
      setSelectedThemeIndex: (index: number) => set({ selectedThemeIndex: index }),
      reset: () => set({ selectedThemeIndex: null }),
    }),
    {
      name: 'theme-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);


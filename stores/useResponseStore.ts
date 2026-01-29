import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ResponseStore = {
  response: string | null;
  setResponse: (response: string) => void;
  reset: () => void;
};

export const useResponseStore = create<ResponseStore>()(
  persist(
    (set) => ({
      response: '',
      setResponse: (response) => set({ response }),
      reset: () => set({ response: '' }),
    }),
    {
      name: 'response-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

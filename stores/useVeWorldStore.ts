import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type VeWorldStore = {
  veWorldPublicKey: string | null;
  keyPair: { secretKey: string; publicKey: string } | null;
  address: string | null;
  session: string | null;
  setVeWorldPublicKey: (veWorldPublicKey: string | null) => void;
  setKeyPair: (
    keyPair: { secretKey: string; publicKey: string } | null
  ) => void;
  setAddress: (address: string | null) => void;
  setSession: (session: string | null) => void;
  reset: () => void;
};

export const useVeWorldStore = create<VeWorldStore>()(
  persist(
    (set) => ({
      keyPair: null,
      veWorldPublicKey: null,
      address: null,
      session: null,
      setVeWorldPublicKey: (veWorldPublicKey: string | null) =>
        set({ veWorldPublicKey }),
      setKeyPair: (keyPair: { secretKey: string; publicKey: string } | null) =>
        set({ keyPair }),
      setAddress: (address: string | null) => set({ address }),
      setSession: (session: string | null) => set({ session }),
      reset: () =>
        set({
          keyPair: null,
          veWorldPublicKey: null,
          address: null,
          session: null,
        }),
    }),
    {
      name: 'veworld-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

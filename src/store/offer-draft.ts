import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Currency } from '@/types';

interface OfferDraft {
  name: string;
  city: string;
  currency: Currency;
  min: number;
  max: number;
  set: (patch: Partial<Omit<OfferDraft, 'set' | 'reset'>>) => void;
  reset: () => void;
}

const initial = { name: '', city: '', currency: 'XOF' as Currency, min: 30000, max: 60000 };

export const useOfferDraft = create<OfferDraft>()(
  persist(
    (set) => ({ ...initial, set: (patch) => set(patch), reset: () => set(initial) }),
    { name: 'taskd-offer-draft' },
  ),
);

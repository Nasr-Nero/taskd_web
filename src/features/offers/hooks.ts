'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchOffer, fetchOffers } from './api';

export const useOffers = (query = '') =>
  useQuery({ queryKey: ['offers', query], queryFn: () => fetchOffers(query) });

export const useOffer = (id: string) => useQuery({ queryKey: ['offer', id], queryFn: () => fetchOffer(id) });

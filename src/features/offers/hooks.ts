'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchOffer, fetchOffers } from './api';

export const useOffers = (query = '', skill?: string) =>
  useQuery({ queryKey: ['offers', query, skill], queryFn: () => fetchOffers(query, skill) });

export const useOffer = (id: string) => useQuery({ queryKey: ['offer', id], queryFn: () => fetchOffer(id) });

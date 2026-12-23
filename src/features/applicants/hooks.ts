'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchApplicant, fetchApplicants } from './api';

export const useApplicants = (offerId: string, enabled = true) =>
  useQuery({ queryKey: ['applicants', offerId], queryFn: () => fetchApplicants(offerId), enabled: enabled && Boolean(offerId) });
export const useApplicant = (id: string) => useQuery({ queryKey: ['applicant', id], queryFn: () => fetchApplicant(id) });

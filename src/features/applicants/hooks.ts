'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchApplicant, fetchApplicants } from './api';

export const useApplicants = (offerId: string) => useQuery({ queryKey: ['applicants', offerId], queryFn: () => fetchApplicants(offerId) });
export const useApplicant = (id: string) => useQuery({ queryKey: ['applicant', id], queryFn: () => fetchApplicant(id) });

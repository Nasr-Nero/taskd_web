'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchQuiz } from './api';

export const useQuiz = (id: string) => useQuery({ queryKey: ['quiz', id], queryFn: () => fetchQuiz(id) });

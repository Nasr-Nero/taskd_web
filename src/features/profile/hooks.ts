'use client';

import { useMutation } from '@tanstack/react-query';
import { saveCv } from './api';

export const useSaveCv = () => useMutation({ mutationFn: saveCv });

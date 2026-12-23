'use client';

import { useMutation } from '@tanstack/react-query';
import { createTask, type CreateTaskPayload } from './api';

export const useCreateTask = () =>
  useMutation({
    mutationFn: ({ offerId, payload }: { offerId: string | number; payload: CreateTaskPayload }) =>
      createTask(offerId, payload),
  });

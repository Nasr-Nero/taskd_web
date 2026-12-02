'use client';

import { useMutation } from '@tanstack/react-query';
import { createTask } from './api';

export const useCreateTask = () => useMutation({ mutationFn: createTask });

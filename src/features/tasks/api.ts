import { api } from '@/lib/api-client';
import type { Task } from '@/types';

export const createTask = (task: Omit<Task, 'id'>) => api.post<Task>('/tasks', task);

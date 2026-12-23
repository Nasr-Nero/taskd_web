import { api } from '@/lib/api-client';
import { ApiError } from '@/lib/api-client';
import type { Attachment, Task } from '@/types';

export const createTask = (task: Omit<Task, 'id'>) => api.post<Task>('/tasks', task);

export async function uploadAttachment(file: File): Promise<Attachment> {
  const formData = new FormData();
  formData.append('file', file);

  const response: unknown = await api.post('/uploads', formData);
  if (typeof response !== 'object' || response === null || !('data' in response)) {
    throw new ApiError(502, 'L’API de fichiers a renvoyé une réponse invalide.');
  }

  const data = response.data;
  if (
    typeof data !== 'object'
    || data === null
    || !('id' in data)
    || (typeof data.id !== 'string' && typeof data.id !== 'number')
    || !('name' in data)
    || typeof data.name !== 'string'
    || !('size' in data)
    || typeof data.size !== 'number'
    || !('url' in data)
    || typeof data.url !== 'string'
  ) {
    throw new ApiError(502, 'L’API de fichiers a renvoyé un fichier dans un format inattendu.');
  }

  return {
    id: String(data.id),
    name: data.name,
    size: data.size,
    url: data.url,
    progress: 100,
  };
}

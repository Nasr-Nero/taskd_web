import { api } from '@/lib/api-client';
import { ApiError } from '@/lib/api-client';
import type { Attachment, Currency, Level, Task } from '@/types';

export interface CreateTaskPayload {
  title: string;
  description: string;
  deadline: string;
  skills: string[];
  level: Level;
  currency: Currency;
  budgetMin: number;
  budgetMax: number;
  attachmentIds: string[];
}

export interface BackendTask {
  id: number;
  offerId: number;
  title: string;
  description: string;
  deadline: string;
  skills: string[];
  level: Level;
  currency: Currency;
  budgetMin: number;
  budgetMax: number;
  attachmentIds: string[];
}

export const createTask = (offerId: string | number, payload: CreateTaskPayload) =>
  api.post<BackendTask>(`/offers/${offerId}/tasks`, payload);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function fetchOfferTasks(offerId: string | number): Promise<Task[]> {
  const response: unknown = await api.get(`/offers/${offerId}/tasks`);
  if (!Array.isArray(response)) {
    throw new ApiError(502, 'L’API des tâches a renvoyé une liste invalide.');
  }
  return response.map((raw) => {
    if (
      !isRecord(raw)
      || typeof raw.id !== 'number'
      || typeof raw.title !== 'string'
      || typeof raw.description !== 'string'
      || typeof raw.deadline !== 'string'
      || !Array.isArray(raw.skills)
      || typeof raw.level !== 'string'
      || typeof raw.currency !== 'string'
      || typeof raw.budgetMin !== 'number'
      || typeof raw.budgetMax !== 'number'
    ) {
      throw new ApiError(502, 'L’API a renvoyé une tâche dans un format inattendu.');
    }
    return {
      id: String(raw.id),
      title: raw.title,
      description: raw.description,
      deadline: raw.deadline,
      skills: raw.skills as string[],
      level: raw.level as Level,
      budget: {
        currency: raw.currency as Currency,
        min: raw.budgetMin,
        max: raw.budgetMax,
      },
      attachments: [],
    };
  });
}

export async function uploadAttachment(file: File): Promise<Attachment> {
  const formData = new FormData();
  formData.append('file', file);

  const response: unknown = await api.post('/uploads', formData);
  const data = typeof response === 'object' && response !== null && 'data' in response
    ? (response as { data: unknown }).data
    : response;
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

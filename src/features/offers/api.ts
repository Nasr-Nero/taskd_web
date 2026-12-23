import { ApiError, api } from '@/lib/api-client';
import type { Offer } from '@/types';

type BackendOffer = {
  id: number | string;
  title: string;
  city: string;
  budget: number;
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED';
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseBackendOffer(value: unknown): BackendOffer {
  const status = isRecord(value) ? value.status : undefined;
  if (
    !isRecord(value)
    || (typeof value.id !== 'string' && typeof value.id !== 'number')
    || typeof value.title !== 'string'
    || typeof value.city !== 'string'
    || typeof value.budget !== 'number'
    || !Number.isFinite(value.budget)
    || (status !== 'OPEN' && status !== 'IN_PROGRESS' && status !== 'COMPLETED')
  ) {
    throw new ApiError(502, 'L’API a renvoyé une offre dans un format inattendu.');
  }

  return {
    id: value.id,
    title: value.title,
    city: value.city,
    budget: value.budget,
    status,
  };
}

function toOffer(value: BackendOffer): Offer {
  return {
    id: String(value.id),
    title: value.title,
    city: value.city,
    status: value.status,
    budget: { currency: 'XOF', min: value.budget, max: value.budget },
  };
}

export async function fetchOffers(query = ''): Promise<Offer[]> {
  const response: unknown = await api.get('/offers');
  if (!isRecord(response) || !Array.isArray(response.data)) {
    throw new ApiError(502, 'L’API des offres a renvoyé une liste invalide.');
  }

  const offers = response.data.map(parseBackendOffer).map(toOffer);
  const q = query.trim().toLocaleLowerCase();
  return offers.filter((offer) => !q || offer.title.toLocaleLowerCase().includes(q));
}

export async function fetchOffer(id: string): Promise<Offer | undefined> {
  const offers = await fetchOffers();
  return offers.find((offer) => offer.id === id);
}

export async function createOffer(input: {
  title: string;
  city: string;
  budget: number;
}): Promise<Offer> {
  const response: unknown = await api.post('/offers', input);
  if (!isRecord(response) || !isRecord(response.data)) {
    throw new ApiError(502, 'L’API des offres a renvoyé une réponse invalide.');
  }
  return toOffer(parseBackendOffer(response.data));
}

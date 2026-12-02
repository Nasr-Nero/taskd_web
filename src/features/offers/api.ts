import { offers } from '@/lib/mock-data';
import type { Offer } from '@/types';

// TODO: remplacer par api.get<Offer[]>('/offers') quand le back est prêt.
export async function fetchOffers(query = '', skill?: string): Promise<Offer[]> {
  const q = query.trim().toLowerCase();
  return offers.filter(
    (o) => (!q || o.title.toLowerCase().includes(q)) && (!skill || o.skills.includes(skill)),
  );
}

export async function fetchOffer(id: string): Promise<Offer | undefined> {
  return offers.find((o) => o.id === id);
}

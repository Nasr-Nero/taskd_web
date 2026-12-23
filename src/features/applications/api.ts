import { ApiError, api } from '@/lib/api-client';

export interface Application {
  id: number;
  offerId: number;
  applicantName: string;
  proposedRate: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function createApplication(
  offerId: string,
  applicantName: string,
  proposedRate: number,
): Promise<Application> {
  const numericOfferId = Number(offerId);
  if (!Number.isSafeInteger(numericOfferId) || numericOfferId <= 0) {
    throw new ApiError(400, 'Identifiant d’offre invalide.');
  }
  if (!applicantName.trim()) {
    throw new ApiError(400, 'Veuillez saisir votre nom.');
  }
  if (!Number.isSafeInteger(proposedRate) || proposedRate <= 0) {
    throw new ApiError(400, 'Votre tarif doit être un nombre entier positif.');
  }

  const response: unknown = await api.post('/applications', {
    offerId: numericOfferId,
    applicantName: applicantName.trim(),
    proposedRate,
  });

  if (!isRecord(response) || !isRecord(response.data)) {
    throw new ApiError(502, 'L’API des candidatures a renvoyé une réponse invalide.');
  }

  const value = response.data;
  if (
    typeof value.id !== 'number'
    || value.offerId !== numericOfferId
    || typeof value.applicantName !== 'string'
    || typeof value.proposedRate !== 'number'
    || (value.status !== 'PENDING' && value.status !== 'ACCEPTED' && value.status !== 'REJECTED')
  ) {
    throw new ApiError(502, 'L’API a renvoyé une candidature dans un format inattendu.');
  }

  return {
    id: value.id,
    offerId: value.offerId,
    applicantName: value.applicantName,
    proposedRate: value.proposedRate,
    status: value.status,
  };
}

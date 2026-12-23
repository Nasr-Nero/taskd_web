export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

function isFormData(body: unknown): body is FormData {
  return typeof FormData !== 'undefined' && body instanceof FormData;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
  if (!baseUrl) {
    throw new ApiError(0, 'L’URL de l’API est manquante. Configurez NEXT_PUBLIC_API_URL.');
  }

  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const normalizedPath = path.replace(/^\/+/, '');
  let res: Response;
  try {
    res = await fetch(`${baseUrl}/${normalizedPath}`, {
      ...init,
      headers,
      credentials: 'include',
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError(0, 'Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.');
    }
    throw error;
  }

  const text = await res.text();
  let payload: unknown;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!res.ok) {
    const message = isRecord(payload) && typeof payload.message === 'string'
      ? payload.message
      : 'Une erreur est survenue. Réessayez.';
    throw new ApiError(res.status, message);
  }

  if (!text) return undefined as T;
  if (typeof payload === 'string') {
    throw new ApiError(res.status, 'Le serveur a renvoyé une réponse qui n’est pas au format JSON.');
  }
  return payload as T;
}

export const api = {
  get: <T,>(path: string) => apiFetch<T>(path),
  post: <T,>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: 'POST', body: isFormData(body) ? body : JSON.stringify(body) }),
  put: <T,>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: 'PUT', body: isFormData(body) ? body : JSON.stringify(body) }),
  delete: <T,>(path: string) => apiFetch<T>(path, { method: 'DELETE' }),
};

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.status > 0
      ? `La requête a échoué (erreur ${error.status}). ${error.message}`
      : error.message;
  }
  return 'Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.';
}

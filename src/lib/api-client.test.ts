import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, api, apiFetch, getApiErrorMessage } from './api-client';

const BASE_URL = 'http://api.test/api/v1';

describe('US-30 Client API du frontend', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('Given no API URL, When a request is sent, Then a configuration error is raised', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', '');

    const promise = apiFetch('offers');

    await expect(promise).rejects.toMatchObject({
      status: 0,
      message: 'L’URL de l’API est manquante. Configurez NEXT_PUBLIC_API_URL.',
    });
  });

  it('Given a successful JSON response, When a request is sent, Then the parsed payload is returned', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', `${BASE_URL}/`);
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: [] }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await api.get('/offers');

    expect(result).toEqual({ data: [] });
  });

  it('Given a JSON body, When a POST request is sent, Then JSON headers and credentials are included', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { id: 1 } }), { status: 201 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await api.post('/offers', { title: 'Site web' });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect({
      url,
      method: init.method,
      body: init.body,
      credentials: init.credentials,
      contentType: (init.headers as Headers).get('Content-Type'),
    }).toEqual({
      url: `${BASE_URL}/offers`,
      method: 'POST',
      body: '{"title":"Site web"}',
      credentials: 'include',
      contentType: 'application/json',
    });
  });

  it('Given a FormData body, When a POST request is sent, Then the form data is forwarded without JSON content type', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { id: 1 } }), { status: 201 }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const form = new FormData();
    form.append('file', 'content');

    await api.post('/uploads', form);

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect({
      body: init.body,
      contentType: (init.headers as Headers).get('Content-Type'),
    }).toEqual({ body: form, contentType: null });
  });

  it('Given a PUT request, When it is sent, Then the PUT method is used', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: {} }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await api.put('/offers/1', { title: 'Site web' });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'PUT' });
  });

  it('Given a DELETE request, When it is sent, Then the DELETE method is used', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', fetchMock);

    await api.delete('/offers/1');

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'DELETE' });
  });

  it('Given an error response with a JSON message, When a request is sent, Then the API error carries the message', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: 'Offre introuvable' }), { status: 404 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const promise = apiFetch('offers/1');

    await expect(promise).rejects.toMatchObject({ status: 404, message: 'Offre introuvable' });
  });

  it('Given an error response without JSON, When a request is sent, Then a generic API error is raised', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(new Response('Bad gateway', { status: 502 }));
    vi.stubGlobal('fetch', fetchMock);

    const promise = apiFetch('offers');

    await expect(promise).rejects.toMatchObject({
      status: 502,
      message: 'Une erreur est survenue. Réessayez.',
    });
  });

  it('Given a successful non-JSON response, When a request is sent, Then a format error is raised', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(new Response('hello', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const promise = apiFetch('health');

    await expect(promise).rejects.toMatchObject({
      status: 200,
      message: 'Le serveur a renvoyé une réponse qui n’est pas au format JSON.',
    });
  });

  it('Given an empty response, When a request is sent, Then undefined is returned', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', fetchMock);

    const result = await apiFetch('offers/1');

    expect(result).toBeUndefined();
  });

  it('Given a network failure, When a request is sent, Then a connection error is raised', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('fetch failed'));
    vi.stubGlobal('fetch', fetchMock);

    const promise = apiFetch('offers');

    await expect(promise).rejects.toMatchObject({
      status: 0,
      message: 'Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.',
    });
  });

  it('Given an unexpected fetch failure, When a request is sent, Then the original error is rethrown', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', BASE_URL);
    const fetchMock = vi.fn().mockRejectedValue(new Error('unexpected failure'));
    vi.stubGlobal('fetch', fetchMock);

    const promise = apiFetch('offers');

    await expect(promise).rejects.toThrow('unexpected failure');
  });

  it('Given an API error with a status, When its message is formatted, Then the status is included', () => {
    const error = new ApiError(404, 'Offre introuvable');

    const message = getApiErrorMessage(error);

    expect(message).toBe('La requête a échoué (erreur 404). Offre introuvable');
  });

  it('Given an API error without a status, When its message is formatted, Then the raw message is returned', () => {
    const error = new ApiError(0, 'Configuration manquante');

    const message = getApiErrorMessage(error);

    expect(message).toBe('Configuration manquante');
  });

  it('Given an unknown error, When its message is formatted, Then a connection message is returned', () => {
    const error = new Error('unknown');

    const message = getApiErrorMessage(error);

    expect(message).toBe('Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.');
  });
});

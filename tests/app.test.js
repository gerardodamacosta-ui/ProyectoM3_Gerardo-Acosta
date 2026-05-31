import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchZoroReply } from '../src/utils.js';

describe('fetchZoroReply', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('retorna el reply cuando la API responde 200', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'Nada me detendrá.' }),
    }));

    const result = await fetchZoroReply([{ role: 'user', text: 'Hola' }]);
    expect(result).toBe('Nada me detendrá.');
  });

  it('lanza un error descriptivo si la respuesta no es ok', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    }));

    await expect(
      fetchZoroReply([{ role: 'user', text: 'Hola' }])
    ).rejects.toThrow('Error 500: Internal Server Error');
  });

  it('llama a /api/functions con el body correcto', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'Interesante.' }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const messages = [{ role: 'user', text: 'Cuéntame algo' }];
    await fetchZoroReply(messages);

    expect(mockFetch).toHaveBeenCalledWith('/api/functions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });
  });

  it('propaga el error si fetch falla por falta de red', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')));

    await expect(
      fetchZoroReply([{ role: 'user', text: 'Hola' }])
    ).rejects.toThrow('Network error');
  });
});

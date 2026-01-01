const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function createShortUrl(originalUrl: string) {
  const res = await fetch(`${BASE_URL}/urls`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ originalUrl }),
  });

  if (!res.ok) {
    throw new Error('Failed to create short URL');
  }

  return res.json();
}

export async function getStats(code: string) {
  const res = await fetch(`${BASE_URL}/urls/${code}/stats`);
  if (!res.ok) {
    throw new Error('Failed to fetch stats');
  }
  return res.json();
}

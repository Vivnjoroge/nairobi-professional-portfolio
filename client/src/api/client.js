const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
async function request(path, options = {}) {
  const token = localStorage.getItem('nuru-admin-token');
  const res = await fetch(base + path, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({ error: 'Unexpected response' }));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}
export const api = {
  get: (p) => request(p),
  post: (p, b) => request(p, { method: 'POST', body: JSON.stringify(b) }),
  patch: (p, b) => request(p, { method: 'PATCH', body: JSON.stringify(b) }),
  put: (p, b) => request(p, { method: 'PUT', body: JSON.stringify(b) }),
  del: (p) => request(p, { method: 'DELETE' }),
};

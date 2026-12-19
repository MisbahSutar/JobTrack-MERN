const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export const applicationApi = {
  list: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/applications${query ? `?${query}` : ''}`);
  },
  create: (payload) => request('/applications', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/applications/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/applications/${id}`, { method: 'DELETE' })
};

const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

const parseResponse = async (response) => {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const request = async (url, options = {}) => {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await parseResponse(response);
  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }
  return data;
};

export const getItems = (params = {}, signal) => {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, value]) => value))
  ).toString();
  return request(`/items${query ? `?${query}` : ''}`, signal ? { signal } : {});
};

export const getItem = (id) => request(`/items/${id}`);
export const createItem = (item) => request('/items', { method: 'POST', body: JSON.stringify(item) });
export const updateItem = (id, updates) => request(`/items/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
export const deleteItem = (id) => request(`/items/${id}`, { method: 'DELETE' });

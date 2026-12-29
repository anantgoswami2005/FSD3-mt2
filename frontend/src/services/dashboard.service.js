export const getDashboardStats = async () => {
  const apiUrl = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');
  const response = await fetch(`${apiUrl}/dashboard`);
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }
  if (!response.ok) {
    throw new Error(data?.message || `Unable to load dashboard (${response.status})`);
  }
  return data;
};

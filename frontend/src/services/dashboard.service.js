export const getDashboardStats = async () => {
  const apiUrl = import.meta.env.VITE_API_URL || '/api';
  const response = await fetch(`${apiUrl}/dashboard`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Unable to load dashboard');
  return data;
};

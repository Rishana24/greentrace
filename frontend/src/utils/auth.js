export function getStoredUser() {
  try {
    const stored = localStorage.getItem('user');
    if (!stored) return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function getToken() {
  const user = getStoredUser();
  return user?.token || null;
}
export function getAuthHeader() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function hasValidSession() {
  return !!getToken();
}
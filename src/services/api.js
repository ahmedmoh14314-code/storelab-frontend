// Small fetch wrapper for the Laravel API (Sanctum Bearer tokens).

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api';
const TOKEN_KEY = 'storelab_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message);
    this.status = status;
    this.errors = errors; // Laravel validation errors: { field: [messages] }
  }
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const token = tokenStorage.get();

  // FormData (file uploads) sets its own multipart Content-Type.
  const isForm = body instanceof FormData;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body && !isForm ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: isForm ? body : body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Is the API running?', 0);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      tokenStorage.clear();
      window.dispatchEvent(new Event('storelab:unauthorized'));
    }
    throw new ApiError(data.message || `Request failed (${response.status})`, response.status, data.errors);
  }

  return data;
}

// Maps Laravel validation errors to Mantine form errors ({ field: 'first message' }).
export const toFormErrors = (error) =>
  Object.fromEntries(Object.entries(error?.errors ?? {}).map(([field, messages]) => [field, messages[0]]));

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import * as authApi from '../services/auth';
import { tokenStorage } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Only "loading" when there is a saved token to verify.
  const [loading, setLoading] = useState(() => Boolean(tokenStorage.get()));

  // Restore the session from a saved token.
  useEffect(() => {
    if (!tokenStorage.get()) return;
    authApi
      .getCurrentUser()
      .then(setUser)
      .catch(() => tokenStorage.clear())
      .finally(() => setLoading(false));
  }, []);

  // Any 401 from the API means the token is no longer valid.
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener('storelab:unauthorized', onUnauthorized);
    return () => window.removeEventListener('storelab:unauthorized', onUnauthorized);
  }, []);

  const startSession = useCallback(async ({ token, user: account }) => {
    tokenStorage.set(token);
    // Register's response has no role field, so fetch the full user.
    const full = account.role ? account : await authApi.getCurrentUser();
    setUser(full);
    return full;
  }, []);

  const login = useCallback(
    async (email, password) => startSession(await authApi.login(email, password)),
    [startSession],
  );

  const register = useCallback(
    async (values) => startSession(await authApi.register(values)),
    [startSession],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({ user, loading, isAdmin: user?.role === 'admin', login, register, logout }),
    [user, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

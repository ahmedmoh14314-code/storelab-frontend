import { Navigate, Outlet, useLocation } from 'react-router-dom';

import LoadingState from './LoadingState';
import { useAuth } from '../context/AuthContext';

// Pages that need a signed-in user (cart, checkout, orders).
export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

// Admin panel: only users with role "admin".
export function RequireAdmin({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState fullScreen />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
}

// Login / register pages. Once signed in, go back to the page that asked
// for login, or to the admin panel / store home by role.
export function GuestOnly() {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState fullScreen />;
  if (user) return <Navigate to={location.state?.from ?? (isAdmin ? '/admin' : '/')} replace />;
  return <Outlet />;
}

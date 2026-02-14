import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../shared/hooks/useAuth';

const skipLogin = import.meta.env.VITE_SKIP_LOGIN === 'true';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated && !skipLogin) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

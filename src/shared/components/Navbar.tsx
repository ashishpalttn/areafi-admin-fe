import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useAppDispatch } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { APP_NAME } from '../../config/constants';

export default function Navbar() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-surface-border bg-surface px-6">
      <h1 className="text-lg font-semibold text-content lg:hidden">{APP_NAME}</h1>
      <div className="ml-auto flex items-center gap-4">
        {user && <span className="text-sm text-content-muted">{user.name}</span>}
        <button
          onClick={handleLogout}
          className="btn-primary"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

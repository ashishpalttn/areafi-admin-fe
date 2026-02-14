import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterMutation } from './authApi';
import { setCredentials } from './authSlice';
import { useAppDispatch } from '../../app/hooks';
import { getErrorMessage } from '../../shared/utils/errorHandler';
import { APP_NAME } from '../../config/constants';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [register, { isLoading }] = useRegisterMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const result = await register({ name, email, password }).unwrap();
      dispatch(setCredentials(result));
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-secondary">
      <div className="w-full max-w-md rounded-lg bg-surface p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-content">{APP_NAME}</h1>
        <h2 className="mb-6 text-center text-lg text-content-muted">Create your account</h2>

        {error && (
          <div className="mb-4 rounded bg-danger-light p-3 text-sm text-danger">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-content-secondary">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border border-surface-border px-3 py-2 shadow-sm focus:border-primary-ring focus:outline-none focus:ring-1 focus:ring-primary-ring"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-content-secondary">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border border-surface-border px-3 py-2 shadow-sm focus:border-primary-ring focus:outline-none focus:ring-1 focus:ring-primary-ring"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-content-secondary">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border border-surface-border px-3 py-2 shadow-sm focus:border-primary-ring focus:outline-none focus:ring-1 focus:ring-primary-ring"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary"
          >
            {isLoading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-content-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:text-primary-ring">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

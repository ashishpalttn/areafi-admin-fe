import { useParams, useNavigate } from 'react-router-dom';
import { useGetUserQuery } from './usersApi';
import Loader from '../../shared/components/Loader';

export default function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: user, isLoading, error } = useGetUserQuery(id!);

  if (isLoading) return <Loader />;
  if (error || !user) return <div className="p-4 text-danger">Failed to load user</div>;

  return (
    <div>
      <button onClick={() => navigate(-1)} className="mb-4 btn-primary">
        &larr; Back
      </button>

      <div className="overflow-hidden rounded-lg bg-surface shadow">
        <div className="px-6 py-5">
          <h2 className="text-xl font-bold text-content">{user.name}</h2>
          <span className={`mt-1 inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
            user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-success-light text-success-text'
          }`}>
            {user.role}
          </span>
        </div>
        <div className="border-t border-surface-border px-6 py-5">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-content-muted">Email</dt>
              <dd className="mt-1 text-sm text-content">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-content-muted">User ID</dt>
              <dd className="mt-1 text-sm text-content">{user.id}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-content-muted">Created</dt>
              <dd className="mt-1 text-sm text-content">{new Date(user.createdAt).toLocaleDateString()}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-content-muted">Updated</dt>
              <dd className="mt-1 text-sm text-content">{new Date(user.updatedAt).toLocaleDateString()}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

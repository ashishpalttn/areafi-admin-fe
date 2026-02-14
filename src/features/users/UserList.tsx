import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetUsersQuery, useDeleteUserMutation } from './usersApi';
import Loader from '../../shared/components/Loader';
import { getErrorMessage } from '../../shared/utils/errorHandler';
import { ITEMS_PER_PAGE } from '../../config/constants';

export default function UserList() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useGetUsersQuery({ page, limit: ITEMS_PER_PAGE });
  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id).unwrap();
      } catch (err) {
        alert(getErrorMessage(err));
      }
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <div className="p-4 text-danger">Failed to load users</div>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-content">Users</h1>
      </div>

      <div className="overflow-hidden rounded-lg bg-surface shadow">
        <table className="min-w-full divide-y divide-surface-border">
          <thead className="bg-surface-secondary">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-content-muted">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-content-muted">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-content-muted">Role</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-content-muted">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border bg-surface">
            {data?.data.map((user) => (
              <tr key={user.id} className="hover:bg-surface-secondary">
                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-content">{user.name}</td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-content-muted">{user.email}</td>
                <td className="whitespace-nowrap px-6 py-4 text-sm">
                  <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                    user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-success-light text-success-text'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                  <Link to={`/users/${user.id}`} className="mr-3 text-primary hover:text-primary-hover">
                    View
                  </Link>
                  <button onClick={() => handleDelete(user.id)} className="btn-danger py-1 px-2">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.total > ITEMS_PER_PAGE && (
        <div className="mt-4 flex items-center justify-between">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="btn-primary"
          >
            Previous
          </button>
          <span className="text-sm text-content-muted">
            Page {page} of {Math.ceil(data.total / ITEMS_PER_PAGE)}
          </span>
          <button
            disabled={page >= Math.ceil(data.total / ITEMS_PER_PAGE)}
            onClick={() => setPage((p) => p + 1)}
            className="btn-primary"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

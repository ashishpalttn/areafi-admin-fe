import { NavLink, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { APP_NAME } from '../../config/constants';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/users', label: 'Users' },
];

export default function Layout() {
  return (
    <div className="flex h-screen bg-surface-secondary">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-shrink-0 border-r border-surface-border bg-surface lg:block">
        <div className="flex h-16 items-center border-b border-surface-border px-6">
          <span className="text-xl font-bold text-primary">{APP_NAME}</span>
        </div>
        <nav className="mt-4 space-y-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-sm font-medium ${
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-content-secondary hover:bg-surface-secondary hover:text-content'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

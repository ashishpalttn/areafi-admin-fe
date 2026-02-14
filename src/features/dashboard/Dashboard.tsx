const stats = [
  { label: 'Total Users', value: '—', color: 'bg-info' },
  { label: 'Active Sessions', value: '—', color: 'bg-success' },
  { label: 'Revenue', value: '—', color: 'bg-warning' },
  { label: 'Pending Orders', value: '—', color: 'bg-danger' },
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-content">Dashboard</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="overflow-hidden rounded-lg bg-surface shadow">
            <div className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-md ${stat.color} p-3`}>
                  <div className="h-6 w-6 text-white" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-content-muted">{stat.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-content">{stat.value}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

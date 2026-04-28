import Icon from './Icon.jsx';

export default function Table({ title = 'Management table', rows = [] }) {
  return (
    <section className="bg-bg-panel rounded-xl shadow-card p-6">
      <h3 className="text-base font-semibold text-white">{title}</h3>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wider text-gray-500">
              <th className="text-left py-3 font-medium">#</th>
              <th className="text-left py-3 font-medium">Name</th>
              <th className="text-left py-3 font-medium">Job Position</th>
              <th className="text-left py-3 font-medium">Salary</th>
              <th className="text-left py-3 font-medium">Milestone</th>
              <th className="text-left py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="py-4">
                  <img
                    src={row.avatar}
                    alt={row.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                </td>
                <td className="py-4 text-gray-200">{row.name}</td>
                <td className="py-4 text-gray-400">{row.job}</td>
                <td className="py-4 text-gray-300">{row.salary}</td>
                <td className="py-4">
                  <div className="flex items-center gap-3 max-w-[180px]">
                    <span className="text-xs text-gray-400 w-9">
                      {row.milestone}%
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-blue"
                        style={{ width: `${row.milestone}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <button
                      className="text-brand-green hover:opacity-80"
                      aria-label="refresh"
                    >
                      <Icon name="refresh" className="w-4 h-4" />
                    </button>
                    <button
                      className="text-brand-pink hover:opacity-80"
                      aria-label="delete"
                    >
                      <Icon name="close" className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

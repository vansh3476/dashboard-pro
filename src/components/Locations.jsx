import WorldMap from './WorldMap.jsx';

export default function Locations({ rows = [] }) {
  return (
    <section className="bg-bg-panel rounded-xl shadow-card p-6">
      <h3 className="text-lg font-semibold text-white">
        Global Sales by Top Locations
      </h3>
      <p className="mt-1 text-xs text-gray-500">All Products That Were Shipped</p>

      <div className="mt-6 grid lg:grid-cols-2 gap-6 items-center">
        <ul className="divide-y divide-white/5">
          {rows.map((row) => (
            <li
              key={row.country}
              className="grid grid-cols-[40px_1fr_auto_auto] items-center gap-4 py-3 text-sm"
            >
              <span className="text-2xl leading-none">{row.flag}</span>
              <span className="text-gray-300">{row.country}</span>
              <span className="text-gray-300 tabular-nums">{row.sales}</span>
              <span className="text-gray-400 tabular-nums w-16 text-right">
                {row.percent}
              </span>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <WorldMap />
        </div>
      </div>
    </section>
  );
}

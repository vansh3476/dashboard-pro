import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { performanceData, performanceTabs } from '../data/dashboard.js';

export default function PerformanceCard() {
  const [active, setActive] = useState('Accounts');

  return (
    <section className="bg-bg-panel rounded-xl shadow-card p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400">Total Shipments</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Performance
          </h2>
        </div>
        <div className="inline-flex rounded-md overflow-hidden border border-white/10 divide-x divide-white/10">
          {performanceTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2 text-xs font-semibold transition-colors ${
                active === tab
                  ? 'bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white'
                  : 'bg-transparent text-gray-300 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={performanceData}
            margin={{ top: 10, right: 10, bottom: 0, left: -20 }}
          >
            <defs>
              <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3ad29f" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#3ad29f" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2c344a" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#6b7387"
              tickLine={false}
              axisLine={false}
              fontSize={11}
            />
            <YAxis
              stroke="#6b7387"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              ticks={[60, 70, 80, 90, 100, 110, 120, 130]}
              domain={[60, 130]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#222838',
                border: '1px solid #2c344a',
                borderRadius: 8,
                color: '#fff',
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3ad29f"
              strokeWidth={2.5}
              fill="url(#perfFill)"
              dot={{ r: 4, fill: '#3ad29f', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#3ad29f' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

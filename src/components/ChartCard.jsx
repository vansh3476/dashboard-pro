import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import Icon from './Icon.jsx';

const accentMap = {
  green: { color: '#3ad29f', text: 'text-brand-green' },
  blue: { color: '#4a90ff', text: 'text-brand-blue' },
  pink: { color: '#ff5cad', text: 'text-brand-pink' },
};

export default function ChartCard({
  title,
  metric,
  icon,
  data,
  type = 'line',
  accent = 'green',
}) {
  const { color, text } = accentMap[accent];

  return (
    <article className="bg-bg-panel rounded-xl shadow-card p-6">
      <p className="text-xs text-gray-400">{title}</p>
      <div className="mt-2 flex items-center gap-2">
        <Icon name={icon} className={`w-5 h-5 ${text}`} />
        <span className="text-2xl font-semibold text-white">{metric}</span>
      </div>

      <div className="mt-5 h-32">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'bar' ? (
            <BarChart
              data={data}
              margin={{ top: 5, right: 0, bottom: 0, left: -25 }}
            >
              <defs>
                <linearGradient id={`bar-${accent}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={1} />
                  <stop offset="100%" stopColor={color} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#2c344a" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="#6b7387"
                tickLine={false}
                axisLine={false}
                fontSize={10}
              />
              <YAxis
                stroke="#6b7387"
                tickLine={false}
                axisLine={false}
                fontSize={10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#222838',
                  border: '1px solid #2c344a',
                  borderRadius: 8,
                  color: '#fff',
                }}
              />
              <Bar
                dataKey="value"
                fill={`url(#bar-${accent})`}
                radius={[3, 3, 0, 0]}
                stroke={color}
              />
            </BarChart>
          ) : (
            <AreaChart
              data={data}
              margin={{ top: 5, right: 0, bottom: 0, left: -25 }}
            >
              <defs>
                <linearGradient id={`area-${accent}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#2c344a" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#6b7387"
                tickLine={false}
                axisLine={false}
                fontSize={10}
              />
              <YAxis
                stroke="#6b7387"
                tickLine={false}
                axisLine={false}
                fontSize={10}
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
                stroke={color}
                strokeWidth={2.5}
                fill={`url(#area-${accent})`}
                dot={{ r: 3, fill: color, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: color }}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </article>
  );
}

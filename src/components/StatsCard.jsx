import Icon from './Icon.jsx';

const colorMap = {
  orange: 'from-rose-400 to-orange-400',
  purple: 'from-fuchsia-500 to-purple-500',
  blue: 'from-sky-400 to-blue-500',
  pink: 'from-pink-500 to-rose-500',
};

const subtitleIcon = {
  chat: 'refresh',
  star: 'pulse',
  user: 'trophy',
  bug: 'send',
};

export default function StatsCard({ title, value, subtitle, icon, color }) {
  return (
    <article className="bg-bg-panel rounded-xl shadow-card p-5">
      <div className="flex items-center gap-4">
        <div
          className={`w-14 h-14 rounded-full bg-gradient-to-br ${colorMap[color]} flex items-center justify-center text-white shrink-0`}
        >
          <Icon name={icon} className="w-6 h-6" />
        </div>
        <div className="flex-1 text-right">
          <p className="text-xs text-gray-400">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 text-xs text-gray-400">
        <Icon name={subtitleIcon[icon] || 'refresh'} className="w-3.5 h-3.5" />
        <span>{subtitle}</span>
      </div>
    </article>
  );
}

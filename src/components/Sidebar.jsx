import Icon from './Icon.jsx';

const items = [
  { id: 'dashboard', icon: 'pie', label: 'Dashboard' },
  { id: 'pages', icon: 'image', label: 'Pages', hasChildren: true },
  { id: 'components', icon: 'grid', label: 'Components', hasChildren: true },
  { id: 'forms', icon: 'clipboard', label: 'Forms', hasChildren: true },
  { id: 'tables', icon: 'puzzle', label: 'Tables', hasChildren: true },
  { id: 'maps', icon: 'pin', label: 'Maps', hasChildren: true },
  { id: 'widgets', icon: 'tools', label: 'Widgets' },
  { id: 'charts', icon: 'bars', label: 'Charts' },
  { id: 'calendar', icon: 'alarm', label: 'Calendar' },
];

export default function Sidebar({
  active = 'dashboard',
  expanded = false,
  onSelect = () => {},
  onMouseEnter = () => {},
  onMouseLeave = () => {},
}) {
  return (
    <aside
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`fixed left-0 top-20 bottom-0 z-30 bg-gradient-to-b from-emerald-400 to-emerald-600 flex flex-col pt-4 transition-[width] duration-[250ms] ease-in-out overflow-hidden ${
        expanded ? 'w-60' : 'w-20'
      }`}
    >
      <nav className="flex flex-col text-white/90">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`relative flex items-center h-12 transition-colors hover:bg-white/5 ${
                expanded ? 'px-5 gap-4' : 'justify-center'
              }`}
              aria-label={item.label}
            >
              {isActive && (
                <span
                  className={`absolute w-1.5 h-1.5 rounded-full bg-white ${
                    expanded ? 'left-1.5' : 'left-1.5'
                  }`}
                />
              )}
              <Icon
                name={item.icon}
                className={`w-6 h-6 shrink-0 ${
                  isActive ? 'text-white' : 'text-white/80'
                }`}
              />
              {expanded && (
                <span
                  className={`flex-1 text-left text-xs font-semibold tracking-[0.15em] uppercase whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-white/85'
                  }`}
                >
                  {item.label}
                </span>
              )}
              {expanded && item.hasChildren && (
                <Icon name="chevronDown" className="w-3.5 h-3.5 -rotate-90" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

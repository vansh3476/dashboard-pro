import Icon from './Icon.jsx';

export default function Topbar({ title = 'DASHBOARD' }) {
  return (
    <header className="flex items-center justify-between px-8 py-5">
      <div className="flex items-center gap-5">
        <h1 className="text-sm font-semibold tracking-[0.2em] text-gray-200">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-5">
        <button className="text-gray-300 hover:text-white" aria-label="search">
          <Icon name="search" className="w-5 h-5" />
        </button>
        <button
          className="relative text-gray-300 hover:text-white"
          aria-label="notifications"
        >
          <Icon name="pulse" className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-pink" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=80&h=80&fit=crop&crop=faces"
            alt="profile"
            className="w-8 h-8 rounded-full object-cover"
          />
          <Icon name="chevronDown" className="w-4 h-4 text-gray-300" />
        </div>
      </div>
    </header>
  );
}

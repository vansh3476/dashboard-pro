import Icon from './Icon.jsx';

export default function FloatingSettings({ onClick = () => {} }) {
  return (
    <button
      onClick={onClick}
      aria-label="settings"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-l-md bg-bg-card text-white shadow-card flex items-center justify-center hover:bg-bg-soft transition-colors"
    >
      <Icon name="settings" className="w-5 h-5" />
    </button>
  );
}

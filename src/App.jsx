import { useRef, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import FloatingSettings from './components/FloatingSettings.jsx';
import Icon from './components/Icon.jsx';
import { ToastProvider, useToast } from './components/Toast.jsx';
import Home from './pages/Home.jsx';

function Shell() {
  const [expanded, setExpanded] = useState(false);
  const lastToastedRef = useRef(false);
  const toast = useToast();

  const setExpandedWithToast = (next) => {
    setExpanded(next);
    if (next === lastToastedRef.current) return;
    lastToastedRef.current = next;
    toast(next ? 'Sidebar mini activated...' : 'Sidebar mini deactivated...');
  };

  return (
    <div className="min-h-screen bg-bg-base text-gray-100">
      <button
        onClick={() => setExpandedWithToast(!expanded)}
        aria-label="toggle sidebar"
        className="fixed top-5 left-6 z-40 w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white"
      >
        <Icon name="menu" className="w-6 h-6" />
      </button>

      <Sidebar
        active="dashboard"
        expanded={expanded}
        onMouseEnter={() => setExpandedWithToast(true)}
        onMouseLeave={() => setExpandedWithToast(false)}
      />

      <div className="pl-20">
        <Topbar />
        <main className="px-8 pb-10">
          <Home />
        </main>
      </div>
      <FloatingSettings />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  );
}

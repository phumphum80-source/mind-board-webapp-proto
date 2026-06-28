import { useState, useEffect } from 'react';
import GNB from './components/GNB';
import Home from './pages/Home';
import Reflection from './pages/Reflection';
import Search from './pages/Search';
import Settings from './pages/Settings';
import Billboard from './components/Billboard';
import './App.css';

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const isBillboard = queryParams.get('window') === 'billboard';

  const [isTauri, setIsTauri] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [browserBillboardOpen, setBrowserBillboardOpen] = useState(() => localStorage.getItem('billboard_open') === 'true');

  useEffect(() => {
    // Check if running in Tauri dynamically (polling for async injection)
    const check = () => typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;
    if (check()) {
      setIsTauri(true);
      return;
    }
    const interval = setInterval(() => {
      if (check()) {
        setIsTauri(true);
        clearInterval(interval);
      }
    }, 30);
    const timeout = setTimeout(() => clearInterval(interval), 1500);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const billboardOpen = localStorage.getItem('billboard_open') === 'true';
    if (isTauri && billboardOpen && !isBillboard) {
      import('@tauri-apps/api/core').then(({ invoke }) => {
        invoke('toggle_billboard', { open: true }).catch((err) => {
          console.error(err);
          alert('전광판 자동 시작 실패: ' + err);
        });
      });
    }
  }, [isBillboard, isTauri]);

  useEffect(() => {
    const checkBillboard = () => {
      setBrowserBillboardOpen(localStorage.getItem('billboard_open') === 'true');
    };
    window.addEventListener('storage', checkBillboard);
    const interval = setInterval(checkBillboard, 1000);
    return () => {
      window.removeEventListener('storage', checkBillboard);
      clearInterval(interval);
    };
  }, []);

  if (isBillboard) {
    if (typeof document !== 'undefined') {
      document.body.style.backgroundColor = 'transparent';
      document.body.style.backgroundImage = 'none';
      document.documentElement.style.backgroundColor = 'transparent';
    }
    return <Billboard />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onNavigate={setActiveTab} />;
      case 'reflection':
        return <Reflection onNavigate={setActiveTab} />;
      case 'search':
        return <Search />;
      case 'settings':
        return <Settings />;
      default:
        return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className={`min-h-screen ${!isTauri && browserBillboardOpen ? 'pt-[60px]' : ''}`}>
      {!isTauri && browserBillboardOpen && (
        <div className="fixed top-0 left-0 w-full h-[60px] z-[9999] shadow-sm">
          <Billboard />
        </div>
      )}
      <GNB activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="pb-24 md:pb-0">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;

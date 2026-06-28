
export default function GNB({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'reflection', label: 'Reflection', icon: 'self_improvement' },
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
  };

  const toggleHighContrast = () => {
    document.documentElement.classList.toggle('high-contrast');
  };

  return (
    <>
      {/* TopAppBar (Web) */}
      <header className="hidden md:flex justify-between items-center px-margin-desktop w-full h-16 bg-background dark:bg-background docked full-width top-0 z-50 sticky font-gowun-dodum">
        <div className="font-headline-md text-3xl font-black text-primary dark:text-primary-fixed-dim tracking-widest uppercase">
          MindBoard
        </div>
        
        <nav className="flex gap-gutter items-center">
          {navItems.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center transition-colors px-4 py-2 rounded-lg ${
                  isActive 
                    ? 'text-primary dark:text-primary-fixed-dim font-bold hover:bg-surface-container-low dark:hover:bg-surface-container-highest' 
                    : 'text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-highest'
                }`}
              >
                <span className="font-label-bold text-label-bold text-sm">{tab.label}</span>
              </button>
            );
          })}
        </nav>

          <div className="flex items-center gap-sm">
            {/* Accessibility: High Contrast Toggle Button */}
            <button 
              onClick={toggleHighContrast} 
              title="고대비 모드 켜기/끄기"
              className="text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer flex items-center justify-center"
            >
              <span className="material-symbols-outlined no-underline" style={{ fontVariationSettings: "'FILL' 0", textDecoration: 'none' }}>contrast</span>
            </button>
            
            <button 
              onClick={toggleDarkMode} 
              title="다크 모드 켜기/끄기"
              className="text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer flex items-center justify-center"
            >
              <span className="material-symbols-outlined no-underline" style={{ fontVariationSettings: "'FILL' 0", textDecoration: 'none' }}>dark_mode</span>
            </button>
            
            <div className="flex items-center text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer">
              <span className="material-symbols-outlined no-underline" style={{ fontVariationSettings: "'FILL' 0", textDecoration: 'none' }}>account_circle</span>
            </div>
          </div>
      </header>

      {/* TopAppBar (Mobile) */}
      <header className="flex md:hidden justify-between items-center px-margin-mobile w-full h-16 bg-background dark:bg-background docked full-width top-0 z-50 sticky font-gowun-dodum">
        <div className="font-headline-md text-2xl font-black text-primary dark:text-primary-fixed-dim tracking-widest uppercase">
          MindBoard
        </div>
        <div className="flex items-center gap-xs">
          <button 
            onClick={toggleHighContrast} 
            title="고대비 모드 켜기/끄기"
            className="text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer flex items-center justify-center"
          >
            <span className="material-symbols-outlined no-underline" style={{ textDecoration: 'none' }}>contrast</span>
          </button>
          <button 
            onClick={toggleDarkMode} 
            title="다크 모드 켜기/끄기"
            className="text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer flex items-center justify-center"
          >
            <span className="material-symbols-outlined no-underline" style={{ textDecoration: 'none' }}>dark_mode</span>
          </button>
          <div className="flex items-center text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors p-2 rounded-full cursor-pointer">
            <span className="material-symbols-outlined no-underline" style={{ fontVariationSettings: "'FILL' 0", textDecoration: 'none' }}>account_circle</span>
          </div>
        </div>
      </header>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md rounded-t-xl border-t border-outline-variant/30 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] font-gowun-dodum">
        {navItems.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center px-4 py-1 transition-all ${
                isActive 
                  ? 'bg-primary-container dark:bg-on-primary-fixed-variant text-on-primary-container dark:text-primary-fixed rounded-full scale-90 duration-150 ease-in-out' 
                  : 'text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed'
              }`}
            >
              <span 
                className="material-symbols-outlined text-[24px] mb-1" 
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {tab.icon}
              </span>
              <span className="font-label-bold text-label-bold text-[10px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

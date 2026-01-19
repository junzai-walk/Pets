
import React from 'react';

interface BottomNavProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const tabs = [
    { id: 'home', label: '首页', icon: 'home' },
    { id: 'favorites', label: '收藏', icon: 'favorite' },
    { id: 'messages', label: '消息', icon: 'chat_bubble' },
    { id: 'profile', label: '我的', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t border-gray-100 bg-white/95 pb-safe pt-2 backdrop-blur-lg dark:bg-surface-dark/95 dark:border-gray-800 z-50">
      <div className="flex items-center justify-around pb-4 px-4">
        {tabs.map((tab) => {
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center gap-1 p-2 transition-all active:scale-90 ${
                isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
              }`}
            >
              <span 
                className="material-symbols-outlined" 
                style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}, 'wght' 400` }}
              >
                {tab.icon}
              </span>
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

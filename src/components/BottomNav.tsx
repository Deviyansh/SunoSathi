import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Home, Pill, Calendar, Menu } from 'lucide-react';

export type TabType = 'home' | 'reminders' | 'appointments' | 'more';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const { t } = useLanguage();

  const tabs: { id: TabType; labelKey: 'home' | 'reminders' | 'appointments' | 'more'; icon: React.ReactNode }[] = [
    { id: 'home', labelKey: 'home', icon: <Home className="w-6 h-6" /> },
    { id: 'reminders', labelKey: 'reminders', icon: <Pill className="w-6 h-6" /> },
    { id: 'appointments', labelKey: 'appointments', icon: <Calendar className="w-6 h-6" /> },
    { id: 'more', labelKey: 'more', icon: <Menu className="w-6 h-6" /> },
  ];

  return (
    <nav
      aria-label="मुख्य नेविगेशन (Primary Navigation)"
      className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2 shadow-lg"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center py-2 px-1 min-h-[56px] rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'bg-sathiblue-50 text-sathiblue-800 font-extrabold ring-1 ring-sathiblue-400'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
              }`}
            >
              <div
                className={`transition-transform duration-200 ${
                  isActive ? 'scale-110 text-sathiblue-700' : 'text-slate-500'
                }`}
              >
                {tab.icon}
              </div>
              <span className="text-xs sm:text-sm mt-1 tracking-tight truncate max-w-full">
                {t(tab.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

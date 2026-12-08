import React from 'react';
import { Home, BookHeart, Bot, BookOpen, User, Sparkles } from 'lucide-react';
import { sounds } from '../utils/audio';

export type TabType = 'home' | 'diary' | 'buddy' | 'learning' | 'profile' | 'gullak' | 'money';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  pendingLessonsCount?: number;
  streakCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  pendingLessonsCount = 0,
  streakCount = 7,
}) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'diary' as TabType, label: 'Diary', icon: BookHeart },
    { id: 'buddy' as TabType, label: 'My Buddy', icon: Sparkles },
    { id: 'learning' as TabType, label: 'Learning', icon: BookOpen, badge: pendingLessonsCount > 0 ? pendingLessonsCount : undefined },
    { id: 'profile' as TabType, label: 'Profile', icon: User },
  ];

  const handleTabClick = (tabId: TabType) => {
    sounds.playTap();
    setActiveTab(tabId);
  };

  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-purple-100 shadow-[0_-4px_20px_rgba(108,92,231,0.08)] py-1.5 px-3 max-w-lg mx-auto"
    >
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => handleTabClick(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 ${
                isActive
                  ? 'text-[#6C5CE7] font-semibold'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {/* Active pill indicator background */}
              {isActive && (
                <span className="absolute inset-0 bg-purple-50 rounded-2xl -z-10 scale-95 border border-purple-100/60" />
              )}

              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-[#6C5CE7] stroke-[2.2]' : 'stroke-[1.8]'}`} />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-3 text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#6C5CE7] text-white shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>

              <span className={`text-[11px] mt-0.5 tracking-tight ${isActive ? 'font-bold text-[#6C5CE7]' : 'font-medium'}`}>
                {tab.label}
              </span>

              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[#6C5CE7] mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};


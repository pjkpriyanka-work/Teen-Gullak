import React, { useState } from 'react';
import { Bell, ShieldCheck, Check, Sparkles, X } from 'lucide-react';
import { Goal, Transaction, UserProfile, MicroLesson } from '../types';
import { SpiderManCard } from './SpiderManCard';
import { SwipeToSave } from './SwipeToSave';
import { BiometricDiaryCard } from './BiometricDiaryCard';
import { RecommendedGoals } from './RecommendedGoals';
import { BudgetRule503020 } from './BudgetRule503020';
import { StartLearningCard } from './StartLearningCard';
import { sounds } from '../utils/audio';

interface HomeViewProps {
  user: UserProfile;
  goals: Goal[];
  transactions: Transaction[];
  lessons: MicroLesson[];
  diaryEntriesCount?: number;
  onOpenAddMoney: () => void;
  onOpenAddExpense: () => void;
  onOpenDropGullak: (goalId?: string) => void;
  onNavigateTab: (tab: 'home' | 'diary' | 'buddy' | 'learning' | 'profile') => void;
  onOpenParentPortal: () => void;
  onSelectGoal: (goal: Goal) => void;
  onSaveAmount: (amount: number) => void;
  onApplyBudgetSplit: (amount: number, need: number, want: number, save: number) => void;
  onStartLesson: (lesson: MicroLesson) => void;
  onChooseRecommendedGoal: (goal: { title: string; amount: number; emoji: string; category: string }) => void;
  onOpenCreateGoal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  goals,
  transactions,
  lessons,
  diaryEntriesCount = 0,
  onOpenAddMoney,
  onOpenAddExpense,
  onOpenDropGullak,
  onNavigateTab,
  onOpenParentPortal,
  onSelectGoal,
  onSaveAmount,
  onApplyBudgetSplit,
  onStartLesson,
  onChooseRecommendedGoal,
  onOpenCreateGoal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  // Featured micro lesson (matches Figma's "What is Saving?")
  const featuredLesson = lessons.find((l) => l.id === 'lesson-0') || lessons[0];
  const activeGoalTitles = goals.map((g) => g.title);

  const notifications = [
    { id: 'n1', title: 'Welcome to Gullak! 🎉', desc: 'Your piggy bank on your phone is ready.', time: 'Just now', unread: true },
    { id: 'n2', title: 'Pocket Money Loaded 💵', desc: '₹1,000 monthly allowance ready to budget.', time: 'Just now', unread: true },
    { id: 'n3', title: 'Swipe to Save 🪙', desc: 'Drag the golden coin below to save your first ₹10!', time: 'Just now', unread: false },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* 1. TOP HEADER BAR: Avatar + "Hey, Janvi 👋" + Notification Bell */}
      <header className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          {/* Circular Teen Avatar */}
          <div
            onClick={() => onNavigateTab('profile')}
            className="relative cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-tr from-purple-500 to-indigo-500 p-0.5 shadow-sm border border-slate-200 group-hover:scale-105 transition-transform flex items-center justify-center text-2xl">
              <span className="select-none">{user.avatar || '👧'}</span>
            </div>
            {/* Active green status dot */}
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
          </div>

          {/* Greeting with Name in Purple */}
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight font-display flex items-center gap-1.5">
              <span>Hey,</span>
              <span className="text-[#6C5CE7]">{user.name || 'Janvi'}</span>
              <span>👋</span>
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Welcome to Gullak! Ready to start saving?
            </p>
          </div>
        </div>

        {/* Right side: Bell icon & Parent Portal quick badge */}
        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              id="btn-notifications"
              onClick={() => {
                sounds.playTap();
                setShowNotifications(!showNotifications);
              }}
              className="w-10 h-10 rounded-2xl bg-white border border-slate-200 hover:border-purple-200 hover:bg-purple-50 text-slate-600 hover:text-[#6C5CE7] flex items-center justify-center shadow-2xs transition-all relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 stroke-[2]" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* Notifications Popover Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-12 z-50 w-72 sm:w-80 rounded-3xl bg-white border border-purple-100 p-4 shadow-xl shadow-purple-900/10 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-900">Notifications</span>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-2.5 rounded-2xl text-xs space-y-0.5 transition-colors ${
                        item.unread
                          ? 'bg-purple-50/80 border border-purple-100'
                          : 'bg-slate-50 border border-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900">{item.title}</p>
                        <span className="text-[10px] text-slate-400">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Parent Portal Shield Button */}
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              onOpenParentPortal();
            }}
            className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-[#6C5CE7] text-xs font-bold transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Parents</span>
          </button>
        </div>
      </header>

      {/* 2. SECTION: "My Wallet" */}
      <section id="section-my-wallet" className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
            My Wallet
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            Tap card to flip
          </span>
        </div>

        {/* Spider-Man Stylized Card */}
        <SpiderManCard
          balance={user.walletBalance}
          userName={user.name || 'Janvi'}
          cardSkin={user.cardSkin || 'spiderman'}
        />
      </section>

      {/* 3. SECTION: "My Gullak" with Interactive Swipe to Save */}
      <section id="section-my-gullak">
        <SwipeToSave
          onSave={onSaveAmount}
          primaryGoalTitle={goals[0]?.title || 'Gullak'}
          userBalance={user.walletBalance}
        />
      </section>

      {/* 4. SECTION: "My Dairy" */}
      <section id="section-my-diary">
        <BiometricDiaryCard
          onOpenDiary={() => onNavigateTab('diary')}
          entriesCount={diaryEntriesCount}
        />
      </section>

      {/* 5. SECTION: "Start Your First Goal" */}
      <section id="section-recommended-goals">
        <RecommendedGoals
          onChooseGoal={onChooseRecommendedGoal}
          onOpenCreateCustom={onOpenCreateGoal}
          activeGoalTitles={activeGoalTitles}
        />
      </section>

      {/* 6. SECTION: "Your budget rule" (The 50-30-20 Split) */}
      <section id="section-budget-rule">
        <BudgetRule503020
          initialAmount={1000}
          onApplySplit={onApplyBudgetSplit}
        />
      </section>

      {/* 7. SECTION: "Start Learning" (What is Saving? 45 sec) */}
      {featuredLesson && (
        <section id="section-start-learning">
          <StartLearningCard
            lesson={featuredLesson}
            onStartLesson={onStartLesson}
          />
        </section>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { DiaryView } from './components/DiaryView';
import { MyBuddyView } from './components/MyBuddyView';
import { ProfileView } from './components/ProfileView';
import { GullakGoalsView } from './components/GullakGoalsView';
import { MoneyTrackerView } from './components/MoneyTrackerView';
import { LearnView } from './components/LearnView';
import { ChallengesView } from './components/ChallengesView';
import { DropCoinModal } from './components/DropCoinModal';
import { CreateGoalModal } from './components/CreateGoalModal';
import { ParentModal } from './components/ParentModal';
import { OnboardingModal } from './components/OnboardingModal';
import {
  INITIAL_USER,
  INITIAL_GOALS,
  INITIAL_TRANSACTIONS,
  INITIAL_LESSONS,
  INITIAL_CHALLENGES,
  INITIAL_BADGES,
  INITIAL_DIARY_ENTRIES,
  INITIAL_BUDDY_MESSAGES,
} from './data/initialData';
import {
  Goal,
  Transaction,
  MicroLesson,
  Challenge,
  Badge,
  UserProfile,
  SplitAllocation,
  DiaryEntry,
  BuddyMessage,
} from './types';
import { sounds } from './utils/audio';
import { Volume2, VolumeX, RotateCcw, ShieldCheck, Sparkles, ChevronLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_KEYS = {
  USER: 'gullak_user_v5',
  GOALS: 'gullak_goals_v5',
  TRANSACTIONS: 'gullak_transactions_v5',
  LESSONS: 'gullak_lessons_v5',
  CHALLENGES: 'gullak_challenges_v5',
  BADGES: 'gullak_badges_v5',
  DIARY: 'gullak_diary_v5',
  BUDDY: 'gullak_buddy_v5',
};

export default function App() {
  // State with LocalStorage fallbacks
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? JSON.parse(saved) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [lessons, setLessons] = useState<MicroLesson[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LESSONS);
      return saved ? JSON.parse(saved) : INITIAL_LESSONS;
    } catch {
      return INITIAL_LESSONS;
    }
  });

  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHALLENGES);
      return saved ? JSON.parse(saved) : INITIAL_CHALLENGES;
    } catch {
      return INITIAL_CHALLENGES;
    }
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BADGES);
      return saved ? JSON.parse(saved) : INITIAL_BADGES;
    } catch {
      return INITIAL_BADGES;
    }
  });

  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DIARY);
      return saved ? JSON.parse(saved) : INITIAL_DIARY_ENTRIES;
    } catch {
      return INITIAL_DIARY_ENTRIES;
    }
  });

  const [buddyMessages, setBuddyMessages] = useState<BuddyMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BUDDY);
      return saved ? JSON.parse(saved) : INITIAL_BUDDY_MESSAGES;
    } catch {
      return INITIAL_BUDDY_MESSAGES;
    }
  });

  // App Navigation & Modals State
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(undefined);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modals
  const [activeDropGoal, setActiveDropGoal] = useState<Goal | null>(null);
  const [showCreateGoalModal, setShowCreateGoalModal] = useState<boolean>(false);
  const [showParentModal, setShowParentModal] = useState<boolean>(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(!user.hasOnboarded);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    } catch {}
  }, [goals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch {}
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify(lessons));
    } catch {}
  }, [lessons]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHALLENGES, JSON.stringify(challenges));
    } catch {}
  }, [challenges]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
    } catch {}
  }, [badges]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DIARY, JSON.stringify(diaryEntries));
    } catch {}
  }, [diaryEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BUDDY, JSON.stringify(buddyMessages));
    } catch {}
  }, [buddyMessages]);

  // Handlers
  const handleToggleSound = () => {
    const next = sounds.toggleSound();
    setSoundEnabled(next);
  };

  const handleResetDemoData = () => {
    setUser(INITIAL_USER);
    setGoals(INITIAL_GOALS);
    setTransactions(INITIAL_TRANSACTIONS);
    setLessons(INITIAL_LESSONS);
    setChallenges(INITIAL_CHALLENGES);
    setBadges(INITIAL_BADGES);
    setDiaryEntries(INITIAL_DIARY_ENTRIES);
    setBuddyMessages(INITIAL_BUDDY_MESSAGES);
    setShowOnboarding(true);
    setActiveTab('home');
    sounds.playTap();
  };

  // Add a new transaction (Income, Expense, or Gullak Deposit)
  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'>) => {
    const tx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}`,
      date: new Date().toISOString(),
    };

    setTransactions((prev) => [tx, ...prev]);

    // Update wallet balance
    setUser((prev) => {
      let delta = 0;
      if (tx.type === 'income') delta = tx.amount;
      else if (tx.type === 'expense') delta = -tx.amount;
      else if (tx.type === 'gullak_deposit') delta = -tx.amount;
      else if (tx.type === 'gullak_withdraw') delta = tx.amount;

      return {
        ...prev,
        walletBalance: Math.max(0, prev.walletBalance + delta),
      };
    });
  };

  // Confirm Deposit Coins to Gullak
  const handleConfirmDeposit = (goalId: string, amount: number) => {
    const targetGoal = goals.find((g) => g.id === goalId);
    if (!targetGoal) return;

    const newSaved = targetGoal.savedAmount + amount;
    const isCompletedNow = newSaved >= targetGoal.targetAmount;

    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          return {
            ...g,
            savedAmount: newSaved,
            isCompleted: isCompletedNow,
          };
        }
        return g;
      })
    );

    handleAddTransaction({
      type: 'gullak_deposit',
      amount,
      category: 'Gullak Deposit',
      categoryEmoji: '🐷',
      title: `Saved into ${targetGoal.title}`,
      goalId,
      note: `Dropped ₹${amount} into Gullak`,
    });

    // Check challenge progress for save-target
    setChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id === 'ch-2') {
          return { ...ch, isCompleted: true, currentValue: 100 };
        }
        return ch;
      })
    );
  };

  // Save Amount from Swipe to Save widget on Home screen
  const handleSaveAmountFromSwipe = (amount: number) => {
    const targetGoal = goals[0];
    if (!targetGoal) return;

    handleConfirmDeposit(targetGoal.id, amount);
    setUser((prev) => ({
      ...prev,
      xp: prev.xp + 15,
      streakDays: Math.min(30, prev.streakDays + 1),
    }));
  };

  // Break / Withdraw Gullak
  const handleBreakGullak = (goalId: string) => {
    const g = goals.find((item) => item.id === goalId);
    if (!g) return;

    const brokenAmount = g.savedAmount;
    sounds.playSuccess();

    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
      });
    } catch {}

    // Reset goal savings or mark complete
    setGoals((prev) =>
      prev.map((item) => {
        if (item.id === goalId) {
          return { ...item, savedAmount: 0, isCompleted: true };
        }
        return item;
      })
    );

    // Return money to wallet
    handleAddTransaction({
      type: 'gullak_withdraw',
      amount: brokenAmount,
      category: 'Gullak Broken',
      categoryEmoji: '🔨',
      title: `Broke ${g.title} Gullak`,
      goalId,
      note: `Claimed ₹${brokenAmount} for ${g.title}`,
    });
  };

  // Apply Smart Split
  const handleApplySmartSplit = (
    totalAmount: number,
    split: SplitAllocation,
    goalId?: string
  ) => {
    const mainTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'income',
      amount: totalAmount,
      category: 'Pocket Money',
      categoryEmoji: '💵',
      title: 'Pocket Money with Smart Split',
      date: new Date().toISOString(),
      note: `Split: 🐷 ₹${split.save} | 🛒 ₹${split.spend} | 🎉 ₹${split.fun} | ☂️ ₹${split.future}`,
      splitAllocation: split,
    };

    setTransactions((prev) => [mainTx, ...prev]);

    if (split.save > 0 && goalId) {
      const g = goals.find((item) => item.id === goalId);
      if (g) {
        setGoals((prev) =>
          prev.map((item) =>
            item.id === goalId
              ? {
                  ...item,
                  savedAmount: item.savedAmount + split.save,
                  isCompleted: item.savedAmount + split.save >= item.targetAmount,
                }
              : item
          )
        );

        const depositTx: Transaction = {
          id: `tx-${Date.now() + 1}`,
          type: 'gullak_deposit',
          amount: split.save,
          category: 'Gullak Deposit',
          categoryEmoji: '🐷',
          title: `Smart Split to ${g.title}`,
          date: new Date().toISOString(),
          goalId,
          note: `Allocated ${Math.round((split.save / totalAmount) * 100)}% of pocket money`,
        };
        setTransactions((prev) => [depositTx, ...prev]);
      }
    }

    setUser((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + (totalAmount - (split.save || 0)),
      xp: prev.xp + 30,
    }));
  };

  // Apply 50-30-20 Split from Home View
  const handleApply503020Split = (
    total: number,
    need: number,
    want: number,
    save: number
  ) => {
    const primaryGoal = goals[0];
    handleApplySmartSplit(
      total,
      {
        spend: need,
        fun: want,
        save: save,
        future: 0,
      },
      primaryGoal?.id
    );

    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6C5CE7', '#88D9C0', '#E6A740'],
      });
    } catch {}
  };

  // Choose recommended goal from home screen
  const handleChooseRecommendedGoal = (rec: {
    title: string;
    amount: number;
    emoji: string;
    category: string;
  }) => {
    const existing = goals.find(
      (g) => g.title.toLowerCase() === rec.title.toLowerCase()
    );

    if (!existing) {
      const newGoal: Goal = {
        id: `goal-${Date.now()}`,
        title: rec.title,
        emoji: rec.emoji,
        targetAmount: rec.amount,
        savedAmount: 0,
        category: (rec.category as any) || 'general',
        targetDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
        color: '#6C5CE7',
        isCompleted: false,
        notes: 'Selected from recommended goals',
      };
      setGoals((prev) => [newGoal, ...prev]);
    }
    sounds.playSuccess();
    setActiveTab('gullak');
  };

  // Create Goal
  const handleCreateGoal = (goalData: Omit<Goal, 'id' | 'savedAmount' | 'isCompleted'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`,
      savedAmount: 0,
      isCompleted: false,
    };
    setGoals((prev) => [newGoal, ...prev]);
    setActiveTab('gullak');
  };

  // Complete Micro-Lesson
  const handleCompleteLesson = (lessonId: string, earnedXp: number) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === lessonId ? { ...l, isCompleted: true } : l))
    );
    setUser((prev) => {
      const newXp = prev.xp + earnedXp;
      const newLevel = Math.floor(newXp / 250) + 1;
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  // Complete Challenge
  const handleCompleteChallenge = (challengeId: string, rewardXp: number) => {
    setChallenges((prev) =>
      prev.map((ch) =>
        ch.id === challengeId ? { ...ch, isCompleted: true, currentValue: ch.targetValue } : ch
      )
    );
    setUser((prev) => {
      const newXp = prev.xp + rewardXp;
      const newLevel = Math.floor(newXp / 250) + 1;
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  // Diary Entry Added
  const handleAddDiaryEntry = (entry: Omit<DiaryEntry, 'id' | 'date'>) => {
    const newEntry: DiaryEntry = {
      ...entry,
      id: `diary-${Date.now()}`,
      date: new Date().toISOString(),
    };
    setDiaryEntries((prev) => [newEntry, ...prev]);
    setUser((prev) => ({
      ...prev,
      xp: prev.xp + 25,
    }));
  };

  // Buddy Message Sent
  const handleSendBuddyMessage = (text: string) => {
    const userMsg: BuddyMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setBuddyMessages((prev) => [...prev, userMsg]);
  };

  // Parent Mode actions
  const handleSendParentMoney = (amount: number, note: string, targetGoalId?: string) => {
    if (targetGoalId) {
      handleConfirmDeposit(targetGoalId, amount);
    } else {
      handleAddTransaction({
        type: 'income',
        amount,
        category: 'Parent Gift',
        categoryEmoji: '🎁',
        title: `Money from Parents: "${note || 'Good job!'}"`,
        note,
      });
    }
  };

  const handleSetParentMatch = (goalId: string, matchPercent: number) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === goalId ? { ...g, parentMatchPercent: matchPercent } : g))
    );
  };

  // Onboarding Complete
  const handleOnboardingComplete = (data: {
    userName: string;
    goalTitle: string;
    goalEmoji: string;
    goalAmount: number;
    pocketMoneyFreq: 'weekly' | 'monthly' | 'occasionally';
    avatar?: string;
  }) => {
    setUser((prev) => ({
      ...prev,
      name: data.userName,
      avatar: data.avatar || prev.avatar || '👧',
      pocketMoneyFrequency: data.pocketMoneyFreq,
      hasOnboarded: true,
      streakDays: 1,
      xp: 50,
      level: 1,
      walletBalance: 1000,
    }));

    const firstGoal: Goal = {
      id: `goal-${Date.now()}`,
      title: data.goalTitle,
      emoji: data.goalEmoji,
      targetAmount: data.goalAmount,
      savedAmount: 0, // Starts fresh with ₹0 saved!
      category: 'gadgets',
      targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      color: '#6C5CE7',
      isCompleted: false,
      notes: 'My primary Gullak savings goal',
    };

    setGoals([firstGoal]);
    setShowOnboarding(false);
  };

  // Active pending lessons count
  const pendingLessons = lessons.filter((l) => !l.isCompleted).length;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E1B4B] flex flex-col items-center">
      {/* Mobile-Framed Container: Optimized for Indian Teens mobile-first usage */}
      <div className="w-full max-w-lg min-h-screen bg-white sm:shadow-2xl sm:border-x sm:border-purple-100 flex flex-col relative pb-16">
        {/* Top App Brand Bar */}
        <header
          id="top-brand-bar"
          className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 border-b border-purple-100/80 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            {activeTab !== 'home' ? (
              <button
                type="button"
                onClick={() => {
                  sounds.playTap();
                  setActiveTab('home');
                }}
                className="p-1 -ml-1 text-slate-600 hover:text-[#6C5CE7] flex items-center gap-0.5 text-xs font-bold"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                <span>Back</span>
              </button>
            ) : (
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setActiveTab('home')}
              >
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#6C5CE7] to-[#88D9C0] flex items-center justify-center text-lg shadow-sm shadow-purple-900/10">
                  🐷
                </div>
                <div>
                  <span className="text-lg font-black tracking-tight text-[#6C5CE7] font-display">
                    Gullak
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 ml-1.5 px-1.5 py-0.2 rounded-md bg-purple-50 border border-purple-200/60">
                    Teen Finance
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Sound Toggle */}
            <button
              id="btn-toggle-sound"
              type="button"
              onClick={handleToggleSound}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-purple-50 text-slate-600 hover:text-[#6C5CE7] flex items-center justify-center transition-colors"
              title={soundEnabled ? 'Mute chimes' : 'Enable chimes'}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#6C5CE7]" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {/* Reset Demo Data Button */}
            <button
              id="btn-reset-demo"
              type="button"
              onClick={handleResetDemoData}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
              title="Reset to initial state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Main Content View Container */}
        <main className="flex-1 px-4 pt-3">
          {activeTab === 'home' && (
            <HomeView
              user={user}
              goals={goals}
              transactions={transactions}
              lessons={lessons}
              diaryEntriesCount={diaryEntries.length}
              onOpenAddMoney={() => setActiveTab('money')}
              onOpenAddExpense={() => setActiveTab('money')}
              onOpenDropGullak={(goalId) => {
                const target = goals.find((g) => g.id === goalId) || goals[0];
                if (target) setActiveDropGoal(target);
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenParentPortal={() => setShowParentModal(true)}
              onSelectGoal={(goal) => {
                setActiveTab('gullak');
              }}
              onSaveAmount={handleSaveAmountFromSwipe}
              onApplyBudgetSplit={handleApply503020Split}
              onStartLesson={(lesson) => {
                setSelectedLessonId(lesson.id);
                setActiveTab('learning');
              }}
              onChooseRecommendedGoal={handleChooseRecommendedGoal}
              onOpenCreateGoal={() => setShowCreateGoalModal(true)}
            />
          )}

          {activeTab === 'diary' && (
            <DiaryView
              entries={diaryEntries}
              onAddEntry={handleAddDiaryEntry}
            />
          )}

          {activeTab === 'buddy' && (
            <MyBuddyView
              user={user}
              messages={buddyMessages}
              onSendMessage={handleSendBuddyMessage}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'learning' && (
            <LearnView
              lessons={lessons}
              onCompleteLesson={handleCompleteLesson}
              initialLessonId={selectedLessonId}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              badges={badges}
              goals={goals}
              onUpdateUser={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
              onOpenParentPortal={() => setShowParentModal(true)}
              onResetData={handleResetDemoData}
            />
          )}

          {activeTab === 'gullak' && (
            <GullakGoalsView
              user={user}
              goals={goals}
              onOpenCreateGoal={() => setShowCreateGoalModal(true)}
              onOpenDropGullak={(goalId) => {
                const target = goals.find((g) => g.id === goalId);
                if (target) setActiveDropGoal(target);
              }}
              onBreakGullak={handleBreakGullak}
            />
          )}

          {activeTab === 'money' && (
            <MoneyTrackerView
              transactions={transactions}
              goals={goals}
              walletBalance={user.walletBalance}
              onAddTransaction={handleAddTransaction}
              onApplySmartSplit={handleApplySmartSplit}
            />
          )}
        </main>

        {/* Bottom Persistent Navigation Bar (5 tabs matching Figma) */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setSelectedLessonId(undefined);
            setActiveTab(tab);
          }}
          pendingLessonsCount={pendingLessons}
          streakCount={user.streakDays}
        />

        {/* MODALS */}
        {/* 1. Drop Coin in Gullak Modal */}
        {activeDropGoal && (
          <DropCoinModal
            goal={activeDropGoal}
            walletBalance={user.walletBalance}
            onClose={() => setActiveDropGoal(null)}
            onConfirmDeposit={handleConfirmDeposit}
          />
        )}

        {/* 2. Create Goal Modal */}
        {showCreateGoalModal && (
          <CreateGoalModal
            onClose={() => setShowCreateGoalModal(false)}
            onCreateGoal={handleCreateGoal}
          />
        )}

        {/* 3. Parent Portal Modal */}
        {showParentModal && (
          <ParentModal
            user={user}
            goals={goals}
            onClose={() => setShowParentModal(false)}
            onSendParentMoney={handleSendParentMoney}
            onSetParentMatch={handleSetParentMatch}
          />
        )}

        {/* 4. First-time Onboarding Modal */}
        {showOnboarding && (
          <OnboardingModal
            onComplete={handleOnboardingComplete}
            onSkip={() => {
              setUser((prev) => ({ ...prev, hasOnboarded: true }));
              setShowOnboarding(false);
            }}
          />
        )}
      </div>
    </div>
  );
}


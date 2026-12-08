export type TransactionType = 'income' | 'expense' | 'gullak_deposit' | 'gullak_withdraw';

export interface SplitAllocation {
  save: number;
  spend: number;
  fun: number;
  future: number;
}

export interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: 'proud' | 'happy' | 'mindful' | 'impulsive' | 'saving';
  category: string;
  amountSavedOrSpent?: number;
  isLocked: boolean;
  tags: string[];
}

export interface BuddyMessage {
  id: string;
  sender: 'user' | 'buddy';
  text: string;
  timestamp: string;
  quickReplies?: string[];
  actionLink?: { tab: string; label: string };
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  categoryEmoji?: string;
  title: string;
  date: string; // ISO date string
  note?: string;
  goalId?: string; // If deposited to or withdrawn from a specific Gullak
  splitAllocation?: SplitAllocation;
}

export interface Goal {
  id: string;
  title: string;
  emoji: string;
  targetAmount: number;
  savedAmount: number;
  category: 'gadgets' | 'fashion' | 'gaming' | 'travel' | 'education' | 'entertainment' | 'emergency' | 'general';
  targetDate: string;
  color: string;
  isCompleted: boolean;
  parentMatchPercent?: number; // e.g. 20% match from parents
  notes?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'no-spend' | 'save-target' | 'streak' | 'interactive';
  targetValue: number;
  currentValue: number;
  unit: string;
  rewardXp: number;
  isCompleted: boolean;
  actionText?: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface MicroLesson {
  id: string;
  title: string;
  category: 'basics' | 'smart_habits' | 'investing' | 'digital_india';
  durationSeconds: number;
  xp: number;
  readTime: string;
  icon: string;
  story: string;
  question: string;
  options: QuizOption[];
  explanation: string;
  goldenRule: string;
  isCompleted: boolean;
}

export interface UserProfile {
  name: string;
  age: number;
  pocketMoneyFrequency: 'weekly' | 'monthly' | 'occasionally';
  streakDays: number;
  streakWeeks: number;
  lastActiveDate: string;
  xp: number;
  level: number;
  walletBalance: number; // Spendable money
  avatar: string;
  isParentMode: boolean;
  parentPin?: string;
  hasOnboarded: boolean;
  cardSkin?: 'spiderman' | 'cyberpunk' | 'pastel';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}

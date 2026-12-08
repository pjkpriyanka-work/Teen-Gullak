import { Goal, Transaction, MicroLesson, Challenge, Badge, UserProfile, DiaryEntry, BuddyMessage } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Janvi',
  age: 16,
  pocketMoneyFrequency: 'monthly',
  streakDays: 1, // Day 1 of download
  streakWeeks: 1,
  lastActiveDate: new Date().toISOString(),
  xp: 50, // Starter Welcome Bonus
  level: 1, // Level 1 Rookie Saver
  walletBalance: 1000, // Initial pocket money ready to be budgeted
  avatar: '👧',
  isParentMode: false,
  hasOnboarded: false, // Brand new first-time user: triggers onboarding welcome!
  cardSkin: 'spiderman', // Figma Spider-Man card skin
};

export const RECOMMENDED_GOALS = [
  {
    id: 'rec-1',
    title: 'Gift for Mom',
    amount: 200,
    emoji: '🎁',
    category: 'gifts',
    subtitle: 'Birthday or surprise treat',
    color: '#EC4899',
  },
  {
    id: 'rec-2',
    title: 'Buy Headphones',
    amount: 300,
    emoji: '🎧',
    category: 'gadgets',
    subtitle: 'For music, tuition & beats',
    color: '#6C5CE7',
  },
  {
    id: 'rec-3',
    title: 'New Sneakers',
    amount: 1500,
    emoji: '👟',
    category: 'fashion',
    subtitle: 'Everyday campus kicks',
    color: '#10B981',
  },
  {
    id: 'rec-4',
    title: 'Pizza Outing with Friends',
    amount: 400,
    emoji: '🍕',
    category: 'entertainment',
    subtitle: 'Weekend slice treat',
    color: '#F59E0B',
  },
];

// Brand new user starts with an empty diary, ready for their first reflection
export const INITIAL_DIARY_ENTRIES: DiaryEntry[] = [];

export const INITIAL_BUDDY_MESSAGES: BuddyMessage[] = [
  {
    id: 'msg-1',
    sender: 'buddy',
    text: "Hey Janvi! 👋 Welcome to Gullak! 🐷\n\nI'm your money buddy. You just downloaded the app today! Here's what you can do first:\n1. Drag your first coin into the Gullak on your home screen\n2. Test the 50-30-20 budget split for your ₹1,000 allowance\n3. Take your 45-sec 'What is Saving?' lesson for +20 XP!\n\nAsk me anything anytime!",
    timestamp: 'Just now',
    quickReplies: [
      'How does 50-30-20 split work?',
      'How to save for headphones faster?',
      'Is dining out a need or a want?',
      'Give me a money tip today!',
    ],
  },
];

// Brand new goals ready to receive their very first saved coins
export const INITIAL_GOALS: Goal[] = [
  {
    id: 'goal-1',
    title: 'Buy Headphones',
    emoji: '🎧',
    targetAmount: 300,
    savedAmount: 0, // Fresh! 0% saved
    category: 'gadgets',
    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    color: '#6C5CE7',
    isCompleted: false,
    parentMatchPercent: 10,
    notes: 'My first Gullak savings goal for study beats & music',
  },
  {
    id: 'goal-2',
    title: 'Gift for Mom',
    emoji: '🎁',
    targetAmount: 200,
    savedAmount: 0, // Fresh!
    category: 'general',
    targetDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    color: '#EC4899',
    isCompleted: false,
    notes: 'Surprise birthday flowers and chocolate',
  },
];

// First time user starts with 1 clean initial transaction: monthly pocket money credit
export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-welcome-1',
    type: 'income',
    amount: 1000,
    category: 'Pocket Money',
    categoryEmoji: '💵',
    title: 'Monthly Pocket Money from Mom',
    date: new Date().toISOString(),
    note: 'Welcome allowance! Ready to budget using 50-30-20.',
  },
];

export const EXPENSE_CATEGORIES = [
  { id: 'Food', name: 'Food & Canteen', emoji: '🍔', color: '#F59E0B' },
  { id: 'Gaming', name: 'Gaming & Apps', emoji: '🎮', color: '#8B5CF6' },
  { id: 'Shopping', name: 'Shopping & Clothes', emoji: '👟', color: '#EC4899' },
  { id: 'Entertainment', name: 'Movies & Outing', emoji: '🎬', color: '#3B82F6' },
  { id: 'Travel', name: 'Metro & Auto', emoji: '🚕', color: '#10B981' },
  { id: 'Education', name: 'Books & Stationery', emoji: '📚', color: '#6366F1' },
  { id: 'Gifts', name: 'Friends & Family', emoji: '🎁', color: '#F43F5E' },
  { id: 'Subscriptions', name: 'Spotify / OTT', emoji: '📱', color: '#06B6D4' },
  { id: 'Other', name: 'Miscellaneous', emoji: '✨', color: '#64748B' },
];

export const INCOME_SOURCES = [
  { id: 'pocket_monthly', name: 'Monthly Pocket Money', emoji: '📅' },
  { id: 'pocket_weekly', name: 'Weekly Allowance', emoji: '🗓️' },
  { id: 'gift_festival', name: 'Festival / Diwali Shagun', emoji: '🪔' },
  { id: 'gift_birthday', name: 'Birthday Cash', emoji: '🎂' },
  { id: 'chores_freelance', name: 'Chores / Mini Gig', emoji: '⭐' },
  { id: 'cashback', name: 'Rewards & Other', emoji: '💸' },
];

export const INITIAL_LESSONS: MicroLesson[] = [
  {
    id: 'lesson-0',
    title: 'What is Saving?',
    category: 'basics',
    durationSeconds: 45,
    readTime: '45 sec',
    xp: 20,
    icon: '🐷',
    story: "Saving is not about sacrificing what you love today—it's paying your future self first. When you drop ₹10 into your Gullak, you turn random small coins into the headphones, gifts, or trips you actually dream of.",
    question: 'What is the real secret superpower of saving money in a Gullak?',
    options: [
      {
        id: 'opt-0-1',
        text: 'It gives you freedom and peace of mind to buy what matters without asking anyone!',
        isCorrect: true,
        feedback: 'Spot on! Saving gives you independence, pride, and the ability to buy what you love.',
      },
      {
        id: 'opt-0-2',
        text: 'It means you can never buy snacks or have fun ever again.',
        isCorrect: false,
        feedback: 'False! Smart saving gives you a guilt-free budget for fun too.',
      },
      {
        id: 'opt-0-3',
        text: 'Money in a Gullak magically disappears into the cloud.',
        isCorrect: false,
        feedback: 'No way! Your digital Gullak keeps every rupee safe and ready.',
      },
    ],
    explanation: 'Small daily drops of ₹10 or ₹20 turn into thousands over a few months. A Gullak turns impulsive spending into proud ownership.',
    goldenRule: 'Rule: Drop a coin every day, watch big dreams come true.',
    isCompleted: false,
  },
  {
    id: 'lesson-1',
    title: 'The Samosa vs Sneakers Test (Needs vs Wants)',
    category: 'basics',
    durationSeconds: 60,
    readTime: '60 sec',
    xp: 50,
    icon: '⚖️',
    story: "It's 4 PM. You're starving after football practice. Your friend says: 'Bro, let's grab loaded cheese fries for ₹250!'. But you only have ₹300 left for the week, and you want those ₹2,000 sneakers in 2 months. A healthy banana or school canteen roll is ₹40.",
    question: 'How do you decide what is a "Need" vs a "Want" here?',
    options: [
      {
        id: 'opt-1',
        text: 'Food is food, so ₹250 fries is a 100% vital life Need!',
        isCorrect: false,
        feedback: 'Nourishment is a Need, but expensive fast food is a Want. Canteen food fills you up and saves ₹210 for your sneakers!',
      },
      {
        id: 'opt-2',
        text: 'Satisfy hunger with a budget-friendly canteen snack (Need) and save the rest for sneakers (Goal)!',
        isCorrect: true,
        feedback: 'Bingo! Needs keep you going; Wants make life fun. Knowing the difference is a financial superpower.',
      },
      {
        id: 'opt-3',
        text: 'Starve yourself so you can buy sneakers faster.',
        isCorrect: false,
        feedback: 'Never compromise health or nutrition for material goals.',
      },
    ],
    explanation: 'A Need is something essential for health and school (like a simple meal or bus fare). A Want is an upgraded luxury (like artisanal fries or premium coffee).',
    goldenRule: 'Ask: "Can I survive and learn without this today?" If yes, it is a Want.',
    isCompleted: false,
  },
  {
    id: 'lesson-2',
    title: 'How Interest & Compounding Work',
    category: 'investing',
    durationSeconds: 75,
    readTime: '75 sec',
    xp: 60,
    icon: '🌱',
    story: 'Imagine you plant a magic rupee tree. If you deposit ₹100 and it grows 10% each year, in year 1 you get ₹10 interest (Total ₹110). In year 2, you earn 10% on ₹110 (Total ₹121). Your money starts earning its own money!',
    question: 'Albert Einstein famously called compound interest the "8th Wonder of the World". Why?',
    options: [
      {
        id: 'opt-1',
        text: 'Because interest earns interest on top of previous interest over time, multiplying wealth exponentially.',
        isCorrect: true,
        feedback: 'Correct! The earlier you start saving as a teen, the more time your money has to explode.',
      },
      {
        id: 'opt-2',
        text: 'Because it gives you free unlimited money without saving anything.',
        isCorrect: false,
        feedback: 'You must save and invest consistently to let compounding do its magic.',
      },
      {
        id: 'opt-3',
        text: 'Because banks only give interest to people over 50.',
        isCorrect: false,
        feedback: 'Compound interest rewards young teens the most because you have decades of time!',
      },
    ],
    explanation: 'Simple interest only pays on your principal. Compound interest pays on your deposit PLUS all past interest. In 10 years, ₹1,000 saved monthly can grow into lakhs.',
    goldenRule: 'Time in the market beats timing the market. Start at 15, not 25.',
    isCompleted: false,
  },
  {
    id: 'lesson-3',
    title: 'UPI & Digital Payment Safety: Never Get Scammed',
    category: 'digital_india',
    durationSeconds: 60,
    readTime: '60 sec',
    xp: 50,
    icon: '📱',
    story: 'You are selling an old video game disc on OLX for ₹800. A buyer messages: "I will pay right now! Scan this QR code and enter your UPI PIN to receive ₹800 instantly into your bank."',
    question: 'What should you do?',
    options: [
      {
        id: 'opt-1',
        text: 'Scan the QR code and enter UPI PIN quickly to get the money.',
        isCorrect: false,
        feedback: 'Danger! You NEVER enter a UPI PIN to RECEIVE money. Entering PIN only SENDS money.',
      },
      {
        id: 'opt-2',
        text: 'Stop! You NEVER need a UPI PIN to receive money. It is a scam.',
        isCorrect: true,
        feedback: 'Awesome alertness! You just saved ₹800 or whatever was in the account.',
      },
      {
        id: 'opt-3',
        text: 'Send him your bank password instead.',
        isCorrect: false,
        feedback: 'Never share PINs, passwords, or OTPs with anyone!',
      },
    ],
    explanation: 'In India’s UPI network (Google Pay, PhonePe, Paytm, FamPay), money comes directly to your VPA/Mobile number without entering a PIN. A UPI PIN is strictly an authorization to DEBIT (take away) money from your account.',
    goldenRule: 'Remember: PIN is for PAYING, never for RECEIVING.',
    isCompleted: false,
  },
  {
    id: 'lesson-4',
    title: 'The Smart Pocket Money Split (The 50/30/20 Teen Way)',
    category: 'smart_habits',
    durationSeconds: 65,
    readTime: '65 sec',
    xp: 45,
    icon: '🍰',
    story: 'You just received ₹1,000 for your monthly pocket money. If you don’t plan where it goes, it magically vanishes in 5 days on random milkshakes, auto rides, and gaming passes.',
    question: 'What is the most stress-free way to handle incoming cash?',
    options: [
      {
        id: 'opt-1',
        text: 'Split it immediately on day 1: Spend (Essentials), Save (Gullak), Fun (Guilt-free)!',
        isCorrect: true,
        feedback: 'Exactly! Allocating right away frees your mind and guarantees your goals get funded.',
      },
      {
        id: 'opt-2',
        text: 'Spend everything now and hope relatives give more money later.',
        isCorrect: false,
        feedback: 'Relying on luck leaves you stranded with ₹0 by the middle of the month.',
      },
      {
        id: 'opt-3',
        text: 'Lock all ₹1,000 away and buy nothing at all.',
        isCorrect: false,
        feedback: 'Over-restriction causes binge spending later. Balance is key!',
      },
    ],
    explanation: 'A simple split like ₹500 for essentials, ₹300 for spontaneous fun, and ₹200 for your Gullak teaches your brain the habit of prioritizing savings FIRST.',
    goldenRule: 'Pay your Gullak first before paying everyone else.',
    isCompleted: false,
  },
  {
    id: 'lesson-5',
    title: 'The 24-Hour Rule for Online Shopping Sprees',
    category: 'smart_habits',
    durationSeconds: 50,
    readTime: '50 sec',
    xp: 40,
    icon: '⏳',
    story: 'It’s 11:30 PM. You’re scrolling Instagram and see an aesthetic neon LED strip for your bedroom on sale for ₹499 with a countdown timer "Offer ends in 12 minutes!".',
    question: 'How do you test if this is a genuine want or an impulsive trap?',
    options: [
      {
        id: 'opt-1',
        text: 'Buy instantly before the timer runs out! Timers never lie.',
        isCorrect: false,
        feedback: 'Urgency timers are marketing tricks designed to bypass your logical brain.',
      },
      {
        id: 'opt-2',
        text: 'Add it to wishlist and wait 24 hours. If you still care tomorrow at noon, evaluate it then.',
        isCorrect: true,
        feedback: 'Master move! 80% of late-night "must haves" feel completely unnecessary the next afternoon.',
      },
      {
        id: 'opt-3',
        text: 'Borrow money from a friend to buy 2 of them.',
        isCorrect: false,
        feedback: 'Never borrow money for non-essential novelty gadgets.',
      },
    ],
    explanation: 'Impulse shopping triggers quick dopamine. Sleep resets your emotional brain. The 24-Hour Rule gives your rational mind time to decide whether ₹499 is better spent on this gadget or on your top Gullak goal.',
    goldenRule: 'If you still want it after 24 hours and it fits your budget, go for it guilt-free!',
    isCompleted: false,
  },
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'ch-1',
    title: 'First Coin Swipe',
    description: 'Swipe or drop your first ₹10 into your Gullak to kick off your savings journey!',
    icon: '🪙',
    type: 'save-target',
    targetValue: 10,
    currentValue: 0,
    unit: '₹',
    rewardXp: 50,
    isCompleted: false,
    actionText: 'Swipe on Home',
  },
  {
    id: 'ch-2',
    title: 'No-Spend Sunday',
    description: 'Spend ₹0 on non-essential purchases today. Home food & free fun only!',
    icon: '🧘',
    type: 'no-spend',
    targetValue: 1,
    currentValue: 0,
    unit: 'day',
    rewardXp: 75,
    isCompleted: false,
    actionText: 'Check In for Sunday',
  },
  {
    id: 'ch-3',
    title: '7-Day Gullak Streak',
    description: 'Log into Gullak or drop any coin amount for 7 consecutive days.',
    icon: '🔥',
    type: 'streak',
    targetValue: 7,
    currentValue: 1,
    unit: 'days',
    rewardXp: 100,
    isCompleted: false,
    actionText: 'Day 1 Active',
  },
  {
    id: 'ch-4',
    title: 'Needs vs Wants Sorter',
    description: 'Classify 6 daily teen expenses correctly to earn the Smart Eye badge.',
    icon: '🎯',
    type: 'interactive',
    targetValue: 6,
    currentValue: 0,
    unit: 'items',
    rewardXp: 60,
    isCompleted: false,
    actionText: 'Play Mini-Game',
  },
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-1',
    name: 'First Coin Drop',
    description: 'Created your first Gullak and deposited your first rupee!',
    emoji: '🐷',
    isUnlocked: false, // Locked until first swipe!
  },
  {
    id: 'badge-2',
    name: 'Streak Starter',
    description: 'Started your saving streak on Day 1.',
    emoji: '🔥',
    isUnlocked: true,
    unlockedAt: new Date().toISOString().split('T')[0],
  },
  {
    id: 'badge-3',
    name: '50-30-20 Master',
    description: 'Applied the 50-30-20 rule to your pocket money.',
    emoji: '🎯',
    isUnlocked: false,
  },
  {
    id: 'badge-4',
    name: 'Money Scholar',
    description: 'Completed your first bite-sized financial micro-lesson.',
    emoji: '🎓',
    isUnlocked: false,
  },
];

export const NEEDS_WANTS_ITEMS = [
  {
    id: 'nw-1',
    name: 'Monthly Metro Pass for School Commute',
    title: 'Monthly Metro Pass for School Commute',
    emoji: '🚇',
    type: 'need' as const,
    isNeed: true,
    cost: '₹450 / month',
    explanation: 'Essential transport to reach school and tuition classes safely.',
  },
  {
    id: 'nw-2',
    name: 'Limited Edition Sneakers for Campus',
    title: 'Limited Edition Sneakers for Campus',
    emoji: '👟',
    type: 'want' as const,
    isNeed: false,
    cost: '₹2,499',
    explanation: 'Your current shoes work fine; this is stylish aesthetic drip.',
  },
  {
    id: 'nw-3',
    name: 'Healthy Canteen Thali at Lunch',
    title: 'Healthy Canteen Thali at Lunch',
    emoji: '🍱',
    type: 'need' as const,
    isNeed: true,
    cost: '₹50 / meal',
    explanation: 'Vital nutrition and focus energy during long school hours.',
  },
  {
    id: 'nw-4',
    name: 'Caramel Boba Shake with Extra Jelly',
    title: 'Caramel Boba Shake with Extra Jelly',
    emoji: '🧋',
    type: 'want' as const,
    isNeed: false,
    cost: '₹280',
    explanation: 'Delicious treat, but definitely a 30% want rather than a survival need.',
  },
  {
    id: 'nw-5',
    name: 'Geometry Box & Exam Writing Board',
    title: 'Geometry Box & Exam Writing Board',
    emoji: '📐',
    type: 'need' as const,
    isNeed: true,
    cost: '₹120',
    explanation: 'Required stationery equipment for upcoming board exams.',
  },
  {
    id: 'nw-6',
    name: 'In-Game Battle Royale Legendary Skin',
    title: 'In-Game Battle Royale Legendary Skin',
    emoji: '🎮',
    type: 'want' as const,
    isNeed: false,
    cost: '₹499',
    explanation: 'Purely cosmetic fun in gaming that does not change gameplay.',
  },
];


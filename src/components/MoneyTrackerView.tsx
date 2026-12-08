import React, { useState } from 'react';
import { Plus, ArrowDownRight, ArrowUpRight, PiggyBank, PieChart, Sparkles, Filter, Search, Check } from 'lucide-react';
import { Transaction, Goal, SplitAllocation } from '../types';
import { EXPENSE_CATEGORIES, INCOME_SOURCES } from '../data/initialData';
import { sounds } from '../utils/audio';

interface MoneyTrackerViewProps {
  transactions: Transaction[];
  goals: Goal[];
  walletBalance: number;
  onAddTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  onApplySmartSplit: (amount: number, split: SplitAllocation, goalId?: string) => void;
}

export const MoneyTrackerView: React.FC<MoneyTrackerViewProps> = ({
  transactions,
  goals,
  walletBalance,
  onAddTransaction,
  onApplySmartSplit,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'expense' | 'income' | 'split'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Expense Form State
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [expenseAmount, setExpenseAmount] = useState('');
  const [selectedExpenseCat, setSelectedExpenseCat] = useState(EXPENSE_CATEGORIES[0].id);
  const [expenseNote, setExpenseNote] = useState('');
  const [expenseFeedback, setExpenseFeedback] = useState<string | null>(null);

  // Quick Income / Pocket Money Modal State
  const [showAddIncomeModal, setShowAddIncomeModal] = useState(false);
  const [incomeAmount, setIncomeAmount] = useState('1000');
  const [selectedIncomeSource, setSelectedIncomeSource] = useState(INCOME_SOURCES[0].id);
  const [incomeNote, setIncomeNote] = useState('');
  const [incomeActionType, setIncomeActionType] = useState<'save' | 'spend' | 'split'>('split');

  // Smart Split Sliders State (percentages: Save, Spend, Fun, Future)
  const [splitPct, setSplitPct] = useState({
    save: 40,
    spend: 40,
    fun: 10,
    future: 10,
  });
  const [splitGoalId, setSplitGoalId] = useState<string>(goals[0]?.id || '');

  // Filtered transactions
  const filteredTransactions = transactions.filter((tx) => {
    if (activeTab === 'expense' && tx.type !== 'expense') return false;
    if (activeTab === 'income' && tx.type !== 'income') return false;
    if (filterCategory !== 'all' && tx.category !== filterCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        (tx.note && tx.note.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  // Category totals for expense breakdown
  const foodSpend = transactions
    .filter((t) => t.type === 'expense' && t.category === 'Food')
    .reduce((s, t) => s + t.amount, 0);

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(expenseAmount);
    if (isNaN(amt) || amt <= 0) return;

    const catObj = EXPENSE_CATEGORIES.find((c) => c.id === selectedExpenseCat);
    onAddTransaction({
      type: 'expense',
      amount: amt,
      category: selectedExpenseCat,
      categoryEmoji: catObj?.emoji || '💳',
      title: expenseNote.trim() || `${catObj?.name || 'Expense'} purchase`,
      note: expenseNote.trim(),
    });

    sounds.playTap();
    // Non-judgmental friendly feedback
    const feedbackMsg =
      selectedExpenseCat === 'Food'
        ? `You've spent ₹${foodSpend + amt} on food & canteen this week. Enjoyed the treat! 🍔`
        : `Tracked ₹${amt} for ${catObj?.name}. Great habit logging your expenses right away! ✨`;

    setExpenseFeedback(feedbackMsg);
    setExpenseAmount('');
    setExpenseNote('');
    setShowAddExpenseModal(false);
  };

  const handleIncomeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(incomeAmount);
    if (isNaN(amt) || amt <= 0) return;

    const srcObj = INCOME_SOURCES.find((s) => s.id === selectedIncomeSource);

    if (incomeActionType === 'split') {
      const saveAmt = Math.round((amt * splitPct.save) / 100);
      const spendAmt = Math.round((amt * splitPct.spend) / 100);
      const funAmt = Math.round((amt * splitPct.fun) / 100);
      const futureAmt = amt - saveAmt - spendAmt - funAmt;

      onApplySmartSplit(
        amt,
        {
          save: saveAmt,
          spend: spendAmt,
          fun: funAmt,
          future: futureAmt,
        },
        splitGoalId
      );
    } else if (incomeActionType === 'save') {
      // Put 100% into selected Gullak
      onAddTransaction({
        type: 'gullak_deposit',
        amount: amt,
        category: 'Gullak Deposit',
        categoryEmoji: '🐷',
        title: `Saved 100% of ${srcObj?.name || 'Income'}`,
        goalId: splitGoalId,
        note: incomeNote || 'Direct Gullak deposit',
      });
    } else {
      // 100% to spendable wallet
      onAddTransaction({
        type: 'income',
        amount: amt,
        category: srcObj?.name || 'Pocket Money',
        categoryEmoji: srcObj?.emoji || '💵',
        title: incomeNote || `${srcObj?.name || 'Pocket Money'} received`,
        note: incomeNote,
      });
    }

    sounds.playSuccess();
    setShowAddIncomeModal(false);
    setIncomeAmount('1000');
    setIncomeNote('');
  };

  return (
    <div className="space-y-6 pb-24">
      {/* View Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Money & Habits 💸
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Log pocket money, split smartly, and track expenses without guilt
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            id="btn-open-income-modal"
            onClick={() => {
              sounds.playTap();
              setShowAddIncomeModal(true);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <ArrowDownRight className="w-3.5 h-3.5 stroke-[3]" />
            <span>+ Money</span>
          </button>

          <button
            id="btn-open-expense-modal"
            onClick={() => {
              sounds.playTap();
              setShowAddExpenseModal(true);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
            <span>- Spend</span>
          </button>
        </div>
      </div>

      {/* Encouraging Feedback Banner if an expense or action just happened */}
      {expenseFeedback && (
        <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 text-xs text-purple-900 flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
            <span>{expenseFeedback}</span>
          </div>
          <button
            onClick={() => setExpenseFeedback(null)}
            className="text-purple-500 hover:text-purple-800 text-xs font-bold ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Smart Money Split Spotlight Card */}
      <section
        id="smart-split-spotlight-card"
        className="rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-950 text-white p-5 shadow-lg shadow-purple-950/15 relative overflow-hidden"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-purple-500/30 text-purple-200">
                Core Habit
              </span>
              <span className="text-xs text-amber-300 font-semibold">✨ Smart Split</span>
            </div>
            <h2 className="text-lg font-bold mt-1 text-white">
              The Pocket Money Rule
            </h2>
            <p className="text-xs text-purple-200 mt-0.5 leading-relaxed max-w-sm">
              Instead of spending first and saving what's left, split money the moment you receive it!
            </p>
          </div>

          <button
            id="btn-try-smart-split"
            onClick={() => {
              sounds.playTap();
              setShowAddIncomeModal(true);
              setIncomeActionType('split');
            }}
            className="px-3.5 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-xs font-bold shadow-xs transition-colors shrink-0"
          >
            Split Money
          </button>
        </div>

        {/* Visual Split Example Pill Matrix */}
        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="text-base">🐷</span>
            <p className="font-bold text-emerald-300 mt-1">Save 40%</p>
            <p className="text-[9px] text-purple-200">Gullak Goal</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="text-base">🛒</span>
            <p className="font-bold text-amber-300 mt-1">Spend 40%</p>
            <p className="text-[9px] text-purple-200">Essentials</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="text-base">🎉</span>
            <p className="font-bold text-pink-300 mt-1">Fun 10%</p>
            <p className="text-[9px] text-purple-200">Guilt-free</p>
          </div>
          <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
            <span className="text-base">☂️</span>
            <p className="font-bold text-blue-300 mt-1">Future 10%</p>
            <p className="text-[9px] text-purple-200">Rainy Day</p>
          </div>
        </div>
      </section>

      {/* Summary Stats Cards */}
      <section className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total Inflow</span>
            <span className="p-1 rounded-md bg-emerald-50 text-emerald-600">
              <ArrowDownRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-xl font-bold text-emerald-600 mt-1">
            +₹{totalIncome.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">Pocket money & gifts</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Total Outflow</span>
            <span className="p-1 rounded-md bg-rose-50 text-rose-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-xl font-bold text-slate-900 mt-1">
            ₹{totalExpense.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">Tracked spending</p>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(['all', 'expense', 'income'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  sounds.playTap();
                  setActiveTab(tab);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-purple-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab === 'all' ? 'All Activity' : tab === 'expense' ? 'Expenses' : 'Inflow'}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-purple-400 w-32 sm:w-44"
            />
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-2.5 py-1 rounded-xl shrink-0 font-semibold transition-colors ${
              filterCategory === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            All
          </button>
          {EXPENSE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilterCategory(c.id)}
              className={`px-2.5 py-1 rounded-xl shrink-0 font-medium transition-colors flex items-center gap-1 ${
                filterCategory === c.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-purple-200'
              }`}
            >
              <span>{c.emoji}</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>

        {/* Transactions List */}
        <div className="space-y-2">
          {filteredTransactions.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-100 text-slate-400 text-xs">
              No transactions match this filter. Log a spend or pocket money above!
            </div>
          ) : (
            filteredTransactions.map((tx) => {
              const isIncome = tx.type === 'income';
              const isGullak = tx.type === 'gullak_deposit';

              return (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-white border border-slate-100 hover:border-purple-200 shadow-2xs transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : isGullak
                          ? 'bg-purple-50 text-purple-700 border border-purple-100'
                          : 'bg-slate-50 text-slate-700 border border-slate-100'
                      }`}
                    >
                      {tx.categoryEmoji || (isIncome ? '💵' : isGullak ? '🐷' : '💳')}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-tight">
                        {tx.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        <span className="font-medium text-slate-600">{tx.category}</span> •{' '}
                        {new Date(tx.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                      {tx.splitAllocation && (
                        <p className="text-[9px] text-purple-600 font-medium mt-0.5">
                          Split: Save ₹{tx.splitAllocation.save} | Spend ₹{tx.splitAllocation.spend}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-sm font-bold ${
                        isIncome
                          ? 'text-emerald-600'
                          : isGullak
                          ? 'text-purple-700'
                          : 'text-slate-900'
                      }`}
                    >
                      {isIncome ? '+' : isGullak ? '🐷 ' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                    </p>
                    <span className="text-[9px] text-slate-400 font-medium capitalize">
                      {tx.type === 'gullak_deposit' ? 'In Gullak' : tx.type}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Fast 1-Tap Add Expense Modal */}
      {showAddExpenseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-md shadow-2xl border border-purple-100 space-y-4 animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">What did you spend on?</h3>
                <p className="text-xs text-slate-500">Pick a category & enter amount</p>
              </div>
              <button
                onClick={() => setShowAddExpenseModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateExpense} className="space-y-4">
              {/* Category Grid (Teen-friendly emojis) */}
              <div className="grid grid-cols-3 gap-2">
                {EXPENSE_CATEGORIES.map((cat) => {
                  const isSelected = selectedExpenseCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        sounds.playTap();
                        setSelectedExpenseCat(cat.id);
                      }}
                      className={`p-2.5 rounded-2xl flex flex-col items-center justify-center text-center transition-all ${
                        isSelected
                          ? 'bg-purple-100 border-2 border-purple-600 text-purple-950 font-bold shadow-xs'
                          : 'bg-slate-50 border border-slate-200/80 hover:bg-purple-50/50 text-slate-700'
                      }`}
                    >
                      <span className="text-2xl mb-1">{cat.emoji}</span>
                      <span className="text-[11px] leading-tight line-clamp-1">{cat.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Amount Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Amount Spent (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 120"
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-lg font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              {/* Optional Note / What was it */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Note / Place (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Samosas with friends, Metro recharge"
                  value={expenseNote}
                  onChange={(e) => setExpenseNote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all"
              >
                Log Expense ✨
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Pocket Money / Income + Smart Split Modal */}
      {showAddIncomeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-100 space-y-4 animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Record Incoming Money 💵</h3>
                <p className="text-xs text-slate-500">"You received money. What do you want to do with it?"</p>
              </div>
              <button
                onClick={() => setShowAddIncomeModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleIncomeSubmit} className="space-y-4">
              {/* Income Source */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Source of Money
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {INCOME_SOURCES.map((src) => (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => {
                        sounds.playTap();
                        setSelectedIncomeSource(src.id);
                      }}
                      className={`p-2.5 rounded-xl flex items-center gap-2 text-left transition-all ${
                        selectedIncomeSource === src.id
                          ? 'bg-purple-100 border-2 border-purple-600 text-purple-950 font-bold'
                          : 'bg-slate-50 border border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="text-xl">{src.emoji}</span>
                      <span className="text-xs">{src.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Amount Received (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="1000"
                    value={incomeAmount}
                    onChange={(e) => setIncomeAmount(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-lg font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
                  />
                </div>
              </div>

              {/* What do you want to do with it? (Save | Spend | Split) */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  What do you want to do with it?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'split', label: 'Smart Split 🍰', desc: 'Divide smartly' },
                    { id: 'save', label: 'Save All 🐷', desc: '100% to Gullak' },
                    { id: 'spend', label: 'Wallet 💳', desc: 'Keep in wallet' },
                  ].map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => {
                        sounds.playTap();
                        setIncomeActionType(act.id as 'save' | 'spend' | 'split');
                      }}
                      className={`p-3 rounded-2xl text-center transition-all ${
                        incomeActionType === act.id
                          ? 'bg-purple-600 text-white font-bold shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <p className="text-xs font-bold">{act.label}</p>
                      <p className={`text-[10px] mt-0.5 ${incomeActionType === act.id ? 'text-purple-200' : 'text-slate-400'}`}>
                        {act.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* If Smart Split is selected: show the 4 bucket breakdown */}
              {incomeActionType === 'split' && (
                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-900">
                      Allocate ₹{parseFloat(incomeAmount) || 0}:
                    </span>
                    <span className="text-[10px] text-purple-600">
                      Allocating before spending
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 flex items-center gap-1">
                        <span>🐷 Save (Gullak):</span>
                        <strong className="text-purple-900">{splitPct.save}%</strong>
                      </span>
                      <span className="font-bold text-emerald-700">
                        ₹{Math.round(((parseFloat(incomeAmount) || 0) * splitPct.save) / 100)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 flex items-center gap-1">
                        <span>🛒 Spend (Essentials):</span>
                        <strong className="text-purple-900">{splitPct.spend}%</strong>
                      </span>
                      <span className="font-bold text-slate-900">
                        ₹{Math.round(((parseFloat(incomeAmount) || 0) * splitPct.spend) / 100)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 flex items-center gap-1">
                        <span>🎉 Fun (Guilt-free):</span>
                        <strong className="text-purple-900">{splitPct.fun}%</strong>
                      </span>
                      <span className="font-bold text-pink-700">
                        ₹{Math.round(((parseFloat(incomeAmount) || 0) * splitPct.fun) / 100)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 flex items-center gap-1">
                        <span>☂️ Future (Rainy day):</span>
                        <strong className="text-purple-900">{splitPct.future}%</strong>
                      </span>
                      <span className="font-bold text-blue-700">
                        ₹{Math.round(((parseFloat(incomeAmount) || 0) * splitPct.future) / 100)}
                      </span>
                    </div>
                  </div>

                  {/* Target Gullak Selector */}
                  <div className="pt-2 border-t border-purple-200">
                    <label className="block text-[11px] font-bold text-purple-900 mb-1">
                      Deposit Savings Portion into which Gullak?
                    </label>
                    <select
                      value={splitGoalId}
                      onChange={(e) => setSplitGoalId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-purple-300 text-xs font-medium text-slate-800 focus:outline-hidden"
                    >
                      {goals.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.emoji} {g.title} (₹{g.savedAmount}/₹{g.targetAmount})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {incomeActionType === 'save' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Select Gullak for 100% Savings
                  </label>
                  <select
                    value={splitGoalId}
                    onChange={(e) => setSplitGoalId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800"
                  >
                    {goals.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.emoji} {g.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Note */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Message / Note (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Monthly pocket money from Papa"
                  value={incomeNote}
                  onChange={(e) => setIncomeNote(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all"
              >
                Confirm & Allocate Money 🎉
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

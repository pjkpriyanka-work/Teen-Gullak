import React, { useState } from 'react';
import { Goal } from '../types';
import { sounds } from '../utils/audio';

interface CreateGoalModalProps {
  onClose: () => void;
  onCreateGoal: (goal: Omit<Goal, 'id' | 'savedAmount' | 'isCompleted'>) => void;
}

const GOAL_PRESETS = [
  { title: 'New Headphones', emoji: '🎧', amount: 3000, category: 'gadgets' as const },
  { title: 'Sneakers / Shoes', emoji: '👟', amount: 3500, category: 'fashion' as const },
  { title: 'Gaming Setup / Game', emoji: '🎮', amount: 2000, category: 'gaming' as const },
  { title: 'Concert Ticket', emoji: '🎟️', amount: 2500, category: 'entertainment' as const },
  { title: 'New Smartphone', emoji: '📱', amount: 15000, category: 'gadgets' as const },
  { title: 'Friends Trip / Outing', emoji: '✈️', amount: 4000, category: 'travel' as const },
  { title: 'Rainy Day Emergency Fund', emoji: '☂️', amount: 2000, category: 'emergency' as const },
  { title: 'Birthday Gift for Bestie', emoji: '🎁', amount: 1000, category: 'general' as const },
];

export const CreateGoalModal: React.FC<CreateGoalModalProps> = ({
  onClose,
  onCreateGoal,
}) => {
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState('🎧');
  const [targetAmount, setTargetAmount] = useState('3000');
  const [category, setCategory] = useState<Goal['category']>('gadgets');
  const [targetDate, setTargetDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 2);
    return d.toISOString().split('T')[0];
  });
  const [parentMatch, setParentMatch] = useState<number>(0);
  const [notes, setNotes] = useState('');

  const handleSelectPreset = (p: typeof GOAL_PRESETS[0]) => {
    sounds.playTap();
    setTitle(p.title);
    setEmoji(p.emoji);
    setTargetAmount(p.amount.toString());
    setCategory(p.category);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(targetAmount);
    if (isNaN(amt) || amt <= 0 || !title.trim()) return;

    sounds.playSuccess();
    onCreateGoal({
      title: title.trim(),
      emoji,
      targetAmount: amt,
      category,
      targetDate,
      color: '#8B5CF6',
      parentMatchPercent: parentMatch > 0 ? parentMatch : undefined,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-100 space-y-4 animate-in slide-in-from-bottom sm:zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-1 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Create a New Gullak 🐷</h3>
            <p className="text-xs text-slate-500">What are you saving up for?</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold hover:bg-slate-200"
          >
            ✕
          </button>
        </div>

        {/* Quick Presets */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Quick Ideas
          </label>
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
            {GOAL_PRESETS.map((p) => (
              <button
                key={p.title}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className="px-2.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200/70 text-purple-900 font-medium shrink-0 flex items-center gap-1 transition-colors"
              >
                <span>{p.emoji}</span>
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title & Emoji */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Goal Name</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className="w-12 text-center text-xl py-2.5 rounded-2xl bg-slate-50 border border-slate-200"
                maxLength={2}
                title="Goal Icon"
              />
              <input
                type="text"
                required
                placeholder="e.g. Sony Headphones, Sneakers, Goa trip"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
              />
            </div>
          </div>

          {/* Target Amount */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Target Amount (₹)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-bold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                required
                min="50"
                step="10"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-base font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
              />
            </div>
          </div>

          {/* Target Date */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Target Date</label>
            <input
              type="date"
              required
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800"
            />
          </div>

          {/* Parent Matching Incentive */}
          <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-purple-900">
                Parent Contribution Bonus?
              </label>
              <span className="text-[11px] font-extrabold text-purple-700">
                {parentMatch > 0 ? `+${parentMatch}% match` : 'None'}
              </span>
            </div>
            <p className="text-[10px] text-slate-600">
              Did a parent agree to match a percentage of your savings when you hit the goal?
            </p>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {[0, 10, 15, 20].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    setParentMatch(pct);
                  }}
                  className={`py-1.5 rounded-xl font-bold transition-all ${
                    parentMatch === pct
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-white border border-purple-200 text-slate-700'
                  }`}
                >
                  {pct === 0 ? 'No' : `+${pct}%`}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Why this goal matters (Optional)</label>
            <input
              type="text"
              placeholder="e.g. For study focus & gaming beats"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all"
          >
            Create My Gullak ✨
          </button>
        </form>
      </div>
    </div>
  );
};

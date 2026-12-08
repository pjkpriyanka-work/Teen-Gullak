import React, { useState } from 'react';
import { ShieldCheck, Heart, Sparkles, Plus, Gift, CheckCircle2, ArrowRight } from 'lucide-react';
import { Goal, UserProfile } from '../types';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface ParentModalProps {
  user: UserProfile;
  goals: Goal[];
  onClose: () => void;
  onSendParentMoney: (amount: number, note: string, targetGoalId?: string) => void;
  onSetParentMatch: (goalId: string, matchPercent: number) => void;
}

export const ParentModal: React.FC<ParentModalProps> = ({
  user,
  goals,
  onClose,
  onSendParentMoney,
  onSetParentMatch,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'send' | 'match' | 'progress'>('send');
  const [amount, setAmount] = useState('500');
  const [parentNote, setParentNote] = useState('Proud of your consistency! Keep saving!');
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goals[0]?.id || '');
  const [matchPercent, setMatchPercent] = useState<number>(20);
  const [sentSuccessMsg, setSentSuccessMsg] = useState<string | null>(null);

  const handleSendMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return;

    sounds.playSuccess();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
      });
    } catch {
      // fallback
    }

    onSendParentMoney(amt, parentNote.trim(), selectedGoalId || undefined);
    setSentSuccessMsg(`Successfully gifted ₹${amt} to ${user.name}! 💜`);
    setTimeout(() => {
      setSentSuccessMsg(null);
    }, 4000);
  };

  const handleApplyMatch = (goalId: string, pct: number) => {
    sounds.playTap();
    onSetParentMatch(goalId, pct);
    setSentSuccessMsg(`Goal match of +${pct}% activated for ${user.name}! 🎯`);
    setTimeout(() => {
      setSentSuccessMsg(null);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Parent & Guardian Hub</h3>
              <p className="text-[11px] text-slate-500">Support {user.name}'s money journey</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold hover:bg-slate-200 text-xs"
          >
            ✕
          </button>
        </div>

        {/* Philosophy Note: Not Surveillance, but Encouragement */}
        <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-950 text-xs flex items-start gap-2.5">
          <Heart className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Parent Note:</strong> Gullak empowers teenagers to build autonomy with money. You can send pocket money, reward consistency, or match savings goals without micromanaging!
          </p>
        </div>

        {sentSuccessMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{sentSuccessMsg}</span>
          </div>
        )}

        {/* Navigation Sub-Tabs */}
        <div className="flex p-1 rounded-xl bg-slate-100 text-xs">
          <button
            onClick={() => {
              sounds.playTap();
              setActiveSubTab('send');
            }}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
              activeSubTab === 'send'
                ? 'bg-white text-purple-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🎁 Send Money
          </button>
          <button
            onClick={() => {
              sounds.playTap();
              setActiveSubTab('match');
            }}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
              activeSubTab === 'match'
                ? 'bg-white text-purple-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🤝 Match Bonus
          </button>
          <button
            onClick={() => {
              sounds.playTap();
              setActiveSubTab('progress');
            }}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
              activeSubTab === 'progress'
                ? 'bg-white text-purple-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            📊 High-Level View
          </button>
        </div>

        {/* SUBTAB 1: SEND POCKET MONEY */}
        {activeSubTab === 'send' && (
          <form onSubmit={handleSendMoney} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Pocket Money or Reward Amount (₹)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[200, 500, 1000, 2000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val.toString())}
                    className={`py-1.5 rounded-xl text-xs font-bold transition-all ${
                      amount === val.toString()
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    ₹{val}
                  </button>
                ))}
              </div>
              <input
                type="number"
                required
                min="10"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-base font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Destination
              </label>
              <select
                value={selectedGoalId}
                onChange={(e) => setSelectedGoalId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800"
              >
                <option value="">Direct to {user.name}'s Spendable Wallet</option>
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    Deposit to Gullak: {g.emoji} {g.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Encouraging Note / Occasion
              </label>
              <input
                type="text"
                value={parentNote}
                onChange={(e) => setParentNote(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800"
                placeholder="e.g. For keeping your room clean & good math marks!"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <Gift className="w-4 h-4" />
              <span>Send ₹{amount} to {user.name}</span>
            </button>
          </form>
        )}

        {/* SUBTAB 2: MATCH BONUS INCENTIVE */}
        {activeSubTab === 'match' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Incentivize your teen! Offer to top up a percentage when they reach 80% or 100% of their savings target.
            </p>

            <div className="space-y-3">
              {goals.map((g) => (
                <div
                  key={g.id}
                  className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{g.emoji}</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{g.title}</h4>
                      <p className="text-[10px] text-slate-500">
                        Target: ₹{g.targetAmount.toLocaleString('en-IN')} • Saved: ₹{g.savedAmount.toLocaleString('en-IN')}
                      </p>
                      {g.parentMatchPercent && (
                        <span className="inline-block mt-0.5 text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-md">
                          Current Match: +{g.parentMatchPercent}%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {[10, 20].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => handleApplyMatch(g.id, pct)}
                        className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                          g.parentMatchPercent === pct
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-purple-50'
                        }`}
                      >
                        +{pct}%
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUBTAB 3: HIGH LEVEL PROGRESS (Respectful) */}
        {activeSubTab === 'progress' && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100">
                <span className="text-lg">🔥</span>
                <p className="text-base font-bold text-purple-950 mt-1">
                  {user.streakDays} Days
                </p>
                <p className="text-[10px] text-purple-600">Active Saving Streak</p>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
                <span className="text-lg">🏆</span>
                <p className="text-base font-bold text-emerald-950 mt-1">
                  {goals.filter((g) => g.isCompleted).length} Completed
                </p>
                <p className="text-[10px] text-emerald-600">Gullak Goals Reached</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-800">Active Goals Status</h4>
              {goals.map((g) => {
                const pct = Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-medium text-slate-700">
                        {g.emoji} {g.title}
                      </span>
                      <span className="font-bold text-purple-800">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-purple-600 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

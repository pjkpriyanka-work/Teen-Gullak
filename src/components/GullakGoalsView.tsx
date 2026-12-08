import React, { useState } from 'react';
import { Plus, Sparkles, CheckCircle2, Calendar, Target, AlertCircle, ArrowUpRight, HeartHandshake } from 'lucide-react';
import { Goal, UserProfile } from '../types';
import { GullakSvg } from './GullakSvg';
import { sounds } from '../utils/audio';

interface GullakGoalsViewProps {
  user: UserProfile;
  goals: Goal[];
  onOpenCreateGoal: () => void;
  onOpenDropGullak: (goalId: string) => void;
  onBreakGullak: (goalId: string) => void;
}

export const GullakGoalsView: React.FC<GullakGoalsViewProps> = ({
  user,
  goals,
  onOpenCreateGoal,
  onOpenDropGullak,
  onBreakGullak,
}) => {
  const [selectedGoalId, setSelectedGoalId] = useState<string>(
    goals.find((g) => !g.isCompleted)?.id || goals[0]?.id || ''
  );
  const [breakConfirmGoal, setBreakConfirmGoal] = useState<Goal | null>(null);

  const selectedGoal = goals.find((g) => g.id === selectedGoalId) || goals[0];

  const totalSavedAllGoals = goals.reduce((acc, g) => acc + g.savedAmount, 0);
  const totalTargetAllGoals = goals.reduce((acc, g) => acc + g.targetAmount, 0);

  const selectedProgress = selectedGoal
    ? Math.min(100, Math.round((selectedGoal.savedAmount / selectedGoal.targetAmount) * 100))
    : 0;
  const remainingAmount = selectedGoal
    ? Math.max(0, selectedGoal.targetAmount - selectedGoal.savedAmount)
    : 0;

  // Days left
  const daysRemaining = selectedGoal?.targetDate
    ? Math.max(0, Math.ceil((new Date(selectedGoal.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 30;

  const handleBreakClick = (goal: Goal) => {
    sounds.playTap();
    setBreakConfirmGoal(goal);
  };

  const confirmBreak = () => {
    if (breakConfirmGoal) {
      onBreakGullak(breakConfirmGoal.id);
      setBreakConfirmGoal(null);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* View Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Digital Gullaks 🐷
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            ₹{totalSavedAllGoals.toLocaleString('en-IN')} saved across {goals.length} goals
          </p>
        </div>

        <button
          id="btn-create-new-gullak"
          onClick={() => {
            sounds.playTap();
            onOpenCreateGoal();
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm shadow-purple-600/20 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Gullak</span>
        </button>
      </div>

      {/* Selected Goal Hero Visual Gullak Stage */}
      {selectedGoal && (
        <section
          id="hero-gullak-stage"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-purple-50 via-white to-purple-50/50 border border-purple-100 p-6 text-center shadow-sm"
        >
          <div className="flex items-center justify-between text-left mb-2">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                Selected Goal
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-1.5">
                <span>{selectedGoal.emoji}</span>
                <span>{selectedGoal.title}</span>
              </h2>
            </div>

            {selectedGoal.isCompleted ? (
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Goal Full!</span>
              </span>
            ) : (
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-purple-500" />
                <span>{daysRemaining} days left</span>
              </span>
            )}
          </div>

          {/* Centered Big Gullak Pot */}
          <div className="py-2 flex flex-col items-center justify-center">
            <GullakSvg
              progressPercent={selectedProgress}
              size={140}
              showCoinsInside={true}
              onClick={() => onOpenDropGullak(selectedGoal.id)}
            />

            {/* Click to drop hint */}
            <p className="text-[11px] text-purple-600 font-medium mt-2">
              Tap Gullak to drop coins into savings!
            </p>
          </div>

          {/* Amount Stats Bar */}
          <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-2xl bg-white/90 border border-purple-100 text-center">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Saved</p>
              <p className="text-base font-extrabold text-purple-900">
                ₹{selectedGoal.savedAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Target</p>
              <p className="text-base font-extrabold text-slate-800">
                ₹{selectedGoal.targetAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Remaining</p>
              <p className="text-base font-extrabold text-rose-600">
                ₹{remainingAmount.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Parent Match Badge if applicable */}
          {selectedGoal.parentMatchPercent && (
            <div className="mt-3 flex items-center justify-center gap-1.5 p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
              <HeartHandshake className="w-4 h-4 text-emerald-600" />
              <span>
                <strong>+{selectedGoal.parentMatchPercent}% Parent Boost:</strong> Parents will top up{' '}
                ₹{Math.round((selectedGoal.targetAmount * selectedGoal.parentMatchPercent) / 100)} when you reach 80%!
              </span>
            </div>
          )}

          {/* Action Buttons for Selected Goal */}
          <div className="mt-4 flex items-center gap-2.5">
            <button
              id="btn-feed-selected-gullak"
              onClick={() => {
                sounds.playTap();
                onOpenDropGullak(selectedGoal.id);
              }}
              className="flex-1 py-3 px-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>🪙 Drop Coins in Gullak</span>
            </button>

            <button
              id="btn-break-gullak"
              onClick={() => handleBreakClick(selectedGoal)}
              className="py-3 px-3 rounded-2xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600 text-xs font-bold transition-colors"
              title="Break or Withdraw from Gullak"
            >
              🔨 Break
            </button>
          </div>
        </section>
      )}

      {/* List of All Savings Goals */}
      <section id="all-goals-list" className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center justify-between">
          <span>All Your Goals ({goals.length})</span>
          <span className="text-xs text-slate-400 font-normal">
            Select to view or feed
          </span>
        </h3>

        <div className="space-y-2.5">
          {goals.map((goal) => {
            const isSelected = goal.id === selectedGoalId;
            const progress = Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100));

            return (
              <div
                key={goal.id}
                id={`goal-card-${goal.id}`}
                onClick={() => {
                  sounds.playTap();
                  setSelectedGoalId(goal.id);
                }}
                className={`p-4 rounded-2xl transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-purple-50/70 border-purple-400 ring-2 ring-purple-400/20 shadow-xs'
                    : 'bg-white border-slate-100 hover:border-purple-200 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-white border border-slate-100 shadow-2xs">
                      {goal.emoji}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{goal.title}</span>
                        {goal.isCompleted && (
                          <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                            Full 🎉
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        ₹{goal.savedAmount.toLocaleString('en-IN')} of ₹{goal.targetAmount.toLocaleString('en-IN')}
                        {goal.notes ? ` • ${goal.notes}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-extrabold text-purple-700">
                      {progress}%
                    </span>
                    <p className="text-[10px] text-slate-400">
                      {new Date(goal.targetDate).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      goal.isCompleted
                        ? 'bg-emerald-500'
                        : 'bg-gradient-to-r from-purple-500 to-indigo-600'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Break Gullak Confirmation Dialog Modal */}
      {breakConfirmGoal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-purple-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto text-2xl">
              🔨
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-900">
                Break this Gullak?
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {breakConfirmGoal.isCompleted ? (
                  <>
                    🎉 Awesome job! You saved the full{' '}
                    <strong>₹{breakConfirmGoal.targetAmount.toLocaleString('en-IN')}</strong> for{' '}
                    {breakConfirmGoal.title}. Breaking will transfer the money to your spendable wallet!
                  </>
                ) : (
                  <>
                    You have saved{' '}
                    <strong>₹{breakConfirmGoal.savedAmount.toLocaleString('en-IN')}</strong> ({selectedProgress}%).
                    Breaking before reaching the target might delay your {breakConfirmGoal.title} goal. Are you sure?
                  </>
                )}
              </p>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setBreakConfirmGoal(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
              >
                Keep Saving
              </button>
              <button
                id="btn-confirm-break-gullak"
                onClick={confirmBreak}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                {breakConfirmGoal.isCompleted ? 'Claim & Spend 🎉' : 'Break Early'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

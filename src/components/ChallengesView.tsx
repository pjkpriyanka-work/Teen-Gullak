import React, { useState } from 'react';
import { Flame, Target, Trophy, Award, CheckCircle2, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';
import { Challenge, Badge, UserProfile } from '../types';
import { NEEDS_WANTS_ITEMS } from '../data/initialData';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface ChallengesViewProps {
  user: UserProfile;
  challenges: Challenge[];
  badges: Badge[];
  onCompleteChallenge: (challengeId: string, rewardXp: number) => void;
  onIncrementStreak: () => void;
}

export const ChallengesView: React.FC<ChallengesViewProps> = ({
  user,
  challenges,
  badges,
  onCompleteChallenge,
  onIncrementStreak,
}) => {
  const [activeTab, setActiveTab] = useState<'challenges' | 'game' | 'badges'>('challenges');

  // Needs vs Wants Game State
  const [gameIndex, setGameIndex] = useState<number>(0);
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameFeedback, setGameFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [gameFinished, setGameFinished] = useState<boolean>(false);

  const currentItem = NEEDS_WANTS_ITEMS[gameIndex];

  const handleGameChoice = (choiceIsNeed: boolean) => {
    sounds.playTap();
    const correct = choiceIsNeed === currentItem.isNeed;
    if (correct) {
      setGameScore((prev) => prev + 1);
      sounds.playSuccess();
    }
    setGameFeedback({
      isCorrect: correct,
      text: currentItem.explanation,
    });
  };

  const handleNextGameItem = () => {
    sounds.playTap();
    setGameFeedback(null);
    if (gameIndex + 1 < NEEDS_WANTS_ITEMS.length) {
      setGameIndex((prev) => prev + 1);
    } else {
      setGameFinished(true);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch {
        // fallback
      }
      onCompleteChallenge('ch-4', 60);
    }
  };

  const resetGame = () => {
    setGameIndex(0);
    setGameScore(0);
    setGameFeedback(null);
    setGameFinished(false);
  };

  const handleClaimChallenge = (ch: Challenge) => {
    sounds.playSuccess();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
      });
    } catch {
      // ignore
    }
    onCompleteChallenge(ch.id, ch.rewardXp);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Missions & Streaks 🎯
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Consistency wins: earn badges and level up your Gullak habits
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200">
          <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-pulse" />
          <span>{user.streakDays} Day Streak</span>
        </div>
      </div>

      {/* Streak Hero Card */}
      <section
        id="streak-celebration-hero"
        className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-purple-600 text-white p-5 shadow-lg shadow-orange-500/15"
      >
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white/20 text-white">
              Habit Consistency
            </span>
            <h2 className="text-lg font-bold text-white">
              🔥 {user.streakDays}-Day Saving Streak!
            </h2>
            <p className="text-xs text-white/90 leading-relaxed max-w-xs">
              Consistency matters more than amount. Saving ₹20 every week builds stronger habits than an occasional ₹500!
            </p>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-3xl shadow-xs shrink-0">
            🔥
          </div>
        </div>

        {/* 7-day visual dot chain */}
        <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
            const isCompletedDay = idx < user.streakDays;
            return (
              <div key={day} className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompletedDay
                      ? 'bg-white text-orange-600 shadow-xs'
                      : 'bg-white/20 text-white/70 border border-white/30'
                  }`}
                >
                  {isCompletedDay ? '✓' : idx + 1}
                </div>
                <span className="text-[10px] text-white/80">{day}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sub Tabs */}
      <div className="flex p-1.5 rounded-2xl bg-slate-100 max-w-sm mx-auto">
        <button
          onClick={() => {
            sounds.playTap();
            setActiveTab('challenges');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'challenges'
              ? 'bg-white text-purple-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🎯 Weekly Missions
        </button>
        <button
          onClick={() => {
            sounds.playTap();
            setActiveTab('game');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'game'
              ? 'bg-white text-purple-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🎮 Needs vs Wants
        </button>
        <button
          onClick={() => {
            sounds.playTap();
            setActiveTab('badges');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'badges'
              ? 'bg-white text-purple-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🏆 Badges ({badges.filter((b) => b.isUnlocked).length})
        </button>
      </div>

      {/* TAB 1: CHALLENGES */}
      {activeTab === 'challenges' && (
        <div className="space-y-3">
          {challenges.map((ch) => (
            <div
              key={ch.id}
              className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                ch.isCompleted
                  ? 'bg-white border-emerald-200 shadow-2xs'
                  : 'bg-white border-slate-100 shadow-2xs hover:border-purple-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl p-2 rounded-xl bg-purple-50 text-purple-700 shrink-0">
                  {ch.icon}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900">{ch.title}</h4>
                    <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.2 rounded-full">
                      +{ch.rewardXp} XP
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    {ch.description}
                  </p>

                  {/* Progress info */}
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-700">
                      Progress: {ch.currentValue} / {ch.targetValue} {ch.unit}
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 self-center">
                {ch.isCompleted ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                ) : ch.currentValue >= ch.targetValue ? (
                  <button
                    onClick={() => handleClaimChallenge(ch)}
                    className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    Claim XP 🎉
                  </button>
                ) : ch.type === 'interactive' ? (
                  <button
                    onClick={() => {
                      sounds.playTap();
                      setActiveTab('game');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-colors"
                  >
                    Play 🎮
                  </button>
                ) : ch.type === 'no-spend' ? (
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      onCompleteChallenge(ch.id, ch.rewardXp);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-colors"
                  >
                    Check In 🧘
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 font-medium">In progress</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: NEEDS VS WANTS GAME */}
      {activeTab === 'game' && (
        <div className="p-5 rounded-3xl bg-white border border-purple-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <span className="text-[10px] uppercase font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                Interactive Sorter
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                Is it a Need or a Want?
              </h3>
            </div>
            <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2.5 py-1 rounded-full">
              Card {gameIndex + 1} of {NEEDS_WANTS_ITEMS.length}
            </span>
          </div>

          {!gameFinished ? (
            <div className="space-y-4">
              {/* Question Item Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-purple-50 to-indigo-50/50 border border-purple-100 text-center space-y-2">
                <span className="text-4xl">🛍️</span>
                <h4 className="text-lg font-bold text-slate-900">{currentItem.name}</h4>
                <p className="text-xs font-bold text-purple-700 bg-white/80 inline-block px-3 py-1 rounded-full border border-purple-200">
                  Typical Cost: {currentItem.cost}
                </p>
                <p className="text-xs text-slate-500">
                  How would you classify this in your everyday teen budget?
                </p>
              </div>

              {/* Action Buttons: Need vs Want */}
              {!gameFeedback ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleGameChoice(true)}
                    className="py-3.5 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 text-emerald-900 font-bold text-sm transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <span>🥦 Genuine Need</span>
                  </button>

                  <button
                    onClick={() => handleGameChoice(false)}
                    className="py-3.5 px-4 rounded-2xl bg-pink-50 hover:bg-pink-100 border-2 border-pink-300 text-pink-900 font-bold text-sm transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <span>🎉 Lifestyle Want</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div
                    className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                      gameFeedback.isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <p className="font-bold text-sm mb-1">
                      {gameFeedback.isCorrect ? '✅ Correct decision!' : '💡 Interesting view, but:'}
                    </p>
                    <p>{gameFeedback.text}</p>
                  </div>

                  <button
                    onClick={handleNextGameItem}
                    className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Next Item</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <span className="text-4xl">🏆</span>
              <h4 className="text-lg font-bold text-slate-900">
                Sorting Challenge Completed!
              </h4>
              <p className="text-xs text-slate-600">
                You scored <strong>{gameScore} / {NEEDS_WANTS_ITEMS.length}</strong>! You earned +60 XP and the Smart Eye badge!
              </p>
              <button
                onClick={resetGame}
                className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700 transition-colors"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BADGES */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border text-center transition-all ${
                b.isUnlocked
                  ? 'bg-white border-purple-200 shadow-2xs hover:border-purple-300'
                  : 'bg-slate-50/70 border-slate-200 opacity-60'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-2 ${
                  b.isUnlocked
                    ? 'bg-purple-100 text-purple-800 shadow-xs'
                    : 'bg-slate-200 text-slate-400 grayscale'
                }`}
              >
                {b.emoji}
              </div>
              <h5 className="text-xs font-bold text-slate-900">{b.name}</h5>
              <p className="text-[10px] text-slate-500 mt-1 leading-snug line-clamp-2">
                {b.description}
              </p>
              {b.isUnlocked ? (
                <span className="inline-block mt-2 text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Unlocked ✓
                </span>
              ) : (
                <span className="inline-block mt-2 text-[9px] font-medium text-slate-400">
                  Locked 🔒
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

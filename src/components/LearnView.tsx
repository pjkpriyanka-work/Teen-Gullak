import React, { useState } from 'react';
import { BookOpen, Sparkles, CheckCircle2, ChevronRight, Award, TrendingUp, HelpCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { MicroLesson, QuizOption } from '../types';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface LearnViewProps {
  lessons: MicroLesson[];
  onCompleteLesson: (lessonId: string, earnedXp: number) => void;
  initialLessonId?: string;
}

export const LearnView: React.FC<LearnViewProps> = ({
  lessons,
  onCompleteLesson,
  initialLessonId,
}) => {
  const [activeTab, setActiveTab] = useState<'lessons' | 'compound'>('lessons');
  const [selectedLesson, setSelectedLesson] = useState<MicroLesson | null>(() => {
    if (initialLessonId) {
      return lessons.find((l) => l.id === initialLessonId) || null;
    }
    return null;
  });

  // Active Lesson Quiz Runner State
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmittedAnswer, setHasSubmittedAnswer] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  // Compound Interest Visualizer State
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(500); // ₹500/mo
  const [years, setYears] = useState<number>(5); // 5 years
  const [annualRate, setAnnualRate] = useState<number>(10); // 10% per year

  // Calculate compound interest month-by-month
  const calculateCompound = () => {
    const monthlyRate = annualRate / 100 / 12;
    const totalMonths = years * 12;
    let totalBalance = 0;
    const totalInvested = monthlyDeposit * totalMonths;

    for (let i = 0; i < totalMonths; i++) {
      totalBalance = (totalBalance + monthlyDeposit) * (1 + monthlyRate);
    }

    const totalInterestEarned = Math.max(0, totalBalance - totalInvested);
    return {
      totalInvested: Math.round(totalInvested),
      totalBalance: Math.round(totalBalance),
      totalInterestEarned: Math.round(totalInterestEarned),
    };
  };

  const compoundResult = calculateCompound();

  const handleStartLesson = (lesson: MicroLesson) => {
    sounds.playTap();
    setSelectedLesson(lesson);
    setSelectedOptionId(null);
    setHasSubmittedAnswer(false);
    setIsAnswerCorrect(null);
  };

  const handleSelectOption = (opt: QuizOption) => {
    if (hasSubmittedAnswer) return;
    sounds.playTap();
    setSelectedOptionId(opt.id);
  };

  const handleSubmitQuiz = () => {
    if (!selectedLesson || !selectedOptionId) return;

    const opt = selectedLesson.options.find((o) => o.id === selectedOptionId);
    if (!opt) return;

    setHasSubmittedAnswer(true);
    setIsAnswerCorrect(opt.isCorrect);

    if (opt.isCorrect) {
      sounds.playSuccess();
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch {
        // confetti fallback
      }
      onCompleteLesson(selectedLesson.id, selectedLesson.xp);
    } else {
      sounds.playTap();
    }
  };

  const completedCount = lessons.filter((l) => l.isCompleted).length;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Money Wisdom 🧠
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Bite-sized 60-second lessons & visual compounding
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs font-bold">
          <span>{completedCount}/{lessons.length} Completed</span>
        </div>
      </div>

      {/* Top Switcher: Micro-Lessons vs Compound Sandbox */}
      <div className="flex p-1.5 rounded-2xl bg-slate-100 max-w-sm mx-auto">
        <button
          onClick={() => {
            sounds.playTap();
            setActiveTab('lessons');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'lessons'
              ? 'bg-white text-purple-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          📖 Micro-Lessons ({lessons.length})
        </button>
        <button
          onClick={() => {
            sounds.playTap();
            setActiveTab('compound');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'compound'
              ? 'bg-white text-purple-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🌱 Compound Magic
        </button>
      </div>

      {/* TAB 1: MICRO-LESSONS */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-100 to-indigo-50 border border-purple-200/70 text-purple-950 flex items-start gap-3">
            <span className="text-2xl">⚡</span>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-800">
                Learn by Decision, Not Lectures
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Each story takes under 90 seconds. Make the decision, see what happens, and earn XP to level up your avatar!
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                id={`lesson-card-${lesson.id}`}
                onClick={() => handleStartLesson(lesson)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  lesson.isCompleted
                    ? 'bg-white border-emerald-200/80 shadow-2xs hover:border-emerald-300'
                    : 'bg-white border-slate-100 shadow-2xs hover:border-purple-300 hover:shadow-xs'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                      lesson.isCompleted
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-600'
                        : 'bg-purple-50 border border-purple-100 text-purple-700'
                    }`}
                  >
                    {lesson.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400">
                        {lesson.readTime}
                      </span>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.2 rounded-full">
                        +{lesson.xp} XP
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                      {lesson.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {lesson.story}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 ml-2">
                  {lesson.isCompleted ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Done</span>
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: COMPOUND INTEREST VISUALIZATION SANDBOX */}
      {activeTab === 'compound' && (
        <div className="space-y-5">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-purple-900 to-purple-950 text-white p-6 shadow-xl relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-purple-500/30 text-purple-200">
                    Interactive Simulator
                  </span>
                  <h2 className="text-xl font-bold mt-1 text-white">
                    "What if you saved ₹{monthlyDeposit} every month?"
                  </h2>
                  <p className="text-xs text-purple-200 mt-1">
                    See the magic of compounding interest over time:
                  </p>
                </div>
                <span className="text-3xl">🪄</span>
              </div>

              {/* Big Growth Result */}
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-center space-y-1">
                <p className="text-xs text-purple-200">Projected Future Wealth</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-emerald-300 font-display">
                  ₹{compoundResult.totalBalance.toLocaleString('en-IN')}
                </p>
                <div className="pt-2 flex items-center justify-around text-xs border-t border-white/10 mt-2">
                  <div>
                    <span className="text-[10px] text-purple-300 block">Your Deposits</span>
                    <strong className="text-white text-sm">
                      ₹{compoundResult.totalInvested.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <div className="w-px h-6 bg-white/20" />
                  <div>
                    <span className="text-[10px] text-emerald-300 block">Free Interest Earned</span>
                    <strong className="text-emerald-400 text-sm">
                      +₹{compoundResult.totalInterestEarned.toLocaleString('en-IN')}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Visual Split Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-purple-200">
                  <span>Deposited ({Math.round((compoundResult.totalInvested / compoundResult.totalBalance) * 100)}%)</span>
                  <span className="text-emerald-300 font-bold">
                    Interest ({Math.round((compoundResult.totalInterestEarned / compoundResult.totalBalance) * 100)}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden flex">
                  <div
                    className="h-full bg-purple-400"
                    style={{
                      width: `${(compoundResult.totalInvested / compoundResult.totalBalance) * 100}%`,
                    }}
                  />
                  <div
                    className="h-full bg-emerald-400"
                    style={{
                      width: `${(compoundResult.totalInterestEarned / compoundResult.totalBalance) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="p-5 rounded-3xl bg-white border border-purple-100 shadow-2xs space-y-5">
            {/* Slider 1: Monthly Saving Amount */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  Monthly Savings Amount
                </label>
                <span className="text-sm font-extrabold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-100">
                  ₹{monthlyDeposit.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="50"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>₹100 (Pocket Coin)</span>
                <span>₹1,000 (Monthly)</span>
                <span>₹5,000 (Pro Saver)</span>
              </div>
            </div>

            {/* Slider 2: Time Horizon (Years) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  Time Horizon (Years to grow)
                </label>
                <span className="text-sm font-extrabold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-100">
                  {years} Years
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="1"
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value))}
                className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>1 Year</span>
                <span>5 Years (College age)</span>
                <span>15 Years (Age 30)</span>
              </div>
            </div>

            {/* Selector: Growth Rate */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Growth Rate (Annual Expected Return)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { rate: 6, label: '6% Bank FD', desc: 'Guaranteed safety' },
                  { rate: 10, label: '10% Balanced', desc: 'Mutual funds' },
                  { rate: 12, label: '12% Index / Nifty', desc: 'Long-term equity' },
                ].map((item) => (
                  <button
                    key={item.rate}
                    type="button"
                    onClick={() => {
                      sounds.playTap();
                      setAnnualRate(item.rate);
                    }}
                    className={`p-2.5 rounded-xl text-center border transition-all ${
                      annualRate === item.rate
                        ? 'bg-purple-100 border-purple-600 text-purple-900 font-bold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Teen Superpower Callout */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3">
            <span className="text-2xl">⏳</span>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Why Time is Your Superpower
              </h4>
              <p className="text-xs text-amber-900/90 mt-0.5 leading-relaxed">
                Starting at age 15 or 16 gives your money 10 extra years of compounding that a 26-year-old starting later can never get back—even if they invest triple the amount!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Micro-Lesson Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedLesson.icon}</span>
                <div>
                  <span className="text-[10px] uppercase font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                    Micro-Lesson • {selectedLesson.readTime}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-tight mt-0.5">
                    {selectedLesson.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            {/* Story Card */}
            <div className="p-4 rounded-2xl bg-purple-50/80 border border-purple-100 text-slate-800 text-xs leading-relaxed">
              <p className="font-semibold text-purple-900 mb-1 flex items-center gap-1">
                <span>📖 Real Teen Scenario:</span>
              </p>
              <p>{selectedLesson.story}</p>
            </div>

            {/* The Decision Question */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-purple-600" />
                <span>{selectedLesson.question}</span>
              </h4>

              {/* Options */}
              <div className="space-y-2">
                {selectedLesson.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  let optStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-purple-50/50';

                  if (hasSubmittedAnswer) {
                    if (opt.isCorrect) {
                      optStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                    } else if (isSelected && !opt.isCorrect) {
                      optStyle = 'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                    }
                  } else if (isSelected) {
                    optStyle = 'bg-purple-100 border-purple-600 text-purple-950 font-bold ring-2 ring-purple-600/20';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={hasSubmittedAnswer}
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full p-3.5 rounded-2xl border text-left text-xs transition-all flex items-start justify-between gap-3 ${optStyle}`}
                    >
                      <span className="flex-1">{opt.text}</span>
                      {hasSubmittedAnswer && opt.isCorrect && (
                        <span className="text-emerald-600 font-bold text-xs shrink-0">✓ Correct</span>
                      )}
                      {hasSubmittedAnswer && isSelected && !opt.isCorrect && (
                        <span className="text-rose-600 font-bold text-xs shrink-0">✕ Try again</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation / Feedback once submitted */}
            {hasSubmittedAnswer && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div
                  className={`p-4 rounded-2xl text-xs leading-relaxed border ${
                    isAnswerCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="font-bold mb-1">
                    {isAnswerCorrect ? '🎉 Spot on!' : '💡 Good thinking, but here is why:'}
                  </p>
                  <p>{selectedLesson.explanation}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-purple-100/70 border border-purple-200 text-purple-950 text-xs flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-purple-700 shrink-0" />
                  <span className="font-semibold">{selectedLesson.goldenRule}</span>
                </div>
              </div>
            )}

            {/* Footer Buttons */}
            <div className="pt-2 flex gap-2">
              {!hasSubmittedAnswer ? (
                <button
                  type="button"
                  disabled={!selectedOptionId}
                  onClick={handleSubmitQuiz}
                  className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Submit Decision</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedLesson(null)}
                  className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  {isAnswerCorrect ? `Claim +${selectedLesson.xp} XP & Finish 🚀` : 'Close Lesson'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, X } from 'lucide-react';
import { GullakSvg } from './GullakSvg';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface OnboardingModalProps {
  onComplete: (data: {
    userName: string;
    goalTitle: string;
    goalEmoji: string;
    goalAmount: number;
    pocketMoneyFreq: 'weekly' | 'monthly' | 'occasionally';
    avatar?: string;
  }) => void;
  onSkip?: () => void;
}

const CATEGORY_CHOICES = [
  { id: 'rec-2', label: 'Buy Headphones', emoji: '🎧', defaultTitle: 'Buy Headphones', defaultAmount: 300, desc: 'Figma Recommended' },
  { id: 'rec-1', label: 'Gift for Mom', emoji: '🎁', defaultTitle: 'Gift for Mom', defaultAmount: 200, desc: 'Birthday surprise' },
  { id: 'rec-3', label: 'New Sneakers', emoji: '👟', defaultTitle: 'New Sneakers', defaultAmount: 1500, desc: 'Campus kicks' },
  { id: 'rec-4', label: 'Pizza Outing', emoji: '🍕', defaultTitle: 'Pizza Outing with Friends', defaultAmount: 400, desc: 'Weekend treat' },
  { id: 'gaming', label: 'Gaming Drip', emoji: '🎮', defaultTitle: 'Keyboard & Mousepad', defaultAmount: 1800, desc: 'Battle station' },
  { id: 'saving', label: 'Gullak Safety Fund', emoji: '🐷', defaultTitle: 'General Gullak Savings', defaultAmount: 1000, desc: 'Rainy day fund' },
];

const AVATAR_OPTIONS = ['👧', '🚀', '⚡', '🎧', '🎮', '🌟'];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onComplete, onSkip }) => {
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('Janvi');
  const [selectedAvatar, setSelectedAvatar] = useState<string>('👧');
  const [selectedCategory, setSelectedCategory] = useState<typeof CATEGORY_CHOICES[0]>(CATEGORY_CHOICES[0]);
  const [goalTitle, setGoalTitle] = useState<string>(CATEGORY_CHOICES[0].defaultTitle);
  const [goalAmount, setGoalAmount] = useState<string>(CATEGORY_CHOICES[0].defaultAmount.toString());
  const [frequency, setFrequency] = useState<'weekly' | 'monthly' | 'occasionally'>('monthly');

  const handleNext = () => {
    sounds.playTap();
    if (step < 4) {
      setStep((s) => s + 1);
    } else {
      sounds.playSuccess();
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#6C5CE7', '#88D9C0', '#F59E0B'],
        });
      } catch {}

      onComplete({
        userName: name.trim() || 'Janvi',
        goalTitle: goalTitle.trim() || selectedCategory.defaultTitle,
        goalEmoji: selectedCategory.emoji,
        goalAmount: parseFloat(goalAmount) || 300,
        pocketMoneyFreq: frequency,
        avatar: selectedAvatar,
      });
    }
  };

  const handleSkipDirectly = () => {
    sounds.playTap();
    if (onSkip) {
      onSkip();
    } else {
      onComplete({
        userName: 'Janvi',
        goalTitle: 'Buy Headphones',
        goalEmoji: '🎧',
        goalAmount: 300,
        pocketMoneyFreq: 'monthly',
        avatar: '👧',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-7 w-full max-w-md shadow-2xl border border-purple-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Step Indicator & Skip Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all ${
                  s === step
                    ? 'w-8 bg-[#6C5CE7]'
                    : s < step
                    ? 'w-3 bg-purple-300'
                    : 'w-3 bg-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-[#6C5CE7] uppercase tracking-wider">
              Step {step} of 4
            </span>
            <button
              type="button"
              onClick={handleSkipDirectly}
              className="text-[11px] font-bold text-slate-400 hover:text-slate-600 ml-1"
            >
              Skip
            </button>
          </div>
        </div>

        {/* STEP 1: Name & Avatar */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6C5CE7] to-[#88D9C0] flex items-center justify-center text-2xl shadow-sm">
                🐷
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-2.5 font-display">
                Welcome to Gullak!
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Your personal money companion to track pocket money, split with 50-30-20, and save for things you want.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                What should we call you?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Janvi"
                className="w-full px-4 py-2.5 rounded-2xl bg-purple-50/60 border border-purple-200 text-sm font-bold text-slate-900 focus:border-[#6C5CE7] outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Pick your avatar:
              </label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => {
                      sounds.playTap();
                      setSelectedAvatar(av);
                    }}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-all ${
                      selectedAvatar === av
                        ? 'bg-[#6C5CE7] text-white shadow-xs scale-105'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Choose Goal Category */}
        {step === 2 && (
          <div className="space-y-3.5">
            <div>
              <h2 className="text-xl font-bold text-slate-900 font-display">
                What are you saving for first? 🎯
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Saving is fun when you have an exciting goal in mind!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-0.5">
              {CATEGORY_CHOICES.map((cat) => {
                const isSelected = selectedCategory.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      sounds.playTap();
                      setSelectedCategory(cat);
                      setGoalTitle(cat.defaultTitle);
                      setGoalAmount(cat.defaultAmount.toString());
                    }}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-purple-50 border-2 border-[#6C5CE7] text-purple-950 font-bold shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xl">{cat.emoji}</span>
                    <p className="text-xs font-bold mt-1 text-slate-900 truncate">
                      {cat.label}
                    </p>
                    <p className="text-[10px] text-[#6C5CE7] font-extrabold">₹{cat.defaultAmount}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Pocket Money Frequency */}
        {step === 3 && (
          <div className="space-y-3.5">
            <div>
              <h2 className="text-xl font-bold text-slate-900 font-display">
                Your Pocket Money Rhythm 💵
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                How do you usually receive pocket money from parents?
              </p>
            </div>

            <div className="space-y-2">
              {[
                { id: 'monthly', title: 'Monthly Pocket Money', desc: '₹1,000 allowance at the start of month' },
                { id: 'weekly', title: 'Weekly Allowance', desc: 'Pocket money every weekend' },
                { id: 'occasionally', title: 'Festivals & Chores', desc: 'Diwali, birthdays, and chores' },
              ].map((freq) => {
                const isSelected = frequency === freq.id;
                return (
                  <button
                    key={freq.id}
                    type="button"
                    onClick={() => {
                      sounds.playTap();
                      setFrequency(freq.id as typeof frequency);
                    }}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-purple-50 border-2 border-[#6C5CE7] shadow-xs'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{freq.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{freq.desc}</p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#6C5CE7] stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Build First Gullak Confirmation */}
        {step === 4 && (
          <div className="space-y-3.5 text-center">
            <div className="py-1 flex justify-center">
              <GullakSvg progressPercent={0} size={100} showCoinsInside={false} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 font-display">
                Your Gullak is Ready! 🐷
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                We'll create your first piggy bank with ₹0 saved:
              </p>
            </div>

            <div className="space-y-2.5 text-left">
              <div>
                <label className="text-xs font-bold text-slate-700">Goal Name</label>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl p-2 rounded-xl bg-purple-50 border border-purple-100">
                    {selectedCategory.emoji}
                  </span>
                  <input
                    type="text"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:border-[#6C5CE7] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700">Target Amount (₹)</label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={goalAmount}
                    onChange={(e) => setGoalAmount(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 focus:border-[#6C5CE7] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Next / Finish Button */}
        <button
          type="button"
          onClick={handleNext}
          className="w-full py-3 rounded-2xl bg-[#6C5CE7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5"
        >
          <span>{step === 4 ? 'Enter My Gullak! 🚀' : 'Continue'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

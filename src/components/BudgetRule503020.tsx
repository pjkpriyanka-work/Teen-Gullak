import React, { useState } from 'react';
import { IndianRupee, Sparkles, Check, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/audio';

interface BudgetRule503020Props {
  initialAmount?: number;
  onApplySplit?: (amount: number, need: number, want: number, save: number) => void;
}

export const BudgetRule503020: React.FC<BudgetRule503020Props> = ({
  initialAmount = 1000,
  onApplySplit,
}) => {
  const [pocketMoney, setPocketMoney] = useState<number>(initialAmount);
  const [applied, setApplied] = useState<boolean>(false);

  const needAmount = Math.round(pocketMoney * 0.5);
  const wantAmount = Math.round(pocketMoney * 0.3);
  const saveAmount = Math.round(pocketMoney * 0.2);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setPocketMoney(isNaN(val) ? 0 : Math.max(0, val));
    setApplied(false);
  };

  const handleApply = () => {
    sounds.playCoinDrop();
    setApplied(true);
    if (onApplySplit) {
      onApplySplit(pocketMoney, needAmount, wantAmount, saveAmount);
    }
    setTimeout(() => setApplied(false), 2000);
  };

  return (
    <div className="space-y-2.5">
      {/* Header */}
      <div>
        <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
          Your budget rule
        </h2>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-sm font-bold text-[#6C5CE7]">
            The 50-30-20 Split
          </span>
          <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.2 rounded-full font-semibold border border-purple-200">
            Gold Standard
          </span>
        </div>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Type your pocket money to see your real split
        </p>
      </div>

      {/* Input Field */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-bold">
          ₹
        </div>
        <input
          type="number"
          value={pocketMoney || ''}
          onChange={handleInputChange}
          placeholder="Enter Pocket Money"
          className="w-full pl-8 pr-20 py-2.5 rounded-2xl bg-white border border-slate-200 focus:border-[#6C5CE7] focus:ring-2 focus:ring-purple-100 text-sm font-bold text-slate-900 shadow-2xs outline-none transition-all"
        />
        <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[11px] font-semibold text-slate-400">
          Monthly
        </span>
      </div>

      {/* 3 Colored Split Cards Matching Figma */}
      <div className="grid grid-cols-3 gap-2">
        {/* 50% Need (Solid Vibrant Purple) */}
        <div
          className="rounded-2xl p-3 text-white shadow-xs flex flex-col justify-between"
          style={{ backgroundColor: '#6C5CE7' }}
        >
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase opacity-90 block">
              50% Need
            </span>
            <p className="text-base sm:text-lg font-extrabold tracking-tight mt-1 font-display">
              ₹{needAmount.toLocaleString('en-IN')}
            </p>
          </div>
          <p className="text-[10px] text-purple-100 mt-2 leading-tight">
            Bus, stationery, lunch
          </p>
        </div>

        {/* 30% Wants (Mint / Teal) */}
        <div
          className="rounded-2xl p-3 text-slate-900 shadow-xs flex flex-col justify-between"
          style={{ backgroundColor: '#88D9C0' }}
        >
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-800 block">
              30% Wants
            </span>
            <p className="text-base sm:text-lg font-extrabold tracking-tight mt-1 text-slate-900 font-display">
              ₹{wantAmount.toLocaleString('en-IN')}
            </p>
          </div>
          <p className="text-[10px] text-slate-800 mt-2 leading-tight">
            Games, snacks, boba
          </p>
        </div>

        {/* 20% Save (Warm Golden Amber) */}
        <div
          className="rounded-2xl p-3 text-white shadow-xs flex flex-col justify-between"
          style={{ backgroundColor: '#E6A740' }}
        >
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase opacity-90 block">
              20% Save
            </span>
            <p className="text-base sm:text-lg font-extrabold tracking-tight mt-1 font-display">
              ₹{saveAmount.toLocaleString('en-IN')}
            </p>
          </div>
          <p className="text-[10px] text-amber-50 mt-2 leading-tight">
            Direct to Gullak 🐷
          </p>
        </div>
      </div>

      {/* Action to apply split */}
      {pocketMoney > 0 && onApplySplit && (
        <button
          type="button"
          onClick={handleApply}
          className={`w-full py-2 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs ${
            applied
              ? 'bg-emerald-600 text-white'
              : 'bg-purple-50 hover:bg-purple-100 text-[#6C5CE7] border border-purple-200'
          }`}
        >
          {applied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>₹{saveAmount} Saved into Gullak!</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#6C5CE7]" />
              <span>Apply Split: Drop ₹{saveAmount} to Gullak</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </>
          )}
        </button>
      )}
    </div>
  );
};

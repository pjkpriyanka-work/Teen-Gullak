import React, { useState } from 'react';
import { Goal } from '../types';
import { GullakSvg } from './GullakSvg';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface DropCoinModalProps {
  goal: Goal;
  walletBalance: number;
  onClose: () => void;
  onConfirmDeposit: (goalId: string, amount: number) => void;
}

export const DropCoinModal: React.FC<DropCoinModalProps> = ({
  goal,
  walletBalance,
  onClose,
  onConfirmDeposit,
}) => {
  const [amount, setAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isDropping, setIsDropping] = useState<boolean>(false);

  const selectedAmount = customAmount ? parseFloat(customAmount) || 0 : amount;
  const currentProgress = Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100));
  const newSaved = goal.savedAmount + selectedAmount;
  const newProgress = Math.min(100, Math.round((newSaved / goal.targetAmount) * 100));

  const handleDeposit = () => {
    if (selectedAmount <= 0) return;
    setIsDropping(true);
    sounds.playCoinDrop();

    setTimeout(() => {
      onConfirmDeposit(goal.id, selectedAmount);
      if (newProgress >= 100) {
        sounds.playSuccess();
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {
          // fallback
        }
      }
      setIsDropping(false);
      onClose();
    }, 600);
  };

  const quickAmounts = [50, 100, 200, 500];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-purple-100 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-1 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">
            Feed Your Digital Gullak
          </h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold hover:bg-slate-200 text-xs"
          >
            ✕
          </button>
        </div>

        {/* Big Animated Gullak */}
        <div className="py-2 flex justify-center">
          <GullakSvg
            progressPercent={newProgress}
            isDroppingCoin={isDropping}
            size={120}
            showCoinsInside={true}
          />
        </div>

        <div>
          <h4 className="text-base font-bold text-slate-900 flex items-center justify-center gap-1">
            <span>{goal.emoji}</span>
            <span>{goal.title}</span>
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            ₹{goal.savedAmount.toLocaleString('en-IN')} / ₹{goal.targetAmount.toLocaleString('en-IN')} ({currentProgress}%)
          </p>
        </div>

        {/* Quick Amount Chips */}
        <div className="space-y-2 text-left">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-slate-700">Choose Coin Amount</span>
            <span className="text-purple-600 font-medium">Wallet: ₹{walletBalance}</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((amt) => {
              const isSelected = !customAmount && amount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    setAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-purple-50'
                  }`}
                >
                  ₹{amt}
                </button>
              );
            })}
          </div>

          {/* Custom Amount Input */}
          <div className="relative mt-2">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
              Custom ₹
            </span>
            <input
              type="number"
              placeholder="Or enter any amount..."
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full pl-20 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Deposit Button */}
        <button
          type="button"
          disabled={selectedAmount <= 0 || isDropping}
          onClick={handleDeposit}
          className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-sm shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5"
        >
          <span>Drop ₹{selectedAmount} into Gullak 🪙</span>
        </button>
      </div>
    </div>
  );
};

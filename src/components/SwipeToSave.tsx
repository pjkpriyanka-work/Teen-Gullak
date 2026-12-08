import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface SwipeToSaveProps {
  onSave: (amount: number) => void;
  primaryGoalTitle?: string;
  userBalance?: number;
}

const PRESET_AMOUNTS = [10, 20, 50, 100, 500];

export const SwipeToSave: React.FC<SwipeToSaveProps> = ({
  onSave,
  primaryGoalTitle = 'Gullak Goal',
  userBalance = 1000,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(10);
  const [dragProgress, setDragProgress] = useState<number>(0); // 0 to 100%
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Trigger coin drop
  const triggerSave = (amountToSave: number) => {
    sounds.playCoinDrop();
    sounds.playSuccess();
    setIsSuccess(true);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#6C5CE7', '#88D9C0', '#F59E0B', '#FFFFFF'],
      });
    } catch {}

    onSave(amountToSave);

    setTimeout(() => {
      setDragProgress(0);
      setIsSuccess(false);
    }, 1200);
  };

  // Drag interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 24; // offset half coin width
    const maxX = rect.width - 52;
    const clamped = Math.max(0, Math.min(x, maxX));
    const percent = Math.round((clamped / maxX) * 100);
    setDragProgress(percent);

    // If dragged past 85%, complete the swipe!
    if (percent >= 85 && !isSuccess) {
      isDraggingRef.current = false;
      setDragProgress(100);
      triggerSave(selectedAmount);
    }
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragProgress < 85) {
      // Snap back
      setDragProgress(0);
    }
  };

  return (
    <div className="space-y-2">
      {/* Title & Subtitles */}
      <div>
        <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
          My Gullak
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Your piggy bank, but on your phone.
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Swipe to save ₹{selectedAmount} - one step closer to what you want.
        </p>
      </div>

      {/* Interactive Swipe Widget Container */}
      <div
        id="swipe-to-save-widget"
        className="relative overflow-hidden rounded-3xl p-4 bg-[#E7F7F2] border border-[#C5EDE0] shadow-xs select-none"
      >
        {/* Subtle Background Coins watermark */}
        <div className="absolute right-12 -top-6 text-4xl opacity-10 pointer-events-none select-none">
          🪙
        </div>

        {/* Swipe Track */}
        <div
          ref={trackRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative h-14 rounded-2xl bg-white/70 border border-[#88D9C0]/40 flex items-center px-1.5 overflow-hidden touch-none cursor-grab active:cursor-grabbing"
        >
          {/* Progress fill behind coin */}
          <div
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-purple-100 to-purple-200/80 rounded-2xl transition-[width] duration-75"
            style={{ width: `${Math.max(0, dragProgress)}%` }}
          />

          {/* Chevron guide arrows along track */}
          <div className="absolute inset-0 flex items-center justify-center gap-1 text-[#6C5CE7] opacity-40 font-black text-sm pointer-events-none tracking-widest pl-10 pr-14">
            <span>&gt;</span>
            <span>&gt;</span>
            <span>&gt;</span>
            <span>&gt;</span>
            <span>&gt;</span>
            <span>&gt;</span>
          </div>

          {/* Draggable Gold Coin */}
          <div
            onPointerDown={handlePointerDown}
            className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#D97706] border-2 border-white shadow-md shadow-amber-500/30 flex items-center justify-center text-amber-950 font-black text-xs transition-transform duration-75 active:scale-105"
            style={{
              transform: `translateX(${
                trackRef.current
                  ? (dragProgress / 100) * (trackRef.current.clientWidth - 54)
                  : 0
              }px)`,
            }}
          >
            <span>₹{selectedAmount}</span>
          </div>

          {/* Target Piggy Bank Icon on Right Edge */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/90 shadow-2xs border border-purple-100 flex items-center justify-center text-xl">
            {isSuccess ? (
              <span className="animate-bounce">✨</span>
            ) : (
              <span className="animate-pulse">🐷</span>
            )}
          </div>
        </div>

        {/* Quick Amount Selector Chips */}
        <div className="flex items-center justify-between gap-1.5 mt-3 pt-2 border-t border-[#88D9C0]/30">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Quick Amount:
          </span>
          <div className="flex items-center gap-1.5">
            {PRESET_AMOUNTS.map((amt) => {
              const isSelected = selectedAmount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    setSelectedAmount(amt);
                    setDragProgress(0);
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-[#6C5CE7] text-white shadow-xs scale-105'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  ₹{amt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Click-to-save alternative fallback for non-touch / fast desktop click */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
          <span>Drag the coin or:</span>
          <button
            type="button"
            onClick={() => triggerSave(selectedAmount)}
            className="text-[11px] font-bold text-[#6C5CE7] hover:underline flex items-center gap-0.5"
          >
            <span>1-Tap Drop ₹{selectedAmount}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

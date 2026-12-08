import React, { useState } from 'react';
import { Eye, EyeOff, QrCode, Wifi, ShieldCheck, ArrowRightLeft } from 'lucide-react';
import { sounds } from '../utils/audio';

interface SpiderManCardProps {
  balance: number;
  userName: string;
  onFlip?: (isFlipped: boolean) => void;
  cardSkin?: 'spiderman' | 'cyberpunk' | 'pastel';
}

export const SpiderManCard: React.FC<SpiderManCardProps> = ({
  balance,
  userName = 'Janvi',
  onFlip,
  cardSkin = 'spiderman',
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showBalance, setShowBalance] = useState(true);

  const toggleFlip = () => {
    sounds.playTap();
    const next = !isFlipped;
    setIsFlipped(next);
    if (onFlip) onFlip(next);
  };

  const toggleBalance = (e: React.MouseEvent) => {
    e.stopPropagation();
    sounds.playTap();
    setShowBalance(!showBalance);
  };

  return (
    <div className="w-full select-none perspective-[1000px]">
      {/* 3D Flip Container */}
      <div
        className={`relative w-full aspect-[1.58/1] rounded-3xl transition-transform duration-700 [transform-style:preserve-3d] cursor-pointer shadow-lg shadow-purple-900/10 ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
        onClick={toggleFlip}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl [backface-visibility:hidden] overflow-hidden p-5 flex flex-col justify-between border border-slate-200/60"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F6F7FB 40%, #EDE9FE 100%)',
          }}
        >
          {/* Subtle Spiderweb Vector Pattern Overlay */}
          <svg
            className="absolute -right-10 -bottom-10 w-64 h-64 opacity-15 pointer-events-none stroke-purple-900"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="20" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="45" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="75" strokeWidth="1" strokeDasharray="5 5" />
            <circle cx="100" cy="100" r="105" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="100" y1="0" x2="100" y2="200" strokeWidth="1" />
            <line x1="0" y1="100" x2="200" y2="100" strokeWidth="1" />
            <line x1="29" y1="29" x2="171" y2="171" strokeWidth="1" />
            <line x1="29" y1="171" x2="171" y2="29" strokeWidth="1" />
          </svg>

          {/* Card Top Row: Debit label & Contactless Waves */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-1.5 text-slate-800">
              <span className="text-sm font-black tracking-tight uppercase font-display">
                Debit
              </span>
              <Wifi className="w-4 h-4 rotate-90 text-slate-600 stroke-[2.5]" />
            </div>

            {/* Gullak Teen RuPay / Visa badge */}
            <div className="flex items-center gap-1 bg-purple-100/70 border border-purple-200/80 px-2 py-0.5 rounded-full text-[10px] font-bold text-purple-800">
              <span>Gullak Pay</span>
            </div>
          </div>

          {/* Middle Body: Spider-Man Graphic on Left, Balance on Right */}
          <div className="flex items-center justify-between z-10 my-auto">
            {/* Spider-Man Custom Mask Graphic */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
              {/* Spider-Man Stylized Mask Face */}
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                <defs>
                  <linearGradient id="spideyRed" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="60%" stopColor="#DC2626" />
                    <stop offset="100%" stopColor="#991B1B" />
                  </linearGradient>
                  <linearGradient id="spideyEye" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E2E8F0" />
                  </linearGradient>
                </defs>

                {/* Head contour */}
                <path
                  d="M 50 10 C 26 10 16 35 16 62 C 16 85 38 95 50 95 C 62 95 84 85 84 62 C 84 35 74 10 50 10 Z"
                  fill="url(#spideyRed)"
                  stroke="#1E1B4B"
                  strokeWidth="2.5"
                />

                {/* Web lines on mask */}
                <path d="M 50 10 L 50 95" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 16 62 Q 50 48 84 62" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 22 40 Q 50 30 78 40" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 24 78 Q 50 82 76 78" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 50 46 L 20 28" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 50 46 L 80 28" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 50 46 L 16 62" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />
                <path d="M 50 46 L 84 62" stroke="#1E1B4B" strokeWidth="1.2" strokeOpacity="0.75" />

                {/* Left eye outer frame */}
                <path
                  d="M 46 45 C 38 42 26 50 25 60 C 35 62 43 54 46 45 Z"
                  fill="#1E1B4B"
                />
                {/* Left eye white lens */}
                <path
                  d="M 44 47 C 38 45 28 51 28 58 C 35 60 41 54 44 47 Z"
                  fill="url(#spideyEye)"
                />

                {/* Right eye outer frame */}
                <path
                  d="M 54 45 C 62 42 74 50 75 60 C 65 62 57 54 54 45 Z"
                  fill="#1E1B4B"
                />
                {/* Right eye white lens */}
                <path
                  d="M 56 47 C 62 45 72 51 72 58 C 65 60 59 54 56 47 Z"
                  fill="url(#spideyEye)"
                />
              </svg>
            </div>

            {/* Current Balance Display */}
            <div className="text-right">
              <p className="text-xs font-semibold text-slate-400 tracking-tight">
                Current Balance
              </p>
              <div className="flex items-center justify-end gap-1.5 mt-0.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#6C5CE7] tracking-tight font-display">
                  {showBalance ? `₹${balance.toLocaleString('en-IN')}` : '₹ • • • •'}
                </span>
                <button
                  type="button"
                  onClick={toggleBalance}
                  className="p-1 text-slate-400 hover:text-slate-700 transition-colors"
                  aria-label={showBalance ? 'Hide balance' : 'Show balance'}
                >
                  {showBalance ? (
                    <Eye className="w-4 h-4 text-slate-400" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                {userName}'s Teen Account
              </p>
            </div>
          </div>

          {/* Bottom Row: FLIP TO SCAN Pill Button */}
          <div className="flex items-center justify-between z-10 pt-2 border-t border-slate-200/60">
            <span className="text-[11px] font-mono tracking-widest text-slate-400">
              •••• 4290
            </span>

            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300/80 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs group transition-all"
            >
              <QrCode className="w-3.5 h-3.5 text-slate-600 group-hover:scale-110 transition-transform" />
              <span className="tracking-wider text-[10px] uppercase font-display">
                Flip to Scan
              </span>
            </div>
          </div>
        </div>

        {/* BACK SIDE: QR Code & UPI Details */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden p-5 flex flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white border border-purple-800/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-purple-200 tracking-tight">
                Scan to Receive / Pay
              </span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-slate-300 font-mono">
              UPI ID
            </span>
          </div>

          {/* QR Code and Details */}
          <div className="flex items-center justify-center gap-4 my-auto">
            {/* Custom stylized QR Box */}
            <div className="p-2 bg-white rounded-2xl shadow-md shrink-0">
              <div className="w-24 h-24 bg-slate-900 p-1.5 rounded-xl flex flex-col items-center justify-center relative">
                {/* SVG QR Code Pattern */}
                <svg viewBox="0 0 80 80" className="w-full h-full fill-white">
                  {/* Corners */}
                  <rect x="5" y="5" width="22" height="22" fill="white" />
                  <rect x="8" y="8" width="16" height="16" fill="#0F172A" />
                  <rect x="11" y="11" width="10" height="10" fill="white" />

                  <rect x="53" y="5" width="22" height="22" fill="white" />
                  <rect x="56" y="8" width="16" height="16" fill="#0F172A" />
                  <rect x="59" y="11" width="10" height="10" fill="white" />

                  <rect x="5" y="53" width="22" height="22" fill="white" />
                  <rect x="8" y="56" width="16" height="16" fill="#0F172A" />
                  <rect x="11" y="59" width="10" height="10" fill="white" />

                  {/* Dot matrix bits */}
                  <rect x="32" y="8" width="5" height="5" fill="white" />
                  <rect x="42" y="14" width="5" height="5" fill="white" />
                  <rect x="34" y="22" width="5" height="5" fill="white" />
                  <rect x="15" y="35" width="5" height="5" fill="white" />
                  <rect x="25" y="42" width="5" height="5" fill="white" />
                  <rect x="35" y="35" width="10" height="10" fill="#6C5CE7" />
                  <rect x="50" y="38" width="5" height="5" fill="white" />
                  <rect x="62" y="34" width="6" height="6" fill="white" />
                  <rect x="34" y="54" width="5" height="5" fill="white" />
                  <rect x="45" y="60" width="8" height="8" fill="white" />
                  <rect x="60" y="54" width="12" height="6" fill="white" />
                  <rect x="65" y="65" width="5" height="5" fill="white" />
                </svg>
                {/* Center teen piggy logo */}
                <div className="absolute inset-0 m-auto w-5 h-5 rounded-full bg-white flex items-center justify-center text-[10px]">
                  🐷
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold text-white font-mono">{userName.toLowerCase()}@gullak</p>
              <p className="text-[11px] text-purple-200">Protected Teen UPI</p>
              <div className="text-[10px] text-slate-400 space-y-0.5">
                <p>• Daily Limit: ₹2,000</p>
                <p>• Parent Monitored</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
            <span>Tap to flip back</span>
            <span className="flex items-center gap-1 text-purple-300 font-semibold">
              <ArrowRightLeft className="w-3 h-3" /> Flip
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

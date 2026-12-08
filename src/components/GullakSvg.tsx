import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GullakSvgProps {
  progressPercent: number; // 0 to 100
  isDroppingCoin?: boolean;
  size?: number;
  className?: string;
  onClick?: () => void;
  showCoinsInside?: boolean;
}

export const GullakSvg: React.FC<GullakSvgProps> = ({
  progressPercent,
  isDroppingCoin = false,
  size = 180,
  className = '',
  onClick,
  showCoinsInside = true,
}) => {
  // Clamp progress to 0-100
  const progress = Math.min(100, Math.max(0, progressPercent));
  // Calculate fill height inside the Gullak belly (y starts around 140 and fills up to 55)
  const fillY = 140 - (progress / 100) * 75;
  const fillHeight = (progress / 100) * 75;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      style={{ width: size, height: size * 1.15 }}
    >
      {/* Animated Dropping Coin */}
      <AnimatePresence>
        {isDroppingCoin && (
          <motion.div
            initial={{ y: -30, opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ y: size * 0.22, opacity: [0, 1, 1, 0], scale: 1, rotate: 15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="absolute z-20 top-0 left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full bg-amber-400 border-2 border-amber-200 shadow-md shadow-amber-400/40 text-amber-950 font-bold"
            style={{ width: size * 0.18, height: size * 0.18, fontSize: size * 0.09 }}
          >
            ₹
          </motion.div>
        )}
      </AnimatePresence>

      <motion.svg
        viewBox="0 0 160 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
        animate={
          isDroppingCoin
            ? { scale: [1, 1.06, 0.96, 1.02, 1], rotate: [0, -3, 3, -1, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <defs>
          {/* Terracotta/Purple Gradient for Gullak Body */}
          <linearGradient id="gullakBodyGrad" x1="20" y1="20" x2="140" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>

          {/* Golden Glaze / Shimmer */}
          <linearGradient id="goldShimmer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Liquid Gold Coins Fill Gradient */}
          <linearGradient id="coinsFillGrad" x1="80" y1="60" x2="80" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Belly Clip Path to show fill inside the Gullak */}
          <clipPath id="gullakBellyClip">
            <path d="M 80 46 C 45 46 22 75 22 110 C 22 144 48 156 80 156 C 112 156 138 144 138 110 C 138 75 115 46 80 46 Z" />
          </clipPath>
        </defs>

        {/* Shadow under Gullak */}
        <ellipse cx="80" cy="166" rx="48" ry="8" fill="#1E1B4B" fillOpacity="0.16" />

        {/* Gullak Base Foot */}
        <path
          d="M 52 148 C 52 148 58 159 80 159 C 102 159 108 148 108 148 Z"
          fill="#4C1D95"
        />

        {/* Main Gullak Clay Body */}
        <path
          d="M 80 46 C 45 46 22 75 22 110 C 22 144 48 156 80 156 C 112 156 138 144 138 110 C 138 75 115 46 80 46 Z"
          fill="url(#gullakBodyGrad)"
          stroke="#4C1D95"
          strokeWidth="3.5"
        />

        {/* Subtle translucent belly fill showing accumulated savings */}
        {showCoinsInside && (
          <g clipPath="url(#gullakBellyClip)">
            {/* Background of inner chamber */}
            <rect x="20" y="45" width="120" height="115" fill="#4C1D95" fillOpacity="0.35" />

            {/* Glowing filled coins level */}
            {progress > 0 && (
              <motion.g
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <rect
                  x="20"
                  y={fillY}
                  width="120"
                  height={fillHeight + 20}
                  fill="url(#coinsFillGrad)"
                  fillOpacity="0.88"
                />
                {/* Wave effect at top of coin fill */}
                <path
                  d={`M 20 ${fillY} Q 50 ${fillY - 4} 80 ${fillY} T 140 ${fillY} L 140 ${fillY + 10} L 20 ${fillY + 10} Z`}
                  fill="#FEF08A"
                />
                {/* Sparkle coins in fill */}
                <circle cx="55" cy={fillY + 15} r="5" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
                <circle cx="95" cy={fillY + 18} r="6" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
                <circle cx="75" cy={fillY + 30} r="7" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
                <circle cx="110" cy={fillY + 36} r="5" fill="#FCD34D" stroke="#B45309" strokeWidth="1" />
                <circle cx="45" cy={fillY + 38} r="6" fill="#FCD34D" stroke="#B45309" strokeWidth="1" />
              </motion.g>
            )}
          </g>
        )}

        {/* Front Highlights and Traditional Motifs */}
        {/* Soft Left Light Highlight */}
        <path
          d="M 36 78 C 30 92 32 118 42 132 C 34 120 32 94 40 76 C 44 68 52 58 60 54 C 48 58 40 68 36 78 Z"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />

        {/* Decorative Golden Band across upper belly */}
        <path
          d="M 32 92 Q 80 108 128 92"
          stroke="url(#goldShimmer)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Indian paisley / lotus dots on the band */}
        <circle cx="80" cy="100" r="3.5" fill="#FEF08A" stroke="#7C3AED" strokeWidth="1" />
        <circle cx="62" cy="98" r="2.5" fill="#FEF08A" />
        <circle cx="98" cy="98" r="2.5" fill="#FEF08A" />
        <circle cx="48" cy="94" r="2" fill="#FEF08A" />
        <circle cx="112" cy="94" r="2" fill="#FEF08A" />

        {/* Decorative Indian Rupee Seal in center if high progress */}
        <g transform="translate(80, 118)">
          <circle cx="0" cy="0" r="14" fill="#6D28D9" stroke="url(#goldShimmer)" strokeWidth="2" />
          <text
            x="0"
            y="4.5"
            textAnchor="middle"
            fill="#FEF08A"
            fontSize="12"
            fontWeight="bold"
            fontFamily="Outfit, sans-serif"
          >
            ₹
          </text>
        </g>

        {/* Gullak Neck & Lip */}
        <path
          d="M 64 48 C 64 42 66 32 80 32 C 94 32 96 42 96 48 Z"
          fill="#6D28D9"
          stroke="#4C1D95"
          strokeWidth="2.5"
        />

        {/* Crown Rim / Lip */}
        <ellipse
          cx="80"
          cy="32"
          rx="18"
          ry="6"
          fill="url(#goldShimmer)"
          stroke="#4C1D95"
          strokeWidth="2"
        />

        {/* The Golden Coin Slot at top */}
        <ellipse cx="80" cy="32" rx="9" ry="2.2" fill="#311042" />

        {/* Sparkle star near top right */}
        <motion.path
          d="M 124 45 L 126 50 L 131 52 L 126 54 L 124 59 L 122 54 L 117 52 L 122 50 Z"
          fill="#FDE047"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
        />
      </motion.svg>

      {/* Progress pill below Gullak */}
      <div className="mt-1 flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/90 border border-violet-200 text-xs font-semibold text-violet-900 shadow-xs">
        <span className="inline-block w-2 h-2 rounded-full bg-violet-600 animate-pulse" />
        <span>{Math.round(progress)}% Full</span>
      </div>
    </div>
  );
};

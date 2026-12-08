import React, { useState } from 'react';
import { Fingerprint, Lock, Sparkles, ChevronRight, BookOpen } from 'lucide-react';
import { sounds } from '../utils/audio';

interface BiometricDiaryCardProps {
  onOpenDiary: () => void;
  entriesCount?: number;
}

export const BiometricDiaryCard: React.FC<BiometricDiaryCardProps> = ({
  onOpenDiary,
  entriesCount = 3,
}) => {
  const [isScanning, setIsScanning] = useState(false);

  const handleClick = () => {
    sounds.playTap();
    setIsScanning(true);
    setTimeout(() => {
      sounds.playSuccess();
      setIsScanning(false);
      onOpenDiary();
    }, 450);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
          My Dairy
        </h2>
        <span className="text-[11px] font-semibold text-[#6C5CE7] bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
          Encrypted & Private
        </span>
      </div>

      <div
        id="biometric-diary-card"
        onClick={handleClick}
        className="relative overflow-hidden rounded-3xl p-5 cursor-pointer border border-purple-100/80 shadow-xs hover:shadow-md transition-all group"
        style={{
          background: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 40%, #FCE7F3 100%)',
        }}
      >
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-36 h-36 rounded-full bg-purple-300/30 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between gap-4">
          {/* Holographic 3D Diary Book Vector */}
          <div className="relative shrink-0 w-24 h-28 sm:w-28 sm:h-32 flex items-center justify-center">
            {/* 3D Book Graphic */}
            <div className="w-full h-full rounded-2xl relative p-2 shadow-lg shadow-purple-900/10 transition-transform group-hover:scale-105 duration-300 overflow-hidden bg-gradient-to-br from-[#748FFC] via-[#DA77F2] to-[#FF8787] border-2 border-white">
              {/* Spine line */}
              <div className="absolute left-3 top-0 bottom-0 w-1 bg-white/40" />

              {/* Holographic shimmer sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-60" />

              {/* Book Front cover details */}
              <div className="h-full flex flex-col items-center justify-between py-1 relative z-10">
                <div className="flex items-center gap-1 text-[9px] font-black tracking-widest text-white uppercase opacity-90">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>Diary</span>
                </div>

                {/* Golden Keyhole and Biometric Scanner */}
                <div className="relative w-10 h-10 rounded-xl bg-white/30 backdrop-blur-xs flex items-center justify-center text-white border border-white/60 shadow-xs">
                  {isScanning ? (
                    <div className="animate-spin text-amber-300">
                      <Sparkles className="w-5 h-5" />
                    </div>
                  ) : (
                    <Fingerprint className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                  )}
                  {/* Subtle lock dot */}
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-[8px] font-bold">
                    🔒
                  </span>
                </div>

                <span className="text-[8px] font-bold text-white/90 tracking-tight">
                  Touch ID
                </span>
              </div>
            </div>
          </div>

          {/* Text & Action Description */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-purple-900">
                Teen Secret Financial Diary
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-snug">
              Log mindful spending, confessions & private money thoughts with fingerprint privacy.
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="text-[10px] font-semibold text-slate-500">
                {entriesCount} entries locked
              </span>
              <span className="text-[#6C5CE7] text-xs font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                <span>Unlock Diary</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

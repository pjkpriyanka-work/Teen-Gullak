import React, { useState } from 'react';
import { UserProfile, Badge, Goal } from '../types';
import { ShieldCheck, Award, Flame, CreditCard, RotateCcw, Check, Sparkles, ChevronRight, IndianRupee } from 'lucide-react';
import { sounds } from '../utils/audio';

interface ProfileViewProps {
  user: UserProfile;
  badges: Badge[];
  goals: Goal[];
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onOpenParentPortal: () => void;
  onResetData: () => void;
}

const CARD_SKINS = [
  { id: 'spiderman' as const, name: 'Spider-Man Web', emoji: '🕷️', color: 'from-red-500 to-slate-900', desc: 'Featured hero skin' },
  { id: 'cyberpunk' as const, name: 'Neon Cyberpunk', emoji: '⚡', color: 'from-violet-600 to-cyan-500', desc: 'High-tech neon grid' },
  { id: 'pastel' as const, name: 'Pastel Dream', emoji: '🌸', color: 'from-pink-400 to-purple-400', desc: 'Soft gradient aesthetic' },
];

const AVATAR_OPTIONS = ['👧', '🚀', '⚡', '🎧', '🎮', '🌟', '🦄', '🦁'];

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  badges,
  goals,
  onUpdateUser,
  onOpenParentPortal,
  onResetData,
}) => {
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const totalSavedInGoals = goals.reduce((acc, g) => acc + g.savedAmount, 0);

  return (
    <div className="space-y-5 pb-20">
      {/* Profile Header */}
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight font-display">
          Profile & Settings
        </h1>
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onOpenParentPortal();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-[#6C5CE7] text-xs font-bold transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Parent Hub</span>
        </button>
      </div>

      {/* User Hero Card */}
      <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              onClick={() => {
                sounds.playTap();
                setIsEditingAvatar(!isEditingAvatar);
              }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#6C5CE7] to-indigo-500 flex items-center justify-center text-3xl shadow-md border-2 border-white cursor-pointer hover:scale-105 transition-transform"
            >
              <span>{user.avatar || '👧'}</span>
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight font-display">
              {user.name}
            </h2>
            <p className="text-xs text-slate-500">
              Age {user.age} • Level {user.level} Teen Saver
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[11px] font-bold text-[#6C5CE7] bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md">
                {user.xp} Total XP
              </span>
              <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <Flame className="w-3 h-3 text-orange-500" />
                <span>{user.streakDays} Day Streak</span>
              </span>
            </div>
          </div>
        </div>

        {/* Avatar Picker Accordion */}
        {isEditingAvatar && (
          <div className="p-3 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-2">
            <span className="text-[11px] font-bold text-purple-900">Choose Avatar:</span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    onUpdateUser({ avatar: av });
                    setIsEditingAvatar(false);
                  }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-white border transition-all ${
                    user.avatar === av ? 'border-[#6C5CE7] scale-110 shadow-xs' : 'border-slate-200'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Money Summary Row */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] font-bold uppercase text-slate-400">Wallet Balance</p>
            <p className="text-base font-extrabold text-[#6C5CE7] mt-0.5 font-display">
              ₹{user.walletBalance.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100">
            <p className="text-[10px] font-bold uppercase text-purple-600">Saved in Gullaks</p>
            <p className="text-base font-extrabold text-purple-950 mt-0.5 font-display">
              ₹{totalSavedInGoals.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </div>

      {/* Card Skins Showcase */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight font-display">
            Debit Card Skins
          </h3>
          <span className="text-[11px] text-slate-400 font-medium">
            Customize your card
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {CARD_SKINS.map((skin) => {
            const isSelected = (user.cardSkin || 'spiderman') === skin.id;
            return (
              <button
                key={skin.id}
                type="button"
                onClick={() => {
                  sounds.playTap();
                  onUpdateUser({ cardSkin: skin.id });
                }}
                className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#6C5CE7] bg-purple-50/70 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <span className="text-xl block mb-1">{skin.emoji}</span>
                  <p className="text-xs font-bold text-slate-900 leading-tight">
                    {skin.name}
                  </p>
                </div>
                {isSelected && (
                  <span className="mt-2 text-[10px] font-bold text-[#6C5CE7] flex items-center gap-0.5">
                    <Check className="w-3 h-3" /> Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Badges Showcase */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight font-display">
            Earned Badges ({badges.filter((b) => b.isUnlocked).length}/{badges.length})
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-3 rounded-2xl border flex items-center gap-2.5 transition-all ${
                b.isUnlocked
                  ? 'bg-white border-purple-100 shadow-2xs'
                  : 'bg-slate-50/70 border-slate-100 opacity-60'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-xl shrink-0">
                {b.emoji}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{b.name}</p>
                <p className="text-[10px] text-slate-400 line-clamp-1">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset State Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onResetData();
          }}
          className="w-full py-2.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-500 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );
};

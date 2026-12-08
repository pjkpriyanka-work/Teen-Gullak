import React, { useState } from 'react';
import { Fingerprint, Lock, Unlock, Plus, Sparkles, Heart, Smile, AlertCircle, Calendar, Tag, ShieldCheck, X } from 'lucide-react';
import { DiaryEntry } from '../types';
import { sounds } from '../utils/audio';

interface DiaryViewProps {
  entries: DiaryEntry[];
  onAddEntry: (entry: Omit<DiaryEntry, 'id' | 'date'>) => void;
}

const MOOD_CONFIG = {
  proud: { label: 'Proud Saver', emoji: '🏆', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  happy: { label: 'Happy Purchase', emoji: '😊', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  mindful: { label: 'Mindful Pause', emoji: '🧘', color: 'bg-purple-50 text-purple-800 border-purple-200' },
  impulsive: { label: 'Impulse Confession', emoji: '😅', color: 'bg-rose-50 text-rose-800 border-rose-200' },
  saving: { label: 'Gullak Win', emoji: '🐷', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
};

export const DiaryView: React.FC<DiaryViewProps> = ({ entries, onAddEntry }) => {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(true);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [selectedMoodFilter, setSelectedMoodFilter] = useState<string>('all');

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<DiaryEntry['mood']>('proud');
  const [category, setCategory] = useState('Food & Snacks');
  const [amount, setAmount] = useState<string>('');
  const [tagInput, setTagInput] = useState('');
  const [isSecret, setIsSecret] = useState(false);

  const handleFingerprintTap = () => {
    sounds.playTap();
    setIsAuthenticating(true);
    setTimeout(() => {
      sounds.playSuccess();
      setIsAuthenticating(false);
      setIsUnlocked(true);
    }, 600);
  };

  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    sounds.playSuccess();
    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAddEntry({
      title: title.trim(),
      content: content.trim(),
      mood,
      category,
      amountSavedOrSpent: amount ? parseFloat(amount) : undefined,
      isLocked: isSecret,
      tags: tags.length > 0 ? tags : ['Mindful Spending'],
    });

    setTitle('');
    setContent('');
    setAmount('');
    setTagInput('');
    setShowAddModal(false);
  };

  const filteredEntries =
    selectedMoodFilter === 'all'
      ? entries
      : entries.filter((e) => e.mood === selectedMoodFilter);

  // If locked, show biometric lock screen
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 p-0.5 shadow-xl shadow-purple-900/15 flex items-center justify-center">
          <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center text-purple-700">
            {isAuthenticating ? (
              <Sparkles className="w-10 h-10 animate-spin text-[#6C5CE7]" />
            ) : (
              <Lock className="w-9 h-9 text-[#6C5CE7]" />
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-black text-slate-900 font-display">
            My Dairy is Locked
          </h2>
          <p className="text-xs text-slate-500 max-w-xs mt-1">
            Your personal money reflections and confessions are encrypted and private to you.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFingerprintTap}
          className="flex flex-col items-center gap-2 p-6 rounded-3xl bg-white border-2 border-purple-200 hover:border-[#6C5CE7] shadow-md hover:shadow-lg transition-all group"
        >
          <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-[#6C5CE7] group-hover:scale-110 transition-transform">
            <Fingerprint className="w-10 h-10 stroke-[1.8]" />
          </div>
          <span className="text-xs font-bold text-[#6C5CE7]">
            Touch ID to Unlock
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight font-display">
              My Dairy
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Unlocked
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Daily confessions, mindful pauses & money reflections
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              setIsUnlocked(false);
            }}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            title="Lock Diary"
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              setShowAddModal(true);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-[#6C5CE7] hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Write</span>
          </button>
        </div>
      </div>

      {/* Top Banner Reflection Stats */}
      <div className="rounded-3xl p-4 bg-gradient-to-br from-[#EDE9FE] via-[#F3E8FF] to-[#FCE7F3] border border-purple-100 shadow-2xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-xl shadow-2xs">
            📖
          </div>
          <div>
            <p className="text-xs font-bold text-purple-900">
              Reflective Money Habits
            </p>
            <p className="text-[11px] text-purple-700">
              Writing down impulse urges reduces unnecessary spends by 40%!
            </p>
          </div>
        </div>
      </div>

      {/* Mood Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <button
          type="button"
          onClick={() => setSelectedMoodFilter('all')}
          className={`px-3 py-1.5 rounded-full font-bold transition-all shrink-0 ${
            selectedMoodFilter === 'all'
              ? 'bg-[#6C5CE7] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          All ({entries.length})
        </button>
        {Object.entries(MOOD_CONFIG).map(([key, config]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedMoodFilter(key)}
            className={`px-3 py-1.5 rounded-full font-bold transition-all shrink-0 flex items-center gap-1 ${
              selectedMoodFilter === key
                ? 'bg-[#6C5CE7] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <span>{config.emoji}</span>
            <span>{config.label}</span>
          </button>
        ))}
      </div>

      {/* Diary Timeline Entries */}
      <div className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-2">
            <span className="text-3xl">📝</span>
            <p className="text-xs font-bold text-slate-700">No entries in this category</p>
            <p className="text-[11px] text-slate-400">
              Tap "Write" to jot down your thoughts, cravings, or proud savings moments.
            </p>
          </div>
        ) : (
          filteredEntries.map((item) => {
            const moodInfo = MOOD_CONFIG[item.mood] || MOOD_CONFIG.mindful;
            return (
              <article
                key={item.id}
                className="p-4 rounded-3xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-xs hover:border-purple-200 transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{moodInfo.emoji}</span>
                    <div>
                      <h2 className="text-xs font-bold text-slate-900">{item.title}</h2>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(item.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-slate-600">{item.category}</span>
                      </div>
                    </div>
                  </div>

                  {item.amountSavedOrSpent !== undefined && (
                    <span
                      className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                        item.mood === 'proud' || item.mood === 'saving'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-purple-50 text-[#6C5CE7] border border-purple-200'
                      }`}
                    >
                      {item.mood === 'proud' || item.mood === 'saving' ? '+₹' : '₹'}
                      {item.amountSavedOrSpent}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                  {item.content}
                </p>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* WRITE IN DIARY MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">✍️</span>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  New Diary Entry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEntry} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Resisted iced coffee, or bought mom flowers"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-900 focus:border-[#6C5CE7] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  How did you feel about this money moment?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {Object.entries(MOOD_CONFIG).map(([key, conf]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMood(key as any)}
                      className={`p-2 rounded-2xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                        mood === key
                          ? 'border-[#6C5CE7] bg-purple-50 text-[#6C5CE7]'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{conf.emoji}</span>
                      <span className="truncate">{conf.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Amount (Optional ₹)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 150"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-900 focus:border-[#6C5CE7] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-900 focus:border-[#6C5CE7] outline-none bg-white"
                  >
                    <option value="Food & Drinks">Food & Drinks</option>
                    <option value="Shopping & Clothes">Shopping & Clothes</option>
                    <option value="Gaming & Skins">Gaming & Skins</option>
                    <option value="Gift for Family">Gift for Family</option>
                    <option value="Pocket Money">Pocket Money</option>
                    <option value="Personal Goal">Personal Goal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  What happened? What did you learn?
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Be honest with yourself! No one is grading you. Did you choose a need over a want? Did you feel proud?"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 text-xs text-slate-900 focus:border-[#6C5CE7] outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Needs vs Wants, Mindful, Mom"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border border-slate-200 text-xs text-slate-900 focus:border-[#6C5CE7] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#6C5CE7] hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Save to Secret Diary</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

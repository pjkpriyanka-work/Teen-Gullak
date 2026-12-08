import React from 'react';
import { Plus, Check } from 'lucide-react';
import { sounds } from '../utils/audio';
import { RECOMMENDED_GOALS } from '../data/initialData';

interface RecommendedGoalsProps {
  onChooseGoal: (goal: {
    title: string;
    amount: number;
    emoji: string;
    category: string;
  }) => void;
  onOpenCreateCustom: () => void;
  activeGoalTitles?: string[];
}

export const RecommendedGoals: React.FC<RecommendedGoalsProps> = ({
  onChooseGoal,
  onOpenCreateCustom,
  activeGoalTitles = [],
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
            Start Your First Goal
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Recommended goals for you
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onOpenCreateCustom();
          }}
          className="text-xs font-bold text-[#6C5CE7] hover:underline flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Custom</span>
        </button>
      </div>

      {/* Horizontal Scrolling Goals List */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-1 px-1">
        {RECOMMENDED_GOALS.map((rec) => {
          const isAlreadyAdded = activeGoalTitles.some(
            (t) => t.toLowerCase() === rec.title.toLowerCase()
          );

          return (
            <div
              key={rec.id}
              className="shrink-0 w-36 sm:w-40 rounded-2xl bg-white border border-slate-200/90 p-3 shadow-2xs hover:shadow-sm hover:border-purple-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-xl mb-2">
                  {rec.emoji}
                </div>
                <h3 className="text-xs font-bold text-slate-900 line-clamp-1">
                  {rec.title}
                </h3>
                <p className="text-sm font-extrabold text-[#6C5CE7] mt-0.5 font-display">
                  ₹{rec.amount.toLocaleString('en-IN')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  sounds.playTap();
                  onChooseGoal(rec);
                }}
                className={`mt-3 w-full py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isAlreadyAdded
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-purple-50 hover:bg-[#6C5CE7] text-[#6C5CE7] hover:text-white border border-purple-200 hover:border-[#6C5CE7]'
                }`}
              >
                {isAlreadyAdded ? (
                  <span className="flex items-center justify-center gap-1">
                    <Check className="w-3 h-3" /> Selected
                  </span>
                ) : (
                  'Choose'
                )}
              </button>
            </div>
          );
        })}

        {/* Custom Goal Tile */}
        <div
          onClick={() => {
            sounds.playTap();
            onOpenCreateCustom();
          }}
          className="shrink-0 w-32 sm:w-36 rounded-2xl border-2 border-dashed border-purple-200 p-3 hover:bg-purple-50/50 cursor-pointer transition-all flex flex-col items-center justify-center text-center text-purple-600 gap-1.5"
        >
          <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="text-xs font-bold">New Goal</span>
          <span className="text-[10px] text-slate-400">Add anything</span>
        </div>
      </div>
    </div>
  );
};

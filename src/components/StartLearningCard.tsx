import React from 'react';
import { Play, Clock, Target, CheckCircle2, Award } from 'lucide-react';
import { sounds } from '../utils/audio';
import { MicroLesson } from '../types';

interface StartLearningCardProps {
  lesson: MicroLesson;
  onStartLesson: (lesson: MicroLesson) => void;
}

export const StartLearningCard: React.FC<StartLearningCardProps> = ({
  lesson,
  onStartLesson,
}) => {
  const handleClick = () => {
    sounds.playTap();
    onStartLesson(lesson);
  };

  return (
    <div className="space-y-2">
      <div>
        <h2 className="text-base font-bold text-slate-900 tracking-tight font-display">
          Start Learning
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Complete your first money lesson in under a minute.
        </p>
      </div>

      <div
        id="featured-learning-card"
        className="rounded-3xl bg-white border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-3.5"
      >
        {/* Left Thumbnail with Piggy Bank & Graduation Cap */}
        <div className="relative w-full sm:w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-800 flex items-center justify-center text-white shadow-sm shadow-purple-900/10">
          {/* Subtle decorative circles */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-sm pointer-events-none" />

          {/* Piggy in graduation cap illustration */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-4xl filter drop-shadow-sm select-none">🐷</span>
            <span className="absolute -top-1.5 right-4 text-lg">🎓</span>
            <div className="absolute -bottom-1 flex items-center gap-1 text-[10px] text-amber-300 font-bold">
              <span>🪙</span>
              <span>🪙</span>
            </div>
          </div>

          {/* Play badge overlay */}
          <div className="absolute bottom-2 left-2 w-6 h-6 rounded-full bg-white/90 text-purple-900 flex items-center justify-center shadow-xs">
            <Play className="w-3 h-3 fill-purple-900 ml-0.5" />
          </div>
        </div>

        {/* Right Info Details */}
        <div className="flex-1 min-w-0 w-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 truncate">
                {lesson.title || 'What is Saving?'}
              </h3>
              {lesson.isCompleted ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Done</span>
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
                  Not Started
                </span>
              )}
            </div>

            {/* Meta Row */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
              <span className="flex items-center gap-0.5">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{lesson.readTime || '45 sec'}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-0.5">
                <Target className="w-3 h-3 text-slate-400" />
                <span>Beginner</span>
              </span>
            </div>
          </div>

          {/* Bottom row: +20 Points and Start Button */}
          <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-100">
            {/* Points chip */}
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold shadow-2xs">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              <span>+{lesson.xp || 20} Points</span>
            </div>

            {/* Solid Purple Start Button */}
            <button
              type="button"
              id="btn-start-featured-lesson"
              onClick={handleClick}
              className="px-4 py-1.5 rounded-full bg-[#6C5CE7] hover:bg-purple-700 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center gap-1.5"
            >
              <Play className="w-3 h-3 fill-white" />
              <span>{lesson.isCompleted ? 'Review' : 'Start Learning'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

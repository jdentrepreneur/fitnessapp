import { motion } from 'framer-motion';
import { Clock, Flame, ChevronRight, Play } from 'lucide-react';
import { DifficultyBadge, CategoryBadge } from '@/components/ui/Badge';

export default function WorkoutCard({ workout, onLog, delay = 0 }) {
  const { title, category, difficulty, duration, exercises = [] } = workout;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group bg-dark-700 border border-dark-500 hover:border-dark-400 rounded-2xl p-5 cursor-pointer
                 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/30 flex flex-col gap-3"
    >
      {/* Gradient top bar */}
      <div className="h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 -mx-5 -mt-5 mb-2 rounded-t-2xl" />

      <div className="flex items-start justify-between gap-2">
        <h3 className="text-white font-bold text-base font-display leading-tight">{title}</h3>
        <div className="w-9 h-9 bg-dark-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
          <Play size={16} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CategoryBadge category={category} />
        <DifficultyBadge difficulty={difficulty} />
      </div>

      <div className="flex gap-4 text-gray-400 text-xs">
        <span className="flex items-center gap-1">
          <Clock size={13} /> {duration} min
        </span>
        <span className="flex items-center gap-1">
          <Flame size={13} /> {exercises.length} exercises
        </span>
      </div>

      <button
        onClick={() => onLog?.(workout)}
        className="mt-1 w-full py-2 rounded-xl bg-dark-600 hover:bg-blue-500/20 border border-dark-400
                   hover:border-blue-500/40 text-gray-300 hover:text-blue-300 text-sm font-medium
                   transition-all duration-200 flex items-center justify-center gap-2"
      >
        Log Workout <ChevronRight size={14} />
      </button>
    </motion.div>
  );
}

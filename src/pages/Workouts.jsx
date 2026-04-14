import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { setFilter } from '@/store/workoutSlice';
import PageWrapper from '@/components/layout/PageWrapper';
import WorkoutCard from '@/components/workout/WorkoutCard';
import WorkoutModal from '@/components/workout/WorkoutModal';
import WorkoutCalendar from '@/components/workout/WorkoutCalendar';
import { WorkoutCardSkeleton } from '@/components/ui/LoadingShimmer';
import { useWorkouts } from '@/hooks/useWorkouts';
import { getLevelConfig } from '@/theme/levelConfig';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const CATEGORIES = ['All', 'strength', 'cardio', 'flexibility'];
const LEVELS = ['All', 'beginner', 'intermediate', 'advanced'];

export default function Workouts() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const { filter } = useSelector((s) => s.workouts);
  const { workouts, logs, loading, logWorkout } = useWorkouts(user?.uid, user?.level);
  const [selected, setSelected] = useState(null);
  const cfg = getLevelConfig(user?.level);

  const handleLog = async (workoutId, completedSets, durationMin) => {
    const newStreak = await logWorkout(workoutId, completedSets, durationMin);
    toast.success('Workout logged! 💪');
    if (newStreak && [3, 7, 14, 30].includes(newStreak)) {
      toast('🎉 Streak milestone! ' + newStreak + ' days!', { icon: '🔥' });
    }
    return newStreak;
  };

  const displayedWorkouts = workouts.filter((w) => {
    if (filter.category && filter.category !== 'All' && w.category !== filter.category) return false;
    if (filter.level && filter.level !== 'All' && w.level !== filter.level) return false;
    return true;
  });

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white font-display">Workout Library</h1>
          <p className="text-gray-400 text-sm mt-1">Find workouts tailored for your level</p>
        </div>

        {/* Filters */}
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button key={cat}
                onClick={() => dispatch(setFilter({ category: cat === 'All' ? '' : cat }))}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  (filter.category === '' && cat === 'All') || filter.category === cat
                    ? `${cfg.bg} ${cfg.text} ${cfg.border} border`
                    : 'bg-dark-700 text-gray-400 border border-dark-500 hover:border-dark-400'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {LEVELS.map((lvl) => (
              <button key={lvl}
                onClick={() => dispatch(setFilter({ level: lvl === 'All' ? '' : lvl }))}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all capitalize ${
                  (filter.level === '' && lvl === 'All') || filter.level === lvl
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'bg-dark-700 text-gray-400 border border-dark-500 hover:border-dark-400'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Workout grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {Array(4).fill(0).map((_, i) => <WorkoutCardSkeleton key={i} />)}
          </div>
        ) : (
          <AnimatePresence>
            {displayedWorkouts.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {displayedWorkouts.map((w, i) => (
                  <WorkoutCard key={w.id} workout={w} delay={i * 0.07} onLog={() => setSelected(w)} />
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-center py-16 text-gray-500">
                <p className="text-4xl mb-3">💪</p>
                <p>No workouts found. Try changing the filters.</p>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Calendar */}
        <WorkoutCalendar logs={logs} />
      </div>

      <WorkoutModal
        workout={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
        onLog={handleLog}
      />
    </PageWrapper>
  );
}

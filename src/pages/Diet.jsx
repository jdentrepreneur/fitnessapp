import { useSelector } from 'react-redux';
import PageWrapper from '@/components/layout/PageWrapper';
import MealCard from '@/components/diet/MealCard';
import MealLogger from '@/components/diet/MealLogger';
import MacroSummary from '@/components/diet/MacroSummary';
import { useDiet } from '@/hooks/useDiet';
import { getLevelConfig } from '@/theme/levelConfig';
import { motion } from 'framer-motion';
import LoadingShimmer from '@/components/ui/LoadingShimmer';
import toast from 'react-hot-toast';

export default function Diet() {
  const user = useSelector((s) => s.auth.user);
  const { plan, mealLogs, totalCaloriesToday, macroProgress, loading, logMeal } =
    useDiet(user?.uid, user?.level, user?.goal);
  const cfg = getLevelConfig(user?.level);

  const handleLog = async (data) => {
    await logMeal(data);
    toast.success('Meal logged! 🍽️');
  };

  // Aggregate today's macros from meal logs
  const consumed = {
    calories: totalCaloriesToday,
    protein: mealLogs.reduce((s, l) => s + (l.protein || 0), 0),
    carbs:   mealLogs.reduce((s, l) => s + (l.carbs   || 0), 0),
    fats:    mealLogs.reduce((s, l) => s + (l.fats    || 0), 0),
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white font-display">Nutrition</h1>
            <p className="text-gray-400 text-sm mt-1">Track your daily intake</p>
          </div>
          <MealLogger onLog={handleLog} />
        </div>

        {/* Macro summary */}
        {loading ? <LoadingShimmer className="h-40 w-full" /> : <MacroSummary plan={plan} consumed={consumed} />}

        {/* Plan meals */}
        {plan && (
          <div>
            <h2 className="text-white font-semibold mb-3">Today's Meal Plan</h2>
            <div className="space-y-3">
              {plan.meals?.map((meal, i) => (
                <MealCard key={i} meal={meal} delay={i * 0.1} />
              ))}
              {(!plan.meals || plan.meals.length === 0) && (
                <p className="text-gray-500 text-sm">No meal plan available for your level/goal yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Logged today */}
        {mealLogs.length > 0 && (
          <div>
            <h2 className="text-white font-semibold mb-3">Logged Today</h2>
            <div className="space-y-2">
              {mealLogs.map((log, i) => (
                <motion.div
                  key={log.id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex justify-between items-center bg-dark-700 border border-dark-500 rounded-xl px-4 py-3"
                >
                  <div>
                    <p className="text-white text-sm font-medium">{log.meals?.[0]?.name || 'Meal'}</p>
                    <p className="text-gray-500 text-xs">
                      P:{log.protein || 0}g · C:{log.carbs || 0}g · F:{log.fats || 0}g
                    </p>
                  </div>
                  <span className="text-orange-400 font-bold text-sm">{log.totalCalories || 0} kcal</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

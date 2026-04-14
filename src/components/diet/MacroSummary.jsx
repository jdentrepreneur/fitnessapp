import MacroBar from '@/components/ui/MacroBar';
import { motion } from 'framer-motion';

export default function MacroSummary({ plan, consumed = {} }) {
  if (!plan) return null;
  const { macros = {}, calories = 0 } = plan;
  const calsConsumed = consumed.calories || 0;
  const calPct = Math.min(100, (calsConsumed / calories) * 100);

  return (
    <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white font-semibold">Today's Nutrition</h3>
        <span className="text-orange-400 font-bold text-sm">{calsConsumed} / {calories} kcal</span>
      </div>
      {/* Calorie bar */}
      <div className="h-3 bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-500"
          initial={{ width: 0 }}
          animate={{ width: `${calPct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      {/* Macros */}
      <MacroBar
        macros={consumed}
        targets={macros}
      />
    </div>
  );
}

import { motion } from 'framer-motion';
import { Utensils, Clock } from 'lucide-react';

export default function MealCard({ meal, delay = 0 }) {
  const { name, time, foods = [] } = meal;
  const totalCals = foods.reduce((s, f) => s + (f.cals || 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-dark-700 border border-dark-500 rounded-2xl p-4 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
            <Utensils size={15} className="text-orange-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{name}</p>
            {time && <p className="text-gray-500 text-xs flex items-center gap-1"><Clock size={11} />{time}</p>}
          </div>
        </div>
        <span className="text-orange-400 font-bold text-sm">{totalCals} kcal</span>
      </div>
      <div className="space-y-1.5">
        {foods.map((food, i) => (
          <div key={i} className="flex justify-between text-xs text-gray-400">
            <span>{food.name}</span>
            <span className="text-gray-500">{food.cals} kcal · {food.protein}g P</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

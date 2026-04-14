import { motion } from 'framer-motion';

export default function ExerciseList({ exercises = [] }) {
  return (
    <ul className="space-y-2">
      {exercises.map((ex, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          className="flex items-center justify-between bg-dark-700 rounded-xl px-4 py-2.5"
        >
          <div>
            <p className="text-white text-sm font-medium">{ex.name}</p>
            {ex.duration && <p className="text-gray-500 text-xs">{ex.duration}s hold</p>}
          </div>
          <span className="text-gray-400 text-xs font-mono bg-dark-600 px-2 py-1 rounded-lg">
            {ex.sets}×{ex.reps}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

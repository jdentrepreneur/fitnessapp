import { motion } from 'framer-motion';

const SEGMENTS = [
  { key: 'protein', label: 'Protein', color: '#3b82f6' },
  { key: 'carbs',   label: 'Carbs',   color: '#f97316' },
  { key: 'fats',    label: 'Fats',    color: '#a855f7' },
];

export default function MacroBar({ macros = {}, targets = {} }) {
  const total = (targets.protein || 1) + (targets.carbs || 1) + (targets.fats || 1);

  return (
    <div className="space-y-2">
      {SEGMENTS.map(({ key, label, color }) => {
        const consumed = macros[key] || 0;
        const target = targets[key] || 0;
        const pct = target ? Math.min(100, (consumed / target) * 100) : 0;
        return (
          <div key={key}>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{label}</span>
              <span>{consumed}g / {target}g</span>
            </div>
            <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

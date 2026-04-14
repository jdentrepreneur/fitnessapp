import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

function CountUp({ to, suffix = '' }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v) + suffix);
  useEffect(() => {
    const ctrl = animate(count, to, { duration: 1.2, ease: 'easeOut' });
    return ctrl.stop;
  }, [to]);
  return <motion.span>{rounded}</motion.span>;
}

export default function StatCard({ icon, label, value, suffix = '', accent = '#3b82f6', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-dark-700 border border-dark-500 rounded-2xl p-4 flex items-center gap-4 ${className}`}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
        style={{ backgroundColor: accent + '22', border: `1px solid ${accent}44` }}>
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">{label}</p>
        <p className="text-white text-2xl font-bold font-display">
          <CountUp to={typeof value === 'number' ? value : 0} suffix={suffix} />
          {typeof value === 'string' ? value : ''}
        </p>
      </div>
    </motion.div>
  );
}

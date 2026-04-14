import { useMemo } from 'react';
import { motion } from 'framer-motion';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getWeekDates() {
  const now = new Date();
  const dow = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dow + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export default function WorkoutCalendar({ logs = [] }) {
  const weekDates = useMemo(() => getWeekDates(), []);

  const loggedDates = useMemo(() => {
    return new Set(
      logs.map((l) => {
        const d = l.date?.toDate ? l.date.toDate() : new Date(l.date);
        return d.toDateString();
      })
    );
  }, [logs]);

  const today = new Date().toDateString();

  return (
    <div className="bg-dark-700 border border-dark-500 rounded-2xl p-4">
      <h3 className="text-white font-semibold mb-4 text-sm">This Week</h3>
      <div className="grid grid-cols-7 gap-1">
        {weekDates.map((date, i) => {
          const isToday = date.toDateString() === today;
          const done = loggedDates.has(date.toDateString());
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-gray-500 text-xs">{DAYS[i]}</span>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                  ${isToday ? 'ring-2 ring-blue-500' : ''}
                  ${done ? 'bg-green-500 text-white' : 'bg-dark-600 text-gray-400'}`}
              >
                {date.getDate()}
              </motion.div>
              {done && <motion.div layoutId={`dot-${i}`} className="w-1.5 h-1.5 rounded-full bg-green-400" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { getWorkoutLogs } from '@/services/workoutService';
import { getMealLogs } from '@/services/dietService';

export const useUserStats = (userId) => {
  const [stats, setStats] = useState({
    weeklySessionsCount: 0,
    avgCaloriesWeek: 0,
    weeklyLogs: [],
    loading: true,
  });

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      try {
        const now = new Date();
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);

        const [wLogs] = await Promise.all([
          getWorkoutLogs(userId, weekAgo, now),
        ]);

        // Build daily session counts for the past 7 days
        const days = Array.from({ length: 7 }, (_, i) => {
          const d = new Date(now);
          d.setDate(d.getDate() - (6 - i));
          d.setHours(0, 0, 0, 0);
          return d;
        });

        const weeklyLogs = days.map((day) => {
          const label = day.toLocaleDateString('en', { weekday: 'short' });
          const count = wLogs.filter((l) => {
            const ld = l.date?.toDate ? l.date.toDate() : new Date(l.date);
            ld.setHours(0, 0, 0, 0);
            return ld.getTime() === day.getTime();
          }).length;
          return { day: label, sessions: count };
        });

        setStats({
          weeklySessionsCount: wLogs.length,
          avgCaloriesWeek: 0,
          weeklyLogs,
          loading: false,
        });
      } catch {
        setStats((s) => ({ ...s, loading: false }));
      }
    };
    load();
  }, [userId]);

  return stats;
};

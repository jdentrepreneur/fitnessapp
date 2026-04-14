import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWorkouts, setLogs, setLoading, setError, addLog } from '@/store/workoutSlice';
import { getWorkouts, getWorkoutLogs, logWorkout as svcLog } from '@/services/workoutService';
import { updateStreak } from '@/services/userService';

export const useWorkouts = (userId, level) => {
  const dispatch = useDispatch();
  const { list, logs, filter, loading, error } = useSelector((s) => s.workouts);

  const fetchWorkouts = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const data = await getWorkouts(level);
      dispatch(setWorkouts(data));
    } catch (e) {
      dispatch(setError(e.message));
    }
  }, [dispatch, level]);

  const fetchLogs = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await getWorkoutLogs(userId);
      dispatch(setLogs(data));
    } catch (e) {
      dispatch(setError(e.message));
    }
  }, [dispatch, userId]);

  useEffect(() => {
    fetchWorkouts();
  }, [fetchWorkouts]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const logWorkout = async (workoutId, completedSets, durationMin) => {
    if (!userId) return;
    try {
      await svcLog(userId, workoutId, completedSets, durationMin);
      const newStreak = await updateStreak(userId);
      const logEntry = { userId, workoutId, completedSets, durationMin, date: new Date() };
      dispatch(addLog(logEntry));
      return newStreak;
    } catch (e) {
      dispatch(setError(e.message));
      throw e;
    }
  };

  const filtered = list.filter((w) => {
    if (filter.category && w.category !== filter.category) return false;
    return true;
  });

  return { workouts: filtered, allWorkouts: list, logs, loading, error, logWorkout, refetch: fetchWorkouts };
};

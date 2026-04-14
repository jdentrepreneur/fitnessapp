import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPlan, setMealLogs, addMealLog, setLoading, setError } from '@/store/dietSlice';
import { getDietPlan, getMealLogs, logMeal as svcLogMeal } from '@/services/dietService';

export const useDiet = (userId, level, goal) => {
  const dispatch = useDispatch();
  const { plan, mealLogs, totalCaloriesToday, loading, error } = useSelector((s) => s.diet);

  const fetchPlan = useCallback(async () => {
    if (!level) return;
    dispatch(setLoading(true));
    try {
      const data = await getDietPlan(level, goal);
      dispatch(setPlan(data));
    } catch (e) {
      dispatch(setError(e.message));
    }
  }, [dispatch, level, goal]);

  const fetchTodayLogs = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await getMealLogs(userId, new Date());
      dispatch(setMealLogs(data));
    } catch (e) {
      dispatch(setError(e.message));
    }
  }, [dispatch, userId]);

  useEffect(() => { fetchPlan(); }, [fetchPlan]);
  useEffect(() => { fetchTodayLogs(); }, [fetchTodayLogs]);

  const logMeal = async (mealData) => {
    if (!userId) return;
    try {
      await svcLogMeal(userId, mealData);
      dispatch(addMealLog({ ...mealData, userId }));
    } catch (e) {
      dispatch(setError(e.message));
      throw e;
    }
  };

  const macroProgress = plan
    ? {
        proteinPct: Math.min(100, Math.round(((mealLogs.reduce((s, l) => s + (l.protein || 0), 0)) / plan.macros.protein) * 100)),
        carbsPct: Math.min(100, Math.round(((mealLogs.reduce((s, l) => s + (l.carbs || 0), 0)) / plan.macros.carbs) * 100)),
        fatsPct: Math.min(100, Math.round(((mealLogs.reduce((s, l) => s + (l.fats || 0), 0)) / plan.macros.fats) * 100)),
      }
    : { proteinPct: 0, carbsPct: 0, fatsPct: 0 };

  return { plan, mealLogs, totalCaloriesToday, macroProgress, loading, error, logMeal, refetch: fetchTodayLogs };
};

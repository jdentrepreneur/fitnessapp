import { createSlice } from '@reduxjs/toolkit';

const dietSlice = createSlice({
  name: 'diet',
  initialState: {
    plan: null,
    mealLogs: [],
    totalCaloriesToday: 0,
    loading: false,
    error: null,
  },
  reducers: {
    setPlan: (state, { payload }) => { state.plan = payload; state.loading = false; },
    setMealLogs: (state, { payload }) => {
      state.mealLogs = payload;
      state.totalCaloriesToday = payload.reduce((sum, l) => sum + (l.totalCalories || 0), 0);
    },
    addMealLog: (state, { payload }) => {
      state.mealLogs.unshift(payload);
      state.totalCaloriesToday += payload.totalCalories || 0;
    },
    setLoading: (state, { payload }) => { state.loading = payload; },
    setError: (state, { payload }) => { state.error = payload; state.loading = false; },
  },
});

export const { setPlan, setMealLogs, addMealLog, setLoading, setError } = dietSlice.actions;
export default dietSlice.reducer;

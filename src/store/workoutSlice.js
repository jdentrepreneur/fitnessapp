import { createSlice } from '@reduxjs/toolkit';

const workoutSlice = createSlice({
  name: 'workouts',
  initialState: {
    list: [],
    logs: [],
    filter: { level: '', category: '' },
    loading: false,
    error: null,
  },
  reducers: {
    setWorkouts: (state, { payload }) => { state.list = payload; state.loading = false; },
    setLogs: (state, { payload }) => { state.logs = payload; },
    setFilter: (state, { payload }) => { state.filter = { ...state.filter, ...payload }; },
    setLoading: (state, { payload }) => { state.loading = payload; },
    setError: (state, { payload }) => { state.error = payload; state.loading = false; },
    addLog: (state, { payload }) => { state.logs.unshift(payload); },
  },
});

export const { setWorkouts, setLogs, setFilter, setLoading, setError, addLog } = workoutSlice.actions;
export default workoutSlice.reducer;

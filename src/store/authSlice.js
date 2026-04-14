import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, loading: true, error: null },
  reducers: {
    setUser: (state, { payload }) => { state.user = payload; state.loading = false; state.error = null; },
    setLoading: (state, { payload }) => { state.loading = payload; },
    setError: (state, { payload }) => { state.error = payload; state.loading = false; },
    clearUser: (state) => { state.user = null; state.loading = false; state.error = null; },
  },
});

export const { setUser, setLoading, setError, clearUser } = authSlice.actions;
export default authSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import workoutReducer from './workoutSlice';
import dietReducer from './dietSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    workouts: workoutReducer,
    diet: dietReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

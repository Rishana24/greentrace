import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import activityReducer from './slices/activitySlice';
import factorReducer from './slices/factorSlice';
import reportReducer from './slices/reportSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    activities: activityReducer,
    factors: factorReducer,
    reports: reportReducer,
  },
});
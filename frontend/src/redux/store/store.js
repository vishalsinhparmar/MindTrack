import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from '../authSlice';
import wellnessReducer from '../wellnessSlice';
import { apiSlice } from '../apiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    wellness: wellnessReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: import.meta.env.DEV,
});

setupListeners(store.dispatch);

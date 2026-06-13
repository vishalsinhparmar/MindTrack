import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  entries: [],
  currentEntry: null,
  latestEntry: null,
  stats: null,
  loading: false,
  error: null,
};

const wellnessSlice = createSlice({
  name: 'wellness',
  initialState,
  reducers: {
    setLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    setEntries: (state, action) => {
      state.loading = false;
      state.entries = action.payload;
      state.error = null;
    },
    setCurrentEntry: (state, action) => {
      state.loading = false;
      state.currentEntry = action.payload;
      state.error = null;
    },
    setLatestEntry: (state, action) => {
      state.loading = false;
      state.latestEntry = action.payload;
      state.error = null;
    },
    setStats: (state, action) => {
      state.loading = false;
      state.stats = action.payload;
      state.error = null;
    },
    addEntry: (state, action) => {
      state.entries.unshift(action.payload);
      state.latestEntry = action.payload;
      state.loading = false;
      state.error = null;
    },
    updateEntry: (state, action) => {
      const index = state.entries.findIndex(entry => entry._id === action.payload._id);
      if (index !== -1) {
        state.entries[index] = action.payload;
      }
      if (state.currentEntry?._id === action.payload._id) {
        state.currentEntry = action.payload;
      }
      if (state.latestEntry?._id === action.payload._id) {
        state.latestEntry = action.payload;
      }
      state.loading = false;
      state.error = null;
    },
    removeEntry: (state, action) => {
      state.entries = state.entries.filter(entry => entry._id !== action.payload);
      if (state.currentEntry?._id === action.payload) {
        state.currentEntry = null;
      }
      if (state.latestEntry?._id === action.payload) {
        state.latestEntry = state.entries[0] || null;
      }
      state.loading = false;
      state.error = null;
    },
    setError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setEntries,
  setCurrentEntry,
  setLatestEntry,
  setStats,
  addEntry,
  updateEntry,
  removeEntry,
  setError,
  clearError,
} = wellnessSlice.actions;

export default wellnessSlice.reducer;

import { createApi } from '@reduxjs/toolkit/query/react';
import apiClient from '../services/apiClient';

const axiosBaseQuery =
  () =>
  async ({ url, method = 'GET', body, params }, { getState }) => {
    try {
      const token = getState().auth.token;
      const result = await apiClient({
        url,
        method,
        data: body,
        params,
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });

      return { data: result.data };
    } catch (axiosError) {
      return {
        error: {
          status: axiosError.response?.status,
          data: axiosError.response?.data || { message: axiosError.message },
        },
      };
    }
  };

const unwrapData = (response) => response.data;

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Auth', 'Wellness'],
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (userData) => ({
        url: '/auth/register',
        method: 'POST',
        body: userData,
      }),
      transformResponse: unwrapData,
      invalidatesTags: ['Auth'],
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      transformResponse: unwrapData,
      invalidatesTags: ['Auth'],
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
    }),
    getProfile: builder.query({
      query: () => '/auth/profile',
      transformResponse: unwrapData,
      providesTags: ['Auth'],
    }),
    createWellnessEntry: builder.mutation({
      query: (entryData) => ({
        url: '/wellness',
        method: 'POST',
        body: entryData,
      }),
      transformResponse: unwrapData,
      invalidatesTags: ['Wellness'],
    }),
    getWellnessEntries: builder.query({
      query: (params) => ({
        url: '/wellness',
        params,
      }),
      transformResponse: unwrapData,
      providesTags: ['Wellness'],
    }),
    getRecentEntries: builder.query({
      query: (days = 7) => ({
        url: '/wellness/recent',
        params: { days },
      }),
      transformResponse: unwrapData,
      providesTags: ['Wellness'],
    }),
    getLatestEntry: builder.query({
      query: () => '/wellness/latest',
      transformResponse: unwrapData,
      providesTags: ['Wellness'],
    }),
    getWellnessStats: builder.query({
      query: (days = 7) => ({
        url: '/wellness/stats',
        params: { days },
      }),
      transformResponse: unwrapData,
      providesTags: ['Wellness'],
    }),
    getWellnessScores: builder.query({
      query: (days = 30) => ({
        url: '/wellness/scores',
        params: { days },
      }),
      transformResponse: unwrapData,
      providesTags: ['Wellness'],
    }),
    getWellnessEntry: builder.query({
      query: (id) => `/wellness/${id}`,
      transformResponse: unwrapData,
      providesTags: (result, error, id) => [{ type: 'Wellness', id }],
    }),
    updateWellnessEntry: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/wellness/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: unwrapData,
      invalidatesTags: (result, error, { id }) => [
        'Wellness',
        { type: 'Wellness', id },
      ],
    }),
    deleteWellnessEntry: builder.mutation({
      query: (id) => ({
        url: `/wellness/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Wellness'],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetProfileQuery,
  useCreateWellnessEntryMutation,
  useGetWellnessEntriesQuery,
  useGetRecentEntriesQuery,
  useGetLatestEntryQuery,
  useGetWellnessStatsQuery,
  useGetWellnessScoresQuery,
  useGetWellnessEntryQuery,
  useUpdateWellnessEntryMutation,
  useDeleteWellnessEntryMutation,
} = apiSlice;

import React from 'react';
import Navbar from '../components/common/Navbar';
import WellnessCheckinForm from '../components/forms/WellnessCheckinForm';
import RecentEntries from '../components/wellness/RecentEntries';
import { useDeleteWellnessEntryMutation, useGetRecentEntriesQuery } from '../redux/apiSlice';

const DailyCheckinPage = () => {
  const { data: entries = [], isLoading } = useGetRecentEntriesQuery(7);
  const [deleteEntry, { isLoading: isDeleting }] = useDeleteWellnessEntryMutation();

  const handleDelete = async (entryId) => {
    await deleteEntry(entryId).unwrap();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">Daily signal capture</p>
          <h1 className="text-3xl font-bold text-gray-950 dark:text-white">Daily Check-In</h1>
          <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-400">
            One honest entry a day is enough to build useful mood, stress, sleep, and study trends.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
          <WellnessCheckinForm />
          <RecentEntries entries={entries} isLoading={isLoading} onDelete={handleDelete} isDeleting={isDeleting} />
        </div>
      </main>
    </div>
  );
};

export default DailyCheckinPage;

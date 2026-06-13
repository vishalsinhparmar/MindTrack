import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AlertCircle } from 'lucide-react';
import { useGetRecentEntriesQuery, useGetWellnessScoresQuery, useGetWellnessStatsQuery } from '../redux/apiSlice';
import Navbar from '../components/common/Navbar';
import OverallWellnessPanel from '../components/dashboard/OverallWellnessPanel';
import RecommendationsPanel from '../components/dashboard/RecommendationsPanel';
import TrendChart from '../components/dashboard/TrendChart';
import WellnessScoreCard from '../components/dashboard/WellnessScoreCard';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Loader from '../components/ui/Loader';

const formatChartDate = (date) =>
  new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

const DashboardPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [days, setDays] = useState(7);

  const {
    data: entries = [],
    isLoading: entriesLoading,
    isError: entriesError,
  } = useGetRecentEntriesQuery(days);
  const {
    data: stats = {},
    isLoading: statsLoading,
    isError: statsError,
  } = useGetWellnessStatsQuery(days);
  const {
    data: scoreData,
    isLoading: scoresLoading,
    isError: scoresError,
  } = useGetWellnessScoresQuery(days);

  const chartData = useMemo(
    () =>
      [...entries].reverse().map((entry) => ({
        date: formatChartDate(entry.createdAt),
        mood: entry.mood,
        stress: entry.stressLevel,
        sleep: entry.sleepHours,
        study: entry.studyHours,
      })),
    [entries]
  );

  const latestEntry = entries[0];
  const isLoading = entriesLoading || statsLoading || scoresLoading;
  const hasError = entriesError || statsError || scoresError;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
              Professional wellness analytics
            </p>
            <h1 className="text-3xl font-bold text-gray-950 dark:text-white">Welcome back, {user?.name || 'student'}</h1>
            <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-400">
              This AI is not just storing journals. It analyzes student behavior and turns mood, stress, sleep, study, and journal patterns into actionable wellness insights.
            </p>
          </div>

          <div className="flex rounded-lg border border-gray-200 bg-white p-1 dark:border-gray-700 dark:bg-gray-800">
            {[7, 30].map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setDays(day)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  days === day
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {day} days
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <Loader size="lg" />
          </div>
        ) : hasError ? (
          <Card className="border border-red-200 bg-red-50 shadow-sm dark:border-red-900 dark:bg-red-900/20">
            <div className="flex items-center gap-3 text-red-700 dark:text-red-300">
              <AlertCircle className="h-5 w-5" />
              <p>Unable to load dashboard data. Please try again.</p>
            </div>
          </Card>
        ) : (
          <>
            <div className="mb-8">
              <OverallWellnessPanel scoreData={scoreData} />
            </div>

            {!latestEntry ? (
              <Card className="mb-8 border border-dashed border-gray-300 text-center shadow-sm dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-950 dark:text-white">Start with today</h2>
                <p className="mx-auto mt-2 max-w-xl text-gray-600 dark:text-gray-400">
                  Your AI wellness engine becomes meaningful after it can study your daily behavior patterns.
                </p>
                <Link to="/checkin" className="mt-6 inline-flex">
                  <Button>Complete Check-In</Button>
                </Link>
              </Card>
            ) : (
              <>
                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {scoreData?.breakdown?.map((item) => (
                    <WellnessScoreCard key={item.key} item={item} />
                  ))}
                </div>

                <div className="mb-8">
                  <RecommendationsPanel insights={scoreData?.insights} recommendations={scoreData?.recommendations} />
                </div>

                <Card className="mb-8 border border-gray-200 shadow-sm dark:border-gray-800">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Latest journal context</p>
                      <p className="mt-2 max-w-4xl leading-7 text-gray-800 dark:text-gray-200">{latestEntry.journal}</p>
                      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        Current averages: mood {stats.averageMood || 0}/10, stress {stats.averageStress || 0}/10, sleep {stats.averageSleep || 0}h, study {stats.averageStudy || 0}h.
                      </p>
                    </div>
                    <Link to="/checkin">
                      <Button size="sm">Add Today</Button>
                    </Link>
                  </div>
                </Card>
              </>
            )}

            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-950 dark:text-white">Wellness Trends</h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Use the trend charts to understand what is moving your score.</p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <TrendChart
                title="Mood Trend"
                data={chartData}
                series={[{ dataKey: 'mood', name: 'Mood', color: '#10b981' }]}
              />
              <TrendChart
                title="Stress Trend"
                data={chartData}
                series={[{ dataKey: 'stress', name: 'Stress', color: '#f43f5e' }]}
              />
              <TrendChart
                title="Sleep Trend"
                data={chartData}
                type="bar"
                series={[{ dataKey: 'sleep', name: 'Sleep Hours', color: '#0ea5e9' }]}
              />
              <TrendChart
                title="Study Trend"
                data={chartData}
                type="bar"
                series={[{ dataKey: 'study', name: 'Study Hours', color: '#f59e0b' }]}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;

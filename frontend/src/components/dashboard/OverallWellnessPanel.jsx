import React from 'react';
import { Sparkles } from 'lucide-react';
import Card from '../ui/Card';
import ScoreProgress from './ScoreProgress';

const OverallWellnessPanel = ({ scoreData }) => {
  const score = scoreData?.overallScore || 0;

  return (
    <Card className="border border-gray-200 shadow-sm dark:border-gray-800">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="mb-3 flex items-center gap-2 text-primary-700 dark:text-primary-300">
            <Sparkles className="h-5 w-5" />
            <p className="text-sm font-semibold uppercase tracking-wide">AI Wellness Scoring Engine</p>
          </div>
          <h2 className="text-2xl font-bold text-gray-950 dark:text-white">Overall Wellness Score</h2>
          <p className="mt-2 max-w-3xl text-gray-600 dark:text-gray-400">
            A behavioral evaluation that converts check-ins and journal signals into score breakdowns, explainable insights, and improvement recommendations.
          </p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-5xl font-bold text-gray-950 dark:text-white">{score}</p>
          <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
            /100 - {scoreData?.level || 'No data'}
          </p>
          <p className="mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
            {scoreData?.ai?.enabled ? `AI: ${scoreData.ai.provider} (${scoreData.ai.model})` : 'AI fallback scoring active'}
          </p>
        </div>
      </div>

      <ScoreProgress score={score} className="h-4" />

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Entries analyzed</p>
          <p className="text-lg font-semibold text-gray-950 dark:text-white">{scoreData?.dataWindow?.totalEntries || 0}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Avg mood</p>
          <p className="text-lg font-semibold text-gray-950 dark:text-white">{scoreData?.dataWindow?.averageMood || 0}/10</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Avg stress</p>
          <p className="text-lg font-semibold text-gray-950 dark:text-white">{scoreData?.dataWindow?.averageStress || 0}/10</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Avg sleep</p>
          <p className="text-lg font-semibold text-gray-950 dark:text-white">{scoreData?.dataWindow?.averageSleep || 0}h</p>
        </div>
      </div>
    </Card>
  );
};

export default OverallWellnessPanel;

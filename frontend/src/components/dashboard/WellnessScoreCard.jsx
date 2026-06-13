import React from 'react';
import { Activity, Brain, GraduationCap, HeartPulse, Moon, ShieldCheck } from 'lucide-react';
import Card from '../ui/Card';
import ScoreProgress from './ScoreProgress';

const icons = {
  moodStability: Brain,
  stressManagement: ShieldCheck,
  sleepHealth: Moon,
  studyBalance: GraduationCap,
  burnoutRisk: HeartPulse,
  emotionalResilience: Activity,
};

const WellnessScoreCard = ({ item }) => {
  const Icon = icons[item.key] || Activity;

  return (
    <Card className="border border-gray-200 shadow-sm dark:border-gray-800">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary-50 p-2 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-950 dark:text-white">{item.label}</h3>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">AI score</p>
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-950 dark:text-white">{item.score}</p>
      </div>

      <ScoreProgress score={item.score} />

      <div className="mt-4 space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Insight</p>
          <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-300">{item.insight}</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-900/60">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Recommendation</p>
          <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-300">{item.recommendation}</p>
        </div>
      </div>
    </Card>
  );
};

export default WellnessScoreCard;

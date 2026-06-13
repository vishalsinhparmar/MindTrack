import React from 'react';
import { cn } from '../../utils/cn';

const getBarTone = (score) => {
  if (score >= 80) return 'from-emerald-500 to-green-400';
  if (score >= 65) return 'from-sky-500 to-cyan-400';
  if (score >= 45) return 'from-amber-500 to-orange-400';
  return 'from-rose-500 to-red-500';
};

const ScoreProgress = ({ score, className }) => {
  const safeScore = Math.min(Math.max(Number(score) || 0, 0), 100);

  return (
    <div className={cn('h-3 w-full rounded-full bg-gray-200 shadow-inner dark:bg-gray-700', className)}>
      <div
        className={`h-full rounded-full bg-gradient-to-r ${getBarTone(safeScore)}`}
        style={{ width: `${safeScore}%` }}
      />
    </div>
  );
};

export default ScoreProgress;

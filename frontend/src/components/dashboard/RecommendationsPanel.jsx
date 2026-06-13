import React from 'react';
import { CheckCircle2, Lightbulb } from 'lucide-react';
import Card from '../ui/Card';

const RecommendationsPanel = ({ insights = [], recommendations = [] }) => {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <h2 className="text-lg font-semibold text-gray-950 dark:text-white">AI Insights</h2>
        </div>
        <div className="space-y-3">
          {insights.slice(0, 6).map((insight) => (
            <p key={insight} className="rounded-lg bg-gray-50 p-3 text-sm leading-6 text-gray-700 dark:bg-gray-900/60 dark:text-gray-300">
              {insight}
            </p>
          ))}
        </div>
      </Card>

      <Card className="border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <h2 className="text-lg font-semibold text-gray-950 dark:text-white">Personalized Recommendations</h2>
        </div>
        <div className="space-y-3">
          {recommendations.map((recommendation) => (
            <p key={recommendation} className="rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-200">
              {recommendation}
            </p>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default RecommendationsPanel;

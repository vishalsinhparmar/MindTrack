import React from 'react';
import { Calendar, Trash2 } from 'lucide-react';
import Card from '../ui/Card';
import Loader from '../ui/Loader';

const RecentEntries = ({ entries = [], isLoading, onDelete, isDeleting }) => {
  return (
    <Card className="shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-primary-600" />
        <h2 className="text-lg font-semibold text-gray-950 dark:text-white">Recent Check-Ins</h2>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-10">
          <Loader size="md" />
        </div>
      ) : entries.length > 0 ? (
        <div className="space-y-4">
          {entries.map((entry) => (
            <article key={entry._id} className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900/50">
              <div className="mb-3 flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {new Date(entry.createdAt).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(entry._id)}
                    disabled={isDeleting}
                    aria-label="Delete entry"
                    title="Delete entry"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
                <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">Mood {entry.mood}/10</span>
                <span className="rounded bg-rose-100 px-2 py-1 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200">Stress {entry.stressLevel}/10</span>
                <span className="rounded bg-sky-100 px-2 py-1 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200">Sleep {entry.sleepHours}h</span>
                <span className="rounded bg-amber-100 px-2 py-1 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">Study {entry.studyHours}h</span>
              </div>
              <p className="line-clamp-3 text-sm leading-6 text-gray-700 dark:text-gray-300">{entry.journal}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">No check-ins yet</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Submit your first entry to start building a wellness history.</p>
        </div>
      )}
    </Card>
  );
};

export default RecentEntries;

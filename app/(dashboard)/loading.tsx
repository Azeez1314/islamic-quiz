import { Star } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-midnight-50 dark:bg-midnight-950">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center animate-pulse">
          <Star className="w-7 h-7 text-white" />
        </div>
        <p className="text-midnight-500 dark:text-midnight-400">Loading…</p>
      </div>
    </div>
  );
}

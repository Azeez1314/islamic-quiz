'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@hexclave/next';
import { Trophy, Medal, Crown, Flame, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockLeaderboard = [
  { rank: 1, name: 'Abdullah', xp: 12450, streak: 45, level: 15 },
  { rank: 2, name: 'Fatima', xp: 11200, streak: 32, level: 14 },
  { rank: 3, name: 'Omar', xp: 9800, streak: 28, level: 12 },
  { rank: 4, name: 'Aisha', xp: 8500, streak: 21, level: 11 },
  { rank: 5, name: 'Yusuf', xp: 7200, streak: 15, level: 10 },
  { rank: 6, name: 'Maryam', xp: 6800, streak: 12, level: 9 },
  { rank: 7, name: 'Ibrahim', xp: 5400, streak: 8, level: 8 },
  { rank: 8, name: 'Khadijah', xp: 4200, streak: 5, level: 7 },
  { rank: 9, name: 'Ahmed', xp: 3100, streak: 3, level: 5 },
  { rank: 10, name: 'Zaynab', xp: 2500, streak: 2, level: 4 },
];

type TimeRange = 'weekly' | 'monthly' | 'allTime';

export default function LeaderboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('weekly');
  const user = useUser();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-gold-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-midnight-500 font-semibold">{rank}</span>;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-gold-100 to-gold-50 dark:from-gold-900/30 dark:to-gold-900/10 border-gold-300 dark:border-gold-700';
      case 2:
        return 'bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800/50 dark:to-gray-800/20 border-gray-300 dark:border-gray-600';
      case 3:
        return 'bg-gradient-to-r from-amber-100 to-amber-50 dark:from-amber-900/30 dark:to-amber-900/10 border-amber-300 dark:border-amber-700';
      default:
        return 'bg-white dark:bg-midnight-900 border-midnight-100 dark:border-midnight-800';
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 mb-4">
          <Trophy className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-display font-bold text-midnight-900 dark:text-white mb-2">
          Leaderboard
        </h1>
        <p className="text-midnight-600 dark:text-midnight-400">
          See how you stack up against other learners
        </p>
      </motion.div>

      {/* Time Range Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center gap-2 mb-8"
      >
        {[
          { id: 'weekly', label: 'This Week' },
          { id: 'monthly', label: 'This Month' },
          { id: 'allTime', label: 'All Time' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setTimeRange(tab.id as TimeRange)}
            className={cn(
              'px-4 py-2 rounded-lg font-medium transition-all',
              timeRange === tab.id
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                : 'text-midnight-600 dark:text-midnight-400 hover:bg-midnight-100 dark:hover:bg-midnight-800'
            )}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Leaderboard List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        {mockLeaderboard.map((player, index) => (
          <motion.div
            key={player.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className={cn(
              'flex items-center gap-4 p-4 rounded-xl border transition-all',
              getRankStyle(player.rank),
              player.rank <= 3 && 'shadow-md'
            )}
          >
            {/* Rank */}
            <div className="w-10 flex justify-center">
              {getRankIcon(player.rank)}
            </div>

            {/* Avatar */}
            <div className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white',
              player.rank === 1 ? 'bg-gradient-to-br from-gold-400 to-gold-600' :
              player.rank === 2 ? 'bg-gradient-to-br from-gray-400 to-gray-500' :
              player.rank === 3 ? 'bg-gradient-to-br from-amber-500 to-amber-600' :
              'bg-gradient-to-br from-primary-400 to-primary-600'
            )}>
              {player.name[0]}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-midnight-900 dark:text-white truncate">
                {player.name}
              </p>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-midnight-500">Level {player.level}</span>
                <span className="flex items-center gap-1 text-orange-500">
                  <Flame className="w-4 h-4" />
                  {player.streak}
                </span>
              </div>
            </div>

            {/* XP */}
            <div className="text-right">
              <p className="font-bold text-primary-600 dark:text-primary-400">
                {player.xp.toLocaleString()}
              </p>
              <p className="text-sm text-midnight-500">XP</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Your Position */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 flex justify-center">
            <TrendingUp className="w-6 h-6 text-primary-500" />
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-lg font-bold text-white">
            {user?.displayName?.[0] || '?'}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-midnight-900 dark:text-white">
              You
            </p>
            <p className="text-sm text-midnight-500">Keep learning to climb the ranks!</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-primary-600 dark:text-primary-400">#42</p>
            <p className="text-sm text-midnight-500">Your Rank</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

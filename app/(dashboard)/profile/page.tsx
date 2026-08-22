'use client';

import { motion } from 'framer-motion';
import { useUser } from '@hexclave/next';
import { 
  User, 
  Flame, 
  Zap, 
  Target, 
  Trophy,
  Calendar,
  TrendingUp,
  Award
} from 'lucide-react';

const mockStats = {
  level: 3,
  xp: 450,
  xpToNextLevel: 750,
  currentStreak: 5,
  longestStreak: 12,
  totalQuestions: 87,
  correctAnswers: 64,
  accuracy: 74,
  categoryProgress: [
    { name: 'Quran', level: 4, progress: 65, color: 'from-emerald-500 to-teal-600' },
    { name: 'Hadith', level: 2, progress: 30, color: 'from-amber-500 to-orange-600' },
    { name: 'Seerah', level: 3, progress: 45, color: 'from-blue-500 to-indigo-600' },
    { name: 'Fiqh', level: 2, progress: 20, color: 'from-purple-500 to-violet-600' },
    { name: 'Aqeedah', level: 1, progress: 10, color: 'from-rose-500 to-pink-600' },
    { name: 'History', level: 1, progress: 5, color: 'from-cyan-500 to-sky-600' },
    { name: 'Arabic', level: 2, progress: 40, color: 'from-slate-500 to-gray-600' },
  ],
  recentAchievements: [
    { name: 'First Steps', description: 'Complete your first quiz', icon: '🎯', earned: true },
    { name: 'Quick Learner', description: 'Answer 10 questions correctly', icon: '⚡', earned: true },
    { name: 'On Fire', description: '5 day streak', icon: '🔥', earned: true },
    { name: 'Quran Scholar', description: 'Reach level 5 in Quran', icon: '📖', earned: false },
  ],
};

export default function ProfilePage() {
  const user = useUser();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white mb-8"
      >
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
            {user?.displayName?.[0] || user?.primaryEmail?.[0] || '?'}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-display font-bold mb-1">
              {user?.displayName || 'Learner'}
            </h1>
            <p className="text-primary-200 mb-3">{user?.primaryEmail}</p>
            
            {/* Level progress */}
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-white/20 rounded-lg text-sm font-semibold">
                Level {mockStats.level}
              </span>
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gold-400 rounded-full"
                  style={{ width: `${(mockStats.xp / mockStats.xpToNextLevel) * 100}%` }}
                />
              </div>
              <span className="text-sm text-primary-200">
                {mockStats.xp} / {mockStats.xpToNextLevel} XP
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="text-sm text-midnight-500">Current Streak</span>
          </div>
          <p className="text-2xl font-bold text-midnight-900 dark:text-white">
            {mockStats.currentStreak} days
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5 text-gold-500" />
            <span className="text-sm text-midnight-500">Longest Streak</span>
          </div>
          <p className="text-2xl font-bold text-midnight-900 dark:text-white">
            {mockStats.longestStreak} days
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-midnight-500">Questions</span>
          </div>
          <p className="text-2xl font-bold text-midnight-900 dark:text-white">
            {mockStats.totalQuestions}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-sm text-midnight-500">Accuracy</span>
          </div>
          <p className="text-2xl font-bold text-midnight-900 dark:text-white">
            {mockStats.accuracy}%
          </p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Category Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800"
        >
          <h2 className="text-lg font-semibold text-midnight-900 dark:text-white mb-4">
            Category Progress
          </h2>
          <div className="space-y-4">
            {mockStats.categoryProgress.map((category) => (
              <div key={category.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-midnight-700 dark:text-midnight-200">{category.name}</span>
                  <span className="text-midnight-500">Level {category.level}</span>
                </div>
                <div className="h-2 bg-midnight-100 dark:bg-midnight-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-500`}
                    style={{ width: `${category.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800"
        >
          <h2 className="text-lg font-semibold text-midnight-900 dark:text-white mb-4">
            Achievements
          </h2>
          <div className="space-y-3">
            {mockStats.recentAchievements.map((achievement) => (
              <div
                key={achievement.name}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  achievement.earned
                    ? 'bg-primary-50 dark:bg-primary-900/20'
                    : 'bg-midnight-50 dark:bg-midnight-800 opacity-50'
                }`}
              >
                <span className="text-2xl">{achievement.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-midnight-900 dark:text-white">
                    {achievement.name}
                  </p>
                  <p className="text-sm text-midnight-500">{achievement.description}</p>
                </div>
                {achievement.earned && (
                  <Award className="w-5 h-5 text-primary-500" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

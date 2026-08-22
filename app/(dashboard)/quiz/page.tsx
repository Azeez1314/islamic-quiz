'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  BookOpen, 
  ScrollText, 
  Landmark, 
  Scale, 
  Heart,
  Clock,
  Languages,
  ChevronRight,
  Flame,
  Target,
  Zap
} from 'lucide-react';

const categories = [
  {
    id: 'quran',
    name: 'Quran',
    description: 'Surahs, ayahs, meanings & tafsir',
    icon: BookOpen,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'hadith',
    name: 'Hadith',
    description: "Prophet's sayings & narrations",
    icon: ScrollText,
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'seerah',
    name: 'Seerah',
    description: 'Life of the Prophet ﷺ',
    icon: Landmark,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'fiqh',
    name: 'Fiqh',
    description: 'Islamic jurisprudence & rulings',
    icon: Scale,
    color: 'from-purple-500 to-violet-600',
  },
  {
    id: 'aqeedah',
    name: 'Aqeedah',
    description: 'Islamic beliefs & creed',
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 'islamic_history',
    name: 'Islamic History',
    description: 'Caliphates, scholars & events',
    icon: Clock,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    id: 'arabic',
    name: 'Arabic',
    description: 'Quranic vocabulary & terms',
    icon: Languages,
    color: 'from-slate-500 to-gray-600',
  },
];

export default function QuizPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-display font-bold text-midnight-900 dark:text-white mb-2">
          Choose a Category
        </h1>
        <p className="text-midnight-600 dark:text-midnight-400">
          Select a topic to begin your quiz. Questions will adapt to your level.
        </p>
      </motion.div>

      {/* Quick stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-10"
      >
        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="text-2xl font-bold text-midnight-900 dark:text-white">0</span>
          </div>
          <span className="text-sm text-midnight-500 dark:text-midnight-400">Day Streak</span>
        </div>
        
        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Target className="w-5 h-5 text-primary-500" />
            <span className="text-2xl font-bold text-midnight-900 dark:text-white">0</span>
          </div>
          <span className="text-sm text-midnight-500 dark:text-midnight-400">Questions</span>
        </div>
        
        <div className="p-4 rounded-xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Zap className="w-5 h-5 text-gold-500" />
            <span className="text-2xl font-bold text-midnight-900 dark:text-white">0</span>
          </div>
          <span className="text-sm text-midnight-500 dark:text-midnight-400">Total XP</span>
        </div>
      </motion.div>

      {/* Category grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Link
              href={`/quiz/${category.id}`}
              className="group block p-6 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 hover:border-primary-300 dark:hover:border-primary-700 transition-all card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <ChevronRight className="w-5 h-5 text-midnight-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
              </div>
              
              <h3 className="text-lg font-semibold text-midnight-900 dark:text-white mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-midnight-500 dark:text-midnight-400">
                {category.description}
              </p>

              {/* Progress bar placeholder */}
              <div className="mt-4 h-2 bg-midnight-100 dark:bg-midnight-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${category.color}`}
                  style={{ width: '0%' }}
                />
              </div>
              <p className="text-xs text-midnight-400 mt-1">Level 1 • 0% mastery</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

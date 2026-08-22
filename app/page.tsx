'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Flame, 
  Timer, 
  Trophy,
  Star,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const categories = [
  { name: 'Quran', icon: '📖', color: 'from-emerald-500 to-teal-600' },
  { name: 'Hadith', icon: '📜', color: 'from-amber-500 to-orange-600' },
  { name: 'Seerah', icon: '🕌', color: 'from-blue-500 to-indigo-600' },
  { name: 'Fiqh', icon: '⚖️', color: 'from-purple-500 to-violet-600' },
  { name: 'Aqeedah', icon: '💎', color: 'from-rose-500 to-pink-600' },
  { name: 'History', icon: '🏛️', color: 'from-cyan-500 to-sky-600' },
];

const features = [
  {
    icon: Sparkles,
    title: 'Adaptive Learning',
    description: 'Questions adjust to your skill level automatically',
  },
  {
    icon: Flame,
    title: 'Daily Streaks',
    description: 'Build consistency and earn bonus rewards',
  },
  {
    icon: Timer,
    title: 'Timed Challenges',
    description: 'Race against the clock for extra points',
  },
  {
    icon: Trophy,
    title: 'Track Progress',
    description: 'Watch your knowledge grow over time',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen islamic-pattern">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-midnight-900/80 backdrop-blur-md border-b border-midnight-100 dark:border-midnight-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold gradient-text">
                Noor Quiz
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-midnight-600 dark:text-midnight-300 hover:text-primary-600 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-lg font-medium hover:from-primary-700 hover:to-primary-600 transition-all shadow-lg shadow-primary-500/25"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-midnight-900 dark:text-white mb-6">
              Illuminate Your
              <span className="block gradient-text">Islamic Knowledge</span>
            </h1>
            
            <p className="text-xl text-midnight-600 dark:text-midnight-300 max-w-2xl mx-auto mb-10">
              Embark on a journey of learning with adaptive quizzes that grow with you. 
              From Quran to Fiqh, master Islamic studies one question at a time.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-primary-600 transition-all shadow-xl shadow-primary-500/30 flex items-center gap-2"
              >
                Start Learning
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="#features"
                className="px-8 py-4 bg-white dark:bg-midnight-800 text-midnight-700 dark:text-midnight-200 rounded-xl font-semibold text-lg border border-midnight-200 dark:border-midnight-700 hover:border-primary-300 dark:hover:border-primary-700 transition-all"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* Categories Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className={`
                  relative overflow-hidden rounded-2xl p-6 text-center
                  bg-gradient-to-br ${category.color}
                  text-white shadow-lg card-hover cursor-pointer
                `}
              >
                <span className="text-4xl mb-2 block">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
                <div className="absolute inset-0 bg-white/0 hover:bg-white/10 transition-colors" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-midnight-900 dark:text-white mb-4">
              Learn Smarter, Not Harder
            </h2>
            <p className="text-lg text-midnight-600 dark:text-midnight-300 max-w-2xl mx-auto">
              Our intelligent quiz system adapts to your level, keeping you challenged but never overwhelmed.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-midnight-50 dark:bg-midnight-800 border border-midnight-100 dark:border-midnight-700"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg text-midnight-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-midnight-600 dark:text-midnight-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quran Quote Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-midnight-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <BookOpen className="w-12 h-12 text-primary-300 mx-auto mb-6" />
            
            <p className="font-arabic text-3xl text-white mb-4 leading-relaxed">
              ﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾
            </p>
            
            <p className="text-xl text-primary-200 mb-2">
              "And say: My Lord, increase me in knowledge."
            </p>
            
            <p className="text-primary-400">
              — Surah Ta-Ha, 20:114
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-50 dark:bg-midnight-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl font-bold text-midnight-900 dark:text-white mb-6">
              Ready to Begin Your Journey?
            </h2>
            
            <p className="text-lg text-midnight-600 dark:text-midnight-300 mb-8">
              Join thousands of learners deepening their understanding of Islam every day.
            </p>

            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-primary-600 transition-all shadow-xl shadow-primary-500/30"
            >
              Create Free Account
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white dark:bg-midnight-900 border-t border-midnight-100 dark:border-midnight-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold gradient-text">
                Noor Quiz
              </span>
            </div>
            
            <p className="text-midnight-500 dark:text-midnight-400 text-sm">
              © 2024 Noor Quiz. Made with ❤️ for the Ummah.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

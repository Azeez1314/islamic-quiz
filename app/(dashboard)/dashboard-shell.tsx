'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@hexclave/next';
import { 
  Star, 
  Home, 
  BookOpen, 
  User, 
  Trophy,
  Flame,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/quiz', label: 'Quiz', icon: BookOpen },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const user = useUser();

  return (
    <div className="min-h-screen bg-midnight-50 dark:bg-midnight-950">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-midnight-900/95 backdrop-blur-md border-b border-midnight-100 dark:border-midnight-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/quiz" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-xl font-bold gradient-text hidden sm:block">
                Noor Quiz
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
                      isActive
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                        : 'text-midnight-600 dark:text-midnight-300 hover:bg-midnight-100 dark:hover:bg-midnight-800'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* User section */}
            <div className="flex items-center gap-4">
              {/* Streak indicator */}
              <div className="flex items-center gap-1 px-3 py-1.5 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <Flame className="w-5 h-5 text-orange-500 streak-fire" />
                <span className="font-semibold text-orange-700 dark:text-orange-300">0</span>
              </div>

              {/* User menu */}
              {user && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
                    {user.displayName?.[0] || user.primaryEmail?.[0] || '?'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16 pb-20 md:pb-8">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-midnight-900 border-t border-midnight-100 dark:border-midnight-800 z-50">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all',
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-midnight-500 dark:text-midnight-400'
                )}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

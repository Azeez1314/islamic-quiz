'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Timer, 
  Flame, 
  CheckCircle2, 
  XCircle,
  ChevronRight,
  Zap,
  ArrowLeft,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

// Mock questions - in production, these come from API
const mockQuestions = {
  quran: [
    {
      id: '1',
      questionText: 'How many Surahs are in the Quran?',
      optionA: '114',
      optionB: '120',
      optionC: '110',
      optionD: '100',
      correctAnswer: 'a',
      explanation: 'The Quran contains 114 Surahs (chapters), starting with Al-Fatiha and ending with An-Nas.',
      timeLimitSeconds: 20,
      difficultyScore: 15,
    },
    {
      id: '2',
      questionText: 'What is the first Surah of the Quran?',
      optionA: 'Al-Baqarah',
      optionB: 'Al-Fatiha',
      optionC: 'Al-Ikhlas',
      optionD: 'An-Nas',
      correctAnswer: 'b',
      explanation: 'Al-Fatiha (The Opening) is the first Surah and is recited in every unit of prayer.',
      timeLimitSeconds: 15,
      difficultyScore: 10,
    },
    {
      id: '3',
      questionText: 'Which Surah is known as "The Heart of the Quran"?',
      optionA: 'Al-Fatiha',
      optionB: 'Al-Baqarah',
      optionC: 'Yasin',
      optionD: 'Al-Mulk',
      correctAnswer: 'c',
      explanation: 'Surah Yasin is often referred to as the Heart of the Quran due to its central themes.',
      timeLimitSeconds: 20,
      difficultyScore: 20,
    },
  ],
  hadith: [
    {
      id: '1',
      questionText: 'Which Hadith collection is considered the most authentic?',
      optionA: 'Sahih Muslim',
      optionB: 'Sahih Bukhari',
      optionC: 'Sunan Abu Dawud',
      optionD: 'Jami al-Tirmidhi',
      correctAnswer: 'b',
      explanation: 'Sahih Bukhari is considered the most authentic collection of hadith.',
      timeLimitSeconds: 20,
      difficultyScore: 15,
    },
    {
      id: '2',
      questionText: 'Complete the Hadith: "Actions are judged by ___"',
      optionA: 'their outcomes',
      optionB: 'their intentions',
      optionC: 'their duration',
      optionD: 'their witnesses',
      correctAnswer: 'b',
      explanation: 'This is the famous hadith about intentions (niyyah).',
      timeLimitSeconds: 20,
      difficultyScore: 20,
    },
  ],
  seerah: [
    {
      id: '1',
      questionText: 'In which city was Prophet Muhammad ﷺ born?',
      optionA: 'Madinah',
      optionB: 'Makkah',
      optionC: "Ta'if",
      optionD: 'Jerusalem',
      correctAnswer: 'b',
      explanation: 'Prophet Muhammad ﷺ was born in Makkah in the Year of the Elephant (570 CE).',
      timeLimitSeconds: 15,
      difficultyScore: 10,
    },
    {
      id: '2',
      questionText: "What was the name of the Prophet's ﷺ first wife?",
      optionA: 'Aisha',
      optionB: 'Hafsa',
      optionC: 'Khadijah',
      optionD: 'Fatimah',
      correctAnswer: 'c',
      explanation: 'Khadijah bint Khuwaylid (RA) was the first wife and first to accept Islam.',
      timeLimitSeconds: 15,
      difficultyScore: 15,
    },
  ],
  fiqh: [
    {
      id: '1',
      questionText: 'How many pillars of Islam are there?',
      optionA: 'Three',
      optionB: 'Four',
      optionC: 'Five',
      optionD: 'Six',
      correctAnswer: 'c',
      explanation: 'The five pillars are: Shahada, Salah, Zakat, Sawm, and Hajj.',
      timeLimitSeconds: 15,
      difficultyScore: 10,
    },
    {
      id: '2',
      questionText: 'What percentage of wealth is given as Zakat?',
      optionA: '1.5%',
      optionB: '2.5%',
      optionC: '5%',
      optionD: '10%',
      correctAnswer: 'b',
      explanation: 'Zakat is 2.5% of qualifying wealth held for one lunar year.',
      timeLimitSeconds: 20,
      difficultyScore: 20,
    },
  ],
  aqeedah: [
    {
      id: '1',
      questionText: 'How many pillars of Iman (faith) are there?',
      optionA: 'Five',
      optionB: 'Six',
      optionC: 'Seven',
      optionD: 'Four',
      correctAnswer: 'b',
      explanation: 'The six pillars of Iman include belief in Allah, Angels, Books, Messengers, Day of Judgment, and Qadr.',
      timeLimitSeconds: 20,
      difficultyScore: 15,
    },
  ],
  islamic_history: [
    {
      id: '1',
      questionText: 'Who was the first Caliph after Prophet Muhammad ﷺ?',
      optionA: 'Umar ibn al-Khattab',
      optionB: 'Uthman ibn Affan',
      optionC: 'Abu Bakr al-Siddiq',
      optionD: 'Ali ibn Abi Talib',
      correctAnswer: 'c',
      explanation: 'Abu Bakr al-Siddiq (RA) was the first Caliph, ruling from 632-634 CE.',
      timeLimitSeconds: 20,
      difficultyScore: 15,
    },
  ],
  arabic: [
    {
      id: '1',
      questionText: 'What does "Bismillah" mean?',
      optionA: 'Praise be to Allah',
      optionB: 'In the name of Allah',
      optionC: 'Allah is the Greatest',
      optionD: 'Peace be upon you',
      correctAnswer: 'b',
      explanation: 'Bismillah means "In the name of Allah" and is said before any good action.',
      timeLimitSeconds: 15,
      difficultyScore: 10,
    },
    {
      id: '2',
      questionText: 'What does "Alhamdulillah" mean?',
      optionA: 'Glory be to Allah',
      optionB: 'Allah is the Greatest',
      optionC: 'All praise is due to Allah',
      optionD: 'Allah willing',
      correctAnswer: 'c',
      explanation: 'Alhamdulillah means "All praise is due to Allah" and expresses gratitude.',
      timeLimitSeconds: 15,
      difficultyScore: 10,
    },
  ],
};

type Question = {
  id: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string;
  explanation: string;
  timeLimitSeconds: number;
  difficultyScore: number;
};

type QuizState = 'intro' | 'playing' | 'answered' | 'results';

export default function QuizGamePage() {
  const params = useParams();
  const router = useRouter();
  const categoryId = params.id as string;
  
  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0, xp: 0 });
  const [answerStreak, setAnswerStreak] = useState(0);
  const [showXpGain, setShowXpGain] = useState<number | null>(null);

  const currentQuestion = questions[currentIndex];

  // Load questions
  useEffect(() => {
    const categoryQuestions = mockQuestions[categoryId as keyof typeof mockQuestions] || [];
    setQuestions(categoryQuestions);
  }, [categoryId]);

  // Timer
  useEffect(() => {
    if (quizState !== 'playing' || !currentQuestion) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(null); // Time's up
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState, currentIndex]);

  const startQuiz = () => {
    setQuizState('playing');
    setCurrentIndex(0);
    setScore({ correct: 0, total: 0, xp: 0 });
    setAnswerStreak(0);
    if (questions[0]) {
      setTimeLeft(questions[0].timeLimitSeconds);
    }
  };

  const handleAnswer = useCallback((answer: string | null) => {
    if (quizState !== 'playing' || !currentQuestion) return;

    setSelectedAnswer(answer);
    setQuizState('answered');

    const isCorrect = answer === currentQuestion.correctAnswer;
    const timeSpent = currentQuestion.timeLimitSeconds - timeLeft;
    
    if (isCorrect) {
      // Calculate XP
      const baseXp = 10 + Math.floor(currentQuestion.difficultyScore * 0.5);
      const timeBonus = timeLeft > currentQuestion.timeLimitSeconds * 0.5 ? Math.floor(baseXp * 0.5) : 0;
      const streakBonus = Math.floor(baseXp * Math.min(0.5, answerStreak * 0.05));
      const totalXp = baseXp + timeBonus + streakBonus;

      setShowXpGain(totalXp);
      setTimeout(() => setShowXpGain(null), 1000);

      setScore((prev) => ({
        correct: prev.correct + 1,
        total: prev.total + 1,
        xp: prev.xp + totalXp,
      }));
      setAnswerStreak((prev) => prev + 1);

      // Confetti for streaks
      if (answerStreak >= 2) {
        confetti({
          particleCount: 50 + answerStreak * 10,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22c55e', '#fbbf24', '#3b82f6'],
        });
      }
    } else {
      setScore((prev) => ({ ...prev, total: prev.total + 1 }));
      setAnswerStreak(0);
    }
  }, [quizState, currentQuestion, timeLeft, answerStreak]);

  const nextQuestion = () => {
    if (currentIndex >= questions.length - 1) {
      setQuizState('results');
      // Final confetti
      if (score.correct > questions.length * 0.7) {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.5 },
        });
      }
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setQuizState('playing');
      setTimeLeft(questions[currentIndex + 1].timeLimitSeconds);
    }
  };

  const getCategoryName = (id: string) => {
    const names: Record<string, string> = {
      quran: 'Quran',
      hadith: 'Hadith',
      seerah: 'Seerah',
      fiqh: 'Fiqh',
      aqeedah: 'Aqeedah',
      islamic_history: 'Islamic History',
      arabic: 'Arabic',
    };
    return names[id] || id;
  };

  const getTimerClass = () => {
    if (!currentQuestion) return 'timer-normal';
    const percentage = (timeLeft / currentQuestion.timeLimitSeconds) * 100;
    if (percentage <= 20) return 'timer-critical';
    if (percentage <= 50) return 'timer-warning';
    return 'timer-normal';
  };

  // Intro screen
  if (quizState === 'intro') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <button
            onClick={() => router.push('/quiz')}
            className="inline-flex items-center gap-2 text-midnight-500 hover:text-midnight-700 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to categories
          </button>

          <h1 className="text-4xl font-display font-bold text-midnight-900 dark:text-white mb-4">
            {getCategoryName(categoryId)} Quiz
          </h1>
          
          <p className="text-lg text-midnight-600 dark:text-midnight-400 mb-8">
            {questions.length} questions • Timed • Adaptive difficulty
          </p>

          <div className="p-6 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 mb-8">
            <h3 className="font-semibold text-midnight-900 dark:text-white mb-4">How it works</h3>
            <ul className="text-left space-y-3 text-midnight-600 dark:text-midnight-400">
              <li className="flex items-start gap-3">
                <Timer className="w-5 h-5 text-primary-500 mt-0.5" />
                <span>Each question has a time limit. Answer quickly for bonus XP!</span>
              </li>
              <li className="flex items-start gap-3">
                <Flame className="w-5 h-5 text-orange-500 mt-0.5" />
                <span>Build answer streaks for extra points</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-gold-500 mt-0.5" />
                <span>Questions adapt to your skill level</span>
              </li>
            </ul>
          </div>

          <button
            onClick={startQuiz}
            className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-primary-600 transition-all shadow-lg shadow-primary-500/25"
          >
            Start Quiz
          </button>
        </motion.div>
      </div>
    );
  }

  // Results screen
  if (quizState === 'results') {
    const percentage = Math.round((score.correct / score.total) * 100);
    const grade = percentage >= 90 ? 'Excellent!' : percentage >= 70 ? 'Great job!' : percentage >= 50 ? 'Good effort!' : 'Keep practicing!';

    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h1 className="text-4xl font-display font-bold text-midnight-900 dark:text-white mb-2">
            Quiz Complete!
          </h1>
          <p className="text-xl text-primary-600 dark:text-primary-400 font-semibold mb-8">
            {grade}
          </p>

          <div className="p-8 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 mb-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-midnight-900 dark:text-white">
                  {score.correct}/{score.total}
                </div>
                <div className="text-sm text-midnight-500">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600">
                  {percentage}%
                </div>
                <div className="text-sm text-midnight-500">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold-500">
                  +{score.xp}
                </div>
                <div className="text-sm text-midnight-500">XP Earned</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-4 bg-midnight-100 dark:bg-midnight-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={cn(
                  'h-full rounded-full',
                  percentage >= 70 ? 'bg-gradient-to-r from-primary-500 to-primary-400' :
                  percentage >= 50 ? 'bg-gradient-to-r from-gold-500 to-gold-400' :
                  'bg-gradient-to-r from-red-500 to-red-400'
                )}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={startQuiz}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-600 transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
            <button
              onClick={() => router.push('/quiz')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-midnight-100 dark:bg-midnight-800 text-midnight-700 dark:text-midnight-200 rounded-xl font-semibold hover:bg-midnight-200 dark:hover:bg-midnight-700 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Categories
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Playing/Answered state
  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => router.push('/quiz')}
          className="text-midnight-500 hover:text-midnight-700"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          {/* Streak */}
          {answerStreak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 px-3 py-1.5 bg-orange-100 dark:bg-orange-900/30 rounded-lg"
            >
              <Flame className="w-5 h-5 text-orange-500 streak-fire" />
              <span className="font-semibold text-orange-700 dark:text-orange-300">
                {answerStreak}
              </span>
            </motion.div>
          )}

          {/* Timer */}
          <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-lg bg-midnight-100 dark:bg-midnight-800', getTimerClass())}>
            <Timer className="w-5 h-5" />
            <span className="font-mono font-semibold">{timeLeft}s</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-midnight-500 mb-2">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{score.correct} correct</span>
        </div>
        <div className="h-2 bg-midnight-100 dark:bg-midnight-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* XP Gain Animation */}
      <AnimatePresence>
        {showXpGain && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -30 }}
            exit={{ opacity: 0 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50"
          >
            <span className="text-2xl font-bold text-gold-500">+{showXpGain} XP</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question Card */}
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="p-6 rounded-2xl bg-white dark:bg-midnight-900 border border-midnight-100 dark:border-midnight-800 mb-6"
      >
        <h2 className="text-xl font-semibold text-midnight-900 dark:text-white mb-6">
          {currentQuestion.questionText}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {['a', 'b', 'c', 'd'].map((option) => {
            const optionText = currentQuestion[`option${option.toUpperCase()}` as keyof Question] as string;
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQuestion.correctAnswer;
            const showResult = quizState === 'answered';

            return (
              <button
                key={option}
                onClick={() => quizState === 'playing' && handleAnswer(option)}
                disabled={quizState === 'answered'}
                className={cn(
                  'w-full p-4 rounded-xl border-2 text-left transition-all answer-option',
                  'flex items-center gap-4',
                  showResult && isCorrect && 'answer-correct',
                  showResult && isSelected && !isCorrect && 'answer-incorrect',
                  !showResult && isSelected && 'answer-selected',
                  !showResult && !isSelected && 'border-midnight-200 dark:border-midnight-700',
                  quizState === 'answered' && 'disabled cursor-default'
                )}
              >
                <span className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
                  'bg-midnight-100 dark:bg-midnight-800 text-midnight-600 dark:text-midnight-300',
                  showResult && isCorrect && 'bg-green-500 text-white',
                  showResult && isSelected && !isCorrect && 'bg-red-500 text-white'
                )}>
                  {option.toUpperCase()}
                </span>
                <span className="flex-1">{optionText}</span>
                {showResult && isCorrect && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-500" />}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Explanation */}
      <AnimatePresence>
        {quizState === 'answered' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 mb-6"
          >
            <p className="text-midnight-700 dark:text-midnight-200">
              {currentQuestion.explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next button */}
      {quizState === 'answered' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center"
        >
          <button
            onClick={nextQuestion}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold hover:from-primary-700 hover:to-primary-600 transition-all"
          >
            {currentIndex >= questions.length - 1 ? 'See Results' : 'Next Question'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </div>
  );
}

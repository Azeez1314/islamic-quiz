import { pgTable, text, integer, timestamp, boolean, pgEnum, real, uuid, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const difficultyEnum = pgEnum('difficulty', ['beginner', 'intermediate', 'advanced', 'expert']);
export const categoryEnum = pgEnum('category', [
  'quran',
  'hadith', 
  'seerah',
  'fiqh',
  'aqeedah',
  'islamic_history',
  'arabic'
]);

// Users table - synced with Stack Auth
export const users = pgTable('users', {
  id: text('id').primaryKey(), // Stack Auth user ID
  email: text('email').notNull().unique(),
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  
  // Gamification
  xp: integer('xp').default(0).notNull(),
  level: integer('level').default(1).notNull(),
  currentStreak: integer('current_streak').default(0).notNull(),
  longestStreak: integer('longest_streak').default(0).notNull(),
  lastActiveDate: timestamp('last_active_date'),
  
  // Skill ratings per category (Elo-style, starts at 1000)
  quranRating: integer('quran_rating').default(1000).notNull(),
  hadithRating: integer('hadith_rating').default(1000).notNull(),
  seerahRating: integer('seerah_rating').default(1000).notNull(),
  fiqhRating: integer('fiqh_rating').default(1000).notNull(),
  aqeedahRating: integer('aqeedah_rating').default(1000).notNull(),
  islamicHistoryRating: integer('islamic_history_rating').default(1000).notNull(),
  arabicRating: integer('arabic_rating').default(1000).notNull(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Questions table
export const questions = pgTable('questions', {
  id: uuid('id').defaultRandom().primaryKey(),
  category: categoryEnum('category').notNull(),
  difficulty: difficultyEnum('difficulty').notNull(),
  difficultyScore: integer('difficulty_score').notNull(), // 1-100 for fine-grained matching
  
  questionText: text('question_text').notNull(),
  questionType: text('question_type').default('multiple_choice').notNull(), // multiple_choice, fill_blank, ordering
  
  // For multiple choice
  optionA: text('option_a'),
  optionB: text('option_b'),
  optionC: text('option_c'),
  optionD: text('option_d'),
  correctAnswer: text('correct_answer').notNull(), // 'a', 'b', 'c', 'd' or actual text for fill_blank
  
  explanation: text('explanation'), // Shown after answering
  reference: text('reference'), // Quran/Hadith reference if applicable
  
  timeLimitSeconds: integer('time_limit_seconds').default(30).notNull(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Quiz attempts - tracks each quiz session
export const quizAttempts = pgTable('quiz_attempts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').references(() => users.id).notNull(),
  category: categoryEnum('category').notNull(),
  
  totalQuestions: integer('total_questions').notNull(),
  correctAnswers: integer('correct_answers').default(0).notNull(),
  totalTimeSeconds: integer('total_time_seconds').default(0).notNull(),
  
  xpEarned: integer('xp_earned').default(0).notNull(),
  streakBonus: integer('streak_bonus').default(0).notNull(),
  timeBonus: integer('time_bonus').default(0).notNull(),
  
  completed: boolean('completed').default(false).notNull(),
  
  startedAt: timestamp('started_at').defaultNow().notNull(),
  completedAt: timestamp('completed_at'),
});

// Individual question responses within an attempt
export const questionResponses = pgTable('question_responses', {
  id: uuid('id').defaultRandom().primaryKey(),
  attemptId: uuid('attempt_id').references(() => quizAttempts.id).notNull(),
  questionId: uuid('question_id').references(() => questions.id).notNull(),
  userId: text('user_id').references(() => users.id).notNull(),
  
  selectedAnswer: text('selected_answer'),
  isCorrect: boolean('is_correct').notNull(),
  timeSpentSeconds: integer('time_spent_seconds').notNull(),
  
  // Track streak within session
  answerStreak: integer('answer_streak').default(0).notNull(),
  
  respondedAt: timestamp('responded_at').defaultNow().notNull(),
});

// Daily activity tracking for streaks
export const dailyActivity = pgTable('daily_activity', {
  userId: text('user_id').references(() => users.id).notNull(),
  activityDate: timestamp('activity_date').notNull(),
  questionsAnswered: integer('questions_answered').default(0).notNull(),
  correctAnswers: integer('correct_answers').default(0).notNull(),
  xpEarned: integer('xp_earned').default(0).notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.activityDate] }),
}));

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  quizAttempts: many(quizAttempts),
  questionResponses: many(questionResponses),
  dailyActivities: many(dailyActivity),
}));

export const questionsRelations = relations(questions, ({ many }) => ({
  responses: many(questionResponses),
}));

export const quizAttemptsRelations = relations(quizAttempts, ({ one, many }) => ({
  user: one(users, {
    fields: [quizAttempts.userId],
    references: [users.id],
  }),
  responses: many(questionResponses),
}));

export const questionResponsesRelations = relations(questionResponses, ({ one }) => ({
  attempt: one(quizAttempts, {
    fields: [questionResponses.attemptId],
    references: [quizAttempts.id],
  }),
  question: one(questions, {
    fields: [questionResponses.questionId],
    references: [questions.id],
  }),
  user: one(users, {
    fields: [questionResponses.userId],
    references: [users.id],
  }),
}));

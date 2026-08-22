# Noor Quiz - Islamic Knowledge Journey

An adaptive quiz application for learning Islamic studies with gamification, streaks, and timed challenges.

![Noor Quiz](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- 🎯 **Adaptive Difficulty** - Questions adjust based on your performance using an Elo-style rating system
- 🔥 **Daily Streaks** - Build consistency and earn bonus XP
- ⏱️ **Timed Challenges** - Race against the clock for extra points
- 📊 **Progress Tracking** - Track your mastery across 7 categories
- 🏆 **Leaderboards** - Compete with other learners
- 🎨 **Beautiful UI** - Islamic-inspired design with smooth animations

## Categories

- 📖 **Quran** - Surahs, ayahs, meanings & tafsir
- 📜 **Hadith** - Prophet's sayings & narrations
- 🕌 **Seerah** - Life of the Prophet ﷺ
- ⚖️ **Fiqh** - Islamic jurisprudence & rulings
- 💎 **Aqeedah** - Islamic beliefs & creed
- 🏛️ **Islamic History** - Caliphates, scholars & events
- 🗣️ **Arabic** - Quranic vocabulary & terms

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Neon (Serverless Postgres)
- **ORM**: Drizzle
- **Auth**: Stack Auth
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Neon database account
- Stack Auth account

### 1. Clone and Install

```bash
git clone <your-repo>
cd islamic-quiz-app
pnpm install
```

### 2. Environment Setup

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Required variables:
```env
# Neon Database
DATABASE_URL="postgresql://..."

# Stack Auth
NEXT_PUBLIC_STACK_PROJECT_ID="..."
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY="..."
STACK_SECRET_SERVER_KEY="..."
```

### 3. Database Setup

Push the schema to your database:

```bash
pnpm db:push
```

Seed with sample questions:

```bash
pnpm db:seed
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
islamic-quiz-app/
├── app/
│   ├── (auth)/           # Login/signup pages
│   ├── (dashboard)/      # Protected quiz pages
│   │   ├── quiz/         # Category selection & quiz game
│   │   ├── profile/      # User stats & achievements
│   │   └── leaderboard/  # Rankings
│   ├── api/              # API routes
│   └── globals.css       # Global styles
├── components/
│   ├── quiz/             # Quiz-related components
│   ├── gamification/     # XP, streaks, achievements
│   └── ui/               # shadcn components
├── lib/
│   ├── db/               # Drizzle schema & queries
│   ├── auth/             # Stack Auth config
│   └── utils/            # Helper functions
└── drizzle/              # Database migrations
```

## Database Schema

### Users
- Auth info synced from Stack Auth
- XP, level, streaks
- Category-specific skill ratings (Elo-style)

### Questions
- Categorized by topic and difficulty
- Multiple choice format
- Explanations and references

### Quiz Attempts
- Track each quiz session
- Calculate XP with time/streak bonuses

### Question Responses
- Individual answer tracking
- Used for adaptive difficulty

## Adaptive Algorithm

The app uses an Elo-style rating system:

1. Each user starts with 1000 rating per category
2. Questions are tagged with difficulty scores (1-100)
3. On correct answer: rating increases based on question difficulty
4. On incorrect answer: rating decreases
5. Future questions are selected to match user's current rating

Fast answers earn bonus XP, and answer streaks multiply rewards.

## Customization

### Adding Questions

Edit `lib/db/seed.ts` to add more questions:

```typescript
{
  category: 'quran',
  difficulty: 'intermediate',
  difficultyScore: 45,
  questionText: 'Your question here?',
  optionA: 'Option A',
  optionB: 'Option B',
  optionC: 'Option C',
  optionD: 'Option D',
  correctAnswer: 'a',
  explanation: 'Explanation shown after answering.',
  reference: 'Quran 2:255',
  timeLimitSeconds: 25,
}
```

### Styling

The app uses a custom Islamic-inspired color palette defined in `tailwind.config.ts`:
- **Primary**: Emerald green
- **Gold**: Accent highlights
- **Midnight**: Dark mode backgrounds

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app works on any platform supporting Next.js:
- Netlify
- Railway
- Self-hosted with Node.js

## Contributing

Contributions welcome! Areas that could use help:

- [ ] More seed questions across categories
- [ ] Audio questions (Quran recitation identification)
- [ ] Arabic keyboard support for fill-in-blank
- [ ] Social features (challenges, study groups)
- [ ] Mobile app (React Native)

## License

MIT

---

Built with ❤️ for the Ummah

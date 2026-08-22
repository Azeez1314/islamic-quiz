import { SignUp } from '@hexclave/next';
import Link from 'next/link';
import { Star } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="min-h-screen islamic-pattern flex flex-col items-center justify-center p-4">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
          <Star className="w-6 h-6 text-white" />
        </div>
        <span className="font-display text-2xl font-bold gradient-text">
          Noor Quiz
        </span>
      </Link>
      
      <div className="w-full max-w-md">
        <SignUp />
      </div>
    </div>
  );
}

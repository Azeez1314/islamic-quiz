import type { Metadata } from 'next';
import { Playfair_Display, Amiri, Inter } from 'next/font/google';
import { HexclaveProvider, HexclaveTheme } from '@hexclave/next';
import { hexclaveServerApp } from '@/lib/auth/hexclave';
import { Toaster } from 'sonner';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Noor Quiz - Islamic Knowledge Journey',
  description: 'An adaptive quiz app to deepen your Islamic knowledge through engaging challenges',
  keywords: ['Islamic quiz', 'Quran', 'Hadith', 'Seerah', 'Islamic studies', 'learn Islam'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${playfair.variable} ${amiri.variable} font-sans antialiased`}
      >
        <HexclaveProvider app={hexclaveServerApp}>
          <HexclaveTheme>
            {children}
            <Toaster 
              position="top-center"
              toastOptions={{
                style: {
                  background: 'hsl(var(--card))',
                  color: 'hsl(var(--card-foreground))',
                  border: '1px solid hsl(var(--border))',
                },
              }}
            />
          </HexclaveTheme>
        </HexclaveProvider>
      </body>
    </html>
  );
}

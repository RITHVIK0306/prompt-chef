import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Prompt-Chef — AI Recipe Generator',
  description:
    'Turn your ingredients into delicious recipes with the power of AI. Prompt-Chef generates personalized recipes, step-by-step instructions, and chef tips in seconds.',
  keywords: ['recipe generator', 'AI cooking', 'ingredients to recipe', 'meal planner'],
  openGraph: {
    title: 'Prompt-Chef — AI Recipe Generator',
    description: 'Turn your ingredients into culinary masterpieces with AI.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950">{children}</body>
    </html>
  );
}

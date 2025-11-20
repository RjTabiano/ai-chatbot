import type { Metadata } from 'next';
import { ThemeProvider } from '@/contexts/ThemeContext';
import './styles/globals.css';

export const metadata: Metadata = {
  title: 'AI Chatbot',
  description: 'A production-grade AI chatbot built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}


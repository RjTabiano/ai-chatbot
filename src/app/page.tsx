'use client';

import { useChat } from '@/hooks/useChat';
import { ChatWindow } from '@/components/ChatWindow';
import { ChatInput } from '@/components/ChatInput';
import { ErrorBanner } from '@/components/ErrorBanner';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  const { messages, isLoading, error, sendMessage, clearMessages } = useChat();

  return (
    <main className="flex flex-col h-screen max-w-[1000px] mx-auto bg-light-bg/95 dark:bg-dark-bg/95 shadow-2xl transition-colors duration-300">
      <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-apple border-b border-light-border dark:border-dark-border transition-all duration-300">
        <h1 className="text-[1.375rem] font-semibold tracking-tighter text-light-text-primary dark:text-dark-text-primary">
          AI Chat
        </h1>
        <div className="flex items-center gap-3">
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="px-4 py-2 text-primary-light dark:text-primary-dark font-medium text-[0.9375rem] tracking-tight rounded-button transition-all duration-200 hover:bg-primary-light/10 dark:hover:bg-primary-dark/15 active:scale-[0.96]"
            >
              Clear
            </button>
          )}
          <ThemeToggle />
        </div>
      </header>

      <ErrorBanner error={error} />

      <ChatWindow messages={messages} isLoading={isLoading} />

      <div className="px-8 py-6 pb-8 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-apple border-t border-light-border dark:border-dark-border transition-all duration-300">
        <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      </div>
    </main>
  );
}

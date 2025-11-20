import { useEffect, useRef } from 'react';
import { Message } from '@/types/chat.types';
import { ChatMessage } from './ChatMessage';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatWindow({ messages, isLoading }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-8 py-8 flex flex-col gap-4 custom-scrollbar">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center gap-3">
          <div className="text-6xl opacity-50 mb-2">💬</div>
          <h2 className="text-[1.75rem] font-semibold tracking-tighter text-light-text-primary dark:text-dark-text-primary">
            Welcome to AI Chat
          </h2>
          <p className="text-base text-light-text-secondary dark:text-dark-text-secondary max-w-[400px]">
            Start a conversation by typing a message below. Your AI assistant is ready to help.
          </p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="px-5 py-4 max-w-[75%] mr-auto animate-slide-in">
              <span className="inline-flex items-center gap-1.5 text-light-text-secondary dark:text-dark-text-secondary text-[0.9375rem] font-medium">
                Thinking<span className="loading-dots"></span>
              </span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
}

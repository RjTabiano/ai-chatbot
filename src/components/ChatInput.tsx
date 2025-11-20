import { useState, FormEvent, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit on Enter (without Shift)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-end">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message AI..."
        disabled={isLoading}
        className="flex-1 px-4 py-3.5 bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-text-primary dark:text-dark-text-primary border-[1.5px] border-light-border dark:border-dark-border rounded-input text-[0.9375rem] leading-6 tracking-tight resize-none max-h-[200px] transition-all duration-200 placeholder:text-light-text-tertiary dark:placeholder:text-dark-text-tertiary focus:outline-none focus:border-primary-light dark:focus:border-primary-dark focus:bg-light-bg dark:focus:bg-dark-bg focus:shadow-focus-light dark:focus:shadow-focus-dark disabled:opacity-60 disabled:cursor-not-allowed"
        rows={3}
      />
      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className="px-7 py-3.5 bg-primary-light dark:bg-primary-dark text-white rounded-input text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap transition-all duration-200 hover:bg-primary-light-hover dark:hover:bg-primary-dark-hover hover:-translate-y-0.5 hover:shadow-md-light dark:hover:shadow-md-dark active:scale-[0.96] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isLoading ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}

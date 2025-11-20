import { Message, MessageRole } from '@/types/chat.types';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === MessageRole.USER;
  
  return (
    <div
      className={`px-5 py-4 rounded-message max-w-[75%] shadow-sm-light dark:shadow-sm-dark transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md-light dark:hover:shadow-md-dark animate-slide-in ${
        isUser
          ? 'ml-auto bg-user-message-bg-light dark:bg-user-message-bg-dark text-white rounded-br-[4px]'
          : 'mr-auto bg-ai-message-bg-light dark:bg-ai-message-bg-dark text-light-text-primary dark:text-dark-text-primary rounded-bl-[4px]'
      }`}
    >
      {/* Message Header */}
      <div className="flex items-center justify-between mb-2.5 text-[0.8125rem] opacity-80 font-medium tracking-tight">
        <span className="flex items-center gap-1.5 font-semibold">
          {isUser ? '👤 You' : '🤖 Assistant'}
        </span>
        <span className="text-[0.75rem] opacity-60">
          {formatTimestamp(message.timestamp)}
        </span>
      </div>
      
      {/* Message Content */}
      <div className="leading-relaxed whitespace-pre-wrap break-words text-[0.9375rem] tracking-tight">
        {message.content}
      </div>
    </div>
  );
}

function formatTimestamp(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system',
}

export interface Message {
  readonly id: string;
  readonly role: MessageRole;
  readonly content: string;
  readonly timestamp: Date;
}

export interface ChatRequest {
  readonly message: string;
  readonly conversationHistory?: ReadonlyArray<Message>;
}

export interface ChatResponse {
  readonly message: string;
  readonly timestamp: Date;
}

export interface ErrorResponse {
  readonly error: string;
  readonly code?: string;
  readonly details?: unknown;
}


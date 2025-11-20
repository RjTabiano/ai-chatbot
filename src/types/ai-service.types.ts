import { Message } from './chat.types';

export interface AIServiceConfig {
  readonly apiKey: string;
  readonly model?: string;
  readonly temperature?: number;
  readonly maxTokens?: number;
}

export interface AICompletionRequest {
  readonly messages: ReadonlyArray<Message>;
  readonly systemPrompt?: string;
}

export interface AICompletionResponse {
  readonly content: string;
  readonly tokensUsed?: number;
}


export interface IAIService {
  generateCompletion(request: AICompletionRequest): Promise<AICompletionResponse>;
}


import OpenAI, { APIError } from 'openai';
import {
  IAIService,
  AIServiceConfig,
  AICompletionRequest,
  AICompletionResponse,
} from '@/types/ai-service.types';
import { AIServiceError, ErrorCode } from '@/lib/errors/AIServiceError';
import { MessageRole } from '@/types/chat.types';

export class OpenAIService implements IAIService {
  private readonly client: OpenAI;
  private readonly model: string;
  private readonly temperature: number;
  private readonly maxTokens: number;

  constructor(config: AIServiceConfig) {
    this.validateConfig(config);
    
    this.client = new OpenAI({
      apiKey: config.apiKey,
    });
    
    this.model = config.model ?? 'gpt-4o-mini';
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 1000;
  }

  private validateConfig(config: AIServiceConfig): void {
    if (!config.apiKey || config.apiKey.trim() === '') {
      throw new AIServiceError(
        'OpenAI API key is required',
        ErrorCode.INVALID_API_KEY,
        401
      );
    }
  }

  async generateCompletion(
    request: AICompletionRequest
  ): Promise<AICompletionResponse> {
    try {
      this.validateRequest(request);

      const messages = this.prepareMessages(request);

      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages,
        temperature: this.temperature,
        max_tokens: this.maxTokens,
      });

      return this.parseResponse(completion);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private validateRequest(request: AICompletionRequest): void {
    if (!request.messages || request.messages.length === 0) {
      throw new AIServiceError(
        'At least one message is required',
        ErrorCode.INVALID_REQUEST,
        400
      );
    }
  }

  private prepareMessages(
    request: AICompletionRequest
  ): OpenAI.Chat.Completions.ChatCompletionMessageParam[] {
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [];

    // Add system prompt if provided
    if (request.systemPrompt) {
      messages.push({
        role: 'system',
        content: request.systemPrompt,
      });
    }

    // Convert domain messages to OpenAI format
    request.messages.forEach((msg) => {
      messages.push({
        role: this.mapRole(msg.role),
        content: msg.content,
      });
    });

    return messages;
  }

  private mapRole(role: MessageRole): 'system' | 'user' | 'assistant' {
    switch (role) {
      case MessageRole.SYSTEM:
        return 'system';
      case MessageRole.USER:
        return 'user';
      case MessageRole.ASSISTANT:
        return 'assistant';
      default:
        return 'user';
    }
  }

  private parseResponse(
    completion: OpenAI.Chat.Completions.ChatCompletion
  ): AICompletionResponse {
    const choice = completion.choices[0];
    
    if (!choice || !choice.message?.content) {
      throw new AIServiceError(
        'No valid response from AI service',
        ErrorCode.SERVICE_UNAVAILABLE,
        503
      );
    }

    return {
      content: choice.message.content,
      tokensUsed: completion.usage?.total_tokens,
    };
  }

  private handleError(error: unknown): AIServiceError {
    // Already an AIServiceError
    if (error instanceof AIServiceError) {
      return error;
    }

    // OpenAI specific errors
    if (error instanceof APIError) {
      return this.mapOpenAIError(error);
    }

    // Generic error
    return new AIServiceError(
      'An unexpected error occurred',
      ErrorCode.UNKNOWN_ERROR,
      500,
      error
    );
  }

  private mapOpenAIError(error: APIError): AIServiceError {
    switch (error.status) {
      case 401:
        return new AIServiceError(
          'Invalid API key',
          ErrorCode.INVALID_API_KEY,
          401
        );
      case 429:
        return new AIServiceError(
          'Rate limit exceeded',
          ErrorCode.RATE_LIMIT_EXCEEDED,
          429
        );
      case 503:
        return new AIServiceError(
          'OpenAI service is currently unavailable',
          ErrorCode.SERVICE_UNAVAILABLE,
          503
        );
      default:
        return new AIServiceError(
          error.message || 'OpenAI API error',
          ErrorCode.UNKNOWN_ERROR,
          error.status || 500,
          error
        );
    }
  }
}


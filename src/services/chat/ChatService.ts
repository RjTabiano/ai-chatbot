import { IAIService } from '@/types/ai-service.types';
import { Message, MessageRole, ChatRequest, ChatResponse } from '@/types/chat.types';

export class ChatService {
  private readonly systemPrompt = 
    'You are a helpful AI assistant. Provide clear, concise, and accurate responses to user queries.';

  constructor(private readonly aiService: IAIService) {}

  async processMessage(request: ChatRequest): Promise<ChatResponse> {
    this.validateRequest(request);

    // Prepare messages for AI service
    const messages = this.buildMessageHistory(request);

    // Generate completion
    const completion = await this.aiService.generateCompletion({
      messages,
      systemPrompt: this.systemPrompt,
    });

    return {
      message: completion.content,
      timestamp: new Date(),
    };
  }

  private validateRequest(request: ChatRequest): void {
    if (!request.message || request.message.trim() === '') {
      throw new Error('Message cannot be empty');
    }

    if (request.message.length > 10000) {
      throw new Error('Message is too long (max 10000 characters)');
    }
  }

  private buildMessageHistory(request: ChatRequest): ReadonlyArray<Message> {
    const messages: Message[] = [];

    // Include conversation history if provided
    if (request.conversationHistory && request.conversationHistory.length > 0) {
      messages.push(...request.conversationHistory);
    }

    // Add the current user message
    messages.push({
      id: this.generateMessageId(),
      role: MessageRole.USER,
      content: request.message,
      timestamp: new Date(),
    });

    return messages;
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}


import { IAIService, AIServiceConfig } from '@/types/ai-service.types';
import { OpenAIService } from './OpenAIService';

export enum AIProvider {
  OPENAI = 'openai',
}

export class AIServiceFactory {
  static createService(
    provider: AIProvider,
    config: AIServiceConfig
  ): IAIService {
    switch (provider) {
      case AIProvider.OPENAI:
        return new OpenAIService(config);
      default:
        throw new Error(`Unsupported AI provider: ${provider}`);
    }
  }
  static createDefaultService(config: AIServiceConfig): IAIService {
    return this.createService(AIProvider.OPENAI, config);
  }
}


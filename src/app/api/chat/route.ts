import { NextRequest, NextResponse } from 'next/server';
import { ChatService } from '@/services/chat/ChatService';
import { AIServiceFactory } from '@/services/ai/AIServiceFactory';
import { getConfig } from '@/lib/config/env.config';
import { AIServiceError } from '@/lib/errors/AIServiceError';
import { ChatRequest, ChatResponse, ErrorResponse } from '@/types/chat.types';

export async function POST(request: NextRequest): Promise<NextResponse<ChatResponse | ErrorResponse>> {
  try {
    // Parse and validate request body
    const body = await parseRequestBody(request);
    
    // Initialize services
    const config = getConfig();
    const aiService = AIServiceFactory.createDefaultService({
      apiKey: config.openai.apiKey,
      model: config.openai.model,
    });
    const chatService = new ChatService(aiService);

    // Process the chat message
    const response = await chatService.processMessage(body);

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    return handleError(error);
  }
}

async function parseRequestBody(request: NextRequest): Promise<ChatRequest> {
  try {
    const body = await request.json();
    
    if (!body || typeof body !== 'object') {
      throw new Error('Invalid request body');
    }

    if (!body.message || typeof body.message !== 'string') {
      throw new Error('Message is required and must be a string');
    }

    return {
      message: body.message,
      conversationHistory: body.conversationHistory || [],
    };
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('Invalid JSON in request body');
    }
    throw error;
  }
}

function handleError(error: unknown): NextResponse<ErrorResponse> {
  console.error('Chat API Error:', error);

  // Handle AIServiceError
  if (error instanceof AIServiceError) {
    return NextResponse.json(
      {
        error: error.message,
        code: error.code,
      },
      { status: error.statusCode }
    );
  }

  // Handle validation errors
  if (error instanceof Error) {
    // Check for common validation errors
    if (
      error.message.includes('required') ||
      error.message.includes('Invalid') ||
      error.message.includes('too long')
    ) {
      return NextResponse.json(
        {
          error: error.message,
          code: 'VALIDATION_ERROR',
        },
        { status: 400 }
      );
    }

    // Configuration errors
    if (error.message.includes('environment variable')) {
      return NextResponse.json(
        {
          error: 'Service configuration error',
          code: 'CONFIGURATION_ERROR',
        },
        { status: 500 }
      );
    }
  }

  // Generic error response
  return NextResponse.json(
    {
      error: 'An unexpected error occurred',
      code: 'INTERNAL_SERVER_ERROR',
    },
    { status: 500 }
  );
}


export async function OPTIONS(): Promise<NextResponse> {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}


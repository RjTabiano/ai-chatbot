# AI Chatbot

A production-grade AI chatbot built with Next.js.

## Features

- ✅ **Clean Architecture**: Follows SOLID principles with clear separation of concerns
- ✅ **Type-Safe**: Built with TypeScript for robust type checking
- ✅ **Modern UI**: Apple-inspired minimalist design with Tailwind CSS
- ✅ **Dark/Light Mode**: Beautiful theme system with system preference detection
- ✅ **Tailwind CSS**: Utility-first styling for rapid development
- ✅ **Error Handling**: Comprehensive error handling throughout the application
- ✅ **Responsive UI**: Mobile-friendly chat interface that works on all devices
- ✅ **Real-time Chat**: Instant message exchange with AI assistant
- ✅ **Conversation History**: Maintains context across messages
- ✅ **Production Ready**: Enterprise-grade code quality and architecture

## Architecture

The project follows a layered architecture pattern:

```
src/
├── types/              # Domain types and interfaces
│   ├── chat.types.ts
│   └── ai-service.types.ts
├── services/           # Business logic layer
│   ├── ai/
│   │   ├── OpenAIService.ts
│   │   └── AIServiceFactory.ts
│   └── chat/
│       └── ChatService.ts
├── lib/                # Utilities and configuration
│   ├── config/
│   │   └── env.config.ts
│   └── errors/
│       └── AIServiceError.ts
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── components/         # React components
│   ├── ChatMessage.tsx
│   ├── ChatInput.tsx
│   ├── ChatWindow.tsx
│   ├── ErrorBanner.tsx
│   └── ThemeToggle.tsx
├── hooks/              # Custom React hooks
│   └── useChat.ts
└── app/                # Next.js App Router
    ├── api/
    │   ├── chat/
    │   │   └── route.ts
    │   └── health/
    │       └── route.ts
    ├── styles/
    │   └── globals.css
    ├── layout.tsx
    └── page.tsx
```

### SOLID Principles Implementation

1. **Single Responsibility Principle**
   - Each class/component has one clear purpose
   - `ChatService` handles chat logic, `OpenAIService` handles AI API calls
   - Components focus on specific UI concerns

2. **Open/Closed Principle**
   - Services are open for extension but closed for modification
   - New AI providers can be added without changing existing code

3. **Liskov Substitution Principle**
   - `IAIService` interface allows different AI implementations to be used interchangeably

4. **Interface Segregation Principle**
   - Clients depend only on interfaces they use
   - Clear separation between domain types and service interfaces

5. **Dependency Inversion Principle**
   - High-level modules depend on abstractions (interfaces)
   - `ChatService` depends on `IAIService` interface, not concrete implementations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: OpenAI API
- **State Management**: React Context + Custom Hooks

## Quick Start

⚡ **Want to get started quickly?** Check out the [QUICKSTART.md](QUICKSTART.md) guide!

## Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- OpenAI API key

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-chatbot
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=your_actual_api_key_here
OPENAI_MODEL=gpt-4o-mini  # Optional: defaults to gpt-4o-mini
```

**Getting an OpenAI API Key:**
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy the key and paste it in your `.env.local` file

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
# or
pnpm build
pnpm start
```

## API Documentation

### POST /api/chat

Sends a message to the AI and receives a response.

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "conversationHistory": [
    {
      "id": "msg_123",
      "role": "user",
      "content": "Previous message",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

**Response (Success):**
```json
{
  "message": "I'm doing well, thank you for asking!",
  "timestamp": "2024-01-01T00:00:01.000Z"
}
```

**Response (Error):**
```json
{
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### GET /api/health

Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "ai-chatbot-api"
}
```

## Error Handling

The application includes comprehensive error handling:

- **Configuration Errors**: Missing or invalid environment variables
- **Validation Errors**: Invalid request payloads
- **API Errors**: OpenAI API failures (rate limits, authentication, etc.)
- **Network Errors**: Connection issues

All errors are properly logged and displayed to the user with helpful messages.

## Design Patterns Used

1. **Factory Pattern**: `AIServiceFactory` for creating AI service instances
2. **Strategy Pattern**: Different AI providers through `IAIService` interface
3. **Repository Pattern**: Service layer abstracts data access logic
4. **Composition Pattern**: React components composed from smaller components
5. **Custom Hook Pattern**: `useChat` encapsulates chat state logic

## Code Quality Features

- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first styling with custom design system
- **Immutability**: Readonly types and arrays where appropriate
- **Error Boundaries**: Comprehensive error handling at all layers
- **Separation of Concerns**: Clear boundaries between layers
- **DRY Principle**: Reusable components and utilities
- **Clean Code**: Self-documenting code with clear naming
- **Documentation**: Inline comments explaining architectural decisions

## Testing the Application

1. Start the development server
2. Open your browser to `http://localhost:3000`
3. Type a message in the input field
4. Press Enter or click "Send"
5. Wait for the AI response to appear
6. Continue the conversation with context maintained

## Troubleshooting

### "Invalid API key" Error
- Verify your OpenAI API key is correct in `.env.local`
- Ensure the environment variable is named exactly `OPENAI_API_KEY`
- Restart the development server after changing environment variables

### "Module not found" Errors
- Run `npm install` to ensure all dependencies are installed
- Delete `node_modules` and `.next` folders, then reinstall

### Port Already in Use
- Change the port: `PORT=3001 npm run dev`
- Or kill the process using port 3000

## Extending the Application

### Adding a New AI Provider

1. Create a new service implementing `IAIService`:

```typescript
// src/services/ai/AnthropicService.ts
export class AnthropicService implements IAIService {
  async generateCompletion(request: AICompletionRequest): Promise<AICompletionResponse> {
    // Implementation
  }
}
```

2. Update the factory:

```typescript
// src/services/ai/AIServiceFactory.ts
case AIProvider.ANTHROPIC:
  return new AnthropicService(config);
```

### Adding Message Persistence

Implement a repository pattern:

```typescript
// src/services/storage/MessageRepository.ts
export interface IMessageRepository {
  saveMessages(messages: Message[]): Promise<void>;
  loadMessages(): Promise<Message[]>;
}
```

## License

MIT

## Contributing

Contributions are welcome! Please follow the existing architecture and code quality standards.

## Support

For issues and questions, please open an issue on the repository.


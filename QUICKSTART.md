# 🚀 Quick Start Guide

Get your AI Chatbot running!

## Prerequisites

- **Node.js 18+** ([Download](https://nodejs.org/))
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
# Windows (PowerShell)
Copy-Item env.example .env.local

# macOS/Linux
cp env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-key-here
OPENAI_MODEL=gpt-4o-mini
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## What You Get

✅ **Modern UI** - Apple-inspired design with dark/light mode  
✅ **AI Chat** - Powered by OpenAI GPT models  
✅ **Conversation History** - Context-aware responses  
✅ **Production Ready** - Clean architecture with SOLID principles  

## Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Run linter
```

## Troubleshooting

**Port 3000 in use?**
```bash
$env:PORT=3001; npm run dev  # PowerShell
PORT=3001 npm run dev        # macOS/Linux
```

**Invalid API key?**
- Verify key starts with `sk-`
- Check `.env.local` for typos
- Restart dev server after changes

**Module not found?**
```bash
Remove-Item -Recurse node_modules  # PowerShell
rm -rf node_modules                # macOS/Linux
npm install
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **OpenAI API** - GPT models integration

## Architecture Highlights

```
src/
├── app/           # Next.js pages & API routes
├── components/    # React UI components
├── services/      # Business logic (SOLID principles)
├── hooks/         # Custom React hooks
└── types/         # TypeScript definitions
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | - | Your OpenAI API key |
| `OPENAI_MODEL` | ❌ No | `gpt-4o-mini` | Model to use |

## Features

### Theme Toggle
Click the sun/moon icon in the top-right corner to switch between light and dark mode. Your preference is automatically saved.

### Clear Chat
Click "Clear" to reset the conversation and start fresh.

### Message Input
- **Enter** - Send message
- **Shift + Enter** - New line
- Auto-scrolls to new messages

## Support

For detailed documentation, see [README.md](README.md)  
For issues, open a GitHub issue  

---



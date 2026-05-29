# Outsmart AI 🤖

A Duolingo-style gamified platform where you learn how AI works by outsmarting it through chat-based puzzles.

## Quick Start

### Prerequisites
- Node.js 18+
- An OpenAI API key

### Setup

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Copy the environment file and fill in your values:
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

The app runs at **http://localhost:5173** (frontend) and **http://localhost:3001** (API).

## Production Build

```bash
npm run build
npm start
```

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)
- **AI**: OpenAI API (gpt-4o-mini, swappable)

## Project Structure

```
outsmart-ai/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── api/         # API client + endpoints
│       ├── components/  # UI components
│       ├── context/     # React contexts
│       └── pages/       # Page components
└── server/          # Express backend
    └── src/
        ├── ai/          # AI provider abstraction
        ├── db/          # SQLite + migrations
        ├── levels/      # Level definitions
        ├── middleware/  # Auth, rate limiting
        ├── routes/      # API routes
        └── services/    # Business logic
```

## Adding New Levels

Add a new `LevelDefinition` to the appropriate tier file in `server/src/levels/`. No database changes needed — levels are static content.

## Stripe Integration

The Stripe payment stub is in `server/src/services/stripe.ts`. Look for `// STRIPE_INTEGRATION_POINT` comments to activate payments.

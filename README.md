# QueueStorm Ticket Classifier

Automatically classify customer support tickets for fintech companies using Groq AI with a reliable rule-based fallback engine.

![Home](./docs/screenshots/home.png)

## Features

- **AI Ticket Classification** — Groq LLM analysis with model fallback chain
- **Rule-Based Fallback** — Application stays functional when Groq is unavailable
- **Fraud Detection** — Flags phishing, OTP scams, and social engineering
- **Severity Prioritization** — Critical, high, medium, and low severity routing
- **Agent Summaries** — Safe, professional summaries with content sanitization
- **Human Review Flags** — Automatic escalation for critical and fraud cases
- **Rate Limiting** — 20 requests per minute per IP
- **Modern UI** — Premium fintech dashboard with dark mode

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15+ App Router, React 19, TypeScript |
| Styling | Tailwind CSS, shadcn/ui, Framer Motion |
| Backend | Next.js Route Handlers |
| Validation | Zod |
| AI | Groq SDK |
| Testing | Vitest, Testing Library |
| Deployment | Vercel |

## Architecture

```
Request → Zod Validation → Groq Classification → Safety Filter → Response
                                ↓ (on failure)
                          Rule Engine → Safety Filter → Response
```

```
src/
├── app/                  # Pages and API routes
├── components/           # UI components
├── lib/
│   ├── ai/               # Groq integration
│   ├── classifier/       # Rule engine + safety
│   ├── validators/       # Zod schemas
│   └── utils/            # Rate limiting, helpers
├── types/                # TypeScript types
└── tests/                # Vitest test suites
```

## Installation

```bash
git clone <repository-url>
cd sust-preli-mock
npm install
```

## Environment Variables

Copy the example environment file and add your Groq API key:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Yes (for AI) | Groq API key from [console.groq.com](https://console.groq.com) |

Without `GROQ_API_KEY`, the app uses the rule-based engine exclusively.

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

- **Home** — Product overview and workflow
- **Analyzer** — Interactive ticket classification demo
- **API Docs** — Endpoint documentation

## Testing

```bash
npm test
```

Test coverage includes:

- All 5 case types (wrong_transfer, payment_failed, refund_request, phishing, other)
- Safety sanitizer
- Request/response validation
- Rate limiting

## API Examples

### Health Check

```bash
curl -X GET http://localhost:3000/api/health
```

Response:

```json
{ "status": "healthy" }
```

### Sort Ticket

```bash
curl -X POST http://localhost:3000/api/sort-ticket \
  -H "Content-Type: application/json" \
  -d '{
    "ticket_id": "T-001",
    "channel": "app",
    "locale": "en",
    "message": "I sent 5000 taka to a wrong number this morning, please help me get it back"
  }'
```

Response:

```json
{
  "ticket_id": "T-001",
  "case_type": "wrong_transfer",
  "severity": "high",
  "department": "dispute_resolution",
  "agent_summary": "Customer reports sending funds to an incorrect recipient and requests recovery assistance.",
  "human_review_required": false,
  "confidence": 0.85
}
```

## Deployment

### Vercel

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add `GROQ_API_KEY` in Environment Variables
4. Deploy

```bash
npm run build
```

## Screenshots

![Analyzer](./docs/screenshots/analyzer.png)

![API Docs](./docs/screenshots/docs.png)

## License

MIT

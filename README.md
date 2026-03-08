# SnapReview

AI-powered writing feedback tool that analyzes tone, clarity, and provides actionable suggestions for any text — bios, emails, cover letters, READMEs, and more.

## Features

- **Tone Analysis** — Identifies the overall tone of your writing
- **Clarity Score** — Evaluates readability and coherence
- **Actionable Suggestions** — Provides 3 specific improvement tips
- **Revised Version** — Generates a polished rewrite with one-click copy

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** [Groq](https://groq.com/) (Llama 3.3 70B)

## Getting Started

### Prerequisites

- Node.js 18+
- A [Groq API key](https://console.groq.com/)

### Installation

```bash
git clone https://github.com/kimtiro/snap-review.git
cd snap-review
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```
GROQ_API_KEY=your_groq_api_key
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Deployment

Deployed on [Vercel](https://vercel.com). Add `GROQ_API_KEY` to your Vercel project's environment variables before deploying.

## Author

**Kimberly Tiro**

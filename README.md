# Fable

Fable is a personal Next.js project for uploading PDFs and chatting with them. It is not a finished commercial product.

## What works

- Email, Google, and GitHub sign-in
- A dashboard for your own uploaded PDFs
- PDF upload up to 4MB
- Chat with an uploaded PDF using Groq, ChromaDB, and local embeddings

## What is unfinished

- Paid subscriptions and Paddle checkout
- Team collaboration, sharing, and export
- Support for Word, PowerPoint, or other non-PDF files

Each signed-in user can only read or delete their own files, messages, and conversations.

## Prerequisites

- Node.js 20+
- npm
- PostgreSQL
- ChromaDB
- A Groq API key
- An UploadThing token

## Setup

1. Clone the repository:

   ```sh
   git clone https://github.com/MohamedBenTaher/fable.git
   cd fable
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Copy the example environment file and fill in placeholder values with your own local settings:

   ```sh
   cp .env.example .env
   ```

4. Start PostgreSQL and ChromaDB with the included Compose file:

   ```sh
   docker compose up -d
   ```

5. Apply the existing Drizzle migrations:

   ```sh
   npm run db:migrate
   ```

## Running the application

1. Start the development server:

   ```sh
   npm run dev
   ```

2. Visit `http://localhost:3000`.

Useful checks:

```sh
npx tsc --noEmit
npm run lint
npm test
npm run build
```

## Environment variables

See `.env.example` for the full list. At minimum, local development needs:

- `DATABASE_URL`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- `HOST_NAME`
- `GROQ_API_KEY`
- `UPLOADTHING_TOKEN`
- `CHROMA_URL`
- Email settings used by sign-in and password reset
- Paddle variables, which are still required by the current env schema even though subscriptions are unfinished

`GROQ_MODEL` defaults to `openai/gpt-oss-20b`, the current Groq replacement for the retired Llama 3 8B models on free and developer tiers.

## Questions

Open a GitHub issue: https://github.com/MohamedBenTaher/fable/issues

# Fable

Fable is a personal Next.js project for uploading PDFs and chatting with them. It is not a finished commercial product.

## What works

- Email, Google, and GitHub sign-in
- A dashboard for your own uploaded PDFs
- PDF upload up to 4MB
- Chat with an uploaded PDF using Groq and pgvector similarity search

## What is unfinished

- Paid subscriptions and Paddle checkout
- Team collaboration, sharing, and export
- Support for Word, PowerPoint, or other non-PDF files

Each signed-in user can only read or delete their own files, messages, and conversations. Document chunks are stored in Postgres and similarity search is always scoped to the signed-in user and the selected file.

## Prerequisites

- Node.js 20+
- npm
- PostgreSQL with the `vector` extension
- A Groq API key
- An UploadThing token for PDF uploads

## Dedicated `fable` schema

Fable is designed to share an existing Supabase project. Every Fable table, index, and Drizzle migration lives in a dedicated Postgres schema named `fable`. The app never creates, alters, or drops objects in `public` or in the portfolio schema.

On Supabase, enable pgvector in the `extensions` schema:

```sql
create extension if not exists vector with schema extensions;
```

The migration runner also creates the `fable` schema if it does not exist, then stores Drizzle's migration history in `fable.__drizzle_migrations`. Vector columns and operators are referenced as `extensions.vector` and `OPERATOR(extensions.<=>)` so they resolve in the `extensions` schema.

Local Postgres does not ship an `extensions` schema. The first migration run creates that schema only when it is missing, then installs `vector` there.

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

4. Start PostgreSQL with pgvector using the included Compose file:

   ```sh
   docker compose up -d
   ```

5. Apply the Drizzle migrations with the direct database URL:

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

See `.env.example` for the full list. Local development needs:

- `DATABASE_URL` and `DIRECT_URL`
- `HOST_NAME`
- `GROQ_API_KEY`
- `UPLOADTHING_TOKEN` for PDF uploads
- Email settings used by sign-in and password reset

Paddle variables are optional. When they are absent, paid checkout stays disabled and the rest of the app still runs.

`GROQ_MODEL` defaults to `openai/gpt-oss-20b`, the current Groq replacement for the retired Llama 3 8B models on free and developer tiers.

## Deploy on Netlify

1. Create or reuse a Supabase project and copy two connection strings from **Connect**:
   - Transaction pooler on port `6543` for `DATABASE_URL`
   - Direct connection or session pooler on port `5432` for `DIRECT_URL`
2. In the Supabase SQL editor, enable pgvector in `extensions` if it is not already enabled:

   ```sql
   create extension if not exists vector with schema extensions;
   ```

3. Apply migrations from a machine that can reach the direct URL:

   ```sh
   DIRECT_URL=postgresql://postgres.[PROJECT-REF]:[YOUR-DATABASE-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres npm run db:migrate
   ```

   If the direct host is IPv6-only on your network, use the session pooler string on port `5432` as `DIRECT_URL` instead.

4. Connect the repository to Netlify. The included `netlify.toml` builds the Next.js app with the OpenNext runtime (`@netlify/plugin-nextjs`).
5. Set the Netlify environment variables listed below, then deploy.

PDF upload goes to UploadThing, so the 4MB file does not pass through a Netlify function. Text extraction and embeddings run in the `process-pdf` background function, which can run for up to 15 minutes. The dashboard and document page poll until the file status is `complete` or `failed`.

### Netlify environment variables

Required for a working deploy:

- `DATABASE_URL` — Supabase transaction pooler URL, port `6543`
- `DIRECT_URL` — direct or session URL, port `5432` (used by migrations, not by request handlers)
- `GROQ_API_KEY`
- `HOST_NAME` — the public site URL, for example `https://your-site.netlify.app`
- `UPLOADTHING_TOKEN`
- `PDF_PROCESS_SECRET`

Needed for email sign-in and password reset:

- `EMAIL_FROM`
- `EMAIL_SERVER_HOST`
- `EMAIL_SERVER_PORT`
- `EMAIL_SERVER_USER`
- `EMAIL_SERVER_PASSWORD`

Optional:

- `GROQ_MODEL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `PADDLE_API_KEY`
- `PADDLE_WEBHOOK_ENDPOINT_SECRET`
- `NEXT_PUBLIC_PADDLE_VENDOR_ID`
- `NEXT_PUBLIC_PADDLE_ENVIRONMENT`
- `NEXT_PUBLIC_PADDLE_PRO_PRICE_ID`
- `NEXT_PUBLIC_PADDLE_ENTERPRISE_PRICE_ID`
- `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`

A demo can boot with the database URL and Groq key. Uploads, email sign-in, and paid checkout stay unavailable until their keys are added.

## Embeddings on Netlify

Embeddings currently come from `sentence-transformers/all-MiniLM-L6-v2` through `@huggingface/transformers`, running in-process. That stack loads `onnxruntime-node`, which is hundreds of megabytes unzipped. Netlify functions are limited to 50 MB zipped and 250 MB unzipped, and synchronous functions stop at 60 seconds. The local model will not fit those limits.

The smallest change that keeps the same MiniLM vectors is to keep this model for local development and, before a production Netlify deploy, switch only the embedding transport to a hosted MiniLM endpoint such as the Hugging Face Inference API. That avoids changing vector size or mixing providers. This repository still uses the in-process model until that change is approved.

## Questions

Open a GitHub issue: https://github.com/MohamedBenTaher/fable/issues

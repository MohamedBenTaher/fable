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
- A Supabase project for PDF storage and the `fable-embed` Edge Function

## Dedicated `fable` schema

Fable is designed to share an existing Supabase project. Every Fable table, index, and Drizzle migration lives in a dedicated Postgres schema named `fable`. The app never creates, alters, or drops objects in `public` or in the portfolio schema.

On Supabase, enable pgvector in the `extensions` schema:

```sql
create extension if not exists vector with schema extensions;
```

The migration runner also creates the `fable` schema if it does not exist, then stores Drizzle's migration history in `fable.__drizzle_migrations`. Vector columns and operators are referenced as `extensions.vector` and `OPERATOR(extensions.<=>)` so they resolve in the `extensions` schema.

Local Postgres does not ship an `extensions` schema. The first migration run creates that schema only when it is missing, then installs `vector` there.

## Embeddings

Embeddings come from Supabase's built-in `gte-small` model, which returns 384-dimension vectors. The Next.js app does not load a local transformer model. It calls the `fable-embed` Edge Function from the server during PDF processing and query-time search.

The function source is `supabase/functions/fable-embed/index.ts`. It accepts:

```json
{ "texts": ["first chunk", "second chunk"] }
```

and returns:

```json
{ "embeddings": [[0.01, 0.02], [0.03, 0.04]] }
```

Each vector has 384 numbers. Callers must send the shared secret in the `x-fable-embed-secret` header.

Fable signs users in with Lucia, not Supabase Auth, so the Netlify server has no Supabase user JWT to forward. `supabase/config.toml` sets `verify_jwt = false` for this function. The handler still rejects any request that does not present the dedicated `FABLE_EMBED_SECRET`.

Deploy the function and set its secret:

```sh
supabase secrets set FABLE_EMBED_SECRET=your_fable_embed_secret
supabase functions deploy fable-embed
```

## PDF storage

Uploaded PDFs live in a private Supabase Storage bucket named `fable-pdfs`. Objects are keyed as `<userId>/<fileId>.pdf`. The browser never receives the service role key.

The upload flow is:

1. The signed-in browser asks `/api/uploads` for a signed upload URL.
2. The server checks the Lucia session, validates that the file is a PDF of 4MB or less, creates a pending file row, and returns a signed upload URL.
3. The browser uploads the PDF directly to Supabase Storage. File bytes do not pass through a Netlify function.
4. `/api/uploads/complete` checks the stored object size and PDF magic bytes, then starts processing.

Viewing a PDF asks `/api/pdf-proxy` for a short-lived signed download URL. The `process-pdf` background function downloads the object from Storage with the service role key. Deleting a file removes both the database row and the Storage object.

Create the bucket in the Supabase SQL editor with `supabase/storage.sql`. That script only inserts or updates the `fable-pdfs` bucket. It does not add Storage policies, so other buckets keep their current access rules. Server-side access uses `SUPABASE_SERVICE_ROLE_KEY`.

Local Docker Postgres does not include Supabase Storage. PDF upload, viewing, and processing need a hosted Supabase project even when the database is local.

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

6. In the Supabase SQL editor, run `supabase/storage.sql` to create the private `fable-pdfs` bucket.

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
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` for PDF storage
- `SUPABASE_URL` or `FABLE_EMBED_URL`, plus `FABLE_EMBED_SECRET`, for embeddings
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

4. Deploy the embedding function and set the same secret that Netlify will use:

   ```sh
   supabase secrets set FABLE_EMBED_SECRET=your_fable_embed_secret
   supabase functions deploy fable-embed
   ```

5. Create the private PDF bucket by running `supabase/storage.sql` in the Supabase SQL editor.
6. Connect the repository to Netlify. The included `netlify.toml` builds the Next.js app with the OpenNext runtime (`@netlify/plugin-nextjs`).
7. Set the Netlify environment variables listed below, then deploy.

PDF upload goes directly from the browser to Supabase Storage, so the 4MB file does not pass through a Netlify function. Text extraction and embedding requests run in the `process-pdf` background function, which can run for up to 15 minutes. The dashboard and document page poll until the file status is `complete` or `failed`.

### Netlify environment variables

Required for a working deploy:

- `DATABASE_URL` — Supabase transaction pooler URL, port `6543`
- `DIRECT_URL` — direct or session URL, port `5432` (used by migrations, not by request handlers)
- `GROQ_API_KEY`
- `HOST_NAME` — the public site URL, for example `https://your-site.netlify.app`
- `PDF_PROCESS_SECRET`
- `SUPABASE_URL` — `https://[PROJECT-REF].supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only service role key for the `fable-pdfs` bucket
- `FABLE_EMBED_SECRET` — same value set on the Edge Function

Needed for email sign-in and password reset:

- `EMAIL_FROM`
- `EMAIL_SERVER_HOST`
- `EMAIL_SERVER_PORT`
- `EMAIL_SERVER_USER`
- `EMAIL_SERVER_PASSWORD`

Optional:

- `FABLE_EMBED_URL` — full function URL if it should not be derived from `SUPABASE_URL`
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

A demo can boot with the database URL and Groq key. Uploads, embeddings, email sign-in, and paid checkout stay unavailable until their keys are added.

Existing PDFs that were stored on UploadThing are not copied into `fable-pdfs`. Re-upload those files after this change.

## Questions

Open a GitHub issue: https://github.com/MohamedBenTaher/fable/issues

import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const optionalString = z.string().min(1).optional();

export const env = createEnv({
  server: {
    NODE_ENV: z.string().optional(),
    DATABASE_URL: z.string().min(1),
    DIRECT_URL: optionalString,
    POSTGRES_DB: optionalString,
    POSTGRES_USER: optionalString,
    POSTGRES_PASSWORD: optionalString,
    GOOGLE_CLIENT_ID: optionalString,
    GOOGLE_CLIENT_SECRET: optionalString,
    EMAIL_SERVER_PASSWORD: optionalString,
    EMAIL_FROM: optionalString,
    EMAIL_SERVER_USER: optionalString,
    GITHUB_CLIENT_SECRET: optionalString,
    GITHUB_CLIENT_ID: optionalString,
    HOST_NAME: z.string().min(1).default("http://localhost:3000"),
    EMAIL_SERVER_HOST: optionalString,
    EMAIL_SERVER_PORT: optionalString,
    GROQ_API_KEY: z.string().min(1),
    GROQ_MODEL: z.string().min(1).default("openai/gpt-oss-20b"),
    PDF_PROCESS_SECRET: optionalString,
    SUPABASE_URL: optionalString,
    SUPABASE_SERVICE_ROLE_KEY: optionalString,
    FABLE_EMBED_URL: optionalString,
    FABLE_EMBED_SECRET: optionalString,
    PADDLE_API_KEY: optionalString,
    PADDLE_WEBHOOK_ENDPOINT_SECRET: optionalString,
  },
  client: {
    NEXT_PUBLIC_PADDLE_VENDOR_ID: optionalString,
    NEXT_PUBLIC_PADDLE_ENVIRONMENT: z
      .enum(["sandbox", "production"])
      .default("sandbox"),
    NEXT_PUBLIC_PADDLE_PRO_PRICE_ID: optionalString,
    NEXT_PUBLIC_PADDLE_ENTERPRISE_PRICE_ID: optionalString,
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: optionalString,
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    DIRECT_URL: process.env.DIRECT_URL,
    POSTGRES_DB: process.env.POSTGRES_DB,
    POSTGRES_USER: process.env.POSTGRES_USER,
    POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    HOST_NAME: process.env.HOST_NAME ?? process.env.URL,
    EMAIL_FROM: process.env.EMAIL_FROM,
    EMAIL_SERVER_HOST: process.env.EMAIL_SERVER_HOST,
    EMAIL_SERVER_PORT: process.env.EMAIL_SERVER_PORT,
    EMAIL_SERVER_USER: process.env.EMAIL_SERVER_USER,
    EMAIL_SERVER_PASSWORD: process.env.EMAIL_SERVER_PASSWORD,
    GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
    GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
    GROQ_API_KEY: process.env.GROQ_API_KEY,
    GROQ_MODEL: process.env.GROQ_MODEL,
    PDF_PROCESS_SECRET: process.env.PDF_PROCESS_SECRET,
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    FABLE_EMBED_URL: process.env.FABLE_EMBED_URL,
    FABLE_EMBED_SECRET: process.env.FABLE_EMBED_SECRET,
    PADDLE_API_KEY: process.env.PADDLE_API_KEY,
    PADDLE_WEBHOOK_ENDPOINT_SECRET: process.env.PADDLE_WEBHOOK_ENDPOINT_SECRET,
    NEXT_PUBLIC_PADDLE_VENDOR_ID: process.env.NEXT_PUBLIC_PADDLE_VENDOR_ID,
    NEXT_PUBLIC_PADDLE_ENVIRONMENT: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT,
    NEXT_PUBLIC_PADDLE_PRO_PRICE_ID:
      process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID,
    NEXT_PUBLIC_PADDLE_ENTERPRISE_PRICE_ID:
      process.env.NEXT_PUBLIC_PADDLE_ENTERPRISE_PRICE_ID,
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN:
      process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
  },
  emptyStringAsUndefined: true,
});

export function isPaddleConfigured(): boolean {
  return Boolean(
    env.PADDLE_WEBHOOK_ENDPOINT_SECRET &&
      env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN &&
      env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID
  );
}

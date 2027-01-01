export function getRuntimeDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return url;
}

export function getMigrationDatabaseUrl(): string {
  return process.env.DIRECT_URL || getRuntimeDatabaseUrl();
}

export function isServerlessDatabaseUrl(url: string): boolean {
  return (
    url.includes("pooler.supabase.com") ||
    url.includes(":6543") ||
    process.env.NETLIFY === "true"
  );
}

export function databaseSslOption(
  url: string
): "require" | undefined {
  if (
    url.includes("supabase.co") ||
    url.includes("pooler.supabase.com") ||
    url.includes("sslmode=require")
  ) {
    return "require";
  }
  return undefined;
}

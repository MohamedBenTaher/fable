import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import * as fs from "fs";
import {
  databaseSslOption,
  getMigrationDatabaseUrl,
} from "./connection";

const MIGRATIONS_FOLDER = "./migrations";
const MIGRATIONS_SCHEMA = "fable";
const MIGRATIONS_TABLE = "__drizzle_migrations";

async function ensureFableSchema(sql: postgres.Sql) {
  await sql`CREATE SCHEMA IF NOT EXISTS fable`;

  const extensionSchema = await sql<{ nspname: string }[]>`
    SELECT n.nspname
    FROM pg_namespace n
    WHERE n.nspname = 'extensions'
  `;

  if (extensionSchema.length === 0) {
    await sql`CREATE SCHEMA extensions`;
  }

  const installed = await sql<{ nspname: string }[]>`
    SELECT n.nspname
    FROM pg_extension e
    JOIN pg_namespace n ON n.oid = e.extnamespace
    WHERE e.extname = 'vector'
  `;

  if (installed.length === 0) {
    await sql`CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions`;
  } else if (installed[0]?.nspname !== "extensions") {
    throw new Error(
      `pgvector is installed in schema "${installed[0]?.nspname}", but Fable requires it in "extensions".`
    );
  }
}

(async () => {
  const connectionString = getMigrationDatabaseUrl();
  const sql = postgres(connectionString, {
    max: 1,
    ssl: databaseSslOption(connectionString),
    connection: {
      search_path: "fable, extensions",
    },
  });

  try {
    if (!fs.existsSync(MIGRATIONS_FOLDER)) {
      throw new Error("Migrations folder does not exist");
    }

    const migrationFiles = fs
      .readdirSync(MIGRATIONS_FOLDER)
      .filter((file) => file.endsWith(".sql"));
    console.log("Available migration files:", migrationFiles);

    await ensureFableSchema(sql);

    const db = drizzle(sql);
    await migrate(db, {
      migrationsFolder: MIGRATIONS_FOLDER,
      migrationsSchema: MIGRATIONS_SCHEMA,
      migrationsTable: MIGRATIONS_TABLE,
    });
    console.log("Migrations applied successfully");
  } catch (error) {
    console.error("Error applying migrations:", error);
    process.exit(1);
  } finally {
    await sql.end();
    console.log("Database connection closed");
  }
})();

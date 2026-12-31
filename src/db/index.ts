import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import {
  databaseSslOption,
  getRuntimeDatabaseUrl,
  isServerlessDatabaseUrl,
} from "./connection";

const connectionString = getRuntimeDatabaseUrl();
const serverless = isServerlessDatabaseUrl(connectionString);

export const client = postgres(connectionString, {
  max: serverless ? 1 : 10,
  prepare: !serverless,
  ssl: databaseSslOption(connectionString),
  idle_timeout: serverless ? 20 : undefined,
  connect_timeout: 15,
  connection: {
    search_path: "fable, extensions",
  },
});

export const db = drizzle(client, { schema });

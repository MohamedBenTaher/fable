import { afterAll, beforeAll, describe, expect, it } from "vitest";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { eq } from "drizzle-orm";
import * as schema from "@/db/schema";

const databaseUrl =
  process.env.PGVECTOR_TEST_DATABASE_URL ||
  "postgresql://postgres:password@127.0.0.1:5432/fable";

const sql = postgres(databaseUrl, {
  max: 1,
  connection: { search_path: "fable, extensions" },
});
const db = drizzle(sql, { schema });

function unitVector(hotIndex: number): number[] {
  return Array.from({ length: schema.EMBEDDING_DIMENSIONS }, (_, index) =>
    index === hotIndex ? 1 : 0
  );
}

async function canConnect(): Promise<boolean> {
  try {
    await sql`select 1`;
    return true;
  } catch {
    return false;
  }
}

describe("pgvector scoped search", () => {
  let available = false;
  let ownerId = 0;
  let otherUserId = 0;
  let ownerFileId = 0;
  let otherFileId = 0;

  beforeAll(async () => {
    available = await canConnect();
    if (!available) {
      return;
    }

    await sql`CREATE SCHEMA IF NOT EXISTS fable`;
    await sql`CREATE SCHEMA IF NOT EXISTS extensions`;
    await sql`CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions`;
    await migrate(db, {
      migrationsFolder: "./migrations",
      migrationsSchema: "fable",
      migrationsTable: "__drizzle_migrations",
    });

    const [owner] = await db
      .insert(schema.users)
      .values({ email: `owner-${Date.now()}@example.com` })
      .returning();
    const [other] = await db
      .insert(schema.users)
      .values({ email: `other-${Date.now()}@example.com` })
      .returning();

    ownerId = owner.id;
    otherUserId = other.id;

    const [ownerFile] = await db
      .insert(schema.files)
      .values({
        userId: ownerId,
        status: "complete",
        key: "owner-key",
        url: "https://example.com/owner.pdf",
        fileName: "owner.pdf",
        mimeType: "application/pdf",
        size: 12,
        uploadedAt: new Date(),
      })
      .returning();
    const [otherFile] = await db
      .insert(schema.files)
      .values({
        userId: otherUserId,
        status: "complete",
        key: "other-key",
        url: "https://example.com/other.pdf",
        fileName: "other.pdf",
        mimeType: "application/pdf",
        size: 12,
        uploadedAt: new Date(),
      })
      .returning();

    ownerFileId = ownerFile.id;
    otherFileId = otherFile.id;

    await db.insert(schema.documentChunks).values([
      {
        userId: ownerId,
        fileId: ownerFileId,
        chunkIndex: 0,
        content: "owner chunk about photosynthesis",
        embedding: unitVector(0),
      },
      {
        userId: otherUserId,
        fileId: otherFileId,
        chunkIndex: 0,
        content: "secret chunk from another user",
        embedding: unitVector(0),
      },
    ]);
  });

  afterAll(async () => {
    if (available && ownerId && otherUserId) {
      await db.delete(schema.users).where(eq(schema.users.id, ownerId));
      await db.delete(schema.users).where(eq(schema.users.id, otherUserId));
    }
    await sql.end();
  });

  it("returns only the signed-in user's chunks for that file", async () => {
    if (!available) {
      throw new Error(
        "Local Postgres with pgvector is required for this check"
      );
    }

    const { searchSimilarChunks } = await import("./document-chunks");
    const matches = await searchSimilarChunks({
      userId: ownerId,
      fileId: ownerFileId,
      embedding: unitVector(0),
      limit: 5,
    });

    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every((match) => match.content.includes("owner chunk"))).toBe(
      true
    );
    expect(
      matches.some((match) => match.content.includes("secret chunk"))
    ).toBe(false);
  });

  it("does not return another user's file even with the same embedding", async () => {
    if (!available) {
      throw new Error(
        "Local Postgres with pgvector is required for this check"
      );
    }

    const { searchSimilarChunks } = await import("./document-chunks");
    const matches = await searchSimilarChunks({
      userId: ownerId,
      fileId: otherFileId,
      embedding: unitVector(0),
      limit: 5,
    });

    expect(matches).toEqual([]);
  });
});

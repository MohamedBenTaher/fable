import { and, eq, sql } from "drizzle-orm";
import { db } from "../db";
import { documentChunks } from "../db/schema";

export type DocumentChunkInput = {
  userId: number;
  fileId: number;
  chunkIndex: number;
  content: string;
  embedding: number[];
};

export type DocumentChunkMatch = {
  id: number;
  content: string;
  chunkIndex: number;
  distance: number;
};

export function toPgVectorLiteral(embedding: number[]): string {
  if (embedding.length === 0) {
    throw new Error("Embedding must not be empty");
  }
  for (const value of embedding) {
    if (!Number.isFinite(value)) {
      throw new Error("Embedding contains a non-numeric value");
    }
  }
  return `[${embedding.join(",")}]`;
}

export function scopedChunkFilter(userId: number, fileId: number) {
  return and(
    eq(documentChunks.userId, userId),
    eq(documentChunks.fileId, fileId)
  );
}

export async function replaceFileChunks(
  userId: number,
  fileId: number,
  chunks: DocumentChunkInput[]
) {
  if (chunks.some((chunk) => chunk.userId !== userId || chunk.fileId !== fileId)) {
    throw new Error("Chunk ownership does not match the target file");
  }

  await db.transaction(async (tx) => {
    await tx
      .delete(documentChunks)
      .where(scopedChunkFilter(userId, fileId));

    if (chunks.length === 0) {
      return;
    }

    await tx.insert(documentChunks).values(
      chunks.map((chunk) => ({
        userId: chunk.userId,
        fileId: chunk.fileId,
        chunkIndex: chunk.chunkIndex,
        content: chunk.content,
        embedding: chunk.embedding,
      }))
    );
  });
}

export async function deleteFileChunks(userId: number, fileId: number) {
  await db
    .delete(documentChunks)
    .where(scopedChunkFilter(userId, fileId));
}

export async function searchSimilarChunks({
  userId,
  fileId,
  embedding,
  limit = 4,
}: {
  userId: number;
  fileId: number;
  embedding: number[];
  limit?: number;
}): Promise<DocumentChunkMatch[]> {
  const vectorLiteral = toPgVectorLiteral(embedding);
  const distance = sql<number>`${documentChunks.embedding} OPERATOR(extensions.<=>) ${vectorLiteral}::extensions.vector`;

  const rows = await db
    .select({
      id: documentChunks.id,
      content: documentChunks.content,
      chunkIndex: documentChunks.chunkIndex,
      distance,
    })
    .from(documentChunks)
    .where(scopedChunkFilter(userId, fileId))
    .orderBy(distance)
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    content: row.content,
    chunkIndex: row.chunkIndex,
    distance: Number(row.distance),
  }));
}

export async function countFileChunks(userId: number, fileId: number) {
  const [row] = await db
    .select({
      count: sql<number>`count(*)`,
    })
    .from(documentChunks)
    .where(scopedChunkFilter(userId, fileId));

  return Number(row?.count ?? 0);
}

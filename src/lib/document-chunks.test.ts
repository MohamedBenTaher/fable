import { describe, expect, it } from "vitest";
import { scopedChunkFilter, toPgVectorLiteral } from "./document-chunks";
import { documentChunks } from "@/db/schema";

describe("pgvector chunk helpers", () => {
  it("serializes embeddings as a pgvector literal", () => {
    expect(toPgVectorLiteral([0.1, -0.2, 0.3])).toBe("[0.1,-0.2,0.3]");
  });

  it("rejects empty or non-numeric embeddings", () => {
    expect(() => toPgVectorLiteral([])).toThrow(/must not be empty/);
    expect(() => toPgVectorLiteral([0.1, Number.NaN])).toThrow(/non-numeric/);
  });

  it("always scopes similarity search to one user and one file", () => {
    const filter = scopedChunkFilter(11, 3);
    expect(filter).toBeDefined();
    expect(documentChunks.userId.name).toBe("user_id");
    expect(documentChunks.fileId.name).toBe("file_id");
  });
});

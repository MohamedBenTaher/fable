import { EMBEDDING_DIMENSIONS } from "../db/schema";

const DEFAULT_BATCH_SIZE = 8;
const REQUEST_TIMEOUT_MS = 30000;
const SECRET_HEADER = "x-fable-embed-secret";

export type EmbedClient = {
  embedBatch: (texts: string[]) => Promise<number[][]>;
};

function getEmbedUrl(): string {
  if (process.env.FABLE_EMBED_URL) {
    return process.env.FABLE_EMBED_URL;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  if (!supabaseUrl) {
    throw new Error("SUPABASE_URL or FABLE_EMBED_URL is not set");
  }

  return `${supabaseUrl.replace(/\/$/, "")}/functions/v1/fable-embed`;
}

function getEmbedSecret(): string {
  const secret = process.env.FABLE_EMBED_SECRET;
  if (!secret) {
    throw new Error("FABLE_EMBED_SECRET is not set");
  }
  return secret;
}

function assertEmbedding(embedding: unknown, index: number): number[] {
  if (!Array.isArray(embedding) || embedding.length !== EMBEDDING_DIMENSIONS) {
    throw new Error(
      `Embedding at index ${index} must be a ${EMBEDDING_DIMENSIONS}-dimension vector`
    );
  }

  return embedding.map((value, valueIndex) => {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      throw new Error(
        `Embedding at index ${index} has a non-numeric value at ${valueIndex}`
      );
    }
    return numeric;
  });
}

async function requestEmbeddings(texts: string[]): Promise<number[][]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(getEmbedUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [SECRET_HEADER]: getEmbedSecret(),
      },
      body: JSON.stringify({ texts }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Embedding request failed: ${response.status} ${response.statusText}`
      );
    }

    const payload = (await response.json()) as { embeddings?: unknown };
    if (
      !Array.isArray(payload.embeddings) ||
      payload.embeddings.length !== texts.length
    ) {
      throw new Error("Embedding response did not include one vector per input");
    }

    return payload.embeddings.map((embedding, index) =>
      assertEmbedding(embedding, index)
    );
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Embedding request timed out");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

const defaultClient: EmbedClient = {
  embedBatch: requestEmbeddings,
};

let embedClient: EmbedClient = defaultClient;

export function setEmbedClient(client: EmbedClient | null) {
  embedClient = client ?? defaultClient;
}

export async function getEmbeddingsBatch(
  texts: string[],
  batchSize = DEFAULT_BATCH_SIZE
): Promise<number[][]> {
  if (texts.length === 0) {
    return [];
  }

  const embeddings: number[][] = [];

  for (let index = 0; index < texts.length; index += batchSize) {
    const batch = texts.slice(index, index + batchSize);
    const batchEmbeddings = await embedClient.embedBatch(batch);
    if (batchEmbeddings.length !== batch.length) {
      throw new Error("Embedding client returned the wrong number of vectors");
    }
    embeddings.push(
      ...batchEmbeddings.map((embedding, index) =>
        assertEmbedding(embedding, index)
      )
    );
  }

  return embeddings;
}

export async function getEmbeddings(text: string): Promise<number[]> {
  const [embedding] = await getEmbeddingsBatch([text], 1);
  if (!embedding) {
    throw new Error("Embedding request returned no vector");
  }
  return embedding;
}

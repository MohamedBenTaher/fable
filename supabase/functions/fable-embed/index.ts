const EMBEDDING_DIMENSIONS = 384;
const MAX_BATCH_SIZE = 32;
const MAX_TEXT_LENGTH = 8000;
const SECRET_HEADER = "x-fable-embed-secret";

const session = new Supabase.ai.Session("gte-small");

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function secretsMatch(provided: string, expected: string): boolean {
  if (provided.length !== expected.length) {
    return false;
  }

  let mismatch = 0;
  for (let i = 0; i < provided.length; i++) {
    mismatch |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}

function parseTexts(payload: unknown): string[] | null {
  if (!payload || typeof payload !== "object" || !("texts" in payload)) {
    return null;
  }

  const texts = (payload as { texts: unknown }).texts;
  if (!Array.isArray(texts) || texts.length === 0 || texts.length > MAX_BATCH_SIZE) {
    return null;
  }

  if (
    texts.some(
      (text) =>
        typeof text !== "string" ||
        text.trim().length === 0 ||
        text.length > MAX_TEXT_LENGTH
    )
  ) {
    return null;
  }

  return texts;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const expectedSecret = Deno.env.get("FABLE_EMBED_SECRET");
  const providedSecret = req.headers.get(SECRET_HEADER);

  if (!expectedSecret || !providedSecret || !secretsMatch(providedSecret, expectedSecret)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const texts = parseTexts(payload);
  if (!texts) {
    return jsonResponse(
      {
        error:
          "Request body must include texts: a non-empty array of up to 32 non-empty strings",
      },
      400
    );
  }

  try {
    const embeddings: number[][] = [];

    for (const text of texts) {
      const embedding = await session.run(text, {
        mean_pool: true,
        normalize: true,
      });

      if (!Array.isArray(embedding) || embedding.length !== EMBEDDING_DIMENSIONS) {
        return jsonResponse({ error: "Embedding model returned an unexpected vector" }, 500);
      }

      embeddings.push(embedding.map((value) => Number(value)));
    }

    return jsonResponse({ embeddings });
  } catch (error) {
    console.error("fable-embed failed:", error);
    return jsonResponse({ error: "Failed to generate embeddings" }, 500);
  }
});

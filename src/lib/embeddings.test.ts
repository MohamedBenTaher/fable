import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getEmbeddings,
  getEmbeddingsBatch,
  setEmbedClient,
} from "./embeddings";

function vector(fill: number): number[] {
  return Array.from({ length: 384 }, () => fill);
}

describe("embedding client", () => {
  afterEach(() => {
    setEmbedClient(null);
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns a mocked 384-dimension vector for one query", async () => {
    setEmbedClient({
      embedBatch: vi.fn().mockResolvedValue([vector(0.25)]),
    });

    await expect(getEmbeddings("photosynthesis")).resolves.toEqual(vector(0.25));
  });

  it("batches texts and preserves order", async () => {
    const embedBatch = vi
      .fn()
      .mockResolvedValueOnce([vector(0.1), vector(0.2)])
      .mockResolvedValueOnce([vector(0.3)]);
    setEmbedClient({ embedBatch });

    await expect(
      getEmbeddingsBatch(["one", "two", "three"], 2)
    ).resolves.toEqual([vector(0.1), vector(0.2), vector(0.3)]);
    expect(embedBatch).toHaveBeenCalledTimes(2);
    expect(embedBatch).toHaveBeenNthCalledWith(1, ["one", "two"]);
    expect(embedBatch).toHaveBeenNthCalledWith(2, ["three"]);
  });

  it("rejects a mocked vector with the wrong dimension", async () => {
    setEmbedClient({
      embedBatch: vi.fn().mockResolvedValue([[0.1, 0.2]]),
    });

    await expect(getEmbeddings("bad")).rejects.toThrow(/384-dimension/);
  });

  it("sends the shared secret header to the Edge Function", async () => {
    process.env.FABLE_EMBED_URL =
      "https://example.supabase.co/functions/v1/fable-embed";
    process.env.FABLE_EMBED_SECRET = "test-embed-secret";

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ embeddings: [vector(0.5)] }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getEmbeddings("query")).resolves.toEqual(vector(0.5));
    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.supabase.co/functions/v1/fable-embed",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "x-fable-embed-secret": "test-embed-secret",
        }),
        body: JSON.stringify({ texts: ["query"] }),
      })
    );
  });
});

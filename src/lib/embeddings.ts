import { pipeline, env as transformersEnv } from "@huggingface/transformers";

type EmbeddingArray = number[] | number[][];
type TensorLike = {
  data?: number[];
  tolist?: () => EmbeddingArray;
};

type PipelineResult = EmbeddingArray | TensorLike;

type EmbeddingModel = (
  text: string,
  options?: { pooling?: string; normalize?: boolean }
) => Promise<PipelineResult>;

let embedder: EmbeddingModel | null = null;

if (process.env.NETLIFY === "true") {
  transformersEnv.cacheDir = "/tmp/fable-transformers-cache";
}

export async function getEmbedder(): Promise<EmbeddingModel> {
  if (!embedder) {
    const pipelineInstance = await pipeline(
      "feature-extraction",
      "sentence-transformers/all-MiniLM-L6-v2"
    );

    embedder = async (text: string): Promise<PipelineResult> => {
      return pipelineInstance(text, {
        pooling: "mean",
        normalize: true,
      }) as PipelineResult;
    };
  }
  return embedder;
}

export async function getEmbeddings(text: string): Promise<number[]> {
  try {
    const embedder = await getEmbedder();
    const embedding = await embedder(text);

    let embeddingArray: number[];

    if (Array.isArray(embedding)) {
      if (typeof embedding[0] === "number") {
        embeddingArray = embedding as number[];
      } else if (Array.isArray(embedding[0])) {
        embeddingArray = embedding[0] as number[];
      } else {
        throw new Error("Unexpected array format");
      }
    } else if (embedding && typeof embedding === "object") {
      const tensorResult = embedding as TensorLike;

      if (tensorResult.data) {
        embeddingArray = Array.from(tensorResult.data);
      } else if (tensorResult.tolist) {
        const listed = tensorResult.tolist();
        if (Array.isArray(listed[0])) {
          embeddingArray = listed[0] as number[];
        } else {
          embeddingArray = listed as number[];
        }
      } else {
        throw new Error("Unknown tensor format");
      }
    } else {
      throw new Error("Unknown embedding output format");
    }

    if (!Array.isArray(embeddingArray) || embeddingArray.length === 0) {
      throw new Error("Invalid embedding output");
    }

    const validatedArray = embeddingArray.map((val, index) => {
      const num = Number(val);
      if (isNaN(num)) {
        throw new Error(`Non-numeric value at index ${index}: ${val}`);
      }
      return num;
    });

    if (validatedArray.length !== 384) {
      console.warn(
        `Unexpected embedding dimension: ${validatedArray.length}, expected 384`
      );
    }

    return validatedArray;
  } catch (error) {
    console.error("Error getting embeddings:", error);
    throw error;
  }
}

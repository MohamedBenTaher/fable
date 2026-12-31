import { eq } from "drizzle-orm";
import { UTApi } from "uploadthing/server";
import pdf from "pdf-parse";
import { db } from "../db";
import { files, UploadStatus } from "../db/schema";
import { getEmbeddings } from "./embeddings";
import { replaceFileChunks } from "./document-chunks";

export async function extractAndEmbedPDF(fileId: number, fileKey: string) {
  try {
    const [file] = await db
      .select()
      .from(files)
      .where(eq(files.id, fileId))
      .limit(1);

    if (!file) {
      return { success: false, error: "File not found" };
    }

    await db
      .update(files)
      .set({ status: "processing" as UploadStatus })
      .where(eq(files.id, fileId));

    const utapi = new UTApi();

    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error("PDF processing timeout")), 120000);
    });

    const processingPromise = async () => {
      let fileUrl: string | undefined;

      try {
        const signedUrlResponse = await utapi.getSignedURL(fileKey);
        fileUrl = signedUrlResponse.url;
      } catch (urlError) {
        console.error("Error getting signed URL:", urlError);
        fileUrl = `https://uploadthing-prod.s3.us-west-2.amazonaws.com/${fileKey}`;
      }

      if (!fileUrl) {
        throw new Error("Could not get file URL");
      }

      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch PDF: ${response.status} ${response.statusText}`
        );
      }

      const pdfBuffer = await response.arrayBuffer();
      const text = await extractTextFromPDF(Buffer.from(pdfBuffer));

      if (!text || text.trim().length === 0) {
        return { success: false, error: "No text content found in PDF" };
      }

      const chunks = splitTextIntoChunks(text, 800, 150);

      if (chunks.length === 0) {
        return { success: false, error: "No chunks created from PDF text" };
      }

      const storedChunks = [];
      let expectedDimension: number | null = null;

      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];

        try {
          const embeddingArray = await getEmbeddings(chunk);

          if (expectedDimension === null) {
            expectedDimension = embeddingArray.length;
          }

          if (embeddingArray.length !== expectedDimension) {
            console.error(
              `Chunk ${i + 1} embedding has dimension ${
                embeddingArray.length
              }, expected ${expectedDimension}. Skipping this chunk.`
            );
            continue;
          }

          storedChunks.push({
            userId: file.userId,
            fileId,
            chunkIndex: i,
            content: chunk,
            embedding: embeddingArray,
          });
        } catch (chunkError) {
          console.error(`Error processing chunk ${i + 1}:`, chunkError);
          continue;
        }
      }

      if (storedChunks.length === 0) {
        throw new Error("No embeddings were created successfully");
      }

      await replaceFileChunks(file.userId, fileId, storedChunks);

      return { success: true, chunksProcessed: storedChunks.length };
    };

    const result = (await Promise.race([
      processingPromise(),
      timeoutPromise,
    ])) as { success: boolean; error?: string; chunksProcessed?: number };

    await db
      .update(files)
      .set({
        status: (result.success ? "complete" : "failed") as UploadStatus,
      })
      .where(eq(files.id, fileId));

    return result;
  } catch (error) {
    console.error(`Error processing PDF for file ${fileId}:`, error);
    try {
      await db
        .update(files)
        .set({ status: "failed" as UploadStatus })
        .where(eq(files.id, fileId));
    } catch (statusError) {
      console.error("Failed to mark file as failed:", statusError);
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

async function extractTextFromPDF(pdfBuffer: Buffer): Promise<string> {
  try {
    const data = await pdf(pdfBuffer);
    return data.text;
  } catch (error) {
    console.error("Error parsing PDF:", error);
    throw new Error("Failed to extract text from PDF");
  }
}

function splitTextIntoChunks(
  text: string,
  chunkSize: number = 800,
  overlap: number = 150
): string[] {
  const chunks = [];

  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);

  let currentChunk = "";

  for (const paragraph of paragraphs) {
    if (
      (currentChunk + paragraph).length > chunkSize &&
      currentChunk.length > 0
    ) {
      chunks.push(currentChunk.trim());

      const words = currentChunk.split(/\s+/);
      const overlapWords = words.slice(-Math.floor(overlap / 10));
      currentChunk = overlapWords.join(" ") + " " + paragraph;
    } else {
      currentChunk += (currentChunk ? "\n\n" : "") + paragraph;
    }
  }

  if (currentChunk.trim().length > 0) {
    chunks.push(currentChunk.trim());
  }

  const finalChunks = [];
  for (const chunk of chunks) {
    if (chunk.length <= chunkSize) {
      finalChunks.push(chunk);
    } else {
      const sentences = chunk
        .split(/[.!?]+/)
        .filter((s) => s.trim().length > 0);
      let subChunk = "";

      for (const sentence of sentences) {
        if ((subChunk + sentence).length > chunkSize && subChunk.length > 0) {
          finalChunks.push(subChunk.trim() + ".");
          subChunk = sentence;
        } else {
          subChunk += (subChunk ? ". " : "") + sentence;
        }
      }

      if (subChunk.trim().length > 0) {
        finalChunks.push(subChunk.trim() + ".");
      }
    }
  }

  return finalChunks.filter((chunk) => chunk.length >= 30);
}

import { extractAndEmbedPDF } from "./pdf-processor";

export function getPdfProcessSecret(): string | undefined {
  return process.env.PDF_PROCESS_SECRET;
}

export function shouldUseNetlifyBackgroundProcessing(): boolean {
  return process.env.NETLIFY === "true";
}

export async function enqueuePdfProcessing(fileId: number, fileKey: string) {
  if (!shouldUseNetlifyBackgroundProcessing()) {
    void extractAndEmbedPDF(fileId, fileKey);
    return;
  }

  const secret = getPdfProcessSecret();
  if (!secret) {
    throw new Error("PDF_PROCESS_SECRET is required on Netlify");
  }

  const baseUrl =
    process.env.URL || process.env.HOST_NAME || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/.netlify/functions/process-pdf`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${secret}`,
    },
    body: JSON.stringify({ fileId, fileKey }),
  });

  if (!response.ok && response.status !== 202) {
    throw new Error(
      `Failed to enqueue PDF processing: ${response.status} ${response.statusText}`
    );
  }
}

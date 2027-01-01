import type { Config } from "@netlify/functions";
import { extractAndEmbedPDF } from "../../src/lib/pdf-processor";

type ProcessPdfPayload = {
  fileId?: number;
  fileKey?: string;
};

export default async (req: Request) => {
  const secret = process.env.PDF_PROCESS_SECRET;
  const authorization = req.headers.get("authorization");

  if (!secret || authorization !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const payload = (await req.json()) as ProcessPdfPayload;
  const fileId = Number(payload.fileId);
  const fileKey = payload.fileKey;

  if (!Number.isInteger(fileId) || fileId <= 0 || !fileKey) {
    return new Response("Invalid payload", { status: 400 });
  }

  await extractAndEmbedPDF(fileId, fileKey);
};

export const config: Config = {
  background: true,
};

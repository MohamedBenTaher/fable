import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  FABLE_PDF_BUCKET,
  MAX_PDF_BYTES,
  SIGNED_DOWNLOAD_TTL_SECONDS,
  isPdfMagic,
} from "./pdf-upload";

export type PdfObjectInfo = {
  size: number;
  mimeType: string | null;
};

let cachedClient: SupabaseClient | null = null;

export function isPdfStorageConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function getPdfStorageClient(): SupabaseClient {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase Storage is not configured");
  }

  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}

function splitObjectKey(objectKey: string): { folder: string; name: string } {
  const separator = objectKey.lastIndexOf("/");
  if (separator <= 0 || separator === objectKey.length - 1) {
    throw new Error("Invalid PDF storage key");
  }

  return {
    folder: objectKey.slice(0, separator),
    name: objectKey.slice(separator + 1),
  };
}

function storageObjectUrl(objectKey: string): string {
  const supabaseUrl = process.env.SUPABASE_URL;
  if (!supabaseUrl) {
    throw new Error("SUPABASE_URL is not set");
  }

  const encodedKey = objectKey
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");

  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/authenticated/${FABLE_PDF_BUCKET}/${encodedKey}`;
}

function serviceRoleHeaders(): HeadersInit {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  }

  return {
    Authorization: `Bearer ${serviceRoleKey}`,
    apikey: serviceRoleKey,
  };
}

export async function createPdfSignedUploadUrl(objectKey: string): Promise<{
  signedUrl: string;
  token: string;
  path: string;
}> {
  const { data, error } = await getPdfStorageClient()
    .storage.from(FABLE_PDF_BUCKET)
    .createSignedUploadUrl(objectKey);

  if (error || !data?.signedUrl || !data.token) {
    throw new Error(error?.message || "Failed to create a signed upload URL");
  }

  return {
    signedUrl: data.signedUrl,
    token: data.token,
    path: data.path,
  };
}

export async function createPdfSignedDownloadUrl(
  objectKey: string
): Promise<string> {
  const { data, error } = await getPdfStorageClient()
    .storage.from(FABLE_PDF_BUCKET)
    .createSignedUrl(objectKey, SIGNED_DOWNLOAD_TTL_SECONDS);

  if (error || !data?.signedUrl) {
    throw new Error(error?.message || "Failed to create a signed download URL");
  }

  return data.signedUrl;
}

export async function getPdfObjectInfo(
  objectKey: string
): Promise<PdfObjectInfo | null> {
  const { folder, name } = splitObjectKey(objectKey);
  const { data, error } = await getPdfStorageClient()
    .storage.from(FABLE_PDF_BUCKET)
    .list(folder, { search: name, limit: 20 });

  if (error) {
    throw new Error(error.message || "Failed to inspect stored PDF");
  }

  const match = data?.find((item) => item.name === name);
  if (!match) {
    return null;
  }

  const metadata = (match.metadata ?? {}) as {
    size?: unknown;
    mimetype?: unknown;
  };
  const size = Number(metadata.size);
  if (!Number.isFinite(size) || size <= 0) {
    throw new Error("Stored PDF is missing a valid size");
  }

  const mimeType =
    typeof metadata.mimetype === "string" ? metadata.mimetype : null;

  return { size, mimeType };
}

export async function readPdfMagicBytes(objectKey: string): Promise<Uint8Array> {
  const response = await fetch(storageObjectUrl(objectKey), {
    method: "GET",
    headers: {
      ...serviceRoleHeaders(),
      Range: "bytes=0-4",
    },
  });

  if (!response.ok && response.status !== 206) {
    throw new Error(
      `Failed to read stored PDF: ${response.status} ${response.statusText}`
    );
  }

  return new Uint8Array(await response.arrayBuffer()).slice(0, 5);
}

export async function assertStoredPdfIsValid(
  objectKey: string,
  expectedSize: number
): Promise<void> {
  const info = await getPdfObjectInfo(objectKey);
  if (!info) {
    throw new Error("Uploaded PDF was not found in storage");
  }

  if (info.size > MAX_PDF_BYTES || info.size !== expectedSize) {
    throw new Error("Uploaded PDF size does not match the declared file");
  }

  if (info.mimeType && !info.mimeType.toLowerCase().includes("pdf")) {
    throw new Error("Stored file is not a PDF");
  }

  const magic = await readPdfMagicBytes(objectKey);
  if (!isPdfMagic(magic)) {
    throw new Error("Stored file is not a PDF");
  }
}

export async function downloadPdfObject(objectKey: string): Promise<Buffer> {
  const { data, error } = await getPdfStorageClient()
    .storage.from(FABLE_PDF_BUCKET)
    .download(objectKey);

  if (error || !data) {
    throw new Error(error?.message || "Failed to download PDF from storage");
  }

  return Buffer.from(await data.arrayBuffer());
}

export async function deletePdfObject(objectKey: string): Promise<void> {
  if (!objectKey) {
    return;
  }

  const { error } = await getPdfStorageClient()
    .storage.from(FABLE_PDF_BUCKET)
    .remove([objectKey]);

  if (error) {
    throw new Error(error.message || "Failed to delete PDF from storage");
  }
}

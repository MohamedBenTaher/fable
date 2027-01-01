export const FABLE_PDF_BUCKET = "fable-pdfs";
export const MAX_PDF_BYTES = 4 * 1024 * 1024;
export const PDF_MIME_TYPE = "application/pdf";
export const SIGNED_DOWNLOAD_TTL_SECONDS = 120;

export type PdfUploadMeta = {
  fileName: string;
  size: number;
  mimeType: string;
};

export type PdfUploadValidation =
  | { ok: true; value: PdfUploadMeta }
  | { ok: false; error: string };

export function pdfObjectKey(userId: number, fileId: number): string {
  return `${userId}/${fileId}.pdf`;
}

export function pdfStorageUrl(objectKey: string): string {
  return `${FABLE_PDF_BUCKET}/${objectKey}`;
}

export function isPdfMagic(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46
  );
}

function asTrimmedString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asPositiveInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value > 0) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return null;
}

export function validatePdfUploadMeta(input: {
  fileName: unknown;
  size: unknown;
  mimeType: unknown;
}): PdfUploadValidation {
  const fileName = asTrimmedString(input.fileName);
  if (!fileName) {
    return { ok: false, error: "File name is required" };
  }

  if (!fileName.toLowerCase().endsWith(".pdf")) {
    return { ok: false, error: "Only PDF files are allowed" };
  }

  const size = asPositiveInt(input.size);
  if (!size) {
    return { ok: false, error: "File size is required" };
  }

  if (size > MAX_PDF_BYTES) {
    return { ok: false, error: "PDF must be 4MB or smaller" };
  }

  const mimeType = asTrimmedString(input.mimeType) ?? PDF_MIME_TYPE;
  if (mimeType !== PDF_MIME_TYPE) {
    return { ok: false, error: "Only PDF files are allowed" };
  }

  return {
    ok: true,
    value: {
      fileName,
      size,
      mimeType: PDF_MIME_TYPE,
    },
  };
}

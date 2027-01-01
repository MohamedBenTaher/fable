import { describe, expect, it } from "vitest";
import {
  MAX_PDF_BYTES,
  isPdfMagic,
  pdfObjectKey,
  pdfStorageUrl,
  validatePdfUploadMeta,
} from "./pdf-upload";

describe("PDF upload helpers", () => {
  it("builds a per-user storage key", () => {
    expect(pdfObjectKey(11, 42)).toBe("11/42.pdf");
    expect(pdfStorageUrl("11/42.pdf")).toBe("fable-pdfs/11/42.pdf");
  });

  it("accepts a PDF within the size limit", () => {
    expect(
      validatePdfUploadMeta({
        fileName: "notes.pdf",
        size: 1024,
        mimeType: "application/pdf",
      })
    ).toEqual({
      ok: true,
      value: {
        fileName: "notes.pdf",
        size: 1024,
        mimeType: "application/pdf",
      },
    });
  });

  it("rejects non-PDF files and oversized uploads", () => {
    expect(
      validatePdfUploadMeta({
        fileName: "notes.txt",
        size: 1024,
        mimeType: "text/plain",
      }).ok
    ).toBe(false);

    expect(
      validatePdfUploadMeta({
        fileName: "notes.pdf",
        size: MAX_PDF_BYTES + 1,
        mimeType: "application/pdf",
      })
    ).toEqual({ ok: false, error: "PDF must be 4MB or smaller" });
  });

  it("detects PDF magic bytes", () => {
    expect(isPdfMagic(Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d]))).toBe(
      true
    );
    expect(isPdfMagic(Uint8Array.from([0x00, 0x50, 0x44, 0x46]))).toBe(false);
  });
});

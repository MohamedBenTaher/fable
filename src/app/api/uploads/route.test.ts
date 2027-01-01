import { beforeEach, describe, expect, it, vi } from "vitest";

const getCurrentUser = vi.fn();
const createFile = vi.fn();
const updateFileKeyAndStatus = vi.fn();
const deleteFile = vi.fn();
const isPdfStorageConfigured = vi.fn();
const createPdfSignedUploadUrl = vi.fn();

vi.mock("@/lib/session", () => ({
  getCurrentUser,
}));

vi.mock("@/data-access/files", () => ({
  createFile,
  updateFileKeyAndStatus,
  deleteFile,
}));

vi.mock("@/lib/pdf-storage", () => ({
  isPdfStorageConfigured,
  createPdfSignedUploadUrl,
}));

describe("PDF upload start API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isPdfStorageConfigured.mockReturnValue(true);
  });

  it("rejects unauthenticated uploads", async () => {
    getCurrentUser.mockResolvedValue(undefined);
    const { POST } = await import("./route");
    const response = await POST(
      new Request("http://localhost:3000/api/uploads", {
        method: "POST",
        body: JSON.stringify({
          fileName: "notes.pdf",
          size: 1024,
          mimeType: "application/pdf",
        }),
      })
    );

    expect(response.status).toBe(401);
    expect(createFile).not.toHaveBeenCalled();
  });

  it("rejects non-PDF metadata before creating a record", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    const { POST } = await import("./route");
    const response = await POST(
      new Request("http://localhost:3000/api/uploads", {
        method: "POST",
        body: JSON.stringify({
          fileName: "notes.txt",
          size: 1024,
          mimeType: "text/plain",
        }),
      })
    );

    expect(response.status).toBe(400);
    expect(createFile).not.toHaveBeenCalled();
  });

  it("returns a signed upload URL for the signed-in user", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    createFile.mockResolvedValue({ id: 42 });
    createPdfSignedUploadUrl.mockResolvedValue({
      signedUrl: "https://example.supabase.co/upload",
      token: "upload-token",
      path: "11/42.pdf",
    });

    const { POST } = await import("./route");
    const response = await POST(
      new Request("http://localhost:3000/api/uploads", {
        method: "POST",
        body: JSON.stringify({
          fileName: "notes.pdf",
          size: 1024,
          mimeType: "application/pdf",
        }),
      })
    );
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(createFile).toHaveBeenCalledWith(11, "", "notes.pdf", 1024, "pending");
    expect(updateFileKeyAndStatus).toHaveBeenCalledWith(
      42,
      "11/42.pdf",
      "pending"
    );
    expect(createPdfSignedUploadUrl).toHaveBeenCalledWith("11/42.pdf");
    expect(payload).toEqual({
      fileId: 42,
      key: "11/42.pdf",
      signedUrl: "https://example.supabase.co/upload",
      token: "upload-token",
    });
  });
});

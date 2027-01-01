import { beforeEach, describe, expect, it, vi } from "vitest";

const getCurrentUser = vi.fn();
const getFile = vi.fn();
const deleteFile = vi.fn();
const updateFileKeyAndStatus = vi.fn();
const isPdfStorageConfigured = vi.fn();
const assertStoredPdfIsValid = vi.fn();
const deletePdfObject = vi.fn();
const enqueuePdfProcessing = vi.fn();

vi.mock("@/lib/session", () => ({
  getCurrentUser,
}));

vi.mock("@/data-access/files", () => ({
  getFile,
  deleteFile,
  updateFileKeyAndStatus,
}));

vi.mock("@/lib/pdf-storage", () => ({
  isPdfStorageConfigured,
  assertStoredPdfIsValid,
  deletePdfObject,
}));

vi.mock("@/lib/pdf-processing-job", () => ({
  enqueuePdfProcessing,
}));

describe("PDF upload complete API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isPdfStorageConfigured.mockReturnValue(true);
  });

  it("completes a pending upload owned by the signed-in user", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue({
      id: 42,
      userId: 11,
      key: "11/42.pdf",
      size: 1024,
      status: "pending",
    });
    assertStoredPdfIsValid.mockResolvedValue(undefined);
    enqueuePdfProcessing.mockResolvedValue(undefined);

    const { POST } = await import("./route");
    const response = await POST(
      new Request("http://localhost:3000/api/uploads/complete", {
        method: "POST",
        body: JSON.stringify({ fileId: 42 }),
      })
    );

    expect(response.status).toBe(200);
    expect(getFile).toHaveBeenCalledWith(42, 11);
    expect(assertStoredPdfIsValid).toHaveBeenCalledWith("11/42.pdf", 1024);
    expect(updateFileKeyAndStatus).toHaveBeenCalledWith(
      42,
      "11/42.pdf",
      "processing"
    );
    expect(enqueuePdfProcessing).toHaveBeenCalledWith(42, "11/42.pdf");
  });

  it("deletes an invalid stored object instead of processing it", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue({
      id: 42,
      userId: 11,
      key: "11/42.pdf",
      size: 1024,
      status: "pending",
    });
    assertStoredPdfIsValid.mockRejectedValue(new Error("Stored file is not a PDF"));

    const { POST } = await import("./route");
    const response = await POST(
      new Request("http://localhost:3000/api/uploads/complete", {
        method: "POST",
        body: JSON.stringify({ fileId: 42 }),
      })
    );

    expect(response.status).toBe(400);
    expect(deletePdfObject).toHaveBeenCalledWith("11/42.pdf");
    expect(deleteFile).toHaveBeenCalledWith(42, 11);
    expect(enqueuePdfProcessing).not.toHaveBeenCalled();
  });
});

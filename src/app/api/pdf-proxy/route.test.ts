import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const getCurrentUser = vi.fn();
const getFile = vi.fn();
const isPdfStorageConfigured = vi.fn();
const createPdfSignedDownloadUrl = vi.fn();

vi.mock("@/lib/session", () => ({
  getCurrentUser,
}));

vi.mock("@/data-access/files", () => ({
  getFile,
}));

vi.mock("@/lib/pdf-storage", () => ({
  isPdfStorageConfigured,
  createPdfSignedDownloadUrl,
}));

describe("PDF signed download API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isPdfStorageConfigured.mockReturnValue(true);
  });

  it("returns a short-lived signed URL for the owner", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue({ id: 3, userId: 11, key: "11/3.pdf" });
    createPdfSignedDownloadUrl.mockResolvedValue(
      "https://example.supabase.co/signed-download"
    );

    const { GET } = await import("./route");
    const response = await GET(
      new NextRequest("http://localhost:3000/api/pdf-proxy?fileId=3")
    );
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(getFile).toHaveBeenCalledWith(3, 11);
    expect(createPdfSignedDownloadUrl).toHaveBeenCalledWith("11/3.pdf");
    expect(payload).toEqual({
      url: "https://example.supabase.co/signed-download",
    });
  });
});

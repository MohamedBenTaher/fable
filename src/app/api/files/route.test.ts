import { beforeEach, describe, expect, it, vi } from "vitest";

const getCurrentUser = vi.fn();
const getFile = vi.fn();
const deleteFile = vi.fn();
const deletePdfObject = vi.fn();
const isPdfStorageConfigured = vi.fn();

vi.mock("@/lib/session", () => ({
  getCurrentUser,
}));

vi.mock("@/data-access/files", () => ({
  getFile,
  deleteFile,
}));

vi.mock("@/lib/pdf-storage", () => ({
  deletePdfObject,
  isPdfStorageConfigured,
}));

describe("files API ownership", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isPdfStorageConfigured.mockReturnValue(true);
  });

  it("rejects unauthenticated reads", async () => {
    getCurrentUser.mockResolvedValue(undefined);
    const { GET } = await import("./route");
    const response = await GET(
      new Request("http://localhost:3000/api/files?fileId=1")
    );
    expect(response.status).toBe(401);
    expect(getFile).not.toHaveBeenCalled();
  });

  it("reads a file only for the signed-in owner", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue({ id: 3, userId: 11, fileName: "notes.pdf" });
    const { GET } = await import("./route");
    const response = await GET(
      new Request("http://localhost:3000/api/files?fileId=3&userId=99")
    );
    expect(response.status).toBe(200);
    expect(getFile).toHaveBeenCalledWith(3, 11);
  });

  it("does not return another user's file", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue(null);
    const { GET } = await import("./route");
    const response = await GET(
      new Request("http://localhost:3000/api/files?fileId=3")
    );
    expect(response.status).toBe(404);
    expect(getFile).toHaveBeenCalledWith(3, 11);
  });

  it("deletes a file and its storage object only for the signed-in owner", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue({ id: 3, userId: 11, key: "11/3.pdf" });
    deleteFile.mockResolvedValue({ id: 3 });
    deletePdfObject.mockResolvedValue(undefined);
    const { DELETE } = await import("./route");
    const response = await DELETE(
      new Request("http://localhost:3000/api/files", {
        method: "DELETE",
        body: JSON.stringify({ fileId: 3 }),
      })
    );
    expect(response.status).toBe(200);
    expect(getFile).toHaveBeenCalledWith(3, 11);
    expect(deletePdfObject).toHaveBeenCalledWith("11/3.pdf");
    expect(deleteFile).toHaveBeenCalledWith(3, 11);
  });

  it("does not delete another user's file", async () => {
    getCurrentUser.mockResolvedValue({ id: 11 });
    getFile.mockResolvedValue(null);
    const { DELETE } = await import("./route");
    const response = await DELETE(
      new Request("http://localhost:3000/api/files", {
        method: "DELETE",
        body: JSON.stringify({ fileId: 3 }),
      })
    );
    expect(response.status).toBe(404);
    expect(deletePdfObject).not.toHaveBeenCalled();
    expect(deleteFile).not.toHaveBeenCalled();
  });
});

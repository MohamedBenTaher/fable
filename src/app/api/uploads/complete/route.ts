import { NextResponse } from "next/server";
import {
  deleteFile,
  getFile,
  updateFileKeyAndStatus,
} from "@/data-access/files";
import { UploadStatus } from "@/db/schema";
import { parsePositiveInt } from "@/lib/file-ownership";
import { enqueuePdfProcessing } from "@/lib/pdf-processing-job";
import {
  assertStoredPdfIsValid,
  deletePdfObject,
  isPdfStorageConfigured,
} from "@/lib/pdf-storage";
import { getCurrentUser } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isPdfStorageConfigured()) {
      return NextResponse.json(
        { error: "File storage is not configured" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const fileId = parsePositiveInt(body?.fileId);
    if (!fileId) {
      return NextResponse.json(
        { error: "File ID is required" },
        { status: 400 }
      );
    }

    const file = await getFile(fileId, user.id);
    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    if (file.status !== "pending") {
      return NextResponse.json(
        { error: "File is not waiting for upload completion" },
        { status: 409 }
      );
    }

    try {
      await assertStoredPdfIsValid(file.key, file.size);
    } catch (error) {
      console.error("Uploaded PDF failed validation:", error);
      try {
        await deletePdfObject(file.key);
      } catch (deleteError) {
        console.error("Failed to delete invalid PDF object:", deleteError);
      }
      await deleteFile(file.id, user.id);
      return NextResponse.json(
        {
          error:
            error instanceof Error ? error.message : "Uploaded PDF is invalid",
        },
        { status: 400 }
      );
    }

    await updateFileKeyAndStatus(file.id, file.key, UploadStatus.Processing);

    try {
      await enqueuePdfProcessing(file.id, file.key);
    } catch (processingError) {
      console.error(
        `Failed to start PDF processing for ${file.id}:`,
        processingError
      );
      await updateFileKeyAndStatus(file.id, file.key, UploadStatus.Failed);
    }

    return NextResponse.json(
      { fileId: file.id, key: file.key },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to complete PDF upload:", error);
    return NextResponse.json(
      { error: "Failed to complete upload" },
      { status: 500 }
    );
  }
}

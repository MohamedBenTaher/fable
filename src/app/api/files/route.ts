import { NextResponse } from "next/server";
import { deleteFile, getFile } from "@/data-access/files";
import { getCurrentUser } from "@/lib/session";
import { parsePositiveInt } from "@/lib/file-ownership";
import {
  deletePdfObject,
  isPdfStorageConfigured,
} from "@/lib/pdf-storage";

export async function DELETE(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    if (file.key && isPdfStorageConfigured()) {
      try {
        await deletePdfObject(file.key);
      } catch (storageError) {
        console.error("Failed to delete PDF from storage:", storageError);
        return NextResponse.json(
          { error: "Failed to delete file" },
          { status: 500 }
        );
      }
    }

    const deleted = await deleteFile(fileId, user.id);
    if (!deleted) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "File deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to delete file:", error);
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(req.url);
    const fileId = parsePositiveInt(url.searchParams.get("fileId"));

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

    return NextResponse.json(file, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch file:", error);
    return NextResponse.json(
      { error: "Failed to fetch file" },
      { status: 500 }
    );
  }
}

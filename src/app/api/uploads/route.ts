import { NextResponse } from "next/server";
import { createFile, deleteFile, updateFileKeyAndStatus } from "@/data-access/files";
import { UploadStatus } from "@/db/schema";
import { getCurrentUser } from "@/lib/session";
import {
  createPdfSignedUploadUrl,
  isPdfStorageConfigured,
} from "@/lib/pdf-storage";
import { pdfObjectKey, validatePdfUploadMeta } from "@/lib/pdf-upload";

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
    const validation = validatePdfUploadMeta({
      fileName: body?.fileName,
      size: body?.size,
      mimeType: body?.mimeType,
    });

    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const createdFile = await createFile(
      user.id,
      "",
      validation.value.fileName,
      validation.value.size,
      UploadStatus.Pending
    );

    if (!createdFile) {
      return NextResponse.json(
        { error: "Failed to create file record" },
        { status: 500 }
      );
    }

    const objectKey = pdfObjectKey(user.id, createdFile.id);

    try {
      await updateFileKeyAndStatus(
        createdFile.id,
        objectKey,
        UploadStatus.Pending
      );
      const signedUpload = await createPdfSignedUploadUrl(objectKey);

      return NextResponse.json(
        {
          fileId: createdFile.id,
          key: objectKey,
          signedUrl: signedUpload.signedUrl,
          token: signedUpload.token,
        },
        { status: 200 }
      );
    } catch (error) {
      console.error("Failed to prepare PDF upload:", error);
      await deleteFile(createdFile.id, user.id);
      return NextResponse.json(
        { error: "Failed to prepare upload" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Failed to start PDF upload:", error);
    return NextResponse.json(
      { error: "Failed to start upload" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { getFile } from "@/data-access/files";
import {
  createPdfSignedDownloadUrl,
  isPdfStorageConfigured,
} from "@/lib/pdf-storage";

export async function GET(request: NextRequest) {
  const fileId = request.nextUrl.searchParams.get("fileId");

  if (!fileId) {
    return new NextResponse("File ID is required", { status: 400 });
  }

  try {
    const user = await getCurrentUser();
    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const file = await getFile(Number(fileId), user.id);
    if (!file) {
      return new NextResponse("File not found", { status: 404 });
    }

    if (!isPdfStorageConfigured()) {
      return new NextResponse("File storage is not configured", { status: 503 });
    }

    const signedUrl = await createPdfSignedDownloadUrl(file.key);
    return NextResponse.json({ url: signedUrl }, { status: 200 });
  } catch (error) {
    console.error("Error fetching PDF:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

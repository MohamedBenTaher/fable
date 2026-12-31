import { createFile, updateFileKeyAndStatus } from "@/data-access/files";
import { getCurrentUser } from "@/lib/session";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { UploadStatus } from "@/db/schema";
import { enqueuePdfProcessing } from "@/lib/pdf-processing-job";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({ pdf: { maxFileSize: "4MB" } })
    .middleware(async ({}) => {
      const user = await getCurrentUser();

      if (!user) throw new UploadThingError("Unauthorized");

      return { userId: user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      try {
        const createdFile = await createFile(
          metadata.userId,
          file.key,
          file.name,
          file.size
        );

        try {
          await updateFileKeyAndStatus(
            createdFile.id,
            file.key,
            "processing" as UploadStatus
          );
        } catch (updateError) {
          console.error("Error updating file status:", updateError);
        }

        try {
          await enqueuePdfProcessing(createdFile.id, file.key);
        } catch (processingError) {
          console.error(
            `Failed to start PDF processing for ${createdFile.id}:`,
            processingError
          );
          await updateFileKeyAndStatus(
            createdFile.id,
            file.key,
            "failed" as UploadStatus
          );
        }

        return { uploadedBy: metadata.userId, fileId: createdFile.id };
      } catch (error) {
        console.error("Error in onUploadComplete:", error);
        throw new UploadThingError("Failed to process upload");
      }
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;

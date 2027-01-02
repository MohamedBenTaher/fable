"use client";

import React, { useCallback, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { useDropzone } from "react-dropzone";
import { File, Loader2, Upload, CheckCircle } from "lucide-react";
import { Progress } from "./ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { MAX_PDF_BYTES, PDF_MIME_TYPE } from "@/lib/pdf-upload";

interface User {
  id: number;
  email: string;
}

function uploadPdfToSignedUrl(
  signedUrl: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("PUT", signedUrl);
    request.setRequestHeader("Content-Type", PDF_MIME_TYPE);

    request.upload.onprogress = (event) => {
      if (!event.lengthComputable) {
        return;
      }
      onProgress(Math.min(95, Math.round((event.loaded / event.total) * 95)));
    };

    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        resolve();
        return;
      }
      reject(new Error("Upload failed"));
    };

    request.onerror = () => {
      reject(new Error("Upload failed"));
    };

    request.send(file);
  });
}

const UploadDropZone = ({ user }: { user: User }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const fetchUploadedFile = useCallback(
    async (fileId: number, userId: number) => {
      try {
        const params = new URLSearchParams({
          fileId: fileId.toString(),
          userId: userId.toString(),
        });

        const response = await fetch(`/api/files?${params.toString()}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch file");
        }

        await response.json();

        toast({
          title: "File uploaded",
          description: "Your PDF is processing. Chat will unlock when it is ready.",
        });

        router.push(`/dashboard/${fileId}`);
      } catch (error) {
        console.error("Failed to fetch file:", error);
        toast({
          title: "Upload failed",
          description:
            "There was an error uploading your file. Please try again.",
          variant: "destructive",
        });
      }
    },
    [toast, router]
  );

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const selectedFile = acceptedFiles[0];
      if (!selectedFile) return;

      setUploading(true);
      setUploadStatus("Uploading…");
      setUploadProgress(0);
      setIsComplete(false);

      try {
        const startResponse = await fetch("/api/uploads", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fileName: selectedFile.name,
            size: selectedFile.size,
            mimeType: selectedFile.type || PDF_MIME_TYPE,
          }),
        });

        const startPayload = (await startResponse.json()) as {
          fileId?: number;
          signedUrl?: string;
          error?: string;
        };

        if (!startResponse.ok || !startPayload.fileId || !startPayload.signedUrl) {
          throw new Error(startPayload.error || "Upload failed");
        }

        await uploadPdfToSignedUrl(
          startPayload.signedUrl,
          selectedFile,
          setUploadProgress
        );

        const completeResponse = await fetch("/api/uploads/complete", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fileId: startPayload.fileId }),
        });

        const completePayload = (await completeResponse.json()) as {
          fileId?: number;
          error?: string;
        };

        if (!completeResponse.ok || !completePayload.fileId) {
          throw new Error(completePayload.error || "Upload failed");
        }

        setUploadProgress(100);
        setUploadStatus("Processing PDF…");
        setIsComplete(true);

        setTimeout(() => {
          fetchUploadedFile(completePayload.fileId!, user.id);
        }, 1000);
      } catch (error) {
        setUploading(false);
        setUploadProgress(0);
        setUploadStatus("");
        setIsComplete(false);
        console.error("Upload error:", error);
        toast({
          title: "Upload failed",
          description:
            error instanceof Error
              ? error.message
              : "There was an error uploading your file. Please try again.",
          variant: "destructive",
        });
      }
    },
    [fetchUploadedFile, user.id, toast]
  );

  const { getRootProps, getInputProps, acceptedFiles, isDragActive } =
    useDropzone({
      onDrop,
      accept: { "application/pdf": [".pdf"] },
      maxSize: MAX_PDF_BYTES,
      multiple: false,
    });

  return (
    <div className="pt-2">
      <div
        {...getRootProps({
          role: "button",
          "aria-label": "Upload a PDF, or drop a file here",
        })}
        className={cn(
          "cursor-pointer rounded-lg border border-dashed border-input bg-muted/40 px-6 py-10 text-center transition-[border-color,background-color] duration-150 ease-out",
          isDragActive
            ? "border-foreground bg-accent"
            : "hover:border-foreground/40 hover:bg-accent/60",
          uploading && "pointer-events-none"
        )}
      >
        <input {...getInputProps({ "aria-label": "Choose a PDF file" })} />

        <div className="flex flex-col items-center gap-4">
          {!uploading ? (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-background shadow-raised">
                <Upload className="h-5 w-5 text-foreground" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-semibold">
                  {isDragActive ? "Drop your PDF here" : "Upload a PDF"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Drag and drop a file here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground">PDF up to 4MB</p>
              </div>
            </>
          ) : (
            <div className="w-full max-w-sm space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-background shadow-raised">
                {isComplete ? (
                  <CheckCircle className="h-5 w-5 text-foreground" />
                ) : (
                  <Loader2 className="h-5 w-5 animate-spin text-foreground motion-reduce:animate-none" />
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold">{uploadStatus}</h3>
                <Progress value={uploadProgress} className="h-1.5" />
                <p className="text-sm tabular-nums text-muted-foreground">
                  {uploadProgress}% complete
                </p>
              </div>
            </div>
          )}

          {acceptedFiles[0] && !uploading && (
            <div className="flex w-full max-w-sm items-center gap-3 rounded-md bg-background px-3 py-3 text-left shadow-raised">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted">
                <File className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {acceptedFiles[0].name}
                </p>
                <p className="text-xs tabular-nums text-muted-foreground">
                  {(acceptedFiles[0].size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function UploadButton({ user }: { user: User }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg">
          <Upload className="mr-2 h-4 w-4" />
          Upload PDF
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload a document</DialogTitle>
          <DialogDescription>
            Choose one PDF up to 4MB. Chat unlocks after processing finishes.
          </DialogDescription>
        </DialogHeader>
        <UploadDropZone user={user} />
      </DialogContent>
    </Dialog>
  );
}

export default UploadButton;

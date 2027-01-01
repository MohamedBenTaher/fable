"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { File } from "@/db/schema";

type FileStatus = "pending" | "processing" | "complete" | "failed";

function asFileStatus(status: File["status"]): FileStatus {
  switch (status) {
    case "pending":
    case "processing":
    case "complete":
    case "failed":
      return status;
    default:
      return "pending";
  }
}
import { format } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import DeleteButton from "./delete-button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface FileListProps {
  initialFiles: File[];
}

function statusCopy(status: FileStatus) {
  switch (status) {
    case "complete":
      return "Ready to chat";
    case "processing":
      return "Processing PDF…";
    case "failed":
      return "Processing failed";
    case "pending":
      return "Waiting to process";
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

function statusClass(status: FileStatus) {
  switch (status) {
    case "complete":
      return "text-foreground";
    case "processing":
    case "pending":
      return "text-muted-foreground";
    case "failed":
      return "text-destructive";
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

const FileList: React.FC<FileListProps> = ({ initialFiles }) => {
  const [files, setFiles] = useState(initialFiles);
  const router = useRouter();

  useEffect(() => {
    setFiles(initialFiles);
  }, [initialFiles]);

  useEffect(() => {
    const hasPending = files.some(
      (file) => file.status === "pending" || file.status === "processing"
    );
    if (!hasPending) {
      return;
    }

    const interval = window.setInterval(() => {
      router.refresh();
    }, 2500);

    return () => window.clearInterval(interval);
  }, [files, router]);

  const handleDeleteSuccess = (deletedFileId: number) => {
    setFiles(files.filter((file) => file.id !== deletedFileId));
  };

  if (files.length === 0) {
    return (
      <div className="rounded-lg bg-card px-6 py-12 shadow-raised">
        <h2 className="text-xl font-semibold tracking-tight">No documents yet</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Upload a PDF to start chatting with that file.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg bg-card shadow-raised">
      {files.map((file) => (
        <li key={file.id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
          <Link
            href={`/dashboard/${file.id}`}
            className="min-w-0 flex-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <p className="truncate font-medium" title={file.fileName}>
              {file.fileName}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className={cn("font-medium", statusClass(asFileStatus(file.status)))}>
                {statusCopy(asFileStatus(file.status))}
              </span>
              <span className="mx-2 text-border">·</span>
              <time dateTime={new Date(file.uploadedAt).toISOString()}>
                {format(new Date(file.uploadedAt), "MMM d, yyyy")}
              </time>
            </p>
          </Link>

          <Button asChild size="sm" variant="ghost" className="hidden sm:inline-flex">
            <Link href={`/dashboard/${file.id}`}>Open</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Actions for ${file.fileName}`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/${file.id}`} className="w-full">
                  View document
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onSelect={(event) => event.preventDefault()}
              >
                <DeleteButton
                  fileId={file.id}
                  onDeleteSuccess={() => handleDeleteSuccess(file.id)}
                />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </li>
      ))}
    </ul>
  );
};

export default FileList;

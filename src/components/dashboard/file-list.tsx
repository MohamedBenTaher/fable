"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { File } from "@/db/schema";
import { MoreHorizontal } from "lucide-react";
import { FormattedDate } from "@/components/formatted-date";
import Link from "next/link";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import DeleteButton from "./delete-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";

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

function statusVariant(status: FileStatus) {
  switch (status) {
    case "complete":
      return "secondary" as const;
    case "processing":
    case "pending":
      return "outline" as const;
    case "failed":
      return "destructive" as const;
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
      <Card className="px-6 py-12">
        <h2 className="text-xl font-semibold tracking-tight">No documents yet</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Upload a PDF to start chatting with that file.
        </p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <ul className="divide-y divide-border">
        {files.map((file) => {
          const status = asFileStatus(file.status);
          return (
            <li key={file.id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
              <Link
                href={`/dashboard/${file.id}`}
                className="min-w-0 flex-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <p className="truncate font-medium" title={file.fileName}>
                  {file.fileName}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant={statusVariant(status)}>{statusCopy(status)}</Badge>
                  <FormattedDate
                    value={file.uploadedAt}
                    className="tabular-nums"
                  />
                </div>
              </Link>

              <Button asChild size="sm" variant="ghost" className="hidden sm:inline-flex">
                <Link href={`/dashboard/${file.id}`}>Open</Link>
              </Button>

              <DropdownMenu>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Actions for ${file.fileName}`}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                  </TooltipTrigger>
                  <TooltipContent>Document actions</TooltipContent>
                </Tooltip>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/${file.id}`} className="w-full">
                      View document
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="p-0 focus:bg-transparent"
                    onSelect={(event) => event.preventDefault()}
                  >
                    <DeleteButton
                      fileId={file.id}
                      fileName={file.fileName}
                      onDeleteSuccess={() => handleDeleteSuccess(file.id)}
                    />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};

export default FileList;

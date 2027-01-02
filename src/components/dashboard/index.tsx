import React, { Suspense } from "react";
import UploadButton from "@/components/upload-button";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { User } from "@/db/schema";
import FileListWrapper from "./file-list-wrapper";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default async function DashboardPage() {
  const user: User | null = (await getCurrentUser()) ?? null;
  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-[calc(100dvh-8rem)] bg-background">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Documents</h1>
            <p className="mt-2 text-muted-foreground">
              Upload a PDF, wait for processing, then open it to chat.
            </p>
          </div>
          <UploadButton user={user} />
        </div>

        <Suspense
          fallback={
            <Card className="divide-y divide-border overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-5">
                  <Skeleton className="h-10 w-10" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </div>
              ))}
            </Card>
          }
        >
          <FileListWrapper userId={user.id} />
        </Suspense>
      </div>
    </div>
  );
}

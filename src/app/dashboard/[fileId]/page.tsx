import ChatWrapper from "@/components/chat/chat-wrapper";
import { ChatContextProvider } from "@/components/chat/chat-context";
import PdfRenderer from "@/components/pdf-renderer";
import { getFile } from "@/data-access/files";
import { getCurrentUser } from "@/lib/session";
import { notFound, redirect } from "next/navigation";
import React from "react";
import { FileStatusWatcher } from "@/components/file-status-watcher";

interface PageProps {
  params: {
    fileId: string;
  };
}

async function Page({ params }: PageProps) {
  const { fileId } = params;
  const user = await getCurrentUser();

  if (!user || !user.id) {
    redirect("/sign-in");
  }

  const file = await getFile(Number(fileId), user.id);
  if (!file) {
    notFound();
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <FileStatusWatcher fileId={file.id} status={file.status} />
      <div className="mx-auto flex min-h-0 w-full flex-1 flex-col lg:flex-row">
        <div className="flex min-h-0 flex-1 flex-col border-border lg:border-r">
          <ChatContextProvider fileId={file.id}>
            <ChatWrapper file={file} isSubscribed={false} />
          </ChatContextProvider>
        </div>

        <div className="flex min-h-0 flex-1 flex-col border-t border-border lg:border-t-0">
          <PdfRenderer file={file} />
        </div>
      </div>
    </div>
  );
}

export default Page;

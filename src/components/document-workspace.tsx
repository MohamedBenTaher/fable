"use client";

import { useState } from "react";
import ChatWrapper from "@/components/chat/chat-wrapper";
import { ChatContextProvider } from "@/components/chat/chat-context";
import PdfRenderer from "@/components/pdf-renderer";
import { FileStatusWatcher } from "@/components/file-status-watcher";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { File } from "@/db/schema";
import { cn } from "@/lib/utils";

export function DocumentWorkspace({ file }: { file: File }) {
  const [mobilePane, setMobilePane] = useState("chat");

  return (
    <div
      data-document-workspace=""
      className="flex min-h-0 flex-1 flex-col overflow-hidden bg-background"
    >
      <FileStatusWatcher fileId={file.id} status={file.status} />

      <div className="hairline-b px-4 py-2 lg:hidden">
        <Tabs value={mobilePane} onValueChange={setMobilePane}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="pdf">PDF</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div
          className={cn(
            "min-h-0 flex-1 flex-col border-border lg:flex lg:border-r",
            mobilePane === "chat" ? "flex" : "hidden lg:flex"
          )}
        >
          <ChatContextProvider fileId={file.id}>
            <ChatWrapper file={file} isSubscribed={false} />
          </ChatContextProvider>
        </div>

        <div
          className={cn(
            "min-h-0 flex-1 flex-col lg:flex",
            mobilePane === "pdf" ? "flex" : "hidden lg:flex"
          )}
        >
          <PdfRenderer file={file} />
        </div>
      </div>
    </div>
  );
}

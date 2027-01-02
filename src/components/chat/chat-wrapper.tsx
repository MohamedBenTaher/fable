"use client";

import ChatInput from "@/components/chat/chat-input";
import Messages from "@/components/chat/messages";
import { ConversationList } from "./conversation-list";
import { ChevronLeft, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { File } from "@/db/schema";
import { useContext } from "react";
import { ChatContext } from "./chat-context";

interface ChatWrapperProps {
  file: File;
  isSubscribed: boolean;
}

const ChatWrapper = ({ file, isSubscribed }: ChatWrapperProps) => {
  const {
    currentConversationId,
    setCurrentConversationId,
    isNewThread,
    startNewThread,
  } = useContext(ChatContext);

  if (!file || file.status === "pending")
    return (
      <div className="relative flex min-h-full flex-col justify-between bg-background">
        <div className="mb-28 flex flex-1 flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
            <h3 className="text-lg font-semibold">Loading</h3>
            <p className="text-sm text-muted-foreground">
              Preparing your PDF.
            </p>
          </div>
        </div>
        <ChatInput isDisabled />
      </div>
    );

  if (file.status === "processing")
    return (
      <div className="relative flex min-h-full flex-col justify-between bg-background">
        <div className="mb-28 flex flex-1 flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
            <h3 className="text-lg font-semibold">Processing PDF</h3>
            <p className="text-sm text-muted-foreground">
              Chat unlocks when the document is ready.
            </p>
          </div>
        </div>
        <ChatInput isDisabled />
      </div>
    );

  if (file.status === "failed")
    return (
      <div className="relative flex min-h-full flex-col justify-between bg-background">
        <div className="mb-28 flex flex-1 flex-col items-center justify-center px-6">
          <Alert variant="destructive" className="max-w-sm">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Could not process this PDF</AlertTitle>
            <AlertDescription>
              Processing failed for this document. Try uploading it again
              {isSubscribed ? "." : ", or use a smaller PDF."}
            </AlertDescription>
          </Alert>
          <Button asChild variant="secondary" className="mt-4">
            <Link href="/dashboard">
              <ChevronLeft className="mr-1.5 h-3 w-3" />
              Back
            </Link>
          </Button>
        </div>
        <ChatInput isDisabled />
      </div>
    );

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      <ConversationList
        currentConversationId={currentConversationId}
        isNewThread={isNewThread}
        onConversationSelect={setCurrentConversationId}
        onNewThread={startNewThread}
      />

      <div className="shrink-0 px-4 py-3 hairline-b">
        <h2 className="truncate text-base font-semibold" title={file.fileName}>
          {file.fileName}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {file.status === "complete" ? "Ready to chat" : "Processing…"}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <Messages
          fileId={file.id.toString()}
          conversationId={currentConversationId}
          isNewThread={isNewThread}
        />
      </div>

      <div className="shrink-0 hairline-t bg-background">
        <ChatInput isDisabled={file.status !== "complete"} />
      </div>
    </div>
  );
};

export default ChatWrapper;

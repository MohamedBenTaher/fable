"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, ChevronsUpDown, Plus, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { FormattedDate } from "@/components/formatted-date";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface Conversation {
  id: number;
  title: string;
  updated_at: string;
}

interface ConversationListProps {
  currentConversationId: number | null;
  isNewThread: boolean;
  onConversationSelect: (conversationId: number | null) => void;
  onNewThread: () => void;
}

export function ConversationList({
  currentConversationId,
  isNewThread,
  onConversationSelect,
  onNewThread,
}: ConversationListProps) {
  const queryClient = useQueryClient();
  const [pendingDelete, setPendingDelete] = useState<Conversation | null>(null);
  const { data: conversations, isLoading } = useQuery({
    queryKey: ["conversations"],
    queryFn: async (): Promise<Conversation[]> => {
      const response = await fetch("/api/conversations");
      return response.json();
    },
  });

  const archiveConversation = async (conversationId: number) => {
    await fetch(`/api/conversations?id=${conversationId}`, {
      method: "DELETE",
    });
    await queryClient.invalidateQueries({ queryKey: ["conversations"] });
    if (currentConversationId === conversationId) {
      onNewThread();
    }
  };

  const selectedConversation = conversations?.find(
    (conversation) => conversation.id === currentConversationId
  );

  const triggerLabel = isNewThread
    ? "New conversation"
    : selectedConversation?.title ?? "All messages";

  if (isLoading) {
    return (
      <div className="hairline-b bg-background px-4 py-3">
        <Skeleton className="h-9 w-full" />
      </div>
    );
  }

  return (
    <div className="hairline-b bg-background px-4 py-3">
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="min-w-0 flex-1 justify-between"
              aria-label="Choose conversation"
            >
              <span className="truncate">{triggerLabel}</span>
              <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[min(24rem,calc(100vw-2rem))]">
            <DropdownMenuItem onSelect={onNewThread}>
              <Plus className="h-4 w-4" />
              New conversation
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onConversationSelect(null)}>
              {!isNewThread && currentConversationId === null ? (
                <Check className="h-4 w-4" />
              ) : (
                <span className="h-4 w-4" />
              )}
              All messages
            </DropdownMenuItem>
            {conversations && conversations.length > 0 ? (
              <>
                <DropdownMenuSeparator />
                {conversations.map((conversation) => (
                  <DropdownMenuItem
                    key={conversation.id}
                    className="items-start"
                    onSelect={() => onConversationSelect(conversation.id)}
                  >
                    {currentConversationId === conversation.id ? (
                      <Check className="mt-0.5 h-4 w-4" />
                    ) : (
                      <span className="mt-0.5 h-4 w-4" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate">{conversation.title}</p>
                      <FormattedDate
                        value={conversation.updated_at}
                        variant="datetime"
                        className="text-xs tabular-nums text-muted-foreground"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-11 w-11 shrink-0"
                      aria-label={`Delete ${conversation.title}`}
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setPendingDelete(conversation);
                      }}
                      onPointerDown={(event) => event.stopPropagation()}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </DropdownMenuItem>
                ))}
              </>
            ) : (
              <p className={cn("px-2 py-3 text-sm text-muted-foreground")}>
                No conversations yet
              </p>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button type="button" variant="outline" size="icon" onClick={onNewThread} aria-label="New conversation">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setPendingDelete(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this conversation?</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDelete
                ? `${pendingDelete.title} will be removed.`
                : "This conversation will be removed."}{" "}
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (pendingDelete) {
                  void archiveConversation(pendingDelete.id);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { MessageSquare, Trash2, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

interface Conversation {
  id: number;
  title: string;
  updated_at: string;
}

interface ConversationListProps {
  fileId: string;
  currentConversationId: number | null;
  onConversationSelect: (conversationId: number | null) => void;
}

export function ConversationList({
  currentConversationId,
  onConversationSelect,
}: ConversationListProps) {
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
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="hairline-b bg-background p-4">
        <div className="space-y-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-12 rounded-md bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="hairline-b bg-background">
      <div className="p-4">
        <h3 className="mb-3 text-sm font-medium">Conversations</h3>

        <Button
          onClick={() => onConversationSelect(null)}
          variant="outline"
          size="sm"
          className={cn(
            "mb-2 w-full justify-start",
            !currentConversationId && "bg-accent"
          )}
        >
          <Plus className="mr-2 h-4 w-4" />
          New conversation
        </Button>

        <div className="max-h-64 space-y-1 overflow-y-auto">
          {conversations?.map((conversation: Conversation) => (
            <div
              key={conversation.id}
              className={cn(
                "flex items-center justify-between rounded-md p-2",
                "hover:bg-accent",
                currentConversationId === conversation.id && "bg-accent"
              )}
            >
              <button
                type="button"
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
                onClick={() => onConversationSelect(conversation.id)}
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {conversation.title}
                  </p>
                  <p className="text-xs tabular-nums text-muted-foreground">
                    {format(new Date(conversation.updated_at), "MMM d, h:mm a")}
                  </p>
                </div>
              </button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  archiveConversation(conversation.id);
                }}
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                aria-label={`Delete ${conversation.title}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}

          {conversations && conversations.length === 0 && (
            <div className="py-6 text-center">
              <p className="text-sm text-muted-foreground">
                No conversations yet
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

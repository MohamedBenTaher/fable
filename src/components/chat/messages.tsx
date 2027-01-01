import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "./chat-context";
import { useIntersection } from "@mantine/hooks";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { INFINITE_QUERY_LIMIT } from "@/config/infinite-query";
import Message from "./message";

interface MessagesProps {
  fileId: string;
}

export function Messages({ fileId }: MessagesProps) {
  const { isLoading: isAiThinking } = useContext(ChatContext);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { data, fetchNextPage, isLoading, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["messages", fileId],
      queryFn: async ({ pageParam = 1 }) => {
        const response = await fetch(
          `/api/files/${fileId}/messages?limit=${INFINITE_QUERY_LIMIT}&page=${pageParam}`
        );
        const data = await response.json();
        return data;
      },

      getNextPageParam: (lastPage, pages) => {
        if (!lastPage.hasMore) {
          return undefined;
        }
        return pages.length + 1;
      },
      initialPageParam: 1,
    });

  const messages = data?.pages.flatMap((page) => page.messages) || [];

  const loadingMessage = {
    createdAt: new Date().toISOString(),
    id: "loading-message",
    isUserMessage: false,
    text: (
      <span className="flex h-full items-center justify-center">
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground motion-reduce:animate-none" />
      </span>
    ),
  };

  const combinedMessages = [
    ...(isAiThinking ? [loadingMessage] : []),
    ...messages,
  ];

  const { ref: intersectionRef, entry } = useIntersection({
    root: scrollAreaRef.current,
    threshold: 1,
  });

  useEffect(() => {
    if (bottomRef.current) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      bottomRef.current.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "end",
      });
    }
  }, [combinedMessages.length, isAiThinking]);

  useEffect(() => {
    if (entry?.isIntersecting && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [entry, fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-muted/40">
      <div
        ref={scrollAreaRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4"
      >
        {combinedMessages && combinedMessages.length > 0 ? (
          <>
            {isFetchingNextPage && (
              <div className="flex justify-center py-4">
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground motion-reduce:animate-none" />
              </div>
            )}

            {hasNextPage && <div ref={intersectionRef} className="h-1" />}

            <div className="space-y-4">
              {combinedMessages
                .slice()
                .reverse()
                .map((message, i, reversedArray) => {
                  const isNextMessageSamePerson =
                    reversedArray[i + 1]?.isUserMessage ===
                    message?.isUserMessage;

                  return (
                    <Message
                      message={message}
                      isNextMessageSamePerson={isNextMessageSamePerson}
                      key={message?.id}
                    />
                  );
                })}
            </div>

            <div ref={bottomRef} className="h-1" />
          </>
        ) : isLoading ? (
          <div className="space-y-4">
            <div className="h-16 rounded-lg bg-muted" />
            <div className="h-16 rounded-lg bg-muted" />
            <div className="h-16 rounded-lg bg-muted" />
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-4 text-center">
            <div className="mx-auto max-w-md">
              <h3 className="text-lg font-semibold">Start a conversation</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Ask a question about this document. Answers come from the
                extracted text.
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                Try “What is this document about?” or “Summarize the key points.”
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;

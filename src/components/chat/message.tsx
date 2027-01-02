import { cn } from "@/lib/utils";
import { ExtendedMessage } from "@/types/message";
import { Icons } from "../icons";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FormattedDate } from "@/components/formatted-date";
import { forwardRef } from "react";

interface MessageProps {
  message: ExtendedMessage;
  isNextMessageSamePerson: boolean;
}

const Message = forwardRef<HTMLDivElement, MessageProps>(
  ({ message, isNextMessageSamePerson }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-end gap-2", {
          "justify-end": message?.isUserMessage,
          "justify-start": !message?.isUserMessage,
        })}
      >
        {!message?.isUserMessage && (
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground",
              {
                "opacity-0": isNextMessageSamePerson,
              }
            )}
          >
            <Icons.logo className="h-4 w-4" />
          </div>
        )}

        <div
          className={cn("max-w-[85%] sm:max-w-[70%]", {
            "order-1": message?.isUserMessage,
            "order-2": !message?.isUserMessage,
          })}
        >
          <div
            className={cn("rounded-2xl px-4 py-3", {
              "bg-primary text-primary-foreground": message?.isUserMessage,
              "bg-card text-card-foreground shadow-raised":
                !message?.isUserMessage,
              "rounded-br-md":
                !isNextMessageSamePerson && message?.isUserMessage,
              "rounded-bl-md":
                !isNextMessageSamePerson && !message?.isUserMessage,
            })}
          >
            {typeof message?.text === "string" ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                className={cn("prose prose-sm max-w-none", {
                  "prose-invert": message?.isUserMessage,
                  "dark:prose-invert": !message?.isUserMessage,
                })}
                components={{
                  p: ({ children }) => (
                    <p className="mb-2 leading-relaxed last:mb-0">{children}</p>
                  ),
                  code: ({ children }) => (
                    <code
                      className={cn(
                        "rounded px-1.5 py-0.5 font-mono text-sm",
                        message?.isUserMessage
                          ? "bg-primary-foreground/15"
                          : "bg-muted"
                      )}
                    >
                      {children}
                    </code>
                  ),
                  ul: ({ children }) => (
                    <ul className="my-2 list-inside list-disc space-y-1">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="my-2 list-inside list-decimal space-y-1">
                      {children}
                    </ol>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-2 border-l-2 border-current/30 pl-4 italic">
                      {children}
                    </blockquote>
                  ),
                  h1: ({ children }) => (
                    <h1 className="mb-2 text-lg font-semibold">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="mb-2 text-base font-semibold">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="mb-1 text-sm font-semibold">{children}</h3>
                  ),
                  table: ({ children }) => (
                    <div className="my-2 overflow-x-auto">
                      <table className="w-full min-w-[16rem] border-collapse text-left text-sm">
                        {children}
                      </table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border-b border-current/20 px-2 py-1.5 font-medium">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border-b border-current/10 px-2 py-1.5 align-top">
                      {children}
                    </td>
                  ),
                }}
              >
                {message?.text}
              </ReactMarkdown>
            ) : (
              message?.text
            )}
          </div>

          {message?.id !== "loading-message" && !isNextMessageSamePerson && (
            <div
              className={cn("mt-1 px-1 text-xs tabular-nums text-muted-foreground", {
                "text-right": message?.isUserMessage,
                "text-left": !message?.isUserMessage,
              })}
            >
              <FormattedDate
                value={message?.createdAt ?? 0}
                variant="time"
              />
            </div>
          )}
        </div>

        {message?.isUserMessage && (
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground",
              {
                "opacity-0": isNextMessageSamePerson,
              }
            )}
          >
            <Icons.user className="h-4 w-4" />
          </div>
        )}
      </div>
    );
  }
);

Message.displayName = "Message";

export default Message;

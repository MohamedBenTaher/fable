import { Send } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "./chat-context";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  isDisabled?: boolean;
}

const ChatInput = ({ isDisabled = false }: ChatInputProps) => {
  const { addMessage, handleInputChange, isLoading, message } =
    useContext(ChatContext);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      textareaRef.current?.focus();
    }
  }, []);

  return (
    <div className="w-full bg-background">
      <div className="mx-2 flex flex-row gap-3 md:mx-4 lg:mx-auto lg:max-w-2xl xl:max-w-3xl">
        <div className="relative flex h-full flex-1 items-stretch">
          <div className="relative flex w-full flex-grow flex-col p-4">
            <div className="relative">
              <Textarea
                rows={1}
                ref={textareaRef}
                onChange={handleInputChange}
                value={message}
                disabled={isLoading || isDisabled}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) {
                    return;
                  }
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    addMessage();
                    textareaRef.current?.focus();
                  }
                }}
                placeholder={
                  isDisabled
                    ? "Chat unlocks when the PDF is ready"
                    : "Ask a question about this document"
                }
                className={cn(
                  "min-h-[52px] resize-none py-3 pr-12",
                  isDisabled && "cursor-not-allowed bg-muted text-muted-foreground"
                )}
              />

              <Button
                type="button"
                size="icon"
                disabled={isLoading || isDisabled || !message.trim()}
                onClick={() => {
                  if (message.trim()) {
                    addMessage();
                    textareaRef.current?.focus();
                  }
                }}
                className="absolute bottom-1.5 right-1.5 h-9 w-9 rounded-full"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <p className="mt-2 px-1 text-xs text-muted-foreground">
              {isDisabled
                ? "Upload a PDF to start chatting"
                : "Press Enter to send, Shift+Enter for a new line"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;

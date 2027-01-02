import { Send } from "lucide-react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "./chat-context";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";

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

  const submit = () => {
    if (!message.trim() || isLoading || isDisabled) {
      return;
    }
    addMessage();
    textareaRef.current?.focus();
  };

  return (
    <form
      className="w-full bg-background"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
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
                    submit();
                  }
                }}
                placeholder={
                  isDisabled
                    ? "Chat unlocks when the PDF is ready"
                    : "Ask a question about this document"
                }
                className={cn(
                  "min-h-[52px] resize-none py-3 pr-14",
                  isDisabled && "cursor-not-allowed bg-muted text-muted-foreground"
                )}
              />

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isLoading || isDisabled || !message.trim()}
                    className="absolute bottom-1 right-1 h-11 w-11 rounded-full"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Send</TooltipContent>
              </Tooltip>
            </div>

            <p className="mt-2 px-1 text-xs text-muted-foreground">
              {isDisabled
                ? "Chat unlocks when the PDF is ready"
                : "Press Enter to send, Shift+Enter for a new line"}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ChatInput;

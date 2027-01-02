"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Expand, Loader2 } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Document, Page } from "react-pdf";
import { useToast } from "./ui/use-toast";
import { useResizeDetector } from "react-resize-detector";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";

interface PdfFullscreenProps {
  fileUrl: string;
}

function LazyPdfPage({
  pageNumber,
  width,
}: {
  pageNumber: number;
  width: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(pageNumber <= 2);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="mb-4 min-h-[28rem]">
      {visible ? (
        <Page
          width={width}
          pageNumber={pageNumber}
          scale={1.2}
          className="shadow-raised"
        />
      ) : null}
    </div>
  );
}

const PdfFullscreen = ({ fileUrl }: PdfFullscreenProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [numPages, setNumPages] = useState<number>();

  const { toast } = useToast();
  const { width, ref } = useResizeDetector();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open PDF fullscreen"
            >
              <Expand className="h-4 w-4" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Fullscreen</TooltipContent>
      </Tooltip>
      <DialogContent className="h-[90vh] w-full max-w-7xl">
        <DialogHeader>
          <DialogTitle>Document preview</DialogTitle>
          <DialogDescription>
            Scroll through every page of this PDF.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="mt-2 h-[calc(90vh-7rem)]">
          <div ref={ref} className="pb-4">
            <Document
              loading={
                <div className="flex justify-center">
                  <Loader2 className="my-24 h-6 w-6 animate-spin motion-reduce:animate-none" />
                </div>
              }
              onLoadError={() => {
                toast({
                  title: "Error loading PDF",
                  description: "Please try again later",
                  variant: "destructive",
                });
              }}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              file={fileUrl}
              className="max-h-full"
            >
              {Array.from({ length: numPages ?? 0 }).map((_, i) => (
                <LazyPdfPage
                  key={i}
                  pageNumber={i + 1}
                  width={width ? Math.min(width - 32, 800) : 600}
                />
              ))}
            </Document>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default PdfFullscreen;

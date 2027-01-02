"use client";

import React, { useCallback, useEffect, useState } from "react";
import { File } from "@/db/schema";
import { useToast } from "@/hooks/use-toast";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RotateCw,
  Search,
} from "lucide-react";
import { useResizeDetector } from "react-resize-detector";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ScrollArea } from "./ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";
import PdfFullscreen from "./pdf-full-screen";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PdfRendererProps {
  file: File;
}

function PdfRenderer({ file }: PdfRendererProps) {
  const { toast } = useToast();
  const [numPages, setNumPages] = useState<number>();
  const [currPage, setCurrPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [renderedScale, setRenderedScale] = useState<number | null>(null);
  const isLoading = renderedScale !== scale;
  const { width, ref } = useResizeDetector();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const fetchPdfUrl = useCallback(async () => {
    try {
      const response = await fetch(`/api/pdf-proxy?fileId=${file.id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch PDF URL");
      }

      const payload = (await response.json()) as { url?: string };
      if (!payload.url) {
        throw new Error("Failed to fetch PDF URL");
      }

      setPdfUrl(payload.url);
    } catch (error) {
      console.error("Error fetching PDF URL:", error);
      toast({
        title: "Error loading PDF",
        description: "Please try again later",
        variant: "destructive",
      });
    }
  }, [file.id, toast]);

  useEffect(() => {
    fetchPdfUrl();
  }, [fetchPdfUrl]);

  const CustomPageValidator = z.object({
    page: z
      .string()
      .refine((num) => Number(num) > 0 && Number(num) <= numPages!),
  });

  type TCustomPageValidator = z.infer<typeof CustomPageValidator>;
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<TCustomPageValidator>({
    defaultValues: {
      page: "1",
    },
    resolver: zodResolver(CustomPageValidator),
  });

  const handlePageSubmit = ({ page }: TCustomPageValidator) => {
    setCurrPage(Number(page));
    setValue("page", String(page));
  };

  if (!pdfUrl) {
    return (
      <div className="flex h-full items-center justify-center bg-muted/40">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
          <p className="text-sm text-muted-foreground">Loading PDF…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-14 w-full shrink-0 items-center justify-between px-3 hairline-b sm:px-4">
        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                disabled={currPage <= 1}
                onClick={() => {
                  setCurrPage((prev) => {
                    const nextPage = Math.max(1, prev - 1);
                    setValue("page", String(nextPage));
                    return nextPage;
                  });
                }}
                variant="ghost"
                size="icon"
                aria-label="previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Previous page</TooltipContent>
          </Tooltip>

          <form
            className="flex items-center gap-1.5"
            onSubmit={handleSubmit(handlePageSubmit)}
          >
            <Input
              {...register("page")}
              aria-label="Page number"
              className={cn(
                "h-11 w-12 px-2 text-center tabular-nums",
                errors.page && "focus-visible:ring-destructive"
              )}
            />
            <p className="space-x-1 text-sm tabular-nums text-muted-foreground">
              <span>/</span>
              <span>{numPages ?? "–"}</span>
            </p>
          </form>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                disabled={numPages === undefined || currPage === numPages}
                onClick={() => {
                  setCurrPage((prev) => {
                    const nextPage = Math.min(numPages ?? prev, prev + 1);
                    setValue("page", String(nextPage));
                    return nextPage;
                  });
                }}
                variant="ghost"
                size="icon"
                aria-label="next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Next page</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="gap-1.5 tabular-nums" aria-label="Zoom" variant="ghost">
                <Search className="h-4 w-4" />
                {scale * 100}%
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {[0.5, 0.75, 1, 1.25, 1.5, 2, 2.5].map((value) => (
                <DropdownMenuItem key={value} onSelect={() => setScale(value)}>
                  {value * 100}%
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setRotation((prev) => prev + 90)}
                variant="ghost"
                size="icon"
                aria-label="rotate 90 degrees"
              >
                <RotateCw className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Rotate</TooltipContent>
          </Tooltip>

          <PdfFullscreen fileUrl={pdfUrl} />
        </div>
      </div>

      <ScrollArea className="pdf-scroller min-h-0 flex-1 bg-muted/40">
        <div className="flex min-h-full justify-center p-6">
          <div ref={ref} className="flex w-full justify-center">
            <Document
              loading={
                <div className="flex min-h-[400px] items-center justify-center">
                  <div className="text-center">
                    <Loader2 className="mx-auto mb-2 h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
                    <p className="text-sm text-muted-foreground">
                      Loading document…
                    </p>
                  </div>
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
              file={pdfUrl}
              className="max-h-full"
            >
              {isLoading && renderedScale ? (
                <Page
                  width={width ? Math.min(width - 48, 1000) : 600}
                  pageNumber={currPage}
                  scale={scale}
                  rotate={rotation}
                  key={"@" + renderedScale}
                  className="shadow-raised"
                />
              ) : null}

              <Page
                className={cn(
                  isLoading ? "hidden" : "shadow-raised",
                  "mx-auto block"
                )}
                width={width ? Math.min(width - 48, 1000) : 600}
                pageNumber={currPage}
                scale={scale}
                rotate={rotation}
                key={"@" + scale}
                loading={
                  <div className="flex min-h-[400px] items-center justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
                  </div>
                }
                onRenderSuccess={() => setRenderedScale(scale)}
              />
            </Document>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

export default PdfRenderer;

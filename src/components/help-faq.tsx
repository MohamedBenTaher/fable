"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "upload",
    question: "How do I upload my first document?",
    answer:
      "Sign in, open the dashboard, and choose Upload PDF. Fable accepts one PDF at a time, up to 4MB. Chat unlocks after processing finishes.",
  },
  {
    id: "formats",
    question: "What file formats are supported?",
    answer:
      "Fable currently supports PDF files only. Word documents, PowerPoint presentations, and text files are not supported.",
  },
  {
    id: "ai-responses",
    question: "How do AI responses work?",
    answer:
      "Fable extracts text from the PDF, then answers from that file. If the document does not contain the answer, the reply can be incomplete or wrong.",
  },
  {
    id: "asking",
    question: "How should I ask questions?",
    answer:
      "Ask about a specific passage, page, or claim in the file. Follow-up questions stay in the same conversation.",
  },
  {
    id: "limitations",
    question: "What are the current limitations?",
    answer:
      "Fable reads extracted PDF text. It does not export conversations, share documents, or support team workspaces yet.",
  },
  {
    id: "security",
    question: "How secure is my data?",
    answer:
      "Each signed-in user can only open their own files. PDFs are stored in a private bucket. Relevant excerpts are sent to Groq to generate an answer.",
    extra: (
      <>
        {" "}
        Learn more on the{" "}
        <Link href="/security" className="text-foreground underline-offset-4 hover:underline">
          security page
        </Link>
        .
      </>
    ),
  },
  {
    id: "billing",
    question: "Can I cancel my subscription anytime?",
    answer:
      "Paid subscriptions are unfinished in this personal project, so there is no active billing flow to cancel yet.",
  },
  {
    id: "size",
    question: "Is there a limit on document size?",
    answer:
      "PDF uploads are limited to 4MB. Larger files are rejected by the upload handler.",
  },
];

export function HelpFaq() {
  const [query, setQuery] = useState("");

  const visibleFaqs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return faqs;
    }
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(normalized) ||
        faq.answer.toLowerCase().includes(normalized)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative mb-8">
        <Label htmlFor="help-search" className="sr-only">
          Search help
        </Label>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="help-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for help…"
          autoComplete="off"
          spellCheck={false}
          className="pl-10"
        />
      </div>

      {visibleFaqs.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          No matching answers. Try a shorter search.
        </p>
      ) : (
        <Accordion type="single" collapsible className="rounded-lg bg-card px-4 shadow-raised">
          {visibleFaqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id} id={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                {faq.answer}
                {faq.extra}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}

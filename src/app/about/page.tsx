import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, MessageSquare, Upload } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Personal project
        </p>
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
          A PDF chat app
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Fable lets a signed-in user upload one PDF and ask questions about
          that file. Paid plans, teams, sharing, and extra file types are
          unfinished.
        </p>
      </div>

      <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="p-8 text-center">
            <Upload className="mx-auto mb-4 h-10 w-10 text-foreground" />
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Upload
            </h2>
            <p className="text-muted-foreground">
              The dashboard accepts one PDF at a time, up to 4MB.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="mx-auto mb-4 h-10 w-10 text-foreground" />
            <h2 className="mb-3 text-xl font-semibold text-foreground">Read</h2>
            <p className="text-muted-foreground">
              The document view keeps the PDF beside the conversation.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-8 text-center">
            <MessageSquare className="mx-auto mb-4 h-10 w-10 text-foreground" />
            <h2 className="mb-3 text-xl font-semibold text-foreground">Ask</h2>
            <p className="text-muted-foreground">
              Answers come from the extracted text of the file you opened.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg bg-muted p-10 text-center">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
          Try the current workflow
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
          Sign in, upload a PDF, wait for processing, then open the file to
          chat.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/dashboard">Open the dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/help-center">Read the help center</Link>
          </Button>
        </div>
      </div>
    </MaxWidthWrapper>
  );
}

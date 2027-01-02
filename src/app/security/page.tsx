import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Server, Shield, Users } from "lucide-react";
import Link from "next/link";

export default function SecurityPage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
          Security
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Fable is a personal project. This page describes the access rules that
          exist in the current app.
        </p>
      </div>

      <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Shield className="mb-2 h-8 w-8 text-foreground" />
            <CardTitle>Account access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              Sign-in uses a server session. Dashboard, profile, upload, and
              chat routes require that session.
            </p>
            <p>
              Each signed-in user can only read or delete their own files,
              messages, and conversations.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Lock className="mb-2 h-8 w-8 text-foreground" />
            <CardTitle>PDF storage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              Uploaded PDFs live in a private storage bucket. The browser never
              receives the storage service key.
            </p>
            <p>
              Viewing a PDF uses a short-lived signed download URL after the
              server checks that the file belongs to the signed-in user.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Server className="mb-2 h-8 w-8 text-foreground" />
            <CardTitle>Processing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              Fable extracts text from the PDF, stores chunks for search, and
              sends relevant excerpts plus the question to Groq to generate an
              answer.
            </p>
            <p>
              Similarity search is scoped to the signed-in user and the selected
              file.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="mb-2 h-8 w-8 text-foreground" />
            <CardTitle>Current scope</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              Fable does not claim SOC 2, GDPR, or CCPA certification. There is
              no team workspace, sharing, or export in the current app.
            </p>
            <p>
              Read the{" "}
              <Link
                href="/privacy-policy"
                className="text-foreground underline-offset-4 hover:underline"
              >
                privacy policy
              </Link>{" "}
              for how account and document data is handled today.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-lg bg-muted p-8 text-center">
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
          Security questions
        </h2>
        <p className="text-muted-foreground">
          Report a problem by opening an issue on{" "}
          <a
            href="https://github.com/MohamedBenTaher/fable/issues"
            className="text-foreground hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </MaxWidthWrapper>
  );
}

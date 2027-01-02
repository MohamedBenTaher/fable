import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Search, FileText, Shield } from "lucide-react";
import Link from "next/link";
import { githubIssuesUrl } from "@/app-config";

export default function SupportPage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
          How can we help you?
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Fable is a personal project. Use the help center for common questions,
          or open a GitHub issue if something is broken.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mb-16 max-w-xl mx-auto">
        <Card className="text-center">
          <CardHeader>
            <Github className="h-12 w-12 text-foreground mx-auto mb-4" />
            <CardTitle>GitHub issues</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Report bugs, setup problems, or questions about the current app
              on GitHub.
            </p>
            <Button className="w-full" asChild>
              <Link href={githubIssuesUrl} target="_blank" rel="noreferrer">
                Open GitHub issues
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-8 text-center">
          Quick Help
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Search className="h-8 w-8 text-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Getting Started</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Learn the basics of using Fable
              </p>
              <Link
                href="/help-center"
                className="text-foreground text-sm hover:underline"
              >
                View Guide →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Document Upload</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Troubleshoot file upload issues
              </p>
              <Link
                href="/help-center"
                className="text-foreground text-sm hover:underline"
              >
                Learn More →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <Shield className="h-8 w-8 text-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Security & Privacy</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Learn about data protection
              </p>
              <Link
                href="/security"
                className="text-foreground text-sm hover:underline"
              >
                Read More →
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </MaxWidthWrapper>
  );
}

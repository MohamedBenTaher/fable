import Link from "next/link";
import { Github } from "lucide-react";
import { githubIssuesUrl, githubRepoUrl } from "@/app-config";
import { FableWordmark } from "@/components/logo";

export default function Footer() {
  return (
    <footer className="mt-auto bg-background hairline-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="max-w-xs space-y-3">
            <Link href="/" aria-label="Fable home">
              <FableWordmark />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Upload a PDF and ask questions about that file.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                Product
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/dashboard" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/help-center" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Help
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                Company
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <a
                    href={githubIssuesUrl}
                    className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub issues
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                Legal
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy-policy" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/security" className="text-muted-foreground transition-colors duration-150 hover:text-foreground">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 hairline-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Fable</p>
          <a
            href={githubRepoUrl}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

import MaxWidthWrapper from "@/components/max-width-wrapper";
import { buttonVariants } from "@/components/ui/button";
import { FableMark } from "@/components/logo";
import Link from "next/link";
import Image from "next/image";
import { maxPdfSizeLabel } from "@/app-config";
import { getCurrentUser } from "@/lib/session";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <>
      <MaxWidthWrapper className="pb-16 pt-16 sm:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div>
            <FableMark className="mb-8 h-12 w-12 text-foreground" />
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              Personal project
            </p>
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Upload a PDF. Ask it questions.
            </h1>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted-foreground">
              Fable reads the document text, then answers from that file. Sign
              in, upload one PDF up to {maxPdfSizeLabel}, and chat with it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className={buttonVariants({ size: "lg" })} href="/dashboard">
                Open the dashboard
              </Link>
              <Link
                href={user ? "/help-center" : "/sign-up"}
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                {user ? "Read the help center" : "Create an account"}
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-card shadow-raised">
            <Image
              src="/dashboard-preview.jpg"
              alt="Fable document view with the PDF beside the chat"
              width={1364}
              height={866}
              quality={90}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </MaxWidthWrapper>

      <section className="hairline-t">
        <MaxWidthWrapper className="py-16 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            What Fable does today
          </h2>
          <p className="mt-3 max-w-prose text-muted-foreground">
            One workflow: upload a PDF, wait for processing, then ask questions
            about that file.
          </p>
          <dl className="mt-10 divide-y divide-border">
            {[
              {
                title: "Document chat",
                body: "Ask questions about an uploaded PDF and get answers from the extracted document text.",
              },
              {
                title: "Summaries and follow-ups",
                body: "Request a summary or continue the conversation in the same document thread.",
              },
              {
                title: "Account-scoped files",
                body: "Uploaded PDFs, messages, and conversations stay limited to the signed-in owner.",
              },
              {
                title: "PDF upload",
                body: `Upload one PDF at a time, up to ${maxPdfSizeLabel}. Other document formats are not supported.`,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="grid gap-2 py-5 sm:grid-cols-[16.5rem_minmax(0,1fr)] sm:gap-8"
              >
                <dt className="font-medium sm:whitespace-nowrap">{item.title}</dt>
                <dd className="text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
        </MaxWidthWrapper>
      </section>

      <section className="hairline-t">
        <MaxWidthWrapper className="py-16 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Three steps
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Create an account",
                body: "Sign up with email, Google, or GitHub, then open the dashboard.",
              },
              {
                step: "02",
                title: "Upload a PDF",
                body: `Drop in a PDF up to ${maxPdfSizeLabel}. Fable extracts the text and indexes it for later questions.`,
              },
              {
                step: "03",
                title: "Ask questions",
                body: "Read the PDF beside the chat, then continue with follow-up questions.",
              },
            ].map((item) => (
              <li key={item.step}>
                <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">
                  {item.step}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </MaxWidthWrapper>
      </section>

      <section className="hairline-t">
        <MaxWidthWrapper className="flex flex-col items-start gap-6 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Try the current PDF chat workflow
            </h2>
            <p className="mt-2 max-w-prose text-muted-foreground">
              Paid plans and team features are unfinished. The working path is
              sign in, upload, and chat.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link className={buttonVariants({ size: "lg" })} href="/dashboard">
              Open the dashboard
            </Link>
            <Link
              href="/help-center"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Read the help center
            </Link>
          </div>
        </MaxWidthWrapper>
      </section>
    </>
  );
}

import MaxWidthWrapper from "@/components/max-width-wrapper";
import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
            Terms of Service
          </h1>
          <p className="text-muted-foreground">Last updated: January 2, 2027</p>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              The current service
            </h2>
            <p className="leading-relaxed text-foreground">
              Fable is a personal project. The working service lets a signed-in
              user upload a PDF and ask questions about that file. Paid plans,
              team collaboration, sharing, and export are unfinished.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Accounts
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-foreground">
              <li>You must provide an email address you can access.</li>
              <li>You are responsible for activity on your account.</li>
              <li>You must be at least 18 years old to create an account.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Acceptable use
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-foreground">
              <li>Upload only documents you own or have permission to use.</li>
              <li>Do not upload illegal, harmful, or abusive content.</li>
              <li>Do not attempt to access another user&apos;s files or account.</li>
              <li>Do not upload malware or try to disrupt the service.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Your content
            </h2>
            <p className="leading-relaxed text-foreground">
              You keep ownership of documents you upload. Fable processes those
              files to extract text, search that text, and generate answers.
              You can delete a document from the dashboard.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Billing
            </h2>
            <p className="leading-relaxed text-foreground">
              The current app is free to use. There is no checkout, subscription,
              or invoice flow yet. See{" "}
              <Link href="/pricing" className="underline-offset-4 hover:underline">
                pricing
              </Link>{" "}
              for the current plan.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              AI answers
            </h2>
            <p className="leading-relaxed text-foreground">
              Answers are generated from the uploaded PDF and can be incomplete
              or wrong. They are not professional advice. Verify important
              information in the original document.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Availability
            </h2>
            <p className="leading-relaxed text-foreground">
              The service is provided as is. Features may change, and the app
              may be unavailable during maintenance or hosting issues.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Contact
            </h2>
            <p className="leading-relaxed text-foreground">
              Questions about these terms can go to{" "}
              <a
                href="https://github.com/MohamedBenTaher/fable/issues"
                className="underline-offset-4 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                GitHub issues
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </MaxWidthWrapper>
  );
}

import MaxWidthWrapper from "@/components/max-width-wrapper";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">Last updated: January 2, 2027</p>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              What this covers
            </h2>
            <p className="leading-relaxed text-foreground">
              Fable is a personal project. This policy describes the data the
              current app stores and the services it uses to answer questions
              about an uploaded PDF.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Data the app stores
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-foreground">
              <li>Account email and sign-in session data</li>
              <li>Optional profile fields: display name, country, and bio</li>
              <li>Uploaded PDF files in a private storage bucket</li>
              <li>Extracted document text, search chunks, and embeddings</li>
              <li>Chat messages and conversation titles</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              How the data is used
            </h2>
            <p className="mb-4 leading-relaxed text-foreground">
              Fable uses this data to sign you in, show your documents, and
              answer questions about the file you opened. Relevant excerpts and
              your question are sent to Groq to generate the reply. Embeddings
              are created through a Supabase Edge Function.
            </p>
            <p className="leading-relaxed text-foreground">
              The current app does not collect payment information, because
              checkout is unfinished.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Access
            </h2>
            <p className="leading-relaxed text-foreground">
              Each signed-in user can only read or delete their own files,
              messages, and conversations. See the{" "}
              <Link href="/security" className="underline-offset-4 hover:underline">
                security page
              </Link>{" "}
              for the current access rules.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Deletion
            </h2>
            <p className="leading-relaxed text-foreground">
              You can delete a document from the dashboard. That removes the
              file record and the stored PDF. Account deletion is not available
              in the current app. Ask through GitHub issues if you need an
              account removed.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Cookies
            </h2>
            <p className="leading-relaxed text-foreground">
              Fable uses a session cookie to keep you signed in, and a cookie
              to remember if you dismissed the profile reminder.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Contact
            </h2>
            <p className="leading-relaxed text-foreground">
              Privacy questions can go to{" "}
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

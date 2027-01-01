import { AuthShell } from "@/components/auth-shell";

export default function MagicLinkPage() {
  return (
    <AuthShell
      title="Check your email"
      description="We sent a magic link. Open it to sign in."
    >
      <p className="text-muted-foreground">
        If the message does not arrive, wait a minute and try again from the
        sign-in page.
      </p>
    </AuthShell>
  );
}

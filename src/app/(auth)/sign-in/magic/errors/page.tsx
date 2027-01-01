import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";

export default function MagicLinkPage() {
  return (
    <AuthShell
      title="This link has expired"
      description="The token was already used or is no longer valid."
    >
      <Button asChild>
        <Link href="/sign-in">Sign in again</Link>
      </Button>
    </AuthShell>
  );
}

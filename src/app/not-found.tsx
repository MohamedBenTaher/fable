import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { AuthShell } from "@/components/auth-shell";

export default function NotFound() {
  return (
    <AuthShell
      title="Page not found"
      description="That address does not match a page in Fable."
    >
      <Link href="/" className={buttonVariants()}>
        Back to home
      </Link>
    </AuthShell>
  );
}

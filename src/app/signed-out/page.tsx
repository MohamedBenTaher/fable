"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AuthShell } from "@/components/auth-shell";

export default function SignedOutPage() {
  const router = useRouter();
  useEffect(() => {
    router.refresh();
  }, [router]);

  return (
    <AuthShell
      title="Signed out"
      description="You can sign in again whenever you want to open your documents."
    >
      <Button asChild>
        <Link href="/sign-in">Sign in</Link>
      </Button>
    </AuthShell>
  );
}

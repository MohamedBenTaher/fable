"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const DISMISS_COOKIE = "fable-profile-banner-dismissed";

interface ProfileCompletionBannerProps {
  incomplete: boolean;
}

export default function ProfileCompletionBanner({
  incomplete,
}: ProfileCompletionBannerProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const dismissed =
      sessionStorage.getItem("profile-banner-dismissed") === "true" ||
      document.cookie.split("; ").includes(`${DISMISS_COOKIE}=1`);
    if (dismissed) {
      setIsDismissed(true);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem("profile-banner-dismissed", "true");
    document.cookie = `${DISMISS_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
  };

  if (!incomplete || isDismissed) {
    return null;
  }

  return (
    <div className="bg-muted text-foreground hairline-b">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm">
          Add a name, location, and bio to finish your profile.
        </p>
        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link href="/profile" onClick={handleDismiss}>
              Complete profile
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleDismiss}
            aria-label="Dismiss profile reminder"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

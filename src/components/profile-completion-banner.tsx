"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getCurrentUserAction } from "@/lib/session-actions";

interface User {
  id: number;
  email: string;
}

interface Profile {
  displayName?: string;
  country?: string;
  bio?: string;
}

export default function ProfileCompletionBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const checkProfileCompletion = async () => {
      try {
        const dismissed = sessionStorage.getItem("profile-banner-dismissed");
        if (dismissed) {
          setIsDismissed(true);
          return;
        }

        const user = (await getCurrentUserAction()) as User | null;
        if (!user) return;

        const response = await fetch(`/api/profile/${user.id}`);
        if (response.ok) {
          const profile = (await response.json()) as Profile;
          const isComplete = Boolean(
            profile.displayName && profile.country && profile.bio
          );
          setIsVisible(!isComplete);
        }
      } catch (error) {
        console.error("Failed to check profile completion:", error);
      }
    };

    checkProfileCompletion();
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem("profile-banner-dismissed", "true");
  };

  if (!isVisible || isDismissed) {
    return null;
  }

  return (
    <div className="bg-muted text-foreground hairline-b">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <p className="text-sm">
          Add a name, location, and bio to finish your profile.
        </p>
        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link href="/profile" onClick={handleDismiss}>
              Complete profile
            </Link>
          </Button>
          <button
            type="button"
            onClick={handleDismiss}
            className="flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground"
            aria-label="Dismiss profile reminder"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

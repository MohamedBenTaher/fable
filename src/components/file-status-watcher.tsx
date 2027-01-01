"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function FileStatusWatcher({
  fileId,
  status,
}: {
  fileId: number;
  status: string;
}) {
  const router = useRouter();

  useEffect(() => {
    if (status !== "pending" && status !== "processing") {
      return;
    }

    const interval = window.setInterval(async () => {
      try {
        const response = await fetch(`/api/files?fileId=${fileId}`);
        if (!response.ok) {
          return;
        }
        const file = (await response.json()) as { status?: string };
        if (file.status && file.status !== status) {
          router.refresh();
        }
      } catch (error) {
        console.error("Failed to poll file status:", error);
      }
    }, 2000);

    return () => window.clearInterval(interval);
  }, [fileId, router, status]);

  return null;
}

"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/footer";

export function SiteFooter() {
  const pathname = usePathname();
  const isDocumentView =
    pathname.startsWith("/dashboard/") && pathname !== "/dashboard";

  if (isDocumentView) {
    return null;
  }

  return <Footer />;
}

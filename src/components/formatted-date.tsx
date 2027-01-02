"use client";

import { useEffect, useState } from "react";
import {
  DateLabelVariant,
  formatLocalDate,
  formatUtcDate,
  toIsoString,
} from "@/lib/format-date";

interface FormattedDateProps {
  value: string | Date | number;
  variant?: DateLabelVariant;
  className?: string;
}

export function FormattedDate({
  value,
  variant = "date",
  className,
}: FormattedDateProps) {
  const iso = toIsoString(value);
  const [label, setLabel] = useState(() => formatUtcDate(iso, variant));

  useEffect(() => {
    setLabel(formatLocalDate(iso, variant));
  }, [iso, variant]);

  return (
    <time className={className} dateTime={iso} suppressHydrationWarning>
      {label}
    </time>
  );
}

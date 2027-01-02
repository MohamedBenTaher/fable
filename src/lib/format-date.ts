export type DateLabelVariant = "date" | "datetime" | "time";

const utcFormatters: Record<DateLabelVariant, Intl.DateTimeFormat> = {
  date: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  datetime: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }),
  time: new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }),
};

const localFormatters: Record<DateLabelVariant, Intl.DateTimeFormat> = {
  date: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
  datetime: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }),
  time: new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }),
};

export function toIsoString(value: string | Date | number): string {
  return new Date(value).toISOString();
}

export function formatUtcDate(
  value: string | Date | number,
  variant: DateLabelVariant
): string {
  return utcFormatters[variant].format(new Date(value));
}

export function formatLocalDate(
  value: string | Date | number,
  variant: DateLabelVariant
): string {
  return localFormatters[variant].format(new Date(value));
}

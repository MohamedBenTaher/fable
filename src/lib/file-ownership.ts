export function parsePositiveInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value > 0) {
    return value;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }

  return null;
}

export function isOwnedByUser(
  resourceUserId: number | null | undefined,
  currentUserId: number
): boolean {
  return resourceUserId === currentUserId;
}

import crypto from "crypto";

const DEFAULT_TOLERANCE_SECONDS = 5;

export type PaddleSignatureVerification =
  | { ok: true }
  | { ok: false; reason: "missing_secret" | "missing_signature" | "invalid_signature" | "stale_timestamp" };

function parsePaddleSignatureHeader(header: string): {
  timestamp: string;
  signatures: string[];
} | null {
  const parts = header.split(";").map((part) => part.trim());
  let timestamp = "";
  const signatures: string[] = [];

  for (const part of parts) {
    const separatorIndex = part.indexOf("=");
    if (separatorIndex === -1) continue;
    const key = part.slice(0, separatorIndex);
    const value = part.slice(separatorIndex + 1);
    if (key === "ts") timestamp = value;
    if (key === "h1" && value) signatures.push(value);
  }

  if (!timestamp || signatures.length === 0) {
    return null;
  }

  return { timestamp, signatures };
}

function timingSafeEqualHex(left: string, right: string): boolean {
  try {
    const leftBuffer = Buffer.from(left, "hex");
    const rightBuffer = Buffer.from(right, "hex");
    if (leftBuffer.length === 0 || leftBuffer.length !== rightBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(leftBuffer, rightBuffer);
  } catch {
    return false;
  }
}

export function verifyPaddleWebhookSignature({
  rawBody,
  signatureHeader,
  secret,
  nowMs = Date.now(),
  toleranceSeconds = DEFAULT_TOLERANCE_SECONDS,
}: {
  rawBody: string;
  signatureHeader: string | null;
  secret: string | undefined;
  nowMs?: number;
  toleranceSeconds?: number;
}): PaddleSignatureVerification {
  if (!secret) {
    return { ok: false, reason: "missing_secret" };
  }

  if (!signatureHeader) {
    return { ok: false, reason: "missing_signature" };
  }

  const parsed = parsePaddleSignatureHeader(signatureHeader);
  if (!parsed) {
    return { ok: false, reason: "invalid_signature" };
  }

  const timestampSeconds = Number(parsed.timestamp);
  if (!Number.isFinite(timestampSeconds)) {
    return { ok: false, reason: "invalid_signature" };
  }

  const ageSeconds = Math.abs(nowMs / 1000 - timestampSeconds);
  if (ageSeconds > toleranceSeconds) {
    return { ok: false, reason: "stale_timestamp" };
  }

  const signedPayload = `${parsed.timestamp}:${rawBody}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(signedPayload)
    .digest("hex");

  const matched = parsed.signatures.some((signature) =>
    timingSafeEqualHex(expected, signature)
  );

  if (!matched) {
    return { ok: false, reason: "invalid_signature" };
  }

  return { ok: true };
}

export function signPaddleWebhookPayload({
  rawBody,
  secret,
  timestampSeconds,
}: {
  rawBody: string;
  secret: string;
  timestampSeconds: number;
}): string {
  const signature = crypto
    .createHmac("sha256", secret)
    .update(`${timestampSeconds}:${rawBody}`)
    .digest("hex");
  return `ts=${timestampSeconds};h1=${signature}`;
}

import { describe, expect, it } from "vitest";
import {
  signPaddleWebhookPayload,
  verifyPaddleWebhookSignature,
} from "./paddle-webhook";

describe("Paddle webhook verification", () => {
  const secret = "test-webhook-secret";
  const rawBody = JSON.stringify({ event_type: "subscription.created" });
  const nowMs = 1_700_000_000_000;
  const timestampSeconds = Math.floor(nowMs / 1000);

  it("accepts a valid signature", () => {
    const signatureHeader = signPaddleWebhookPayload({
      rawBody,
      secret,
      timestampSeconds,
    });

    expect(
      verifyPaddleWebhookSignature({
        rawBody,
        signatureHeader,
        secret,
        nowMs,
      })
    ).toEqual({ ok: true });
  });

  it("rejects a missing signature", () => {
    expect(
      verifyPaddleWebhookSignature({
        rawBody,
        signatureHeader: null,
        secret,
        nowMs,
      })
    ).toEqual({ ok: false, reason: "missing_signature" });
  });

  it("fails closed when the secret is missing", () => {
    const signatureHeader = signPaddleWebhookPayload({
      rawBody,
      secret,
      timestampSeconds,
    });

    expect(
      verifyPaddleWebhookSignature({
        rawBody,
        signatureHeader,
        secret: undefined,
        nowMs,
      })
    ).toEqual({ ok: false, reason: "missing_secret" });
  });

  it("rejects an invalid signature", () => {
    expect(
      verifyPaddleWebhookSignature({
        rawBody,
        signatureHeader: `ts=${timestampSeconds};h1=deadbeef`,
        secret,
        nowMs,
      })
    ).toEqual({ ok: false, reason: "invalid_signature" });
  });
});

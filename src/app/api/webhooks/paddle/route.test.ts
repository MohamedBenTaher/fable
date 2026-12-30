import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/db", () => ({
  db: {
    query: {
      users: { findFirst: vi.fn() },
      subscriptions: { findFirst: vi.fn() },
    },
    insert: vi.fn(),
    update: vi.fn(),
  },
}));

describe("Paddle webhook route", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("rejects unsigned webhook events", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      new NextRequest("http://localhost:3000/api/webhooks/paddle", {
        method: "POST",
        body: JSON.stringify({ event_type: "subscription.created" }),
      })
    );

    expect(response.status).toBe(400);
  });

  it("rejects webhook events with an invalid signature", async () => {
    const { POST } = await import("./route");
    const response = await POST(
      new NextRequest("http://localhost:3000/api/webhooks/paddle", {
        method: "POST",
        headers: {
          "paddle-signature": "ts=1700000000;h1=deadbeef",
        },
        body: JSON.stringify({ event_type: "subscription.created" }),
      })
    );

    expect(response.status).toBe(401);
  });
});

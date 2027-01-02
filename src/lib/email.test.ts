import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

describe("sendEmail", () => {
  beforeEach(() => {
    send.mockReset();
    process.env.EMAIL_FROM = "noreply@example.com";
    process.env.EMAIL_SERVER_PASSWORD = "re_test_key";
  });

  it("throws an Error when Resend returns a plain error object", async () => {
    send.mockResolvedValue({
      data: null,
      error: {
        message: "API key is invalid",
        name: "validation_error",
        statusCode: 401,
      },
    });

    const { sendEmail } = await import("./email");

    await expect(
      sendEmail("reader@example.com", "Verify", "body")
    ).rejects.toThrow(Error);
    await expect(
      sendEmail("reader@example.com", "Verify", "body")
    ).rejects.toThrow("API key is invalid");
  });
});

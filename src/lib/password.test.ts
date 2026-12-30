import { describe, expect, it } from "vitest";
import crypto from "crypto";
import { hashPassword, verifyPasswordHash } from "./password";

function legacyHash(password: string, salt: string) {
  return crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
}

describe("password hashing", () => {
  it("hashes new passwords with the stronger format", async () => {
    const hash = await hashPassword("correct horse", "salt-value");
    expect(hash.startsWith("pbkdf2-sha512$210000$")).toBe(true);
  });

  it("accepts existing legacy hashes and marks them for rehash", async () => {
    const salt = "legacy-salt";
    const stored = legacyHash("old-password", salt);
    const result = await verifyPasswordHash("old-password", salt, stored);
    expect(result).toEqual({ valid: true, needsRehash: true });
  });

  it("rejects a wrong password against a legacy hash", async () => {
    const salt = "legacy-salt";
    const stored = legacyHash("old-password", salt);
    const result = await verifyPasswordHash("wrong-password", salt, stored);
    expect(result.valid).toBe(false);
  });
});

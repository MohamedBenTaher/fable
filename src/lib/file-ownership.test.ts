import { describe, expect, it } from "vitest";
import { isOwnedByUser, parsePositiveInt } from "./file-ownership";

describe("file ownership helpers", () => {
  it("parses positive integer ids", () => {
    expect(parsePositiveInt("12")).toBe(12);
    expect(parsePositiveInt(7)).toBe(7);
    expect(parsePositiveInt("0")).toBeNull();
    expect(parsePositiveInt("abc")).toBeNull();
  });

  it("allows access only when the resource belongs to the current user", () => {
    expect(isOwnedByUser(4, 4)).toBe(true);
    expect(isOwnedByUser(4, 9)).toBe(false);
    expect(isOwnedByUser(null, 4)).toBe(false);
  });
});

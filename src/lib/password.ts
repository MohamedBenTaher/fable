import crypto from "crypto";

const LEGACY_ITERATIONS = 10000;
const CURRENT_ITERATIONS = 210000;
const KEY_LENGTH = 64;
const DIGEST = "sha512";
const HASH_PREFIX = "pbkdf2-sha512";

function pbkdf2(
  plainTextPassword: string,
  salt: string,
  iterations: number
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(
      plainTextPassword,
      salt,
      iterations,
      KEY_LENGTH,
      DIGEST,
      (err, derivedKey) => {
        if (err) reject(err);
        else resolve(derivedKey);
      }
    );
  });
}

function timingSafeEqualHex(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left, "hex");
  const rightBuffer = Buffer.from(right, "hex");
  if (leftBuffer.length === 0 || leftBuffer.length !== rightBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

export async function hashPassword(
  plainTextPassword: string,
  salt: string
): Promise<string> {
  const derivedKey = await pbkdf2(plainTextPassword, salt, CURRENT_ITERATIONS);
  return `${HASH_PREFIX}$${CURRENT_ITERATIONS}$${derivedKey.toString("hex")}`;
}

export async function verifyPasswordHash(
  plainTextPassword: string,
  salt: string,
  storedHash: string
): Promise<{ valid: boolean; needsRehash: boolean }> {
  if (storedHash.startsWith(`${HASH_PREFIX}$`)) {
    const [, iterationsValue, hash] = storedHash.split("$");
    const iterations = Number(iterationsValue);
    if (!hash || !Number.isInteger(iterations) || iterations <= 0) {
      return { valid: false, needsRehash: false };
    }

    const derivedKey = await pbkdf2(plainTextPassword, salt, iterations);
    const valid = timingSafeEqualHex(derivedKey.toString("hex"), hash);
    return {
      valid,
      needsRehash: valid && iterations < CURRENT_ITERATIONS,
    };
  }

  const derivedKey = await pbkdf2(
    plainTextPassword,
    salt,
    LEGACY_ITERATIONS
  );
  const valid = timingSafeEqualHex(derivedKey.toString("hex"), storedHash);
  return { valid, needsRehash: valid };
}

export function generateSalt(): string {
  return crypto.randomBytes(128).toString("base64");
}

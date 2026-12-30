import { db } from "@/db";
import { User, accounts, users } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { UserId } from "@/use-cases/types";
import { getAccountByUserId } from "@/data-access/accounts";
import { hashPassword, verifyPasswordHash } from "@/lib/password";

// const MAGIC_LINK_TOKEN_TTL = 1000 * 60 * 5; // 5 min

export async function deleteUser(userId: UserId) {
  await db.delete(users).where(eq(users.id, userId));
}

export async function getUser(userId: UserId) {
  const user = await db.query.users.findFirst({
    where: eq(users.id, userId),
  });

  return user;
}

export async function createUser(email: string) {
  const [user] = await db
    .insert(users)
    .values({
      email: email,
    })
    .returning();

  return user;
}

export async function createMagicUser(email: string) {
  const [user] = await db
    .insert(users)
    .values({
      email,
      emailVerified: new Date(),
    })
    .returning();

  await db
    .insert(accounts)
    .values({
      userId: user.id,
      accountType: "email",
    })
    .returning();

  return user;
}

export async function verifyPassword(email: string, plainTextPassword: string) {
  const user = await getUserByEmail(email);

  if (!user) {
    return false;
  }

  const account = await getAccountByUserId(user.id);

  if (!account) {
    return false;
  }

  if (account.accountType !== "email") {
    return false;
  }

  const salt = account.salt;
  const savedPassword = account.password;

  if (!salt || !savedPassword) {
    return false;
  }

  const { valid, needsRehash } = await verifyPasswordHash(
    plainTextPassword,
    salt,
    savedPassword
  );

  if (valid && needsRehash) {
    const upgradedHash = await hashPassword(plainTextPassword, salt);
    await db
      .update(accounts)
      .set({ password: upgradedHash })
      .where(and(eq(accounts.userId, user.id), eq(accounts.accountType, "email")));
  }

  return valid;
}

export async function getUserByEmail(email: string) {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    return user;
  } catch (error) {
    console.error("getUserByEmail: Error", error);
    throw error;
  }
}

export async function getMagicUserAccountByEmail(email: string) {
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  return user;
}

export async function setEmailVerified(userId: UserId) {
  await db
    .update(users)
    .set({
      emailVerified: new Date(),
    })
    .where(eq(users.id, userId));
}

export async function updateUser(userId: UserId, updatedUser: Partial<User>) {
  await db.update(users).set(updatedUser).where(eq(users.id, userId));
}

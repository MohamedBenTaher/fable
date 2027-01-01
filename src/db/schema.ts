import {
  integer,
  text,
  timestamp,
  serial,
  boolean,
  pgSchema,
  index,
  customType,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const accountTypeEnum = ["email", "google", "github"] as const;
export const userTypeEnum = ["free", "premium"] as const;

export enum UploadStatus {
  Pending = "pending",
  Processing = "processing",
  Complete = "complete",
  Failed = "failed",
}

function enumToArray(enumObj: Record<string, string>): string[] {
  return Object.values(enumObj).filter((value) => typeof value === "string");
}

function enumToTuple(enumObj: Record<string, string>): [string, ...string[]] {
  const array = enumToArray(enumObj);
  if (array.length === 0) {
    throw new Error("Enum must have at least one value");
  }
  return array as [string, ...string[]];
}

export const EMBEDDING_DIMENSIONS = 384;

const extensionVector = customType<{
  data: number[];
  driverData: string;
  config: { dimensions: number };
}>({
  dataType(config) {
    return `extensions.vector(${config?.dimensions ?? EMBEDDING_DIMENSIONS})`;
  },
  toDriver(value: number[]): string {
    return `[${value.join(",")}]`;
  },
  fromDriver(value: unknown): number[] {
    if (Array.isArray(value)) {
      return value.map((item) => Number(item));
    }
    if (typeof value === "string") {
      return value
        .replace(/^\[/, "")
        .replace(/\]$/, "")
        .split(",")
        .filter((part) => part.length > 0)
        .map((part) => Number(part));
    }
    throw new Error("Invalid vector value from database");
  },
});

export const fableSchema = pgSchema("fable");

export const users = fableSchema.table("user", {
  id: serial("id").primaryKey(),
  role: text("role").$default(() => "user"),
  email: text("email").unique().notNull(),
  emailVerified: timestamp("email_verified"),
  userType: text("user_type", { enum: userTypeEnum }).notNull().default("free"),
});

export const accounts = fableSchema.table("accounts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .unique()
    .notNull(),
  accountType: text("account_type", { enum: accountTypeEnum }).notNull(),
  githubId: text("github_id").unique(),
  googleId: text("google_id").unique(),
  password: text("password"),
  salt: text("salt"),
});

export const magicLinks = fableSchema.table("magic_links", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  token: text("token"),
  tokenExpiresAt: timestamp("token_expires_at").notNull(),
});

export const resetTokens = fableSchema.table("reset_tokens", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .unique()
    .notNull(),
  token: text("token"),
  tokenExpiresAt: timestamp("token_expires_at").notNull(),
});

export const verifyEmailTokens = fableSchema.table("verify_email_tokens", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .unique()
    .notNull(),
  token: text("token"),
  tokenExpiresAt: timestamp("token_expires_at").notNull(),
});

export const profiles = fableSchema.table("profile", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .unique()
    .notNull(),
  displayName: text("display_name"),
  country: text("country"),
  imageId: text("image_id"),
  image: text("image"),
  bio: text("bio").notNull().default(""),
});

export const sessions = fableSchema.table("session", {
  id: text("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, {
      onDelete: "cascade",
    })
    .notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const files = fableSchema.table(
  "files",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => users.id, {
        onDelete: "cascade",
      })
      .notNull(),
    status: text("status", { enum: enumToTuple(UploadStatus) })
      .notNull()
      .default("pending"),
    key: text("key").notNull(),
    url: text("url").notNull(),
    fileName: text("file_name").notNull(),
    mimeType: text("mime_type").notNull(),
    size: integer("size").notNull(),
    uploadedAt: timestamp("uploaded_at").notNull(),
  },
  (table) => ({
    userIdIdx: index("files_user_id_idx").on(table.userId),
  })
);

export const conversations = fableSchema.table("conversations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  isArchived: boolean("is_archived").notNull().default(false),
});

export const messages = fableSchema.table(
  "messages",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    fileId: integer("file_id")
      .references(() => files.id, { onDelete: "cascade" })
      .notNull(),
    message: text("message").notNull(),
    isUserMessage: boolean("is_user_message").notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at").defaultNow().notNull(),
    conversationId: integer("conversation_id").references(
      () => conversations.id,
      { onDelete: "cascade" }
    ),
  },
  (table) => ({
    fileUserIdx: index("messages_file_user_idx").on(table.fileId, table.userId),
  })
);

export const subscriptions = fableSchema.table("subscriptions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .unique()
    .notNull(),
  paddleSubscriptionId: text("paddle_subscription_id").unique().notNull(),
  status: text("status").notNull(),
  planName: text("plan_name").notNull(),
  priceId: text("price_id").notNull(),
  currentPeriodStart: timestamp("current_period_start").notNull(),
  currentPeriodEnd: timestamp("current_period_end").notNull(),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const documentChunks = fableSchema.table(
  "document_chunks",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    fileId: integer("file_id")
      .references(() => files.id, { onDelete: "cascade" })
      .notNull(),
    chunkIndex: integer("chunk_index").notNull(),
    content: text("content").notNull(),
    embedding: extensionVector("embedding", {
      dimensions: EMBEDDING_DIMENSIONS,
    }).notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    userFileIdx: index("document_chunks_user_file_idx").on(
      table.userId,
      table.fileId
    ),
    embeddingHnswIdx: index("document_chunks_embedding_hnsw_idx").using(
      "hnsw",
      sql`${table.embedding} extensions.vector_cosine_ops`
    ),
  })
);

export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type Account = typeof accounts.$inferSelect;
export type MagicLink = typeof magicLinks.$inferSelect;
export type ResetToken = typeof resetTokens.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type VerifyEmailToken = typeof verifyEmailTokens.$inferSelect;
export type Session = typeof sessions.$inferSelect;
export type File = typeof files.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;
export type UploadStatusType = UploadStatus;
export type Subscription = typeof subscriptions.$inferSelect;
export type DocumentChunk = typeof documentChunks.$inferSelect;

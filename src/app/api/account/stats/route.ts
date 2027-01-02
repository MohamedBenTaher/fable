import { NextResponse } from "next/server";
import { and, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { conversations, files } from "@/db/schema";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [fileRow] = await db
      .select({ value: count() })
      .from(files)
      .where(eq(files.userId, user.id));

    const [conversationRow] = await db
      .select({ value: count() })
      .from(conversations)
      .where(
        and(
          eq(conversations.userId, user.id),
          eq(conversations.isArchived, false)
        )
      );

    return NextResponse.json({
      documentsUploaded: fileRow?.value ?? 0,
      conversations: conversationRow?.value ?? 0,
    });
  } catch (error) {
    console.error("Failed to fetch account stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch account stats" },
      { status: 500 }
    );
  }
}

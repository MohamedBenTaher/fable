import { Resend } from "resend";
import * as React from "react";
import { ReactNode } from "react";

import { env } from "@/env";

const resend = new Resend(env.EMAIL_SERVER_PASSWORD ?? "missing-email-key");

export async function sendEmail(
  email: string,
  subject: string,
  body: ReactNode
) {
  if (!env.EMAIL_SERVER_PASSWORD || !env.EMAIL_FROM) {
    throw new Error("Email is not configured");
  }

  const { error } = await resend.emails.send({
    from: env.EMAIL_FROM,
    to: email,
    subject,
    react: <>{body}</>,
  });

  if (error) {
    throw new Error(error.message);
  }
}

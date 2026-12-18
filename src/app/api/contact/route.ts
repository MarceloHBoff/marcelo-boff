import { NextResponse } from "next/server";

import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (
    !EMAIL_REGEX.test(email) ||
    email.length > MAX_EMAIL_LENGTH ||
    !message ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { GMAIL_EMAIL, GMAIL_PASSWORD } = process.env;
  if (!GMAIL_EMAIL || !GMAIL_PASSWORD) {
    console.error("Contact form: GMAIL_EMAIL / GMAIL_PASSWORD are not set");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: { user: GMAIL_EMAIL, pass: GMAIL_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: GMAIL_EMAIL,
      to: GMAIL_EMAIL,
      replyTo: email,
      subject: `New message from ${email}`,
      text: `${email} wrote:\n\n${message}`,
    });
  } catch (error) {
    console.error("Contact form: failed to send email", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

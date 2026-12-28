import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const read = (value: unknown, limit: number) => {
  const text = typeof value === "string" ? value.trim() : "";
  return text.length <= limit ? text : "";
};

const fail = (error: string, status: number) =>
  NextResponse.json({ success: false, error }, { status });

export async function POST(req: NextRequest) {
  // Create the client per request so builds don't need RESEND_API_KEY.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail("Contact form is not configured.", 503);

  const body = await req.json().catch(() => null);

  // Hidden from people, so only bots fill it in.
  if (body?.website) return NextResponse.json({ success: true });

  const name = read(body?.name, LIMITS.name).replace(/\s+/g, " ");
  const email = read(body?.email, LIMITS.email);
  const message = read(body?.message, LIMITS.message);
  if (!name || !message || !EMAIL.test(email)) {
    return fail("Please check your name, email and message.", 400);
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "Josh Fransix <onboarding@resend.dev>",
      to: "joshiandersonk69@gmail.com",
      subject: `New message from ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form:", error);
    return fail("The message could not be sent.", 502);
  }
}

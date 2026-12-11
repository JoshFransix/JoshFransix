import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  // Create the client per request so builds don't need RESEND_API_KEY.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "Contact form is not configured." },
      { status: 503 }
    );
  }
  const resend = new Resend(apiKey);

  try {
    const { name, email, message } = await req.json();

    await resend.emails.send({
      from: "Josh Fransix <onboarding@resend.dev>",
      to: "joshiandersonk69@gmail.com",
      subject: `New message from ${name}`,
      replyTo: email,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}

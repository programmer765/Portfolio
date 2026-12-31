import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "../../../lib/contact";

// Cap outgoing requests per worker, including when no trusted client IP is available.
const attempts: number[] = [];

function failure(status: number) {
  return NextResponse.json({ success: false }, { status });
}

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length")) > 16384) return failure(413);
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return failure(400);

  const { RESEND_API_KEY, TO_EMAIL, FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !TO_EMAIL) return failure(503);

  const now = Date.now();
  while (attempts.length && attempts[0] <= now - 60000) attempts.shift();
  if (attempts.length >= 10) return failure(429);
  attempts.push(now);

  const { name, email, subject, message } = parsed.data;
  try {
    const { data, error } = await new Resend(RESEND_API_KEY).emails.send({
      from: FROM_EMAIL || "onboarding@resend.dev",
      to: TO_EMAIL,
      replyTo: email,
      subject: `Portfolio Message: ${subject}`,
      text: `You received a message from ${name} (${email}):\n\n${message}`,
    });
    if (error || !data?.id) return failure(502);
    return NextResponse.json({ success: true });
  } catch {
    return failure(502);
  }
}

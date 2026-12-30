import { EmailTemplate } from "@/components/email-template";
import { contactSchema } from "@/lib/contact-schema";
import { Resend } from "resend";


const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const NOT_SENT = "Your message was not sent.";

export async function POST(req: Request) {
  // 1. Validate first. Nothing is sent for an invalid request.
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return Response.json({ code: "invalid", error: "The request could not be read." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Please check the form and try again.";
    return Response.json({ code: "invalid", error: first }, { status: 400 });
  }
  // Honeypot filled: nothing is sent, and the response says so. Never report success here.
  if (parsed.data.website) {
    return Response.json({ code: "invalid", error: `${NOT_SENT} Please check the form and try again.` }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ code: "rate_limited", error: `${NOT_SENT} Too many messages in a short time. Please try again shortly.` }, { status: 429 });
  }

  // 2. Configuration. Without both values the message cannot be delivered, and we say so.
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !recipient) {
    return Response.json(
      { code: "not_configured", error: `${NOT_SENT} The contact form is not connected yet. Please reach out on LinkedIn instead.` },
      { status: 503 },
    );
  }

  // 3. Send. Any failure is reported as not sent.
  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact form <onboarding@resend.dev>",
      to: [recipient],
      replyTo: parsed.data.email,
      subject: parsed.data.subject ? `Portfolio: ${parsed.data.subject}` : "New message from your portfolio",
      react: EmailTemplate({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        message: parsed.data.message,
      }) as React.ReactElement,
    });
    if (error || !data) {
      return Response.json({ code: "send_failed", error: `${NOT_SENT} Something went wrong while sending. Please try again later.` }, { status: 502 });
    }
    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json({ code: "send_failed", error: `${NOT_SENT} Something went wrong while sending. Please try again later.` }, { status: 502 });
  }
}

import { createFileRoute } from "@tanstack/react-router";

type ContactRequestBody = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

const LIMITS = {
  name: 100,
  email: 254,
  subject: 200,
  message: 5000,
  honeypot: 200,
};

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status });
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !/[\r\n]/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("cf-connecting-ip") ?? "unknown";
}

function isOriginAllowed(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const configuredOrigin = process.env.ALLOWED_CONTACT_ORIGIN?.trim();
    if (configuredOrigin) {
      return originUrl.origin === configuredOrigin.replace(/\/$/, "");
    }
    return originUrl.origin === requestUrl.origin;
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX_REQUESTS) return false;
  current.count += 1;
  return true;
}

function buildEmail(name: string, email: string, subject: string, message: string) {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(now);
  const time = new Intl.DateTimeFormat("en-IN", {
    dateStyle: undefined,
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(now);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  const text = `New message received through your portfolio!

Visitor Details:

Name: ${name}

Email: ${email}

Subject: ${subject}

Message:

${message}

Submission Details:

Source: Personal Portfolio Contact Form

Date: ${date}

Time: ${time} (Asia/Kolkata)

This message was submitted through Harshitha Makina's portfolio website.`;

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f4f7fb;font-family:Arial,sans-serif;color:#172033;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e5eaf2;">
      <tr><td style="padding:28px;border-bottom:1px solid #e5eaf2;">
        <h1 style="margin:0;font-size:22px;color:#111827;">New Portfolio Contact</h1>
        <p style="margin:8px 0 0;color:#64748b;">A new message was submitted through your portfolio.</p>
      </td></tr>
      <tr><td style="padding:28px;">
        <h2 style="margin:0 0 16px;font-size:16px;color:#111827;">Visitor Details</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:15px;">
          <tr><td style="padding:8px 0;width:90px;color:#64748b;"><strong>Name</strong></td><td style="padding:8px 0;">${safeName}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#0891b2;">${safeEmail}</a></td></tr>
          <tr><td style="padding:8px 0;color:#64748b;"><strong>Subject</strong></td><td style="padding:8px 0;">${safeSubject}</td></tr>
        </table>
        <div style="margin-top:20px;padding:18px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;">
          <p style="margin:0 0 10px;color:#64748b;font-size:13px;text-transform:uppercase;letter-spacing:.08em;"><strong>Message</strong></p>
          <p style="margin:0;line-height:1.65;white-space:normal;">${safeMessage}</p>
        </div>
      </td></tr>
      <tr><td style="padding:20px 28px;border-top:1px solid #e5eaf2;color:#64748b;font-size:13px;line-height:1.6;">
        <strong>Submission Details</strong><br>
        Source: Personal Portfolio Contact Form<br>
        Date: ${escapeHtml(date)}<br>
        Time: ${escapeHtml(time)} (Asia/Kolkata)<br>
        This message was submitted through Harshitha Makina's portfolio website.
      </td></tr>
    </table>
  </body>
</html>`;

  return { text, html };
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isOriginAllowed(request)) {
          return json({ success: false, message: "Unable to send your message. Please try again." }, 403);
        }

        const contentType = request.headers.get("content-type") ?? "";
        if (!contentType.toLowerCase().includes("application/json")) {
          return json({ success: false, message: "A valid JSON request is required." }, 415);
        }

        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > 16_384) {
          return json({ success: false, message: "The submitted message is too large." }, 413);
        }

        let body: ContactRequestBody;
        try {
          body = (await request.json()) as ContactRequestBody;
        } catch {
          return json({ success: false, message: "A valid JSON request body is required." }, 400);
        }

        if (!body || typeof body !== "object") {
          return json({ success: false, message: "The form data is invalid." }, 400);
        }

        const name = clean(body.name, LIMITS.name);
        const email = clean(body.email, LIMITS.email).toLowerCase();
        const subject = clean(body.subject, LIMITS.subject);
        const message = clean(body.message, LIMITS.message);
        const website = clean(body.website, LIMITS.honeypot);

        if (website) {
          return json({ success: true, message: "Your message has been submitted successfully." });
        }

        if (!name) return json({ success: false, message: "Please enter your name." }, 400);
        if (!email) return json({ success: false, message: "Please enter your email address." }, 400);
        if (!isValidEmail(email)) return json({ success: false, message: "Please enter a valid email address." }, 400);
        if (!subject) return json({ success: false, message: "Please enter a subject." }, 400);
        if (!message) return json({ success: false, message: "Please enter a message." }, 400);

        if (!checkRateLimit(getClientIp(request))) {
          return json({ success: false, message: "Too many messages. Please try again later." }, 429);
        }

        const apiKey = process.env.RESEND_API_KEY?.trim();
        const receiver = process.env.CONTACT_RECEIVER_EMAIL?.trim() || "harshithamakina2005@gmail.com";
        const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Harshitha Makina Portfolio <onboarding@resend.dev>";

        if (!apiKey) {
          return json({ success: false, message: "Email service is not configured. Please try again later." }, 503);
        }

        const emailContent = buildEmail(name, email, subject, message);
        const safeSubject = subject.replace(/[\r\n]+/g, " ").slice(0, LIMITS.subject);

        try {
          const providerResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: [receiver],
              reply_to: email,
              subject: `New Portfolio Contact | ${safeSubject}`,
              text: emailContent.text,
              html: emailContent.html,
            }),
            signal: AbortSignal.timeout(10_000),
          });

          if (!providerResponse.ok) {
            return json({ success: false, message: "Unable to send your message. Please try again." }, 502);
          }
        } catch {
          return json({ success: false, message: "Unable to send your message. Please try again." }, 502);
        }

        return json({ success: true, message: "Your message has been submitted successfully." });
      },
    },
  },
});

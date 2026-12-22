import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { confirmationEmail, ownerEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (hits.get(ip) || []).filter((t) => t > windowStart);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => t <= windowStart)) hits.delete(key);
    }
  }

  return recent.length > RATE_LIMIT_MAX;
}

const oneLine = (s) => String(s).replace(/[\r\n]+/g, " ").trim();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createMailer() {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    return async ({ from, to, replyTo, subject, html, text }) => {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, html, text }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
    };
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  return (mail) => transporter.sendMail(mail);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req) {
  try {
    const headersList = await headers();
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0].trim() ||
      headersList.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return json(
        { error: "Too many messages. Please try again later." },
        429
      );
    }

    let data;
    try {
      data = await req.json();
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    const { name, email, subject, message, company, t, lang } = data || {};

    if (company) return json({ ok: true });

    const elapsed = Date.now() - Number(t);
    if (!t || Number.isNaN(elapsed) || elapsed < 3000) {
      return json({ error: "Submission rejected. Please try again." }, 400);
    }

    const cleanName = oneLine(name || "");
    const cleanEmail = oneLine(email || "");
    const cleanSubject = oneLine(subject || "");
    const cleanMessage = String(message || "").trim();

    if (!cleanName || cleanName.length > 100) {
      return json({ error: "Please enter a valid name." }, 400);
    }
    if (!cleanEmail || cleanEmail.length > 254 || !EMAIL_RE.test(cleanEmail)) {
      return json({ error: "Please enter a valid email address." }, 400);
    }
    if (!cleanSubject || cleanSubject.length > 150) {
      return json({ error: "Please enter a valid subject." }, 400);
    }
    if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 5000) {
      return json(
        { error: "Message must be between 10 and 5000 characters." },
        400
      );
    }

    const send = createMailer();
    const address = process.env.CONTACT_FROM || process.env.SMTP_USER || "contact@kotelek.dev";
    const to = process.env.CONTACT_TO || "contact@kotelek.dev";

    if (!send) {
      console.error("Contact form: no mail transport configured (RESEND_API_KEY or SMTP_HOST, SMTP_USER, SMTP_PASS).");
      return json({ error: "The contact form is temporarily unavailable." }, 503);
    }

    const owner = ownerEmail({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      ip,
      date: new Date(),
    });

    await send({
      from: `"kotelek.dev contact" <${address}>`,
      to,
      replyTo: `"${cleanName.replace(/"/g, "")}" <${cleanEmail}>`,
      subject: owner.subject,
      html: owner.html,
      text: owner.text,
    });

    const confirmation = confirmationEmail({ name: cleanName, lang: lang === "pl" ? "pl" : "en" });
    try {
      await send({
        from: `"xKotelek" <${address}>`,
        to: cleanEmail,
        replyTo: to,
        subject: confirmation.subject,
        html: confirmation.html,
        text: confirmation.text,
      });
    } catch (err) {
      console.error("Contact form: confirmation email failed:", err);
    }

    return json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}

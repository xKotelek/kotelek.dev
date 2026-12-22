import { SITE, SOCIALS } from "@/lib/site";

const C = {
  bg: "#08080a",
  card: "#0e0e12",
  inset: "#131318",
  line: "#22222a",
  fg: "#ededf0",
  body: "#c9c9d1",
  muted: "#8d8d98",
  accent: "#8b4dff",
  accentSoft: "#b794ff",
};

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,'SF Mono',SFMono-Regular,Menlo,Consolas,monospace";

export const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export function firstName(name) {
  const word = String(name).trim().split(/\s+/)[0] ?? "";
  const clean = word.replace(/[^\p{L}'-]/gu, "").slice(0, 30);
  return clean.length >= 2 ? clean : "";
}

function eyebrow(text) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="width:22px;padding-right:10px;vertical-align:middle"><div style="height:1px;line-height:1px;font-size:1px;background:${C.accent}">&nbsp;</div></td>
<td style="font-family:${MONO};font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${C.muted};vertical-align:middle">${text}</td>
</tr></table>`;
}

function button(href, label, primary = true) {
  const style = primary
    ? `background:${C.accent};color:#ffffff;border:1px solid ${C.accent}`
    : `background:${C.inset};color:${C.fg};border:1px solid ${C.line}`;
  return `<a href="${href}" style="display:inline-block;${style};font-family:${SANS};font-size:14px;font-weight:600;line-height:20px;text-decoration:none;padding:11px 22px;border-radius:999px">${label}&nbsp;&rarr;</a>`;
}

function layout({ title, preheader, body, lang = "en" }) {
  const socials = SOCIALS.map(
    (s) => `<a href="${s.href}" style="color:${C.muted};text-decoration:none">${s.label}</a>`
  ).join(`<span style="color:${C.line}">&nbsp;&nbsp;/&nbsp;&nbsp;</span>`);

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.bg}">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.bg}">
<tr><td align="center" style="padding:40px 16px 48px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td style="padding:0 4px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="vertical-align:middle">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:12px;vertical-align:middle"><img src="${SITE.url}/memoji.png" width="36" height="36" alt="" style="display:block;width:36px;height:36px;border-radius:999px;background:#1a1a20;border:1px solid ${C.line}"></td>
<td style="vertical-align:middle;font-family:${SANS}">
<div style="font-size:15px;font-weight:600;color:${C.fg};letter-spacing:-0.01em"><span style="color:${C.accent}">x</span>Kotelek</div>
<div style="font-size:12px;color:${C.muted}">${SITE.role}</div>
</td></tr></table>
</td>
<td align="right" style="vertical-align:middle;font-family:${MONO};font-size:11px;color:${C.muted}"><a href="${SITE.url}" style="color:${C.muted};text-decoration:none">kotelek.dev</a></td>
</tr></table>
</td></tr>
<tr><td style="background:${C.card};border:1px solid ${C.line};border-radius:22px;overflow:hidden">
<div style="height:2px;line-height:2px;font-size:2px;background:${C.accent};background-image:linear-gradient(90deg,${C.card},${C.accent},${C.card})">&nbsp;</div>
<div style="padding:34px 32px 36px;font-family:${SANS}">
${body}
</div>
</td></tr>
<tr><td style="padding:22px 4px 0;font-family:${SANS};font-size:12px;line-height:1.7;color:${C.muted}">
${socials}
<div style="margin-top:6px">&copy; ${new Date().getFullYear()} ${SITE.author} &middot; <a href="${SITE.url}" style="color:${C.muted};text-decoration:none">kotelek.dev</a></div>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function row(label, value) {
  return `<tr>
<td style="padding:7px 0;width:84px;vertical-align:top;font-family:${MONO};font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${C.muted}">${label}</td>
<td style="padding:7px 0;vertical-align:top;font-size:14px;color:${C.fg}">${value}</td>
</tr>`;
}

export function ownerEmail({ name, email, subject, message, ip, date }) {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const s = escapeHtml(subject);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const sent = date.toUTCString().replace("GMT", "UTC");

  const body = `${eyebrow("New message")}
<h1 style="margin:16px 0 0;font-size:24px;line-height:1.25;font-weight:600;letter-spacing:-0.025em;color:${C.fg}">${s}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;width:100%;border-top:1px solid ${C.line};border-bottom:1px solid ${C.line}">
${row("From", n)}
${row("Email", `<a href="mailto:${e}" style="color:${C.accentSoft};text-decoration:none">${e}</a>`)}
${row("Sent", escapeHtml(sent))}
</table>
<div style="margin-top:24px;padding:18px 20px;background:${C.inset};border:1px solid ${C.line};border-radius:16px;font-size:15px;line-height:1.7;color:${C.body};white-space:pre-wrap;word-break:break-word">${escapeHtml(message)}</div>
<div style="margin-top:28px">${button(replyHref, `Reply to ${n}`)}</div>
<p style="margin:22px 0 0;font-size:12px;line-height:1.6;color:${C.muted}">Sent from the contact form on kotelek.dev${ip && ip !== "unknown" ? ` &middot; IP ${escapeHtml(ip)}` : ""}</p>`;

  return {
    subject: `New message: ${subject}`,
    html: layout({ title: `New message: ${subject}`, preheader: `${name} (${email}) wrote via kotelek.dev`, body }),
    text: `New message from kotelek.dev\n\nFrom: ${name} <${email}>\nSubject: ${subject}\nSent: ${sent}\n\n${message}\n`,
  };
}

const CONFIRM_PL = {
  subject: "Dziękuję za wiadomość · xKotelek",
  title: "Dziękuję za wiadomość",
  preheader: "Twoja wiadomość do mnie dotarła. Odpowiem wkrótce.",
  eyebrow: "Wiadomość odebrana",
  thanks: (first) => (first ? `Dziękuję, ${first}.` : "Dziękuję za kontakt."),
  p1: "Twoja wiadomość trafiła do mojej skrzynki. Czytam każdą osobiście i odpowiem na ten adres e-mail najszybciej, jak to możliwe.",
  p2: "Jeśli chcesz dodać szczegóły, pliki albo linki, po prostu odpowiedz na tego maila.",
  work: "Zobacz projekty",
  note: "Dostajesz tę wiadomość, bo ten adres został podany w formularzu kontaktowym na kotelek.dev. Jeśli to nie Ty, zignoruj tę wiadomość.",
};

function confirmationEmailPl({ name }) {
  const first = firstName(name);
  const t = CONFIRM_PL;
  const body = `${eyebrow(t.eyebrow)}
<h1 style="margin:16px 0 0;font-size:28px;line-height:1.2;font-weight:600;letter-spacing:-0.03em;color:${C.fg}">${t.thanks(first ? escapeHtml(first) : "")}</h1>
<p style="margin:16px 0 0;font-size:15px;line-height:1.75;color:${C.body}">${t.p1}</p>
<p style="margin:14px 0 0;font-size:15px;line-height:1.75;color:${C.body}">${t.p2}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px"><tr>
<td style="padding-right:10px">${button(`${SITE.url}/projects`, t.work)}</td>
<td>${button(`${SITE.url}/pl`, "kotelek.dev", false)}</td>
</tr></table>
<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid ${C.line};font-size:13px;line-height:1.6;color:${C.muted}">${t.note}</p>`;

  return {
    subject: t.subject,
    html: layout({ title: t.title, preheader: t.preheader, body, lang: "pl" }),
    text: `${t.thanks(first)}\n\n${t.p1}\n\n${t.p2}\n\nxKotelek\n${SITE.role}\n${SITE.url}/pl\n`,
  };
}

export function confirmationEmail({ name, lang = "en" }) {
  if (lang === "pl") return confirmationEmailPl({ name });
  const first = firstName(name);
  const greeting = first ? `Thanks, ${escapeHtml(first)}.` : "Thanks for reaching out.";

  const body = `${eyebrow("Message received")}
<h1 style="margin:16px 0 0;font-size:28px;line-height:1.2;font-weight:600;letter-spacing:-0.03em;color:${C.fg}">${greeting}</h1>
<p style="margin:16px 0 0;font-size:15px;line-height:1.75;color:${C.body}">Your message reached my inbox. I read every one myself and I will reply to this email address as soon as I can.</p>
<p style="margin:14px 0 0;font-size:15px;line-height:1.75;color:${C.body}">If you want to add details, files or links, just reply to this email.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px"><tr>
<td style="padding-right:10px">${button(`${SITE.url}/projects`, "See my work")}</td>
<td>${button(SITE.url, "kotelek.dev", false)}</td>
</tr></table>
<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid ${C.line};font-size:13px;line-height:1.6;color:${C.muted}">You are receiving this because this address was used on the contact form at kotelek.dev. If that was not you, you can ignore this email.</p>`;

  return {
    subject: "Thanks for your message · xKotelek",
    html: layout({ title: "Thanks for your message", preheader: "Your message reached me. I will reply soon.", body }),
    text: `${first ? `Thanks, ${first}.` : "Thanks for reaching out."}\n\nYour message reached my inbox. I read every one myself and I will reply to this email address as soon as I can.\n\nIf you want to add details, files or links, just reply to this email.\n\nxKotelek\n${SITE.role}\n${SITE.url}\n`,
  };
}

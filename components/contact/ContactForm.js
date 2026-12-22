"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import Spotlight from "@/components/motion/Spotlight";
import { EASE, EASE_IN_OUT } from "@/lib/motion";

const LIMITS = { name: 100, email: 254, subject: 150, messageMin: 10, messageMax: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: "", email: "", subject: "", message: "", company: "" };
const SPARKS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
  const distance = i % 2 ? 66 : 82;
  return { x: Math.round(Math.cos(angle) * distance), y: Math.round(Math.sin(angle) * distance) };
});
const rise = (delay) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: EASE, delay },
});

const plLeft = (n) => {
  if (n === 1) return "Został 1 znak";
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
  return few ? `Zostały ${n} znaki` : `Zostało ${n} znaków`;
};

const COPY = {
  en: {
    form: "Contact form",
    labels: { name: "Name", email: "Email", subject: "Subject", message: "Message" },
    placeholders: {
      name: "Your name",
      email: "you@example.com",
      subject: "What is it about?",
      message: "Tell me about your project, idea or offer…",
    },
    errors: {
      name: "Please enter your name.",
      emailEmpty: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      subject: "Please add a subject.",
      messageEmpty: "Please write a message.",
      messageShort: `Message must be at least ${LIMITS.messageMin} characters.`,
    },
    left: (n) => `${n} characters left`,
    note: "I'll reply to the email address you provide.",
    privacy: "Privacy policy",
    privacyHref: "/privacy",
    send: "Send message",
    sending: "Sending…",
    failed: "Something went wrong. Please try again.",
    network: "Network error. Please try again.",
    sentTitle: "Message sent",
    sentBody: (name) =>
      `Thanks${name ? `, ${name}` : ""}. Your message landed in my inbox. A confirmation is on its way to your email, and I'll reply there soon.`,
    again: "Send another message",
  },
  pl: {
    form: "Formularz kontaktowy",
    labels: { name: "Imię", email: "E-mail", subject: "Temat", message: "Wiadomość" },
    placeholders: {
      name: "Twoje imię",
      email: "ty@example.com",
      subject: "Czego dotyczy wiadomość?",
      message: "Opisz swój projekt, pomysł lub ofertę…",
    },
    errors: {
      name: "Podaj swoje imię.",
      emailEmpty: "Podaj adres e-mail.",
      emailInvalid: "Podaj poprawny adres e-mail.",
      subject: "Dodaj temat wiadomości.",
      messageEmpty: "Napisz wiadomość.",
      messageShort: `Wiadomość musi mieć co najmniej ${LIMITS.messageMin} znaków.`,
    },
    left: plLeft,
    note: "Odpowiem na adres e-mail podany w formularzu.",
    privacy: "Polityka prywatności",
    privacyHref: "/pl/prywatnosc",
    send: "Wyślij wiadomość",
    sending: "Wysyłanie…",
    failed: "Coś poszło nie tak. Spróbuj ponownie.",
    network: "Błąd połączenia. Spróbuj ponownie.",
    server: {
      "Too many messages. Please try again later.": "Wysłano zbyt wiele wiadomości. Spróbuj ponownie później.",
      "Invalid request.": "Nieprawidłowe zapytanie. Odśwież stronę i spróbuj ponownie.",
      "Submission rejected. Please try again.": "Wiadomość została odrzucona. Spróbuj ponownie za chwilę.",
      "Please enter a valid name.": "Podaj poprawne imię.",
      "Please enter a valid email address.": "Podaj poprawny adres e-mail.",
      "Please enter a valid subject.": "Podaj poprawny temat.",
      "Message must be between 10 and 5000 characters.": "Wiadomość musi mieć od 10 do 5000 znaków.",
      "The contact form is temporarily unavailable.":
        "Formularz jest chwilowo niedostępny. Napisz bezpośrednio na mój adres e-mail.",
      "Something went wrong. Please try again.": "Coś poszło nie tak. Spróbuj ponownie.",
    },
    sentTitle: "Wiadomość wysłana",
    sentBody: (name) =>
      `Dzięki${name ? `, ${name}` : ""}. Wiadomość trafiła do mojej skrzynki. Potwierdzenie jest już w drodze na twój e-mail, a odpowiem na ten sam adres.`,
    again: "Wyślij kolejną wiadomość",
  },
};

function validate(form, t) {
  const errors = {};
  if (!form.name.trim()) errors.name = t.errors.name;
  const email = form.email.trim();
  if (!email) errors.email = t.errors.emailEmpty;
  else if (!EMAIL_RE.test(email)) errors.email = t.errors.emailInvalid;
  if (!form.subject.trim()) errors.subject = t.errors.subject;
  const message = form.message.trim();
  if (!message) errors.message = t.errors.messageEmpty;
  else if (message.length < LIMITS.messageMin) errors.message = t.errors.messageShort;
  return errors;
}

function serverError(t, message) {
  if (!message) return t.failed;
  if (!t.server) return message;
  return t.server[message] ?? t.failed;
}

function Field({ id, label, error, children, aside, valid }) {
  return (
    <div className="field flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <label htmlFor={id} className="field-label">
            {label}
          </label>
          {valid !== undefined && (
            <span className="field-valid" data-show={valid} aria-hidden="true">
              <Check className="size-2.5" strokeWidth={3.5} />
            </span>
          )}
        </span>
        {aside}
      </div>
      <div className="field-shell">{children}</div>
      {error && (
        <p id={`${id}-error`} className="field-error flex items-center gap-1.5 text-[13px] text-danger">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ lang = "en" }) {
  const t = COPY[lang] ?? COPY.en;
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [sentName, setSentName] = useState("");
  const renderedAt = useRef(Date.now());
  const formRef = useRef(null);
  const reduced = useReducedMotion();

  const errors = validate(form, t);
  const visibleError = (name) => ((touched[name] || attempted) && errors[name]) || null;
  const isValid = (name) => Boolean(form[name].trim()) && !errors[name];

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submitPress = useRef(false);

  const handleBlur = (e) => {
    if (submitPress.current) return;
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  };

  const pressSubmit = () => {
    submitPress.current = true;
    setTimeout(() => {
      submitPress.current = false;
    }, 500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    if (Object.keys(errors).length) {
      setAttempted(true);
      const first = ["name", "email", "subject", "message"].find((k) => errors[k]);
      formRef.current?.elements.namedItem(first)?.focus();
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, t: renderedAt.current, lang }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setSentName(form.name.trim());
        setStatus("success");
        setForm(EMPTY_FORM);
        setTouched({});
        setAttempted(false);
      } else {
        setStatus("error");
        setErrorMsg(serverError(t, data.error));
        setErrorKey((k) => k + 1);
      }
    } catch {
      setStatus("error");
      setErrorMsg(t.network);
      setErrorKey((k) => k + 1);
    }
  };

  const resetForm = () => {
    renderedAt.current = Date.now();
    setStatus("idle");
    setErrorMsg("");
  };

  const sending = status === "sending";
  const length = form.message.length;
  const ratio = length / LIMITS.messageMax;
  const counterTone = ratio >= 1 ? "text-danger" : ratio > 0.9 ? "text-warning" : "text-subtle";
  const barTone = ratio >= 1 ? "bg-danger" : ratio > 0.9 ? "bg-warning" : "bg-accent";

  const inputProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    onBlur: handleBlur,
    required: true,
    "aria-invalid": visibleError(name) ? true : undefined,
    "aria-describedby": visibleError(name) ? `contact-${name}-error` : undefined,
    className: "field-input",
  });

  return (
    <Spotlight className="contact-panel panel spot relative isolate overflow-hidden p-5 sm:p-8" data-spot="">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />
      <span aria-hidden="true" className="beam-line inset-x-[10%]" />
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, y: -10, filter: ["blur(0px)", "blur(6px)"] }}
            transition={{ duration: 0.37, ease: EASE }}
            className="flex min-h-[520px] flex-col items-center justify-center px-2 py-10 text-center"
            role="status"
          >
            <div className="relative grid size-24 place-items-center">
              {!reduced &&
                SPARKS.map((spark, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-accent-soft"
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{ x: spark.x, y: spark.y, scale: [0, 1, 0.4], opacity: [0, 1, 0] }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.4 + i * 0.012 }}
                  />
                ))}
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-accent/20"
                initial={{ scale: 0.4, opacity: 0.9, filter: "blur(0px)" }}
                animate={{ scale: 1.8, opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.75, ease: EASE_IN_OUT, delay: 0.16 }}
              />
              <svg viewBox="0 0 96 96" className="size-24" aria-hidden="true">
                <motion.circle
                  cx="48"
                  cy="48"
                  r="44"
                  fill="rgb(164 107 255 / 0.1)"
                  stroke="var(--color-accent)"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.44, ease: EASE }}
                />
                <motion.path
                  d="M30 49.5 L42.5 62 L66 36"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.28, ease: EASE, delay: 0.28 }}
                />
              </svg>
            </div>
            <motion.h2 {...rise(0.3)} className="mt-8 text-[28px] font-semibold tracking-[-0.03em]">
              {t.sentTitle}
            </motion.h2>
            <motion.p {...rise(0.38)} className="mt-3 max-w-sm leading-relaxed text-muted">
              {t.sentBody(sentName)}
            </motion.p>
            <motion.div {...rise(0.46)}>
              <button type="button" onClick={resetForm} className="btn btn-secondary mt-8">
                {t.again}
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, y: -8, filter: ["blur(0px)", "blur(4px)"], transition: { duration: 0.12, ease: EASE } }}
            transition={{ duration: 0.31, ease: EASE }}
            className="flex flex-col gap-6"
            aria-label={t.form}
          >
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="contact-name" label={t.labels.name} error={visibleError("name")} valid={isValid("name")}>
                <input
                  {...inputProps("name")}
                  type="text"
                  autoComplete="name"
                  placeholder={t.placeholders.name}
                  maxLength={LIMITS.name}
                />
              </Field>
              <Field id="contact-email" label={t.labels.email} error={visibleError("email")} valid={isValid("email")}>
                <input
                  {...inputProps("email")}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={t.placeholders.email}
                  maxLength={LIMITS.email}
                />
              </Field>
            </div>

            <Field
              id="contact-subject"
              label={t.labels.subject}
              error={visibleError("subject")}
              valid={isValid("subject")}
            >
              <input
                {...inputProps("subject")}
                type="text"
                placeholder={t.placeholders.subject}
                maxLength={LIMITS.subject}
              />
            </Field>

            <Field
              id="contact-message"
              label={t.labels.message}
              error={visibleError("message")}
              valid={isValid("message")}
              aside={
                <span className={`font-mono text-xs tabular-nums transition-colors ${counterTone}`} aria-hidden="true">
                  {length}/{LIMITS.messageMax}
                </span>
              }
            >
              <div className="relative">
                <textarea
                  {...inputProps("message")}
                  placeholder={t.placeholders.message}
                  minLength={LIMITS.messageMin}
                  maxLength={LIMITS.messageMax}
                  rows={7}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-0 h-px overflow-hidden rounded-full bg-white/5"
                >
                  <span
                    className={`block h-full origin-left transition-[transform,background-color] duration-190 ${barTone}`}
                    style={{ transform: `scaleX(${Math.min(ratio, 1)})` }}
                  />
                </span>
              </div>
              <span className="sr-only" aria-live="polite">
                {ratio > 0.9 ? t.left(Math.max(LIMITS.messageMax - length, 0)) : ""}
              </span>
            </Field>

            <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-subtle">
                {t.note}{" "}
                <Link href={t.privacyHref} className="link-underline text-muted transition-colors hover:text-fg">
                  {t.privacy}
                </Link>
              </p>
              <button
                type="submit"
                disabled={sending}
                onPointerDown={pressSubmit}
                className="btn btn-primary btn-lg btn-shine group min-w-[190px]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {sending ? (
                    <motion.span
                      key="sending"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                      exit={{ opacity: 0, y: -8, filter: ["blur(0px)", "blur(3px)"] }}
                      transition={{ duration: 0.12, ease: EASE }}
                    >
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      {t.sending}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                      exit={{ opacity: 0, y: -8, filter: ["blur(0px)", "blur(3px)"] }}
                      transition={{ duration: 0.12, ease: EASE }}
                    >
                      {t.send}
                      <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {status === "error" && (
              <div
                key={errorKey}
                role="alert"
                className="animate-shake flex items-start gap-3 rounded-2xl bg-danger/[0.08] p-4 text-[14px] text-red-200 shadow-[inset_0_0_0_1px_rgb(248_113_113/0.3)]"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </Spotlight>
  );
}

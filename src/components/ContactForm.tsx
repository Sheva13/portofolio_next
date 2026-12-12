"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "@/app/actions/contact";
import type { Dict } from "@/lib/i18n";

const initialState: ContactState = { ok: false };
const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/60 px-4 py-3 text-[var(--text)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40";
const labelClass = "mb-2 block text-sm font-medium text-[var(--text-secondary)]";

type FormDict = Dict["contact"]["form"];

export default function ContactForm({ jalur, t }: { jalur: "teknologi" | "kreatif"; t: FormDict }) {
  const [state, dispatch] = useActionState(submitContact, initialState);
  const [dismissed, setDismissed] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey || document.querySelector('script[src*="challenges.cloudflare.com"]')) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.head.appendChild(script);
  }, [siteKey]);

  if (state.ok && !dismissed) {
    return (
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 p-8 text-center" role="status">
        <p className="text-xl font-semibold">{t.sentTitle}</p>
        <p className="mx-auto mt-2 max-w-sm text-[var(--text-secondary)]">{t.sentText}</p>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            setFormKey((k) => k + 1);
          }}
          className="mt-6 text-sm font-medium text-[var(--accent)] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form key={formKey} action={dispatch} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/70 p-6 md:p-8">
      <input type="hidden" name="jalur" value={jalur} />

      {/* Honeypot anti-bot: manusia tidak mengisi ini */}
      <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label>
          {t.website}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nama" className={labelClass}>
            {t.name}
          </label>
          <input id="contact-nama" name="nama" type="text" required placeholder={t.namePlaceholder} className={inputClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {t.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder={t.emailPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subjek" className={labelClass}>
          {t.subject} <span className="font-normal text-[var(--text-secondary)]/70">{t.optional}</span>
        </label>
        <input id="contact-subjek" name="subjek" type="text" placeholder={t.subjectPlaceholder} className={inputClass} />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-isi" className={labelClass}>
          {t.message}
        </label>
        <textarea
          id="contact-isi"
          name="isi"
          required
          rows={6}
          placeholder={t.messagePlaceholder}
          className={`${inputClass} resize-y`}
        />
      </div>

      {siteKey ? (
        <div className="mt-5">
          <div className="cf-turnstile" data-sitekey={siteKey} data-theme="dark" />
        </div>
      ) : null}

      {state.error ? (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {state.error}
        </p>
      ) : null}

      <SubmitButton t={t} />
    </form>
  );
}

function SubmitButton({ t }: { t: FormDict }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-6 w-full rounded-xl bg-[var(--accent-bright)] px-6 py-3.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {pending ? t.sending : t.send}
    </button>
  );
}

"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { db } from "@/db/index";
import { pesanKontak } from "@/db/schema";
import { dict } from "@/lib/i18n";

export type ContactState = {
  ok: boolean;
  error?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

type RateStore = Map<string, number[]>;
const globalStore = globalThis as unknown as { __contactRate?: RateStore };
const rateStore: RateStore = (globalStore.__contactRate ??= new Map());

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const hits = (rateStore.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    rateStore.set(key, hits);
    return false;
  }
  hits.push(now);
  rateStore.set(key, hits);
  return true;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function sendContactEmail(args: {
  nama: string;
  email: string;
  subjek: string | null;
  isi: string;
  jalur: string;
}): Promise<void> {
  const to = process.env.CONTACT_TO_EMAIL || "farrelsheva13@gmail.com";
  const subject = `[Portfolio] ${args.subjek ? `${args.subjek} — ` : ""}dari ${args.nama}`;
  const text = [
    `Nama: ${args.nama}`,
    `Email: ${args.email}`,
    `Jalur: ${args.jalur}`,
    args.subjek ? `Subjek: ${args.subjek}` : null,
    "",
    args.isi,
  ]
    .filter(Boolean)
    .join("\n");

  // Jalur utama: Resend lewat HTTPS API (jalan dari jaringan mana pun, tanpa port SMTP).
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: args.email,
          subject,
          text,
        }),
      });
      if (res.ok) {
        return;
      }
      const detail = await res.text().catch(() => "");
      console.warn(`[contact] Resend API ${res.status}: ${detail.slice(0, 200)}; mencoba SMTP.`);
    } catch (err) {
      console.warn("[contact] Resend gagal dihubungi; mencoba SMTP.", err);
    }
  }

  // Cadangan: SMTP (butuh port 587/465 terbuka di server produksi).
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.warn("[contact] RESEND_API_KEY/SMTP belum dikonfigurasi, email dilewati (pesan tetap tersimpan di database).");
    return;
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });
  await transport.sendMail({ from: user, to, replyTo: args.email, subject, text });
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const t = dict.en.errors;
  // Honeypot: bot biasanya mengisi field tersembunyi "website".
  if (String(formData.get("website") ?? "").trim()) {
    return { ok: true };
  }

  const nama = String(formData.get("nama") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subjekRaw = String(formData.get("subjek") ?? "").trim();
  const isi = String(formData.get("isi") ?? "").trim();
  const jalurRaw = String(formData.get("jalur") ?? "umum").trim();
  const jalur = ["teknologi", "kreatif"].includes(jalurRaw) ? jalurRaw : "umum";

  if (nama.length < 2 || nama.length > 80) return { ok: false, error: t.name };
  if (!EMAIL_RE.test(email) || email.length > 254)
    return { ok: false, error: t.email };
  if (isi.length < 10 || isi.length > 2000)
    return { ok: false, error: t.message };
  if (subjekRaw.length > 120) return { ok: false, error: t.subjectTooLong };

  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || hdrs.get("x-real-ip") || "unknown";

  if (!checkRateLimit(ip)) {
    return { ok: false, error: t.rate };
  }

  const turnstileToken = String(formData.get("cf-turnstile-response") ?? "");
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return { ok: false, error: t.turnstile };
  }

  const subjek = subjekRaw || null;
  try {
    await db.insert(pesanKontak).values({ nama, email, subjek, isi, jalur });
  } catch (err) {
    console.error("[contact] gagal menyimpan ke database", err);
    return { ok: false, error: t.save };
  }

  try {
    await sendContactEmail({ nama, email, subjek, isi, jalur });
  } catch (err) {
    console.error("[contact] pesan tersimpan, tapi email gagal dikirim", err);
  }

  return { ok: true };
}

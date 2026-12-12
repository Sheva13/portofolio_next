"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";

const OPTIONS: Array<{ value: Lang; label: string }> = [
  { value: "en", label: "EN" },
  { value: "id", label: "ID" },
];

export default function LanguageToggle({ initialLang }: { initialLang: Lang }) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>(initialLang);

  const choose = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    document.cookie = `bahasa=${next}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      window.localStorage.setItem("bahasa", next);
    } catch {
      // penyimpanan lokal tidak tersedia, cookie tetap cukup
    }
    router.refresh();
  };

  return (
    <div
      role="group"
      aria-label="Language / Bahasa"
      className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-1"
    >
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          aria-pressed={lang === opt.value}
          onClick={() => choose(opt.value)}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
            lang === opt.value
              ? "bg-[var(--accent-bright)] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--accent)]"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

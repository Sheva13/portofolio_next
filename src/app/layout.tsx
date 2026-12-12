import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getLang } from "@/lib/lang";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farrel Sheva Basudewa — Software Developer & Multimedia Designer",
  description: "Personal portfolio of Farrel Sheva Basudewa — technology & creative works.",
};

export const viewport: Viewport = {
  themeColor: "#171b22",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

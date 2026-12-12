import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getLang } from "@/lib/lang";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Farrel Sheva Basudewa — Software Developer & Multimedia Designer",
  description:
    "Portfolio of Farrel Sheva Basudewa, a software developer and multimedia designer building web and desktop apps, motion graphics, and videos.",
  keywords: [
    "Farrel Sheva Basudewa",
    "portofolio IT",
    "portofolio",
    "portfolio",
    "software developer",
    "software engineer",
    "web developer",
    "multimedia designer",
    "graphic design",
    "motion graphics",
    "video editing",
  ],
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

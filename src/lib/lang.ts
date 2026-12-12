import { cookies } from "next/headers";
import { dict, type Lang } from "./i18n";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get("bahasa")?.value;
  return value === "id" || value === "en" ? value : "en";
}

export async function getDict() {
  const lang = await getLang();
  return { lang, t: dict[lang] };
}

import { dict, type Lang } from "./i18n";

export async function getLang(): Promise<Lang> {
  return "en";
}

export async function getDict() {
  const lang = await getLang();
  return { lang, t: dict[lang] };
}

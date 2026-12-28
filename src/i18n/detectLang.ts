import type { Lang } from "./translations";

const supported: Lang[] = ["fr", "en", "nl", "de"];

/** First browser language the site is translated into; French otherwise. */
export const detectLang = (browserLangs: readonly string[]): Lang => {
  for (const tag of browserLangs) {
    const code = (tag ?? "").toLowerCase().split("-")[0] as Lang;
    if (supported.includes(code)) return code;
  }
  return "fr";
};

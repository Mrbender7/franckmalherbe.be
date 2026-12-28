import { describe, it, expect } from "vitest";
import { detectLang } from "./detectLang";

describe("detectLang", () => {
  it("picks English, German and Dutch from the browser language", () => {
    expect(detectLang(["en-US"])).toBe("en");
    expect(detectLang(["de-DE"])).toBe("de");
    expect(detectLang(["nl-BE"])).toBe("nl");
  });

  it("uses the first supported language in the browser's list", () => {
    expect(detectLang(["es-ES", "de", "en"])).toBe("de");
  });

  it("falls back to French for any other language", () => {
    expect(detectLang(["es-ES", "it"])).toBe("fr");
    expect(detectLang([])).toBe("fr");
  });
});

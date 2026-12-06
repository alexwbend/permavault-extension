// PV-657 (L-23, ADR-001): the extension's words in the reader's language.
//
// English is the source: src/i18n/en.ts holds every customer-facing message
// under a stable key. Each other language is a file of the same keys
// (src/i18n/<code>.ts, typed `Messages`, so TypeScript refuses a missing one)
// and is loaded only once it is listed in LANGUAGE_STATES as "on".
//
// The language is the account's choice (GET /api/settings/language) when signed
// in, else the browser's, else English. Only "on" languages are ever shown,
// matching the app's registry (permavault shared/i18n/languages.ts).
//
// Court documents, prices and protocol values are never translated: prices stay
// USD, formatted for the language with formatUsd below.

import { en, type MessageKey, type Messages } from "./en";

export type { MessageKey, Messages };

export const LANGUAGE_CODES = ["en", "es", "pt-BR", "de", "fr", "it", "pl"] as const;
export type LanguageCode = (typeof LANGUAGE_CODES)[number];

/** Same states as the app. A language moves to "on" once its translation and native review are in. */
export const LANGUAGE_STATES: Readonly<Record<LanguageCode, "off" | "on">> = {
  en: "on",
  es: "off",
  "pt-BR": "off",
  de: "off",
  fr: "off",
  it: "off",
  pl: "off",
};

const INTL_LOCALES: Readonly<Record<LanguageCode, string>> = {
  en: "en-US",
  es: "es",
  "pt-BR": "pt-BR",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  pl: "pl-PL",
};

/** Loaded catalogs. English is always here; others arrive with setLanguage. */
const loaded: Partial<Record<LanguageCode, Messages>> = { en };
const loaders: Partial<Record<LanguageCode, () => Promise<Messages>>> = {};

let current: LanguageCode = "en";

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && (LANGUAGE_CODES as readonly string[]).includes(value);
}

export function isOn(code: unknown): code is LanguageCode {
  return isLanguageCode(code) && LANGUAGE_STATES[code] === "on";
}

/** The first browser language that is on: exact tag, then its base ("pt" finds "pt-BR"). */
export function matchBrowser(tags: readonly string[] | null | undefined): LanguageCode | null {
  for (const raw of tags ?? []) {
    const tag = String(raw).trim().replace("_", "-");
    if (!tag || tag === "*") continue;
    const exact = LANGUAGE_CODES.find((c) => c.toLowerCase() === tag.toLowerCase());
    if (exact && isOn(exact)) return exact;
    const base = tag.split("-")[0].toLowerCase();
    const byBase = LANGUAGE_CODES.find((c) => c.split("-")[0].toLowerCase() === base);
    if (byBase && isOn(byBase)) return byBase;
    if (byBase === "en" || base === "en") return "en";
  }
  return null;
}

/** Account choice first, then the browser, then English. */
export function chooseLanguage(account: unknown, browser: readonly string[] | null | undefined): LanguageCode {
  if (isOn(account)) return account;
  return matchBrowser(browser) ?? "en";
}

export function currentLanguage(): LanguageCode {
  return current;
}

/** Register how a language's catalog is loaded (src/i18n/catalogs.ts does this for every language). */
export function registerCatalog(code: LanguageCode, load: () => Promise<Messages>): void {
  loaders[code] = load;
}

/** Switch to a language that is on; anything else stays English. Returns the language in use. */
export async function setLanguage(code: unknown): Promise<LanguageCode> {
  if (!isOn(code)) {
    current = "en";
    return current;
  }
  if (!loaded[code]) {
    const load = loaders[code];
    if (!load) {
      current = "en";
      return current;
    }
    try {
      loaded[code] = await load();
    } catch {
      current = "en";
      return current;
    }
  }
  current = code;
  setDocumentLanguage();
  return current;
}

function setDocumentLanguage(): void {
  if (typeof document !== "undefined" && document.documentElement) document.documentElement.lang = current;
}

/**
 * A message in the current language, with {name} slots filled in. A message
 * missing from a catalog falls back to English, never to the key.
 */
export function t(key: MessageKey, values?: Record<string, string | number>): string {
  const template = loaded[current]?.[key] ?? en[key];
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : whole,
  );
}

/** Same as the app (shared/i18n/format.ts): German writes "USD", the others the symbol. */
const CURRENCY_DISPLAY: Partial<Record<LanguageCode, "symbol" | "code">> = { de: "code" };

/** USD in every language, written as the app writes it ("$4.99" in English, "4,99 USD" in German). */
export function formatUsd(cents: number): string {
  if (current === "en") return `$${(cents / 100).toFixed(2)}`;
  return new Intl.NumberFormat(INTL_LOCALES[current], {
    style: "currency",
    currency: "USD",
    currencyDisplay: CURRENCY_DISPLAY[current] ?? "symbol",
  }).format(cents / 100);
}

/** A number with the language's decimal mark ("1.50" in English, "1,50" in German). */
export function formatDecimal(value: number, digits = 2): string {
  if (current === "en") return value.toFixed(digits);
  return new Intl.NumberFormat(INTL_LOCALES[current], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/** Dates in the reader's language. */
export function formatDate(date: Date, options: Intl.DateTimeFormatOptions = { dateStyle: "medium" }): string {
  return new Intl.DateTimeFormat(INTL_LOCALES[current], options).format(date);
}

/** For tests only: back to English with no catalogs but English loaded. */
export function resetForTest(): void {
  current = "en";
  for (const code of LANGUAGE_CODES) if (code !== "en") delete loaded[code];
}

/** The plural forms a count can take (CLDR categories). English needs one and other; Polish also few and many. */
export type PluralKeys = { one: MessageKey; other: MessageKey; zero?: MessageKey; two?: MessageKey; few?: MessageKey; many?: MessageKey };

/**
 * The message for a count, chosen by the current language's plural rules, with
 * {count} and any other slots filled in. A form a language lacks falls back to "other".
 */
export function plural(count: number, keys: PluralKeys, values: Record<string, string | number> = {}): string {
  let category: Intl.LDMLPluralRule = "other";
  try {
    category = new Intl.PluralRules(INTL_LOCALES[current]).select(count);
  } catch {
    // No plural rules here: "other" is right for most counts.
  }
  return t(keys[category] ?? keys.other, { count, ...values });
}

/**
 * A message whose {slots} hold rendered content (a link, bold text): the pieces
 * in order, for a Lit template to render as one sentence. Plain-text slots can go
 * in values too. A slot without a value stays as written.
 */
export function tParts(key: MessageKey, values: Record<string, unknown>): unknown[] {
  const template = t(key);
  const parts: unknown[] = [];
  let last = 0;
  for (const match of template.matchAll(/\{(\w+)\}/g)) {
    const at = match.index ?? 0;
    if (!Object.prototype.hasOwnProperty.call(values, match[1])) continue;
    if (at > last) parts.push(template.slice(last, at));
    parts.push(values[match[1]]);
    last = at + match[0].length;
  }
  if (last < template.length) parts.push(template.slice(last));
  return parts;
}

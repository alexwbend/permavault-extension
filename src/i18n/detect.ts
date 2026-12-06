// PV-657: pick the extension's language once per page: the account's choice when signed in,
// else the browser's, else English. Never blocks the UI on the network for long.

import { authFetch } from "../pv/auth";
import { chooseLanguage, setLanguage, type LanguageCode } from "./index";
import { registerCatalogs } from "./catalogs";

const ACCOUNT_WAIT_MS = 1500;

async function accountLanguage(): Promise<unknown> {
  try {
    const response = await Promise.race([
      authFetch("/settings/language"),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ACCOUNT_WAIT_MS)),
    ]);
    if (!response.ok) return null;
    return ((await response.json()) as { language?: unknown }).language ?? null;
  } catch {
    // Signed out, offline or slow: the browser decides.
    return null;
  }
}

function browserLanguages(): string[] {
  const tags: string[] = [];
  try {
    const ui = (globalThis as { chrome?: typeof chrome }).chrome?.i18n?.getUILanguage?.();
    if (ui) tags.push(ui);
  } catch {
    // Not running as an extension (tests, the replay page).
  }
  if (typeof navigator !== "undefined") tags.push(...(navigator.languages ?? []), navigator.language);
  return tags.filter(Boolean);
}

export async function detectLanguage(): Promise<LanguageCode> {
  registerCatalogs();
  return setLanguage(chooseLanguage(await accountLanguage(), browserLanguages()));
}

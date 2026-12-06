// PV-657/PV-658: where each language's catalog is loaded from, as its own webpack chunk, so a
// reader downloads only their language. A language is shown only while LANGUAGE_STATES says "on".

import { registerCatalog } from "./index";

export function registerCatalogs(): void {
  registerCatalog("es", async () => (await import(/* webpackChunkName: "i18n-es" */ "./es")).es);
  registerCatalog("pt-BR", async () => (await import(/* webpackChunkName: "i18n-pt-BR" */ "./pt-BR")).ptBR);
  registerCatalog("de", async () => (await import(/* webpackChunkName: "i18n-de" */ "./de")).de);
  registerCatalog("fr", async () => (await import(/* webpackChunkName: "i18n-fr" */ "./fr")).fr);
  registerCatalog("it", async () => (await import(/* webpackChunkName: "i18n-it" */ "./it")).it);
  registerCatalog("pl", async () => (await import(/* webpackChunkName: "i18n-pl" */ "./pl")).pl);
}

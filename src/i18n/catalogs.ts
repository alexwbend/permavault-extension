// PV-657: where each language's catalog is loaded from, as its own webpack chunk, so a
// reader downloads only their language. A language appears here once its file exists
// (PV-658 adds the translations); it is shown only once LANGUAGE_STATES says "on".

import { registerCatalog } from "./index";

export function registerCatalogs(): void {
  // registerCatalog("es", async () => (await import("./es")).es);
}

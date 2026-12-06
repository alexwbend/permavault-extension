# German review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/de.ts` (340 messages, against `en.ts`), `static/_locales/de/messages.json`, `store/LISTING.de.md`.
Checked: key and {slot} parity with English, line breaks, .few/.many equal .other, no em dash, no "!", no spaced
en dash, no forbidden stem, `tsc` clean for de.ts, appName 39 characters, appDesc 113. The five English corrections
(endgültig löschen, diesen Einstellungen, Sekunde, abgebrochen, ohne Archivierung) are reflected.
Labels the app Guide quotes read identically: Mit E-Mail anmelden, Diese Seite speichern, Privat, Privat speichern,
Dauerhaft sichern, Verlauf, Privater Tresor, Standardsicherung, Kasse erneut öffnen, So funktioniert Privat.
`messages.json` needed no change.

## Changed (meaningful fixes)

de.ts
- popup.done.makePermanent: "Make permanent for {price}": Für {price} dauerhaft sichern -> Dauerhaft sichern für {price}. The Guide tells the customer to select "Dauerhaft sichern"; the button now starts with that label, as the app's "Dauerhaft sichern · {price}" does.
- popup.idle.capturesIncluded: Sicherungen inklusive -> Sicherungen inbegriffen. Same label as the app.
- popup.large.priceConfirm: "Checkout opens in a new tab": Die Kasse öffnet sich -> Der Bezahlvorgang öffnet sich. LABELS: Kasse on buttons only; the app has this exact sentence.
- popup.review.otherAccount: "Sign in to it to upload": Melden Sie sich bei diesem Konto an -> Melden Sie sich dort an, um sie hochzuladen. "Diesem Konto" read as the current account, the opposite of the English, and the tip under it uses "diesem Konto" for the current one.
- popup.done.expiryUnknown: diese Speicherung -> dieser gespeicherte Artikel. Glossary noun for "save".
- popup.error.privateNotThrough: Diese private Speicherung ist nicht durchgegangen -> Das private Speichern ist nicht gelungen. Same noun rule; "durchgegangen" is an anglicism.
- popup.error.uploadFailed: ist nicht durchgegangen -> ist nicht gelungen.
- popup.error.checkoutClosed, waitingPayment, paymentInUse, large.uploadPaused: Drücken Sie „…“ -> Klicken Sie auf „…“. The app's wording for "Press <button>".
- popup.confirm.regular, popup.done.stagedTip: können alle mit dem Link sie ansehen -> können sie alle mit dem Link ansehen. Word order.
- popup.signIn.approved: Ich habe bestätigt -> Ich habe es bestätigt. The verb needs its object.
- popup.error.privateSwitched: mit dem Sie gespeichert haben -> mit dem die Seite gespeichert wurde. Object was missing.
- popup.error.pageFailed: oder versuchen Sie eine andere Seite -> oder mit einer anderen Seite.
- popup.done.vault: An die dauerhafte Speicherung gesendet -> An den dauerhaften Speicher gesendet. Sent to a place, not to a process.
- auth.email.ended: ist abgelaufen -> wurde beendet. English says "ended", not "expired".
- app.about.ipfs: "unless you choose to": wenn Sie es nicht wählen -> nur geteilt, wenn Sie sich dafür entscheiden.
- app.settings.cookiesHelp: sollten Sie vorsichtig sein, … zu teilen -> sollten Sie … nur mit Vorsicht öffentlich teilen. Ungrammatical before.
- app.settings.storageKeepPrivate: dieser Einstellung -> diesen Einstellungen. Follows the corrected English.
- Narrow popup: tagline now "Jede Seite speichern, mit einem Nachweis, den alle prüfen können."; usesCapture ends "(je {price})"; large.unconfirmed "Wir konnten den Abschluss nicht bestätigen. …".
- Permavault App -> Permavault-App (2), Remote-Dienst with article, Warten auf die Bestätigung.

LISTING.de.md
- "A bookmark keeps a link … keep what was there": bewahrt / zu bewahren -> behält / zu behalten. "Bewahren" without "auf" means to protect.
- "a page for your case": für Ihren Fall -> für Ihr Verfahren. "Für Ihren Fall" reads as "in your situation".
- "Permanent saves include a signed capture record": Dauerhafte Speicherungen enthalten -> Zu dauerhaft gesicherten Seiten gehört. Speichern is the 7-day word; permanent is sichern.
- "larger regular captures ask before spending": Standardsicherungen fragen nach -> bei größeren Standardsicherungen werden Sie gefragt.
- "not an independent visit to the source, authorship or truth": rephrased to "nicht aber einen unabhängigen Abruf der Quelle, die Urheberschaft oder die Wahrheit des Inhalts". The limit is now one clear negation.
- "Recording starts only when you choose it": wenn Sie es wählen -> wenn Sie sie selbst starten.

## Open questions for the product owner

1. "Use 1 capture and save" is "1 Sicherung verwenden und speichern" (35 characters, the longest popup button). The result is permanent, and the glossary keeps speichern for the 7-day save. Recommendation: keep it, because it matches the "Diese Seite speichern" button it replaces; if it wraps at 360 px, shorten to "Mit 1 Sicherung speichern".
2. "Set aside this capture" is "Diese Sicherung zurückstellen". It is correct but can also read as "postpone". Recommendation: keep; the line under it ("Sie bleibt in Ihrer lokalen Bibliothek") makes it clear.
3. The Store name keeps "Permavault Archive: …" as in English. The main project notes say the "Permavault Archive" brand is parked and absent from app and website. Recommendation: decide once for the English name; German follows.
4. App catalog (not edited): "anyone with the link can view it" is rendered both "Alle mit dem Link können sie ansehen" and "Jeder mit dem Link kann sie ansehen". Recommendation: one form, "Alle mit dem Link …"; the extension uses it.

## English source problems

- en.ts still has exclamation marks (app.home.intro.*, app.start.go, app.download.completed, app.settings.storageKeepPrivate, app.settings.btrixSignUp, index.empty, item.sharing). German drops them per the style rule.
- en.ts:44 "Signing in..." uses three dots; every other progress line uses "…". German copies the English.
- en.ts:315 "IPFS Access -- Custom IPFS Daemon" (double hyphen); German uses a colon.
- en.ts:391, 400 "Sorry, Upload Failed, or, the Browsertrix credentials may be incorrect." is not a sentence; German says "Der Upload ist fehlgeschlagen, oder …".
- en.ts:16-18 the confirm dialogs name no subject ("It stays…"); German says "Die Seite".

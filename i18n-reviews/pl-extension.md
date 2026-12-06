# Polish review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/pl.ts` (against `en.ts`), `static/_locales/pl/messages.json`, `store/LISTING.pl.md`.
The draft was sound: all keys present, every {slot} and line break kept, the four plural forms correct for 1, 2-4,
5+ and fractions, no em dash, no "!", no forbidden stem, no gendered form for the user. `tsc` reports nothing for
`src/i18n/pl.ts`; `messages.json` parses; appName is 46 characters, appDesc 116.

## Changed (meaningful fixes)

- `popup.done.stagedPrivateTip`, `popup.done.stagedTip`, `popup.done.vaultPrivateTip` ("Make it permanent before
  then, or it is deleted…", "It stays sealed…"): „Zachowaj je… zostanie usunięte / może je zobaczyć” -> „Zachowaj
  stronę… zostanie usunięta / może ją zobaczyć”, „Strona pozostaje zapieczętowana. Otwórz ją…”. The neuter pronoun
  had no noun on these screens (the title is „Zapisano za darmo na 7 dni”); the popup speaks of „strona” everywhere.
- `popup.review.claimable` ("You saved this before signing in."): „To zostało zapisane… Dodaj je” -> „Zapisano je
  przed zalogowaniem. Dodaj je…”. The pronoun changed mid-message.
- `popup.button.useCapture` ("Use 1 capture and save"): „Wykorzystaj 1 zabezpieczenie i zapisz” (37) -> „Użyj 1
  zabezpieczenia i zapisz” (30). Main button in a 360 px popup.
- `popup.capture.starting` ("the page will reload"): „przeładowana” -> „odświeżona”, the app's word for reload.
- `auth.signInChanged` ("Your sign-in changed."): „Logowanie się zmieniło.” -> „Zmieniła się sesja logowania.” The
  draft parsed as „logowanie się” and did not say what changed.
- `auth.email.ended` ("This sign-in request has ended."): „wygasła” -> „już się zakończyła”. English does not say
  it expired; a request also ends when it is used or refused.
- `api.checkoutFailed`, `large.checkoutFailed` ("Checkout didn't open."): „Płatność się nie otworzyła.” -> „Nie
  udało się otworzyć płatności.” Natural Polish.
- `app.download.elapsed.*` ("Time Elapsed: {count} second(s)"): „Upłynęło: 1 sekunda” -> „Czas trwania: {count}
  sekunda / sekundy / sekund / sekundy”. A neuter verb before „1 sekunda” is ungrammatical; a noun label is not.
- `app.about.intro`, `appDesc`, listing short description ("keep … on permanent storage"): „zachować … w trwałym
  przechowywaniu” -> „trwale przechowywać …”. The draft was a calque; appDesc is now 116 characters.
- `app.about.openSourceBody` ("built on {awp} by the {webrecorder}, released under…"): „na bazie {awp}
  ({webrecorder}), udostępnionego” -> „na bazie projektu {awp}, który tworzy {webrecorder} i który jest udostępniany
  na licencji AGPL-3.0”. The brackets dropped "by", and the participle had to agree with an English link name.
- `app.settings.btrixSignUp` ("Sign up today!"): „Załóż konto” -> „Załóż konto już dziś” ("today" was dropped).
- Listing, "check History for storage and proof confirmation status": „stan przechowywania i potwierdzenia znacznika
  czasu” -> „stan przechowywania i potwierdzenia”. The draft narrowed "proof" to the timestamp; now it matches the
  popup (`popup.done.vaultTip`).
- Listing, "larger regular captures ask before spending": „wymagają potwierdzenia przed wydatkiem” -> „przy
  większych zwykłych zabezpieczeniach rozszerzenie pyta, zanim cokolwiek wydasz”.
- Listing, "Unpaid temporary saves": „Nieopłacone tymczasowe zapisane artykuły” -> „Nieopłacone artykuły zapisane
  tymczasowo” (the LABELS form).
- Typography: no-break space in every „7 dni” and in the heading „Metadane w konsoli”.

## Consistency with the app (checked, no change needed)

„Zaloguj się e-mailem”, „Prywatne”, „Zapisz prywatnie”, „Zachowaj na stałe”, „Jak działa tryb prywatny”, „Pokaż w
Historii”, „Kup zabezpieczenia”, „Otwórz płatność ponownie”, „Skonfiguruj Prywatny sejf”, „Tymczasowo · jeszcze …”,
Historia, Prywatny sejf, Zestaw odzyskiwania, zwykłe zabezpieczenie, zapisany artykuł, trwałe przechowywanie and
wpis zabezpieczenia all read as in the reviewed app catalog and LABELS.md.

## Open questions for the product owner

1. **The app's Guide quotes the extension's main button wrongly.** In
   `packages/web/frontend/src/locales/pl/messages.po`, the message "Open the page you want to keep and select
   <0>Save this page</0>. To keep it private…" renders the button as „Nagraj i prześlij tę stronę”. The extension
   button (popup and right-click menu) is „Zapisz tę stronę”, which is the correct translation. Recommendation: change
   the app catalog to „Zapisz tę stronę”. Not edited here (out of scope).
2. **Listing console line.** The English says "Language: English"; the Polish file says „Język: polski”, which is
   right for a Polish Store listing. Recommendation: keep.

## English source problems

- `src/i18n/en.ts:296-297` (`app.settings.storageHelp` + `storageEmphasis`): "information that is generally
  {always private.}" reads "generally always", and the full stop sits inside the emphasis slot, so the sentence break
  depends on the slot. Translated as written.
- `src/i18n/en.ts:392` (`upload.checkCredentials`): `{button}` is filled with "Upload" in one place and "Delete" in
  the other (`src/ui/upload.ts:300`, `:348`); "click {button} to try again" is fine for both in Polish.

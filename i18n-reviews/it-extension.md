# Italian review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/it.ts` (340 keys) against `src/i18n/en.ts`, `static/_locales/it/messages.json`, `store/LISTING.it.md`.
Checked: every key present, every {slot} and line break kept, .few/.many identical to .other, no em dash, no "!",
no forbidden stem, `tsc` clean for it.ts, appName 39 characters (limit 75), appDesc 128 (limit 132).

Consistency with the app: every label the app Guide quotes reads identically in the extension ("Accedi con l'email",
"Salva questa pagina", "Privata", "Salva in modo privato", "Rendi permanente", "Cronologia", "Cassaforte privata",
"Configura la Cassaforte privata", "Vedi nella Cronologia", "Compra acquisizioni", "Riapri il pagamento",
"Come funzionano le acquisizioni private", "Temporaneo · in scadenza"). Nothing to report against the app catalog.
The messages.json file needed no change.

## Changed (meaningful fixes)

it.ts
- `app.settings.storageKeepPrivate`: "con questa impostazione ... privati!" -> "con queste impostazioni ... privati." English now says "these settings".
- `app.start.preview`: "(senza archiviare.)" -> "(senza archiviare)". Matches the corrected English.
- Exclamation marks removed (glossary rule), 8 strings: `app.home.intro.app`, `app.home.intro.extension`, `app.start.go` ("Vai"), `app.download.completed`, `app.settings.storageKeepPrivate`, `app.settings.btrixSignUp`, `index.empty`, `item.sharing`.
- `popup.error.privateNotThrough`: "Questo articolo salvato privato non è andato a buon fine" -> "Questo salvataggio privato non è andato a buon fine". An item cannot "not go through"; the act of saving can. See question 1.
- `popup.error.title`: "Non siamo riusciti a completare l'operazione" -> "Operazione non completata". Title wrapped in the narrow popup.
- `popup.private.vaultUnreachable`, `private.vault.unreachable`: "Al momento non è possibile raggiungere la tua Cassaforte privata" -> "La tua Cassaforte privata non è raggiungibile al momento". Shorter, same meaning.
- `popup.review.claimable`: "Hai salvato questa acquisizione prima di accedere" -> "L'hai salvata prima di accedere". Shorter, as the English "this".
- `popup.error.cancelled`: "Annullata. La tua acquisizione è nella tua libreria locale." -> "Operazione annullata. L'acquisizione è nella tua libreria locale." "Annullata" alone read as if the capture itself were cancelled.
- `private.tooLarge`: "arrivano fino a 10 MB" -> "Per gli articoli salvati privati il limite è 10 MB". Unnatural verb.
- `large.storageBusy`: "L'archiviazione è occupata in questo momento" -> "Il servizio di archiviazione è occupato al momento". An activity cannot be busy.
- `large.noPrice`: "ottenere il tuo prezzo" -> "calcolare il prezzo". Matches the button state "Calcolo del prezzo…".
- `app.about.intro`: "in un archivio permanente insieme al record della loro acquisizione" -> "in modo permanente insieme al loro record dell'acquisizione". Uses the app's fixed term "record dell'acquisizione" and the Store description's wording.
- `app.about.guide`: "Consulta la {guide} per sapere come usarla" -> "Per sapere come si usa, consulta la {guide}". "usarla" read as "how to use the Guide".
- `app.settings.mseHelp`, `app.settings.perfHelp`: "Se attivo," -> "Se l'opzione è attiva,". No masculine noun for "attivo" to agree with.

LISTING.it.md
- "attraverso la tua sessione con accesso effettuato ... a cui hai accesso" -> "dalla sessione in cui hai effettuato l'accesso ... che puoi consultare". Calque, and "accesso" twice.
- "archivio web portatile" -> "portabile". "Portatile" is for devices; a file format is "portabile".
- "Fissa l'estensione" -> "Fissa l'estensione nella barra degli strumenti". Bare "fissa" is unclear in Italian.
- "più grandi supportate" -> "più grandi, se supportate". Adjective pile-up.
- "Open source ..., basata sul" -> "Estensione open source ..., basata sul". "basata" had no noun to agree with.

## Open questions for the product owner

1. "salvataggio" in one error. LABELS bans it as the noun for an article save (the item). I used it once for the act
   of saving, as the app does in "Salvataggio in corso…". Recommendation: keep.
2. Gender of the item in the popup. The countdown line is masculine ("Temporaneo", as in the app's History, where the
   item is an "articolo salvato"); the rest of the popup is feminine because it talks about "la pagina" or
   "l'acquisizione". It reads naturally and matches the app. Recommendation: keep.
3. "Libreria locale" for "local library". The app has no rendering of it to match. "Libreria" is what Apple uses for
   media libraries; "Raccolta" is already the Browsertrix "Collection". Recommendation: keep.
4. "Make permanent for {price}" is rendered "Rendi permanente · {price}", the LABELS form used in the app, not a
   literal "per {price}". Recommendation: keep.

## English source problems

- `src/i18n/en.ts`: exclamation marks remain in the legacy library strings (`app.home.intro.app`,
  `app.home.intro.extension`, `app.start.go`, `app.download.completed`, `app.settings.storageKeepPrivate`,
  `app.settings.btrixSignUp`, `index.empty`, `item.sharing`). The Italian drops them per the glossary.
- `src/i18n/en.ts` `app.settings.storageHelp`: the full stop sits inside the {emphasis} slot ("always private."), so
  the bold text carries the punctuation. Kept as is.
- `static/_locales/en/messages.json` `appName`: "Permavault Archive" is listed in the main repository's CLAUDE.md as
  a parked brand that does not appear in the app or on the website. The Italian keeps the name as given.

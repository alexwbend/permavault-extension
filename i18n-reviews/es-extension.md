# Spanish review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/es.ts` (340 messages), `static/_locales/es/messages.json`, `store/LISTING.es.md`.
The draft was sound: usted throughout, infinitive buttons, glossary terms, no forbidden stems, no em dash, no "!".
Checked after editing: all 340 keys present, every {slot} and line break matches English, .few/.many equal .other,
appName 39 characters, appDesc 130, `tsc` prints nothing for es.ts. Every label the Guide quotes reads the same as in
the app catalog (Iniciar sesión con correo electrónico, Guardar esta página, Privado, Guardar en privado, Hacer
permanente, Historial, Bóveda privada, Configurar la Bóveda privada, Cómo funciona Privado, Ver en el Historial,
Reabrir el pago, Comprar capturas, captura estándar, captura prepagada, "{percent} %").

## Changed (meaningful fixes)

1. `app.home.newSession`, `app.new.placeholder`, `index.empty`, `item.shareWarn.link`, `app.settings.tab.prefs`,
   `app.settings.optional`: "archiving session / settings / features" -> "sesión de archivo", "Configuración de
   archivo" -> "sesión de archivado", "Configuración de archivado", "Funciones de archivado opcionales". "Archivo" is
   also "file" ("Importar archivo" sits next to it), so "sesión de archivo" reads as "file session".
2. `app.settings.storageKeepPrivate`: "these settings" -> "con este ajuste" -> "con estos ajustes" (corrected English).
3. `app.start.preview`: "(without archiving)" -> "(sin archivar)." -> "(sin archivar)". Stray full stop.
4. `popup.key.howItWorksTip`: "this browser saves it" -> "este navegador la guarda" -> "lo guarda". "La" pointed at
   Permavault's encrypted copy; the browser saves the key file.
5. `popup.error.checkoutClosed`, `.waitingPayment`, `.paymentInUse`, `large.uploadPaused`: "Press See price / Upload
   now" -> "Pulse Ver precio", "pulse Subir ahora" -> button names in straight quotes ("Pulse \"Ver precio\""), as the
   app does ("Pulse \"Pagar y preservar ahora\""). Unquoted, "pulse Subir ahora para reanudarla" reads as a sentence.
6. `popup.review.claimable`: "You saved this..." -> "Guardó esto... Agréguelo... hacerlo" -> "La guardó... Agréguela...
   hacerla". The screen title is "Su captura está lista", and every neighbour is feminine.
7. `popup.done.notConfirmedTip`: "any 7-day deadline" -> "cualquier plazo de 7 días" -> "el plazo de 7 días (si lo
   hay)". "Cualquier plazo" is a calque that reads as "whichever deadline".
8. `app.about.guide`: "for how to use it" -> "cómo usarla" -> "cómo se usa". "Usarla" read as "how to use the Guide".
9. `popup.key.howItWorks`: 54 characters -> "Cómo funciona con archivo de clave" (34). It sits inside the key-file
   section of the 360 px popup, so the dropped words are already on screen.
10. `auth.email.startFailed`: "No se pudo comenzar el inicio de sesión." -> "No se pudo iniciar sesión." Shorter, same
    meaning, no "comenzar el inicio".
11. `item.reshare`: "Volver a compartir lo más reciente" -> "Compartir lo más reciente". Shorter button, same meaning.
12. `popup.confirm.regular`: "tal como usted la ve" -> "tal como la ve". Shorter; the pronoun added nothing.
13. `store/LISTING.es.md`: "The archive and its proof" -> "El archivo y su prueba" -> "El archivo web y su prueba"
    (bare "archivo" reads as "the file"); "icon from the matching release ZIP" -> "icono de la versión ZIP
    correspondiente" -> "icono del ZIP de la versión correspondiente".

`messages.json`: no change needed.

## Open questions for the product owner

1. "Iniciar sesión con correo electrónico" is 37 characters on the popup's main sign-in button (English 18). It
   must match the Guide, so it stays. If it wraps at 360 px, the fix is to shorten it in both places to
   "Iniciar sesión con correo" (app catalog and extension together). Recommendation: look at the popup once; change
   both only if it wraps.
2. Store name "Permavault Archive: guardar páginas web" keeps "Permavault Archive", as the English name does. The
   project instructions say that brand is parked and not used in the app or website. This is an English source
   question, not a translation one. Recommendation: decide it once for all languages before the next package upload.
3. "Apartar esta captura" for "Set aside this capture" has no counterpart in the app, so nothing to align with.
   "Apartar" is short and neutral. Recommendation: keep.

## Notes on the app catalog (not edited)

- `packages/web/frontend/src/locales/es/messages.po`, Guide sentence "The extension keeps its own copy of each
  recording on your computer": the Spanish says "en su computadora", a Latin America only word (Spain says
  "ordenador"). The glossary asks for the neutral "dispositivo"; the extension uses "dispositivo" for the same idea.
  Recommendation: change the app to "en su dispositivo".

## English source problems

- `src/i18n/en.ts` `popup.key.howItWorksTip`: "this browser saves it" is ambiguous (the key file or the encrypted
  copy). Translated as the key file.
- `src/i18n/en.ts` `app.settings.storageHelp` / `storageEmphasis`: the sentence's full stop lives inside the
  emphasis slot ("always private."), which forces every language to end the first sentence exactly there.
- `src/i18n/en.ts` `app.home.intro.*`, `app.download.completed`, `item.sharing`, `index.empty`,
  `app.settings.btrixSignUp`, `app.start.go`, `app.settings.storageKeepPrivate`: exclamation marks, against the
  style rule. The Spanish has none.

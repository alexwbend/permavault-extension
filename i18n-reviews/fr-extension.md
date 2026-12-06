# French review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/fr.ts` (340 messages), `static/_locales/fr/messages.json`, `store/LISTING.fr.md`.
The draft was good: every slot and line break matches the English, typography is clean (guillemets, U+00A0 / U+202F,
typographic apostrophe, no em dash, no "!"), no forbidden stem, and every label the app's Guide quotes reads
identically (Se connecter avec une adresse e-mail, Enregistrer cette page, Privé, Enregistrer en privé, Rendre
permanent, Coffre-fort privé, Fonctionnement du mode Privé, Voir dans l’historique, Rouvrir le paiement, Session
ouverte, captures disponibles). Plural forms are grammatical; .few/.many copy .other. `tsc` prints nothing for fr.ts.
appName is 46 characters, appDesc 131.

## Changed (meaningful fixes)

fr.ts
- popup.confirm.regular, "including anything you're signed in to see": « le contenu visible uniquement grâce à votre connexion » -> « ce qui ne s’affiche que lorsque votre session est ouverte ». « connexion » reads as the internet connection; the app says « session ouverte ».
- auth.signInChanged, "Your sign-in changed": « Votre connexion a changé » -> « Votre session a changé ». Same ambiguity.
- app.settings.storageKeepPrivate, "these settings": « ce paramètre » -> « ces paramètres ». Follows the corrected English.
- app.start.preview, "(without archiving)": removed the final full stop the English does not have.
- popup.error.privateNotThrough, "This private save didn't go through": « Cet article enregistré privé n’a pas abouti » -> « Cet enregistrement privé n’a pas abouti ». An article cannot "not go through"; the act failed.
- private.tooLarge, "Private saves go up to 10 MB": « Les articles enregistrés privés vont jusqu’à 10 Mo » -> « L’enregistrement privé est limité à 10 Mo ». Calque removed, shorter.
- popup.error.finishPending, "Finish or set aside your last capture first": « Terminez ou mettez de côté votre dernière capture d’abord » -> « Commencez par terminer ou mettre de côté votre dernière capture ». Trailing « d’abord » was a calque.
- "Try again soon" (popup.private.vaultUnreachable, private.vault.unreachable, large.storageBusy): « Réessayez bientôt » -> « Réessayez un peu plus tard ». « bientôt » is not said with an imperative.
- app.about.ipfs, "unless you choose to": « sans votre choix » -> « sauf si vous le décidez ».
- app.about.openSourceBody, "by the {webrecorder}": « de {webrecorder} » -> « du {webrecorder} » (the slot is filled with "Webrecorder Project").
- app.settings.btrixSignUp, "Sign up today!": « Créer un compte » -> « Créer un compte dès aujourd’hui » ("today" was dropped).
- Narrow popup, shorter with equal meaning:
  - popup.idle.privateNote: « La page est scellée avant l’envoi. … » -> « Scellée avant l’envoi. … » (as in the confirm dialog and the app).
  - popup.idle.freeStill: « Les pages jusqu’à 10 Mo peuvent toujours être enregistrées gratuitement pendant 7 jours. » -> « Jusqu’à 10 Mo, l’enregistrement reste gratuit pendant 7 jours. »
  - popup.done.checkHistory (title): « Consultez l’historique pour connaître le résultat » -> « Vérifiez le résultat dans l’historique ».
  - popup.done.expiryUnknown: « Consultez l’historique pour savoir quand cet article enregistré expire. » -> « L’historique indique quand cet article enregistré expire. »
  - popup.outOfCaptures.title: « Plus aucune capture disponible » -> « Aucune capture disponible ».
- popup.key.signingIn: "..." -> "…" (typo-level, as the other progress lines).

messages.json and LISTING.fr.md
- appDesc / Description courte: « Payez une fois : page et enregistrement de capture en stockage permanent. » -> « Payez une fois : la page et son enregistrement de capture en stockage permanent. » Telegraphic without articles; now 131 of 132 characters. Both files kept identical.
- Listing, "Set up your Private Vault and save and check your Recovery Kit first": « Configurez …, puis enregistrez et vérifiez d’abord votre Kit » -> « Commencez par configurer votre Coffre-fort privé, puis enregistrez et vérifiez votre Kit de récupération. » "first" applies to the whole sentence, not to the kit check.
- Listing, "not an independent visit to the source, authorship or truth": « pas une visite …, ni l’auteur ni la véracité du contenu » -> « et non une visite indépendante de la source, l’identité de l’auteur ou la véracité du contenu ». The draft said the record does not attest "the author".
- Listing, "Recordings can be incomplete": « Les captures enregistrées peuvent être incomplètes » -> « Les enregistrements peuvent être incomplets ».
- Listing, "Permanent saves include a signed capture record": « Tout ce qui est rendu permanent inclut … » -> « Tout ce que vous rendez permanent comprend … ».
- Listing heading "Start in a few steps": « Commencer … » -> « Commencez … », as the other headings (Payez, Choisissez).

Kept on purpose: « Temporaire · il reste {count} jours » and « se termine maintenant » (the app catalog uses the same
words), « Enregistrée gratuitement pour 7 jours » (title, shorter than « pendant »), « Envoi » for the "Upload" column
heading, « rejouent » in the IPFS warning (ReplayWeb.page context).

## Open questions for the product owner

1. « Se connecter avec une adresse e-mail » is 36 characters against 18 and is the main button of the signed-out
   popup. It matches the app's Guide today, so I left it. Recommendation: shorten both to « Se connecter par e-mail »
   (the Store listing already says « connectez-vous par e-mail »). This needs the app catalog changed in the same
   step (Guide entry "In the extension, select <0>Sign in with email</0>" and "Sign in with email instead"), which is
   outside this review. Until then, check the button at 360 px.
2. appDesc has one character to spare and still has no verb after the colon. A full sentence (« Payez une fois pour
   garder la page et son enregistrement de capture en stockage permanent ») is 141 characters. Recommendation: keep
   the current line; it is accurate and fits.
3. The Store name keeps "Permavault Archive", as the English does. The project notes say that brand is parked and
   appears nowhere in the app or site. Recommendation: decide once for the English name; French follows.

## English source problems

- src/i18n/en.ts "popup.key.signingIn": "Signing in..." uses three dots where every other progress line uses "…".
- src/i18n/en.ts "app.home.intro.*", "app.start.go", "app.download.completed", "app.settings.storageKeepPrivate",
  "app.settings.btrixSignUp", "index.empty", "item.sharing" carry "!" (inherited Webrecorder copy); the style guide
  bans it. The French has none.
- src/i18n/en.ts "app.settings.storageHelp": the sentence break depends on the full stop inside the {emphasis} slot
  ("always private."); fragile for translators. French follows the same structure.

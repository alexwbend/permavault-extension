# Brazilian Portuguese (pt-BR) review: browser extension (PV-658)

Reviewer: Fable native pass, 2026-12-06. Verdict: PASS WITH NOTES.

Scope: `src/i18n/pt-BR.ts` (340 keys, all present), `static/_locales/pt_BR/messages.json`, `store/LISTING.pt-BR.md`.
Checked: every key against `en.ts`; slots and line breaks identical; `.few`/`.many` equal `.other`; no em dash, no "!";
glossary forbidden stems absent; appName 40/75 and appDesc 125/132 characters; `tsc` prints nothing for `pt-BR.ts`.
Labels the app Guide quotes already matched the reviewed app catalog and were left as they are: "Entrar com e-mail",
"Salvar esta página", "Privado", "Salvar com privacidade", "Tornar permanente", "Como funciona o Privado",
"Sessão iniciada", "Reabrir pagamento", "Comprar capturas", "Ver no Histórico", Histórico, Cofre privado, captura padrão,
artigo salvo. `messages.json` needed no change.

## Changed (meaningful fixes)

- `popup.temporary.*` (10 keys): "Temporary · {count} days left, until…" -> "Temporário · faltam {count} dias, até…" ->
  "Temporário · {count} dias restantes, até…" (also hours and "menos de uma hora restante"). LABELS and the app use
  "restante(s)" for "left".
- `popup.signIn.howItWorks`, `popup.key.howItWorks`, `auth.email.*` (6 keys): "sign-in" -> "entrada" -> "acesso"
  ("Como funciona o acesso", "Não foi possível iniciar o acesso"). "Entrada" is not used for signing in; the app says "acesso".
- `auth.email.ended`: "has ended" -> "terminou" -> "foi encerrada" (natural for a request).
- `popup.confirm.regular`: "anything you're signed in to see" -> "o que você só vê com sua conta conectada" ->
  "o que você só vê depois de entrar com sua conta". The draft was a calque; matches the Guide's wording.
- `popup.signedOut.tagline`: "com uma prova que…" -> "com prova que…". Shorter in the narrow popup, same meaning.
- `popup.key.howItWorksTip`: "enquanto sua sessão estiver iniciada" -> "enquanto você estiver com a sessão iniciada". Natural phrasing.
- `popup.capture.paused`: "Paused." -> "Pausado." -> "Em pausa.". The subject (gravação, captura) is feminine; the neutral form avoids wrong agreement.
- `popup.done.notConfirmedTip`: "any 7-day deadline" -> "qualquer prazo de 7 dias" -> "o prazo de 7 dias, se houver". Calque.
- `popup.error.checkoutClosed`: "That checkout closed without payment" -> "Esse pagamento foi fechado sem ser concluído" ->
  "A página de pagamento foi fechada sem pagamento". A payment cannot be "closed"; the page was.
- `popup.error.privateNotThrough`: "This private save didn't go through" -> "Este artigo salvo privado não foi concluído" ->
  "O envio deste artigo salvo privado não foi concluído". An "artigo salvo" that "was not completed" contradicts itself.
- `app.start.preview`: removed the trailing full stop the English label does not have (corrected source "(without archiving)").
- `app.settings.storageKeepPrivate`: "these settings" -> "com esta opção" -> "com estas configurações" (corrected source).
- `app.settings.mseHelp`, `app.settings.perfHelp`: "Se ativado, …" -> "Se ativada, esta opção …". The draft had no noun to agree with.
- `item.shareWarn.link`: "smaller archives" -> "arquivamentos menores" -> "itens arquivados menores". Same term as the rest of the library.
- `LISTING.pt-BR.md`: "sessão conectada … conteúdo de assinatura que você pode acessar" -> "sessão iniciada … conteúdo por
  assinatura a que você tem acesso"; "Os salvamentos permanentes incluem" -> "O que é salvo de forma permanente inclui";
  "material que você quer publicar" -> "que você aceita publicar" ("willing", not "want"); "maiores compatíveis" ->
  "maiores, quando compatíveis".

The other corrected English lines ("permanently … ?", "{count} second", "cancelled") were already right in the draft.

## Open questions for the product owner

1. "Press See price" is "Clique em Ver preço" in the extension; the app says "pressione" for "press". Both are correct.
   Recommendation: keep "Clique em" in the extension (mouse-only popup, reads more naturally).
2. Button names inside sentences ("Clique em Ver preço", "clique em Enviar agora") have no quotation marks, as in English.
   Recommendation: leave; add quotes in all languages at once if wanted.
3. Store name keeps "Permavault Archive", as in English. The main project notes say that brand no longer appears in the app
   or on the website. Recommendation: decide the English name first; pt-BR follows it.

## English source problems

- `src/i18n/en.ts` `popup.idle.privateNote`, `popup.confirm.private` say "Sealed"; the app Guide describes the same step as
  "locked in your browser before upload" ("trancada"). pt-BR follows each English text ("Selada" here, "trancada" in the Guide).
  One word in English would let every language align.
- `src/i18n/en.ts` `app.settings.storageHelp` + `storageEmphasis`: the full stop sits inside the emphasis slot, so the sentence
  break depends on the slot text. Works, but fragile for translators.
- `src/i18n/en.ts` `app.ipfs.custom`: "IPFS Access -- Custom IPFS Daemon" uses a double hyphen; pt-BR uses a colon.
- `store/LISTING.md`: "Larger supported regular captures" is hard to parse (rendered "maiores, quando compatíveis").

No problem found in the app catalog's wording.

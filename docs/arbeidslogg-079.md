## 2026-12-26 · 079 · Overlevering til Iron

**Status** Iron har publisert [privat Site versjon 20](arbeidslogg-078-site.md). Den separate [API-testen 078](arbeidslogg-078.md) gjelder den gamle løsningen. [Oppgave #10](https://github.com/lastens/dnd-kampanje-art/issues/10) er åpen. [Overlevering og akseptanseprøve](sites-overlevering.md).

- [060](arbeidslogg-060.md)–[070](arbeidslogg-070.md) dekker stilpoeng, samlet arbeidsflyt, rangering, analysepakke, import, vekting og regler. [071](arbeidslogg-071.md)–[078](arbeidslogg-078.md) dekker sikkerhetskopi, skylagring, gjenoppretting og KI-kø. Postene beskriver status på testtidspunktet.
- Runde 12 ble gjenopprettet med 16 resultater. Etter ny opplasting til runde 13 viste skyversjon 11 fire unike filer per motiv i både manifest og privat lager. En eldre fane viste fortsatt versjon 1 med 12 runder. Dette beviser ikke årsaken til den første manglende synkroniseringen.
- Nettleseren fikk markert 16 filer. Nedlastingen gav ingen verifisert, lesbar bildeserie før avbrudd. Ingen visuell vurdering av runde 13 er gjennomført. Ingen stil er låst.
- Den ekte modelltesten i post 078 fikk HTTP 429 på grunn av manglende API-saldo. Ny betalt test utgår. Målet er en enklere vei fra vanlig Chrome til vurdering i chatten. Iron har bekreftet henting av to referanser. En hel live-runde gjenstår.
- Første forsøk på å lese alle kildefilene samlet ble avkortet. Filene ble lest i mindre deler og sammenlignet med hovedgrenen. Pages-grenen utelater store deler av arkivet. Kildene overføres selektivt. Nettbygget samsvarer med Pages ved commit 18151179 etter normalisering av linjeskift.
- Lokalt bestod `python studio/build.py --check` og testene `test-flow.cjs`, `test-rules.cjs`, `test-mobile.cjs`, `test-archive.cjs` og `test-results.cjs` i studio. Chrome med skjermbredder 360, 390 og 1360 piksler inngikk. Ingen fysisk telefon eller Sites-versjon ble testet i denne økten.
- Ingen migrering av tidligere runder er påkrevd. Pages og Supabase blir stående urørt. Private bilder, sikkerhetskopier og nøkler er utelatt. Aktiv stilmal, atlas og personreferanser beholdes.

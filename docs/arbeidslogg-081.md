# 2026-12-26 · 081 · Samlet vurdering og ny prøve fra KI-forslag

**Publisert privat Legacy-verkstedet v22 på samme adresse.** Oppgave [#10](https://github.com/lastens/dnd-kampanje-art/issues/10).

Før endringen ble to ekte 16-bilders sett vurdert. Begge fikk 7,9/10 i stiltreff (subjektivt snitt). Andre runde brukte uendret lagret oppskrift, ikke foreslått teksturendring. Det bekrefter gjentakbarhet i dagens uttrykk, men ikke effekten av endringen.

## Ny arbeidsflyt

- Trinn 4: teknisk stilmåling starter automatisk øverst når det finnes bilder. Den beregner strek, skygger og detaljer mot rundens låste stilbilder med relative vekter. Usikre målinger utelates. Den er ikke en kunstnerisk KI-vurdering. Innsending venter til målingen er ferdig. Hvite CSS-rammer i galleriet er fjernet uten å beskjære originalbildene.
- Trinn 5: selvstendig sammenligningsside med aktuell og tidligere vurdert runde, totalscore, fire delpoeng og forskjell per motiv, miniatyrer i originalt format, bildenes begrunnelser og lagrede promptforskjeller. Totalscore er snittet av de fire delsnittene (kunst, anatomi, motiv, stil). Null utelates; mangler et helt delmål vises ingen totalscore. Tekniske målinger inngår ikke. Identiske lagrede prompter og referansevekter merkes som gjentakelse; faktisk Midjourney-oppsett må fortsatt kontrolleres.
- «Bruk KI-forslag i ny runde»: hent konkret erstatning av fast stilord fra samme vurdering, vis før/etter og alle fire prompter, opprett en ny rundekopi etter eksplisitt valg. Eksakt frase erstattes i promptene og i oppskrift/regler; øvrig motivtekst, referanser, relative vekter og parametere beholdes. Historiske bilder og vurderinger beholdes. Det er mulig å redigere endringen før bekreftelse. Ingen Midjourney-kjøring utføres automatisk.
- Valgfritt strukturert felt `endringer` i KI-svaret valideres mot rundens faste stilord. Eldre vurderinger støttes ved en entydig sitert gammel/ny frase, alltid med forhåndsvisning; ellers kan stilord redigeres i samme dialog. JSON er kun avansert reserve, ikke nødvendig i normal flyt. Trinn 6 er godkjent stil; tidligere lagret stegindeks for godkjenning er bevart. Den visuelle KI-vurderingen bestilles fortsatt via chatten etter køinnsending; resultatet hentes automatisk inn og åpner sammenligningen ved mottak i finjustering.

## Kontroll

- Lokal Chrome (isolert testbruker, syntetiske score og testbilder): automatisk måling av fire bilder mot to ulikt vektede referanser; beregnet stilpoeng og oppsummering synlig. CSS: bakgrunn transparent, naturlig bildeformat. Ny sammenligningsside viste totalscore, tidligere snitt, delpoeng og begrunnelser; manglende anatomi i landskap utelatt. Opprettet en ny prøve med eksakt endret frase i fire viste prompter og verifiserte faktisk utklippstavle, uendrede vekter og `--sw`. Testdata og lokal mock-innlogging inngår ikke i publisert kilde.
- Produksjonsbygg, syntakskontroll, `tests/site-reference-flow.mjs` og `tests/site-worker.mjs` bestått. Tester inkluderte nullverdier, validering av foreslått frase, korrekt lagring, ingen mutasjon av forelder, faktisk promptendring og avvisning av ukjent stilord. 
- v22 publisert på eksisterende private Site. Etter publisering bekreftet verktøyet at begge ekte vurderinger ligger som ferdige. Ingen nye testdata i brukerens lager. Ingen endrede lagerbindinger, databasetabeller, aktiv produksjonsstil eller Pages/Supabase.
- Brukerens egen live-visning, mobil og faktisk generering med endret tekstur gjenstår. Kontroller den kopierte prompten før kreditter brukes.

# 2026-12-26 · 080 · Tilbakeført referansepanel i Site v21

**Status: publisert v21 på eksisterende private Legacy-verkstedet.** Oppgave [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) er fortsatt åpen for en komplett ekte prøverunde.

## Feil og rettelse

I v20 ble referanselisten bare vist av trinn 1. Trinn 3 viste motivfeltene før første prøverunde og trinn 4 viste finjustering; vekter kunne først redigeres via en eksisterende runde. Det nye utgangspunktet satte dessuten hele stilbilder til av eller arvet eldre referanser, og anker-ID-ene for Ashendir/Felix manglet eksplisitt mapping i den vektede promptkopien.

- Ett felles referansepanel øverst i trinn 2, 3 og 4 (og i trinn 1) bruker den eksisterende referanselisten og stilutkastet. Faktiske miniatyrer, forstørrelse, navn, individuell vekt 1–10, relativ andel, samlet stilvekt 0–1000, valg av hele bilder, tillegg fra bibliotek/opplasting, fjerning og sammenfoldbar oppskrift.
- Nye utkast starter med Ashendir og godkjent Felix 1:1 (50/50), `--sw 100`, automatisk raseatlas av. Bare det urørte v20-standardutkastet med eksakt to ankre uten hele bilder rettes automatisk; andre lagrede valg beholdes. Knappen «Bruk Ashendir + Felix · 50/50» setter utgangspunktet i det redigerbare utkastet.
- Historiske runder viser separat låst oppsett og stilord. Redigering og nye prompter endrer ikke lagrede runder; en eksplisitt kopi kan brukes som nytt utkast. Discord-kopi bruker faktiske offentlige GitHub-bildelenker og relative vekter (`::2`, `::1`). Midjourney på nett viser tekst uten bildelenker og gjeldende Styles-vekter.
- Ingen endring av worker-API, KI-kø, database-/bildelagerbindinger, tilgang, aktiv produksjonsstil, Pages, Supabase eller eksisterende bildefiler. Ingen ny Site.

## Kontroll før og etter publisering

- Lokal Chrome-forhåndsvisning (isolert testbruker og testdatabase): begge miniatyrer lastet og forstørrelse åpnet; referansepanelet synlig i alle tre trinn før første runde. Endret Ashendir til 2, Felix til 1 og samlet vekt 180. Faktisk utklippstavle viste `--sw 180 --sref …style-anchor-01.png::2 …felix.webp::1`. Raseatlas av. Deretter endret Felix til 3 i finjustering: gamle prompter beholdt 2:1; ny runde kopierte 2:3. Etter lagring og omlasting ble både utkast og låst oppsett gjenfunnet. Åpnet runde 1 etter runde 2. La til/fjernet bibliotekreferanse og lastet opp/fjernet en testreferanse. Skriveoperasjoner skjedde kun i lokal testdatabase.
- Skriptene `tests/site-reference-flow.mjs` og `tests/site-worker.mjs` bestod, samt JavaScript-syntaks og produksjonsbygg. Backend-testen kontrollerer eierisolasjon, kontrollsum, revisjon, duplikat, KI-bildehenting og separat lagring av syntetisk vurdering. Mock-innlogging var kun brukt lokalt, og er ikke med i publisert endring.
- v21 publisert med samme private URL og KI-integrasjon. Etter publisering hentet begge faktiske stilbildene via KI-integrasjonen og leste vurderingskøen uten å endre den.
- Begrensning: desktop Chrome-testen ble utført i lokal forhåndsvisning med syntetiske data (1363 px). Faktisk brukerutkast i publisert Site, fysisk telefon/mobilbredde og full ekte Midjourney-runde er ikke verifisert. Neste brukerhandling: last eksisterende side på nytt, se trinn 3 og bekreft referansene, deretter fortsett #10. Ingen ny stil eller runde trengs for å se panelet.

Private Site-kildeendringer er i Site-repositoriet. GitHub er prosjektets dokumentasjon og historikk, ikke et nytt publiseringsspor.

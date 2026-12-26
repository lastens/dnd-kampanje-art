# 2026-12-26 · 078 · Tilbake til ChatGPT Site

**Status: publisert versjon 20.** Hovedmål fase 1: etablere en gjennomgående tegnestil; ikke utvikle et separat datasystem.

## Beslutning

- Den eksisterende private Legacy-verkstedet er videreført, ikke erstattet med en ny offentlig side.
- Siste publiserte GitHub Pages-bygg er brukt som funksjonelt utgangspunkt ([1815117](https://github.com/lastens/dnd-kampanje-art/commit/18151179dedeccef2031d5635ac5543cc268be4c)): samlet femtrinns stilverksted, referanser, prompter, historikk, rangering, raseatlas, karakterer, arsenal og scener. Bilder og bibliotek i Site versjon 19 er bevart.
- Supabase og separat OpenAI API er fjernet fra denne Site-versjonen. Supabase-prosjektet og 13 tidligere runder er ikke endret eller slettet; etter Lars' beskjed er rundene ikke migrert. Nye prøver starter i det nye Site-lageret.
- GitHub beholdes for ferdighet, offentlige referanser, prosjektplan og arbeidslogg. Kildekode og private bildefiler for den hostede Siten ligger i dens private kilderepositorium; ingen nye private bildefiler er publisert her.

## Ny arbeidsflyt

1. Velg stilreferanser og egenskaper. Nytt utgangspunkt er Ashendir og godkjent Felix-referanse; stiloppskriften er fortsatt en kandidat, ikke godkjent som endelig.
2. Lag fire prompter, kjør i Midjourney og last opp resultatene i samme runde.
3. Ranger bildene. Autosave bruker Sites egen database/bildelagring og revisjonskontroll.
4. Trykk «Send til KI-vurdering», og skriv «Vurder siste runde» i ChatGPT. Knappen oppretter en privat vurderingsoppgave med bilde-ID-er, prompter, referanser, rangering og lagret revisjon; den starter ikke selv en ny ChatGPT-samtale.
5. ChatGPT kan hente hvert originalbilde og de godkjente stilreferansene med Site-integrasjonen og lagre en vurdering knyttet til oppgaven. Ingen separat modell-API eller nøkkel kreves.

## Kontroll

- Bygg og JavaScript-syntaks bestått. Ingen Supabase-endepunkter eller API-nøkkel i den nye klienten.
- Isolert lokal test med bygget Worker/D1/R2: eierisolasjon, kontrollsum, lagring, foreldet revisjon, duplikat i KI-kø, henting av original og referanse, validering og separat lagring av syntetisk vurdering bestått. Ingen ekte vurdering eller testjobb i brukerens nettdata.
- Publisering av privat Site versjon 20 bekreftet. Live ChatGPT-integrasjon: oppgavekø lest (tom som forventet), og faktiske bildefiler for Ashendir og Felix hentet som bildeinnhold. Privat innlogging på Site verifisert; full brukerflyt med en ny faktisk prøve på mobil/PC gjenstår. Ingen påstand om at en komplett live vurdering eller fysisk telefon er testet.
- Neste trinn: én ny testrunde i vanlig Chrome, bekrefte at bilder og rangering lagres, hente via integrasjonen, gjennomføre ekte kunstnerisk vurdering uten å endre stilen automatisk. Deretter fortsette fase 1 fremfor nye integrasjoner.

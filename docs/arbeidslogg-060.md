## 2026-12-26 – 060 – Stilpoeng for aktiv runde

**Status** Testet lokalt

- Laget «Analyser runden» i studio/Legacy.html. Sammenligner hvert bilde med valgt mål for settet. Strek, skygger og detaljer teller likt. Hvert toleransetrinn trekker tre poeng fra ti, med null som nedre grense. Dette er en lokal skala uten kalibrering mot menneskelige vurderinger.
- Utelater kopier og uklare målinger. Ulike mål gir ingen samlet rangering. Ingen endring av stilmal, brukerens vurderinger eller bilder. Ingen generering eller kostnad.
- Byggkontroll, test-regions, test-lab og test-results i Chrome ved 390 og 1360 piksler passerte. Brukte medfølgende Python og Node-moduler fordi standard Python og Playwright ikke var tilgjengelige direkte.
- Lokal arbeidskopi uten Git-metadata. Ikke synkronisert med GitHub. Neste kontroll er å sammenligne rangeringen med Lars sine favoritter i den faktiske runden.

## 2026-12-26 · 059 · Ta med analysen i vurderingseksporten

**Status** Testet

- Kontrollert at de tidligere ZIP-filene bare inneholdt JPG-ark. Hentet vurderingen fra åpen R7-visning. Den gjelder 16 bilder, mens et tidligere ark viste 21 bilder på tvers av runder. Nummerering må følge utvalget.
- Eksport fra resultatvisningen bruker nå samme vurdering som nettsiden og legger analyse.txt og analyse.json sammen med arkene. Uanalyserte bilder merkes. Kopier oppdrag inkluderer JSON. Ingen automatisk opplasting.
- Testet i isolert Chrome med to prosjektbilder. Verifisert ZIP-innhold, lesbar JSON og CRC. Byggkontroll, 18 mjs-skript, modelltest og begge nettlesertestene passerte. Den aktive brukerfanen ble ikke lastet om under arbeidet.
- Endringen bygger på offentlig main. Lokal blindtest beholdes separat. Ingen endring av bilder, mål eller godkjent stil.

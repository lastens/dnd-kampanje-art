## 2026-12-26 - 073 - Nettversjon

**Status** Klargjort for Pages. Faktisk overføring gjenstår.

- Opprettet privat legacy-art og legacy_versions med radtilgang og fire regler i tomt Supabase-prosjekt. Kontrollerte public=false og rowsecurity=true. Ingen nøkler med administratortilgang i klienten.
- Nettbygg med innlogging, import av arkiv, separat bildelager og manuell versjonslagring. Lokal versjon er uendret. Første bygg feilet på skriptmarkør. Rettet bygg og beholdt globale funksjoner.
- Testet originalkopi lokalt med simulert API i isolerte Chrome-profiler på 1360 og 390 px. 12 runder, 162 filoppføringer, 161 unike filer. Ingen private bilder i Pages-bygget. Må fortsatt teste reell innlogging og synkronisering.

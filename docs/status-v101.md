# Legacy-verkstedet · Status v101 (30.12.2026)

V101 er bygget og testet; publisering av samme private Site pågår. V100 er siste bekreftede liveversjon. [v100: originalprompt og stilbibliotek](status-v100.md) beholdes.

## Direkte Upscale-URL per stilbilde

1. Åpne det oppskalerte bildet i Midjourney og kopier bildeadressen til **selve bildefilen**, ikke jobbsiden.
2. Under stilbildet, i stilens bildebibliotek eller i moodboard-utkastet, lim inn i **Upscale-URL fra Midjourney** og velg **Lagre URL**.
3. Velg bildet som stilreferanse og huk av at det skal med i prompten. Ved neste prompt benyttes den registrerte direkte URL-en i `--sref`, med valgt vekt og gjeldende referansebrytere. Eksisterende GitHub-lenker og tidligere kjøringer beholdes; den direkte URL-en prioriteres for nye prompter.
4. Behold opplastet bilde dersom KI skal analysere selve bildet. URL registreres kun som peker for Midjourney; ingen automatisk nedlasting, kontoautomatisering eller GitHub-publisering. En lenke må være direkte HTTPS til PNG/JPG/WebP/GIF, uten tilgangstoken eller utløpssignatur. Tilgjengelighet i Midjourney må testes med den faktiske lenken.

Se [offisiell Midjourney-dokumentasjon om Style Reference](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) for nettbasert bildeadresse og parameter. GitHub er fortsatt dokumentasjon og historisk kildearkiv.

## Kontroll

- Automatiske regresjonstester, worker-test, syntaks og bygg bestod. Simulert direkte URL i korrekt `--sref`, individuell vekt, av/på-bryter, ingen GitHub-opplasting eller nettverkskall, avvisning av jobb-/private/tokenlenker, isolasjon per stil og bevaring av frosne prompter.
- Faktisk bilde-URL fra MJ og ordinær nettleser-/MJ-akseptanse gjenstår; v100s lokale preview hadde synkroniseringsfeil. Ingen betalt KI- eller MJ-generering utført under oppdateringen.
- Behold de øvrige åpne kontrollene fra [v100](status-v100.md#kontroll-og-neste-trinn), [v99](status-v99.md#kontroll-og-neste-trinn) og [#10](https://github.com/lastens/dnd-kampanje-art/issues/10).

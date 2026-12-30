# Legacy-verkstedet · Status v104 (30.12.2026)

Den eksisterende private Siten videreføres. Ingen av eierens stiler, bilder eller prøver ble slettet i utviklingsarbeidet.

## Mine stiler

- **Mine stiler** i Stilverkstedet viser den enkelte stilens eget bibliotek, antall bilder og prøver. Åpne stil eller bibliotek direkte. Slett stil og bibliotek etter tydelig bekreftelse av riktig navn og antall: stilens oppskrift, egne tidligere prøver og bibliotek fjernes fra arbeidsoversikten. Aktiv godkjent stil er beskyttet (velg en annen aktiv stil først).
- Bilder knyttes til stilens opplastinger, prøver og øvrige egne referanser. Referansevelgeren åpner denne stilens bibliotek som standard; andre stiler eller felles GitHub-ankre velges uttrykkelig. Import fra annen stil oppretter tilknytning til valgt stil, med kildeprompt og Upscale-URL. Ingen automatisk flytting av bilder med ukjent tilhørighet.

## Rydd i et stilbibliotek

- Flervalg med avhuking, søk og **Velg alle treff**; liker, skjul, slett valgte til papirkurv og gjenopprett valgte. Originalprompt og Upscale-URL ligger i en egen utvidbar detaljseksjon for mindre støy når mange bilder ryddes.
- I papirkurv velges **Slett valgte permanent** etter bekreftelse. Bildene fjernes permanent fra denne stilens bibliotek og redigerbare referanseutvalg; de kommer ikke tilbake fra gamle prøveoppslag. Frosne prøver, godkjent stil og andre modulers referanser endres ikke. Opprinnelig fil slettes fra gjeldende bildelager kun når ingen gjenværende stil, aktiv oppskrift, historikk eller øvrige preferanser refererer til den. Uforanderlige KI-vurderinger og tilhørende serveroriginaler beholdes; dette er ikke en fysisk massesletting av alle eldre serverkopier.
- Før permanent sletting kontrolleres skyversjon og synkronisering; konflikt eller manglende lagring stopper endringen. Etter sletting meldes antall fjernet, beholdt og om synkronisering gjenstår. Selve sikkerhetskopi- og gjenopprettingslogikken er uendret.

## Kontroll og neste trinn

- Syntetiske tester for aktiv stil beskyttet, sletting av gammel stil med eksakt antall, feil/konflikt før mutasjon, permanent flersletting, delt bilde, godkjent identitetsreferanse, aktive og historiske referanser, ingen gjenoppstandelse i bibliotek og separat stilfilter. Regresjonstester, worker-test, syntaks, bygg og pakket statisk header med nye kontrollknapper bestod.
- Ingen sletting av faktiske brukerbilder ble gjort for å teste. Reell, isolert test med en opprettet teststil og et testbilde samt fysisk PC/mobil gjenstår. Kontroller først at gjenstående stil, godkjente bilder og gamle prøver fortsatt åpnes.
- [V103](status-v103.md#verifikasjon) retter oppstart; [V102](status-v102.md#kontroll-og-neste-trinn), [V101](status-v101.md#kontroll) og [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) har øvrige åpne akseptansepunkter.

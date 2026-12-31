# Gjeldende status · V118 · 31. desember 2026

**Produksjon:** V118 er publisert på det eksisterende private Legacy-verkstedet i ChatGPT Sites. Native deploystatus er bekreftet vellykket; kildeendringene fra V110–118 er kontrollert. Ingen ny Site, databasemigrering eller offentliggjøring. GitHub er dokumentasjon og historisk kildearkiv. Ingen ny aktiv stiloppskrift er godkjent.

## Endringer siden V109

| Versjon | Funksjon og kontroll |
|---|---|
| 110–112 | Direkte slipp og innliming i stilbiblioteket; tolker bildefiler og Midjourney-lenker. En URL alene kan fortsatt avvises med 403. Bruk zoomvisning / faktisk bildefil eller Kopier bilde + Ctrl+V fremfor å omgå tilgangsbegrensninger. |
| 113 | URL-ref følger med når slippet inneholder entydig direkte bildeadresse. Filnavn med jobb-ID og bildenummer kan gi URL, mens manglende indeks krever bekreftelse. Eksisterende registrert URL beholdes. |
| 114 | Bibliotekopprydding: synlige moodboardbilder skilles fra skjulte og slettede. Nye prøvetegninger hører hjemme i rundehistorikken, ikke i moodboardet. Arkiv og godkjente referanser skal beskyttes. |
| 115 | Moodboard → Samlet stilanalyse: analyserer synlige opplastinger (maks 32), nummererte bilder, faktisk registrerte originalprompter og gjeldende stiloppskrift. Rapporten lagres separat; ingen automatisk regelendring. |
| 116 | Originalprompt lagres ved input. Behold både lokal full sikkerhetskopi og «Lagre i Google Disk» med brukerens valgte synkroniserte mappe. Ikke direkte Drive API eller automatisk tidsplan. |
| 117 | Selektiv lokal import av manglende originalprompter fra full sikkerhetskopi. Sjekker innholdsfortegnelse, stil og entydig bilde-ID/kontrollsum; behold eksisterende prompter, URL-er, bilder, regler og historikk. Bruker forhåndsviser og velger treff. |
| 118 | Knapp «A/B-test · Dvergsmeden» i samlet stilanalyse når originalprompten finnes. Bevarer motivtekst, bakgrunn, felles negative tags, referanser og seed; varierer kun stilteksten ved å bygge to kontrollerte prompter. Gjenbruk identisk eksisterende prøve. Ingen endring av aktiv stiloppskrift. |

## Verifisert og gjenstående

- Brukerens live-opprydding ble lagret; alle 25 moodboardbilder ble bekreftet tilgjengelige. Ved direkte slipp fra Midjourney ble faktisk 403 observert; bruker bekreftet at zoomvisning kunne dras over. Ikke beskriv alle lenker som automatisk importerbare.
- Lokal import ble gjennomført av eier; 22 av 25 originalprompter ble funnet i skydata. Samlet bilde- og promptanalyse er lagret. 20 av de 22 har samme grunnleggende stiltekst, men dette er observasjon, ikke dokumentert årsak.
- Lesekontroll av V118-kilde og seks målrettede testfiler for slipp, URL, stilbibliotek, samlet analyse, promptlagring og selektiv import: alle kjørte uten feil. Testene dekker blant annet simulert 403, rollback, separate stiler, konflikt i bilde-ID, ufullstendig kopi og ingen overskriving. Reell Drive-mappeskriving og alle plattformvarianter er ikke dokumentert verifisert.
- Eksisterende A/B-prøve er satt opp og åtte bilder er analysert; opprinnelig stiltekst (P1) 7,75 og dagens oppskrift (P2) 7,28. Faktiske MJ-prompter er ikke bekreftet for bildene: dette er en beskrivende forskjell, ikke bevis for en bedre oppskrift. Ikke bruk resultatet til å endre tags automatisk.

## Neste konkrete kontroll

1. Bekreft de to allerede kjørte MJ-jobbenes faktiske prompt, jobb-ID og seed via Midjourneys Copy-meny. Kontroller at alt utenom stilteksten er likt. Ett seed reduserer variasjon, men gir ikke generell årsakssikkerhet.
2. Deretter én kontrollert hypotese om færre indre streker, med de øvrige innstillingene uendret, bare hvis den fortsatt er relevant. Ikke start ny betalt kjøring uten eierens bestilling.
3. Deretter blindprøve på tvers av motiver med uendret oppskrift og én scene med to godkjente karakteridentiteter.

Eldre akseptansepunkt i [V109](status-v109.md) og [V104](status-v104.md) står åpne der de ikke er testet (fysisk mobil, avbrudd/synkronisering, faktisk MP4, m.fl.). Oppgave [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) beholdes åpen. Private bilder, originalprompter, backupfiler, stier, opplysninger og tjenesteadresser skal ikke kopieres inn i offentlig dokumentasjon.

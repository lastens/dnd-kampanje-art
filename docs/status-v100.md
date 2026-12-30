# Legacy-verkstedet · Status v100 (30.12.2026)

Den eksisterende private Siten er videreført. Ingen endring i tilgang, adresse, aktiv stil, tidligere prøver eller godkjente karakterbilder.

## Originalprompt per bilde

- Under stilreferanser, moodboard-kandidater og i stilens bildebibliotek finnes **Originalprompt fra MJ**. Lim inn teksten som faktisk ble kjørt, inkludert negative uttrykk og parametere. Trykk **Lagre originalprompt**. Oppbevares ordrett (opp til 12 000 tegn) per bilde i den valgte stilen.
- En eksplisitt bekreftet tidligere kjøring kan vises som kilde. Ubekreftet generert prompt blir ikke gjort til faktisk originalprompt. En egen innlimt tekst kan erstatte denne visningen for ett bilde uten å endre den historiske kjøringen.
- Ved stildefinisjonsbestilling får KI den enkelte referansens nummererte bilde og registrerte originalprompt i samme uforanderlige oppgave. Ved moodboard-plan får KI de faktiske nummererte rutene og full originalprompt per vedlagt rute separat, ikke avkortet i generell stilkontekst. Manglende originalprompt betyr ukjent, og en prompt er ikke bevis for årsaken til det synlige resultatet.
- Tidligere vurderinger endres ikke. Endrede kilder gjør tidligere forslag utdaterte; ny analyse krever bestilling.

## Bildebibliotek per stil

- **Bildebibliotek for denne stilen** er tilgjengelig i Stilverkstedet uansett arbeidssteg. Viser egne opplastinger og prøveresultater, ikke de andre stilene. Søk på navn, kilde og registrert prompt. Direkte opplasting, liker, skjul, papirkurv, gjenopprett og legg til som stilreferanse.
- Skjul og slett fra biblioteket er reversible, avgrenset til valgt stil. Vanlig visning og referansevelger utelater dem. Historiske prøver, originale filer og allerede aktive referanser beholdes. Det er ingen permanent massesletting eller automatisk godkjenning. Kontrollmotiver forblir utenfor nye moodboard-valg.

## Kontroll og neste trinn

- Automatiserte regresjonstester, worker-test, JavaScript-syntaks og bygg bestått. Testen omfatter eksakt originaltekst med linjeskift og parametere, ulik status per stil, deduplisering av opplasting og historikk, uendret historikk, manglende/ubekreftet prompt, og den fullstendige nummererte originalteksten i KI-forespørselen via mock-API.
- Lokalt nettleserforsøk stoppet ved synkroniseringsfeil (500); kontroll av visningen med eierens ekte data og en betalt KI-bestilling gjenstår. Ingen betalt kjøring utført under utviklingen.
- Test i den private Siten: velg en stil, lim inn en faktisk originalprompt på ett bilde, lagre og gjenåpne. Lik bildet, skjul det, gjenopprett fra Skjulte, flytt til papirkurven og gjenopprett. Bytt stil og kontroller at bildene ikke blandes. Bestill deretter KI-plan eller stildefinisjon når eieren ønsker det, og kontroller at den eksakte prompten tilhører rett bilde.
- Tidligere åpne akseptansepunkter fra [v99](status-v99.md#kontroll-og-neste-trinn), [v98](status-v98.md) og [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) består.

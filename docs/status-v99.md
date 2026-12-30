# Legacy-verkstedet · status v99 – 30.12.2026

[Forrige status v98](status-v98.md) · [Arbeidsplan](arbeidsplan.md) · [Arbeidslogg](arbeidslogg.md) · [Akseptanse #10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Publisert:** v99 i eksisterende private Site. Karakterfanene, lagrede prøver og godkjente bilder fra v98 videreføres. Det offentlige GitHub-arkivet inneholder dokumentasjon, ikke privat produksjonskode eller bilder.

## Moodboard-arkitekt i Stilverkstedet

Ny, avgrenset KI-rolle for å utvikle enhver stil, kartlegge motivdekning og foreslå neste motiver. Den gir ikke karakterer til bilder og erstatter ikke den eksisterende, separate bildevurderingen.

- Fem byggesteiner: medium/strek (inklusive linjetykkelse og ytter-/indre kontur), proporsjoner/formbruk (uavhengig av rase og individ), lys/skyggeteknikk (uavhengig av motivets lyssetting), palett og overflater/materialbehandling/detaljnivå.
- Første praktiske mål: omtrent 12 forskjellige bilder, tre i hver gruppe: portretter/subjekter, figurer/hverdagsliv/samspill/handling, miljø/arkitektur og gjenstander/detaljer/effekter. Antallet er et forslag, ikke en dokumentert Midjourney-grense. Variasjon og visuell dekning betyr mer.
- Arkitekten leser stilutkastet, de valgte moodboard-kandidatene og deres kategorier. Kontaktark av tilgjengelige, faktisk valgte bilder gir visuell kontekst (inntil 14; øvrige eller utilgjengelige bilder merkes som ikke inspisert). Kandidatene i Site må ikke forveksles med det faktiske innholdet i en ekstern MJ-tavle.
- KI foreslår 2–3 konkrete nye motiver med norsk begrunnelse, engelsk motiv, kamera, bakgrunn og format. Verkstedet setter dem sammen med gjeldende stiloppskrift, referanser, innstillinger og ett relevant sett negative uttrykk. Forslag kan kopieres eller klargjøres i Prøvetegninger uten å aktivere en ny stil. Positive/negative stilforslag krever uttrykkelig valg.
- Kontrollmotiver merkes som holdout og holdes utenfor moodboard-utvalget. Dagens vurderings- og manuelle godkjenningsflyt bestemmer fortsatt hva som er egnet. Ingen poengsetting eller automatisk godkjenning i rollen.
- Ved bruk av moodboard utelates både `--sw` og `--sv`; `--stylize` beholdes fra oppskriften. Lagrede resultatsett kan registrere den konkrete `--p`-versjonskoden fra faktisk MJ-kjøring. Den opprinnelige prompten endres ikke, og allerede innsendte/vurderte sett er låst. Se [Midjourneys moodboarddokumentasjon](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards), [V9-versjon](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version) og [negative uttrykk](https://docs.midjourney.com/hc/en-us/articles/32173351982093-No).

## Bildeimport i prøvetegninger

- Hver stilprøveprompt har et eget dra-og-slipp-/innlimingsfelt. Ved eksplisitt slipp eller Ctrl+V brukes nettleserens mottatte faktiske bildefil eller bildebytes. Flere filer kan legges til riktig prompt. Samme lagrings- og historikkflyt brukes som ved ordinær filopplasting; uendret mål og rundetilknytning kontrolleres. Uavhengige prøveformål har tilsvarende felt per ledig bildeplass.
- Hvis nettleseren bare overfører en URI i stedet for selve bildet, gis en tydelig beskjed: åpne bildet, velg «Kopier bilde» og lim det inn i feltet, eller bruk eksisterende filvelger. Ingen automatisk henting fra MJ-konto/galleri, ingen serverproxy mot MJ, ingen scraping og ingen ny Chrome-utvidelse. [Midjourneys retningslinjer](https://docs.midjourney.com/hc/en-us/articles/32013696484109-Community-Guidelines).
- Et innlimt bilde kan være omkodet av nettleseren. Kontroller oppløsning og kvalitet mot MJ-originalen før innliming blir normal produksjonsmåte. En faktisk direkte slippoperasjon fra MJ i brukerens Chrome er **ikke bekreftet** ennå; opplastings- og innlimingsfunksjonen har testet syntetiske dataoverføringer.

## Kontroll og neste trinn

**Verifisert:** produksjonspublisering v99; bygg, regresjonstester og ny test for universell arkitekt (ikke bildevurderer), dekningsgrupper, holdout, valgte motivnegative uttrykk og streng API-respons. Innlesing av bildeobjekt, innlimt data-URI og eksakt målprompt er testet; URL-only avvises uten nettverksimport. Ingen betalt KI-test eller Midjourney-generering er bestilt i utviklingstesten.

- [ ] Bruk ett ekte resultat fra Midjourney: åpne originalen i Chrome, slipp direkte på en valgt P-plass. Dersom bare URL kommer frem, prøv Kopier bilde → Ctrl+V. Kontroller riktig runde, faktiske piksler og oppløsning; deretter fire bilder og eventuelt 16. Ingen åpning av private galleri via automatisering.
- [ ] Kjør moodboard-arkitekten på valgt stilutkast og faktiske kandidater. Kontroller at forslag fyller hull, bruker gjeldende stil/parametere og at kontrollmotivet forblir utenfor tavlen. Godkjenn bare eksplisitt.
- [ ] Fortsett de [uavklarte v98-kontrollene](status-v98.md#kontroller-og-neste-leveranse), spesielt reelt videouttrekk og fysisk mobiltest. Formell stilgodkjenning gjenstår.

Ingen ny produksjonsstil, rase eller karakter er automatisk godkjent. Hold #10 åpen.

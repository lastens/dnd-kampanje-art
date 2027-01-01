# Legacy-verkstedet · Midjourney V9

**01.01.2027 · Privat Site v187 er publisert. [Gjeldende status og vurderingsflyt](../docs/status-v187.md) · [Overlevering](../docs/sites-overlevering.md) · [Oppgave #10](https://github.com/lastens/dnd-kampanje-art/issues/10).** Denne README-en og `Legacy.html` beskriver **historisk lokal utgave**, ikke funksjonene i den aktive private Siten. GitHub er dokumentasjons- og kildearkiv. Ingen ny stil er endelig godkjent.

**Ny produksjonsretning i privat Site:** stil først og korte karakterprompter, portrett → helfigur → animasjon. Detaljert Raseatlas på pause.

**Stilverkstedet i Legacy.html**

Åpne `#stilvelger`. Den samlede arbeidsflyten bygger på
[Glibatrees metode for stiloppskrifter](https://www.youtube.com/watch?v=BeOl7JwCL7g).

1. **Stilreferanser.** Beskriv stilen og velg hvilke trekk hvert bilde skal bidra med. Kontroller forslaget før du tar det i bruk. Stilord lages lokalt med bildemålinger og ordliste.
2. **Stiloppskrift.** Bruk faste stilord på alle motiver. Velg tillegg per motivtype og skriv motivregler på engelsk. Et moodboard kan erstatte hele stilbilder.
3. **Prøvetegninger.** Prøv samme oppskrift på et portrett, en hverdagsscene, et landskap og en actionscene. Kopier promptene, legg ved angitte bilder i Midjourney og last opp resultatene ved riktig motiv.
4. **Finjustering.** Sammenlign resultatene, velg favoritter og tilpass en kopi av oppskriften. Sammenlign den nye runden med utgangspunktet. Tekniske målinger og KI-vurdering ligger under Avansert.
5. **Godkjent stil.** Når alle motivene har minst ett resultat, kan du godkjenne den prøvde oppskriften. Velg motivtype og skriv et nytt motiv for å gjenbruke stilen.

Tidligere runder finnes i «Stiler og historikk». Detaljredigering og forsøk med fire varianter av én figur ligger under «Avanserte valg». Bruk samme filplassering og nettleserprofil for å beholde tilgang til lokalt lagrede bilder.

**Fra Midjourney til neste prøverunde**

1. Kopier én prompt. Legg ved eventuelle bilder som er oppført under Styles.
2. Under akkurat denne prompten velger du «Enkeltbilder» eller «Rutenett». Velg rutene som skal beholdes. Last opp ulike kjøringer hver for seg.
3. Sammenlign med stilmålet. Velg riktig rute for å vurdere motiv og anatomi og skrive egne merknader. Favoritter blir ikke automatisk stilreferanser.
4. Kontroller faktisk prompt, vedlegg, frø og personalisering for opplastingen. Bekreft valgene. Endres disse feltene må du bekrefte på nytt.
5. Velg én justering og trykk «Lag ny prøverunde». De fire motivene og parameterne fra verkstedet beholdes. Manuelle endringer i Midjourney registreres separat. «Ny runde med resultatet i Styles» bruker i stedet bildet som nytt vedlegg.
6. Bruk «Tilbake til runde …» og «Åpne runde …» for å bytte mellom versjonene. Historikken finnes under «Lagrede prøver» i samme nettleserprofil. Behold nettstedets lokale data og bildefiler.

Kjør `node studio/test-results.cjs` med Playwright og Chrome for å kontrollere resultatflyten. Legg til `--show` for synlig kjøring. Testen bruker prosjektbilder i en isolert profil.

**Alv på gnomens figurark.** Last opp stilbildet og gnomens ark. Velg «Kun oppsett · front og profil» på gnomen. Dette velger et fast oppsett med to helfigurer. Ingen piksler, farger eller stiltrekk fra oppsettsbildet brukes i oppskriften. Skriv «En alv i samme oppsett som gnomen» og velg «Lag fire prompter». Bruk bare bildene oppført under «Krever bilde i Styles». «Kopier tekst» overfører ingen bilder. Velg «Illustrasjon» for å bruke samme stil i en scene.

På hvert stilbilde kan du velge trekk selv eller bruke forslagene fra analysen. Verdier er relative bildemål, ikke sannsynligheter for stiltreff. Bruker du hele bildet, kan også motiv og proporsjoner påvirke resultatet. Slå av dette valget for å bruke bare de valgte stilordene.

**Start her:** [Fase 1 – status, oppgaver og godkjenningsprøve](fase-1.md) · [Hovedsak #1](https://github.com/lastens/dnd-kampanje-art/issues/1)

**Stilversjoner og prøver.** Velg «Lag fire prompter». Under «Lagrede prøver» kan du åpne en tidligere runde med alle fire tekstene og vedleggslisten. «Tilbake til utkast» henter fram det du jobbet med. Velg «Bruk v… i A/B» for å prøve samme oppskrift med og uten stilkode. Moodboardet følger begge. Prøvene lagres i denne nettleseren. Hvis en bildefil mangler, vises navnet. Ingen prøve erstatter den aktive stilen automatisk.

[Last ned Legacy.html](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html) · [Stilbygger](stilbygger.md) · [V9 i praksis](midjourney-v9.md) · [Prøv Ashendir direkte](stilproeve.md) · [Alle 48 raseprompter](atlas-eksempler.md) · [Testlogg](../docs/arbeidslogg-048.md)

Åpne HTML-filen i nettleseren. Tekst og oppslag er innebygd. Bilder fra GitHub og eksterne gallerier krever nett. Du kan gjøre alt i verkstedet uten installasjon. Midjourney og Nano Banana Pro kjøres separat.

## Lag fire prompter

Åpne **Stilgenerator → Lag prompter**. Last opp referansebilder, velg trekk på hvert kort og skriv hva du vil se. Velg illustrasjon, portrett, figurark, handling eller landskap. Feltene for stilkode og moodboard er valgfrie. Trykk **Lag fire prompter**.

**Bruk også hele bildet i Midjourney** betyr at bildet må legges i Styles → Uploads i tillegg til teksten. Slå av dette for å bruke bare de beskrivende ordene. Opplastede bilder behandles i nettleseren. Ved valgfri nettoversettelse går bare motivteksten til MyMemory.

## Sammenlign med et stilmål

Velg **Stilvelger** og legg inn én tegning som viser uttrykket du vil ha. Du kan også åpne et utkast i **Stilbygger → Oppskrift → Sammenlign i stilvelgeren**. Se like store utsnitt, forskjeller i strek og skygge og en egen vurdering av paletten. **Ny stil** åpner et tomt utkast. Tidligere arbeid ligger under **Mine stiler**.

[A/B-prøven](stilbygger.md#sammenlign-samme-motiv-med-og-uten-stilkode) lagrer hver prøve med motiv, frø, bilder og innstillinger. **Bruk i verkstedet** viser hva du er i ferd med å ta i bruk. Bare en bekreftet aktivering bytter stil i de andre verktøyene.

## Lag en egen stil

Velg **Ny stil** i [stilbyggeren](stilbygger.md), legg til bilder og trykk **Analyser stil**. Se hva bildene har til felles, hvor de skiller seg fra hverandre og hvilke trekk du kan kombinere. Velg **Bruk hybridstilen** eller juster kilden til ett trekk først. [KI-modellen](vision/README.md) kjører lokalt. Du kan også starte med en tekstidé uten bilder.

Med et bildeark kan du åpne **Se KI-vurderingen av hver rute**. Trykk **KI-utvalg → Analyser valgte** for å lage en hybrid. Legg arket inn i **Utvalg og bruk** for å sammenligne med en eksisterende stil.

Nye utkast starter i **Illustrasjon**. Prøv én oppskrift på en karakter i en situasjon, en handling, en scene med to personer og et miljø. Du kan bytte til **Karakterer**, **Scener** eller **Egendefinert**. Trekk nye motiver når du vil, eller behold dem mens du justerer stilen. Under **Utvalg og bruk** ser du både hvordan resultatene treffer inspirasjonsbildene og hvor godt de ligner hverandre. Velg **Bruk i verkstedet** når du vil bruke oppskriften i andre faner. Videre endringer i utkastet slår først gjennom ved ny aktivering.

## Tidligere arbeid

**Mine stiler** åpner utkast i denne nettleseren. **Flere valg → Avansert redigering** viser flere innstillinger for samme utkast. Den separate veiviseren **Flere valg → Bland to bilder** beholder sine egne runder og lagrede blandinger.

## Fast A/B-prøve med Ashendir

1. Åpne **Stilbygger → Flere valg → Fast A/B-prøve → Ashendir ved kartet** og velg **Nettleser**. Lagre bildene 04, 05 og 06. På [Create](https://www.midjourney.com/imagine) velger du V9 og Standard. Slå av Raw, Thinking og Personalization. Tøm Attachments og fjern tidligere stilvalg.
2. Trykk **Kopier felles prompt**. I **Styles → Uploads** velger du smeden og gjeteren med lik vekt. Kjør A. Legg til Felix i Styles og bruk samme tekst i B. Ved bruk av Discord velger du **Discord** og kopierer A og B hver for seg. Der er lenkene med.
3. Legg begge seriene i chatten med **Kopier vurderingsoppdrag**. Vi vurderer strek, skyggeplan, materialer og lys. Ansikt og kroppsform sjekkes mot feltarket separat. Skriv vurderingen under samme prøvemotiv. Prøv fergestedet og låsen før du velger stilbilder for resten av verktøyene. B er forhåndsvalgt som prøve.
4. Etter utvelgelsen kan du opprette et [moodboard](https://www.midjourney.com/moodboards). Hold losen utenfor. Bruk versjonskoden fra en bestemt generering under **Arbeidsvalg** og velg losen for kontroll med og uten kode.

Ved nye motiver kan du slå på **Thinking** eller **HD** i verkstedet. Prøveparene har faste innstillinger. For å bevare en person eller gjenstand velger du **Bevar karakter** eller **Bevar utstyr**. Verkstedet viser da rekkefølgen for manuelle vedlegg på nettet. Med **Attachments → Edit with prompt** bruker Midjourney V8.2 Edit Model også med V9 valgt.

## Bibliotekene

| Fane | Bruk |
| --- | --- |
| Raseatlas | Søk etter norsk navn eller alias. Velg hodestudie, helfigur, sammenligningsark eller et eget motiv. Se profil og kjeve mot de lenkede studiene. Tegnehøyden er et eksempel. |
| Karakterer | Velg blant 13 profiler. Et godkjent enkeltbilde av personen gir identitet. Gjenbruk front, trekvart, profil og rygg før du bestiller flere. Klikk på den foreslåtte vinkelen for å lagre bildet. |
| Arsenal | 32 felles utstyrskort. Fra samme beskrivelse kan du lage side, front, trekvart, bakside og detalj. Skill bæring fra form, og lagre magiske varianter med eget navn og egne bilder. |
| Scener | Velg 1–5 personer. Skriv miljø og handling på engelsk. Tilpass plassering og blikk når rollelisten endres. Bruk det beste Midjourney-bildet som bilde 1. Legg til bildene i oppgitt rekkefølge og kopier montasjeteksten til Nano Banana Pro. |
| V9 i praksis | Metodebeskrivelser, originalvideoer med kapitler og veiledning til lokale rettelser. |

Fire feltark i [atlaset](../atlas/proever/halflinger/README.md) gir 20 tekniske utsnitt via [koordinatene](crops.json). Bilder av plagg på en person viser bæring. Det gjenstår å lage isolerte visninger der disse mangler. Ved manglende enkeltbilder kan man legge inn egne filer. For flere vinkler av en gjenstand bør ett godkjent objektbilde følge hver ny jobb.

Egne bilder lagres i nettleserens IndexedDB, notater og arbeidsvalg i lokal lagring. De følger ikke automatisk med til andre enheter eller kopier av HTML-filen. V9 har egne notater og prøvebilder. Tidligere prøver kan vises under samme motiv. Egne bildeark, utstyrsvarianter og scenetekst gjenbrukes i samme nettleser. Behold originalene. En privat installasjon kan ha flere referanser. Denne utgaven inneholder bare offentlige bildekilder. Å velge filer starter ingen generering og sender dem ikke til chatten eller GitHub.

## Hvor metoden kommer fra

- [Glibatree om konsekvent stil](https://youtu.be/cGjHUhZv7-E) gir rekkefølgen fast mal, kontrollert utprøving og kuratert samling. S1, motivene og valget av tre stilbilder er våre.
- [Karaktermetoden](https://glibatree.com/proven-consistent-character-method/) gir ett ark med ansikt og helfigur, deretter [oppdeling](https://youtu.be/5ISpGjtDijk?t=711), [stillbilder](https://youtu.be/5ISpGjtDijk?t=883) og [lag](https://youtu.be/5ISpGjtDijk?t=1042).
- [Flere personer i samme bilde](https://youtu.be/_tX0XDRCVsA) gir prinsippet om å bruke komposisjonen som mal. Vi kobler hver plass til en nummerert identitet. Se også [riktig referansevinkel](https://youtu.be/mLx__Erg0nk?t=351) og [avgrenset retting](https://youtu.be/mLx__Erg0nk?t=827).
- [V9-guiden](midjourney-v9.md) forklarer [versjonsvalg](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version), [stilreferanser](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) og [redigering](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model).

## Vedlikehold

[Stilprøve](style.json) · [Karakterer og utstyr](library.json) · [Rasebeskrivelser](../atlas/midjourney.json) · [Ankerregister](../anchors/index.json)

Rediger kildene og [HTML-malen](app.html). Kjør fra prosjektroten med Python 3.10+ og Node 18+. Python og Node brukes bare ved vedlikehold.

```sh
python3 atlas/atlas.py --check
python3 studio/eksempler.py
python3 studio/build.py
python3 studio/eksempler.py --check
python3 studio/build.py --check
node studio/test.mjs
node studio/test-engine.mjs
node studio/test-files.mjs
node studio/test-builder.mjs
node studio/test-sref.mjs
node studio/test-random.mjs
node studio/test-illustration.mjs
node studio/test-guide.mjs
node studio/test-desk.mjs
node studio/test-palette.mjs
node studio/test-colors.mjs
node studio/test-vision.mjs
node studio/test-consistency.mjs
node studio/test-grid.mjs studio/Legacy.html
node studio/test-sheet.mjs studio/Legacy.html
node studio/test-lab.mjs studio/Legacy.html
node studio/test-regions.mjs studio/Legacy.html
node studio/test-verdict.mjs studio/Legacy.html
node studio/vision/test-model.cjs
```

Byggeskriptet samler stilbyggeren, bildefunksjonene, ordreglene og den offentlige datamodellen i én HTML-fil. Testen kjører promptfunksjonene med simulerte skjemafelt. Den sier ingenting om hvor godt en modell tegner motivet.

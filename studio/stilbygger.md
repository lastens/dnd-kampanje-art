# Lag din egen stil i Legacy

[Last ned Legacy.html](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html) og åpne **Stilbygger → Ny stil**. Du får et tomt utkast. Verkstedet lager prompter. Du lager bildene selv på [Create i Midjourney](https://www.midjourney.com/imagine).

Arbeidsmåten bygger på [Glibatrees demonstrasjon av ImageRAG](https://youtu.be/cGjHUhZv7-E). Du lager en felles stiltekst, prøver den på forskjellige motiver og samler de beste resultatene. Legacy har sin egen lokale implementasjon. Ingen konto hos ImageRAG er nødvendig.

## Stilvelger

- **Stilmål** er tegningen du vil sammenligne mot. **Stilbilder** er referansene du velger i Midjourney. Å bytte mål endrer ikke hvilke bilder du bruker i prompten.
- Legg til resultater enkeltvis eller som bildeark. Du kan justere utsnittene før import. Trykk på en miniatyr for å se utsnitt i samme størrelse.
- Den [lokale bildemodellen](vision/README.md) måler mørke streker, skyggekanter og struktur i opptil ni utsnitt per bilde. Fargeforskjeller vises separat. En liten skjermbilderute kan miste de tynneste strekene. Da kan målingen bli **Uklart**. Én justering vises bare hvis avviket er tydelig.
- **Behold** legger resultatet i **Favoritter**. ZIP-filen inneholder valgte bilder i formatet de ble lagret i. En rute fra et skjermbilde har oppløsningen fra skjermbildet.

### Sammenlign samme motiv med og uten stilkode

1. Velg mål og oppskrift. Åpne **A/B-prøve**, velg motiv, stilbilder og én numerisk stilkode. Trykk **Klargjør A og B**. Endrer du oppsettet senere, bruk **Ny A/B-prøve**. De tidligere rundene blir liggende i nedtrekkslisten.
2. Kopier A og B hver for seg. Behold samme stilbilder, frø, format, stilvekt og stylize i begge. I nettversjonen må bildene legges i **Styles → Uploads**. Bare B får koden i teksten. La andre profiler og vedlegg stå av.
3. Legg inn alle fire resultater fra hver kjøring. Se på strek og skygger, og kontroller om det fortsatt er lett å skille materialene fra hverandre. Bruk **Oppsett** på hver side til å bekrefte hva som ble brukt, eller noter endringene. Ukjente innstillinger, gjentatte bilder og for svake målinger gir ingen vinner.
4. Treffer minst tre av fire i B på alle tre trekkene og flere enn i A, kan B gå videre. A beholdes ved likt antall gode treff. Svake eller sprikende resultater kan gi **Ingen går videre** eller **Ingen klar vinner**. Tydelige materialer må bekreftes manuelt. Jevnhet måles mellom bildene i hver serie, uavhengig av stilmålet.
5. Med kartmotivet som utgangspunkt får du kontrollbilder for en hjulreparasjon, en samtale ved ildstedet og et vertshus. Fergemannen er en separat kontroll og holdes utenfor stiltavlens ZIP-fil. Du kan også bruke oppskriften direkte. **Bruk i verkstedet → Aktiver stilen** endrer nye prompter i atlas, karakterer, arsenal og scener i denne nettleseren.

## 1. [Stilidé](https://youtu.be/cGjHUhZv7-E?t=45)

1. Trykk **Velg bilder** eller **Fra biblioteket** og velg én eller flere tegninger. Start gjerne med to eller tre. Du kan skrive et mål i **Din idé** eller la feltet stå tomt.
2. Trykk **Analyser stil**. Verkstedet vurderer hvert bilde i nettleseren. Med flere bilder får du et forslag til hybridstil, en felles engelsk stiltekst, fellestrekk, forskjeller og vurderingen av hvert bilde. Ved feil får du vite hvilket bilde du bør undersøke.
3. Under **Velg hvilke bilder som styrer hvert trekk** kan du overstyre anbefalingen. Prøv for eksempel kontur fra bilde 2, skygger fra bilde 3 og farger fra bilde 1. Du ser med en gang hva som endres i stilteksten.
4. Velg **Bruk hybridstilen**. Ved ett bilde heter knappen **Bruk stilforslaget**. Den forrige oppskriften legges i historikken. Utkastet beholder motivene og innstillingene. **Avbryt** beholder forrige oppskrift.

Med egne stilord og uten bilder kan du velge **Lag stilforslag** eller **Skriv stilord selv**. Det gamle valget **Bruk bare idé og fargemåling** lar deg gjøre en enklere prøve med paletten. Oppskriften kan også importeres fra chatten.

### Fra et bildeark til en hybridstil

Velg et skjermbilde med **Velg bilder**, eller lim det inn på **Stilidé**. Bruk **Del bildeark** hvis rutene mangler tydelige skiller. Du kan justere antall kolonner og rader, beholde hele bildet eller lukke vinduet.

1. Åpne **Se KI-vurderingen av hver rute** for å se hvilke trekk modellen finner.
2. Trykk **KI-utvalg** eller velg ruter selv. Alle er valgt i starten. På ark med minst åtte ruter der antallet er delelig med fire, foreslås én rute per firergruppe fra venstre mot høyre, rad for rad. På mindre ark velges en mindre gruppe. Du kan alltid justere utvalget.
3. Velg **Analyser valgte**. Har du allerede inspirasjonsbilder i utkastet, blir disse med i forslaget. Begynn med **Ny stil** hvis du vil vurdere arket for seg. Sjekk rutenumrene i forslaget og velg **Bruk hybridstilen** når du er fornøyd.

Automatisk deling støtter også ark med ulikt antall bilder per rad og blandede formater med tydelige skiller. Kontroller rammene og juster dem før import. Bruk kvadrat, 3:4, 2:3, 3:2 eller 16:9. Manuell deling støtter 2–64 like ruter. Bruk helst et ark uten verktøylinjer ved manuell deling. Originalfilen endres aldri. Høyere oppløsning gjør det lettere å vurdere små detaljer.

## 2. [Oppskrift](https://youtu.be/cGjHUhZv7-E?t=138)

Les **Felles stiltekst**. Dette er uttrykket som går igjen i promptene. Rediger de engelske stilordene direkte eller åpne **Finjuster med skyveknapper**. Dra i en skyveknapp for å bruke egenskapen. Fjern avkrysningen for å ta den ut. Under **Valgfrie ord og regler** kan du legge til egne regler for utsnitt eller gjenbruk.

Tekstforslaget bygger på lokale ordregler. Uttrykk som verktøyet ikke kjenner igjen, vises under stilordene og holdes utenfor prompten. Velg **Bruk som engelsk** for uttrykk som allerede er på engelsk. Ellers kan du skrive en oversettelse i feltet over eller be om hjelp i chatten.

Hvis en tidligere jobb feilet med «Unrecognized parameter(s)» ved `-stil`, last inn verkstedet på nytt i samme nettleser. Kopier prompten på nytt fra **Prøvetegning**. Du kan beholde motivene. En ny innsending av den gamle teksten i Midjourney vil gjenta feilen.

I eksisterende utkast med inspirasjonsbilder kan du trykke **Analyser stil** fra oppskriften. Når forslaget er tatt i bruk, åpner **Se bildeanalysen** resultatet igjen. Egenskapene legges i faste stilord. Dersom idéen din angir et konkret trekk som verktøyet forstår, prioriteres det. Du kan endre stilordene fritt.

[Den lokale KI-modellen](vision/README.md) anslår mørk strek, strekbredde, skyggekanter og små detaljer. Verkstedet måler i tillegg farger, kontrast og lys. Det setter sammen forslag med engelske stiluttrykk. «Materialpreg» beskriver strukturen på overflatene. Modellen identifiserer ikke bestemte materialer, personers identitet eller rasetrekk. Bruk helst enkeltbilder med lignende utsnitt og oppløsning. En lys ramme eller stor bakgrunn kan påvirke analysen. Ingen API-nøkkel er nødvendig. Analyse av egne filer skjer lokalt.

Et inspirasjonsbilde brukes først som direkte stilreferanse når du velger det under **Bruk bilder som stilreferanse**. Du må da også velge bildet i [Styles hos Midjourney](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference).

### Stilkode

Lim inn en numerisk stilkode fra Midjourney i **Stilkode**. Den kan stå alene eller kombineres med stilbilder. Prompten inkluderer koden og samlet stilvekt. Velg bildene separat i Styles, uten å legge til samme kode på nytt. Endring av kode med prøvekort gir en egen runde. En moodboardkode er et annet felt. Når moodboard er valgt, brukes verken stilkode eller stilvekt.

### Bredere fargepalett

Kryss av for **Bredere fargepalett** under **Oppskrift** eller **Prøvetegning**. Behold de samme figurene og kopier promptene på nytt. Stilbyggeren ber om både varme og kjølige farger på ulike materialer. Du kan justere metningen separat. Fjern krysset for å få tilbake den opprinnelige paletten.

Ved en ny bildeanalyse med minst to fargebilder foreslås bred palett automatisk hvis du ikke har valgt en palett. Velger du ett bestemt bilde som fargekilde, slås forslaget av. Fargesammenligningen måler hele bildet, så en stor farget bakgrunn kan påvirke vurderingen.

Motiv, lys og materialer styrer hvilke farger som passer. De tidligere faste fargeparene er fjernet fra nye prompter. Historikken beholder teksten du kopierte den gangen. Den aktive stilen endres først når du velger **Bruk i verkstedet**.

## 3. [Prøvetegning](https://youtu.be/cGjHUhZv7-E?t=228)

Velg **Prøv på fire motiver**. Nye utkast starter i **Illustrasjon**. Du kan bytte modus øverst i prøvetegningen.

| Modus | Dette får du |
| --- | --- |
| **Illustrasjon** | En karakter i en situasjon (3:4), handling i helfigur (3:2), en scene med to personer (16:9) og et miljø (16:9). |
| **Karakterer** | Fire anonyme figurer med ulike raser. Prøv med eller uten klasser. Portrett er standard i denne modusen. |
| **Scener** | Fire forskjellige møter der to personer gjør noe sammen. |
| **Egendefinert** | Ett til fire motiver du skriver selv. |

Kortene beholdes når du justerer stilen. **Trekk fire nye** erstatter motivene i valgt modus og lagrer de gamle i historikken. **Bytt klasser** endrer bare klassen på kort der den er med. **Motiver, regler og innstillinger** lar deg bytte format eller låse alle kort til samme format. Eldre motivserier finnes under **Flere valg → Avansert redigering**.

Nye tilfeldige figurer hentes fra [de ti grunnrasene i Player’s Handbook 2024](https://www.dndbeyond.com/posts/1783-the-10-species-in-the-2024-players-handbook). Utvalget er aasimar, dragefødt, dverg, alv, gnom, goliath, halfling, menneske, ork og tiefling. Raseatlaset beholder alle 48 profilene.

### Prøv med inspirasjonsbildene

På en privat side med de tre bildene tilgjengelige kan du velge **Flere valg → Ny prøve med de tre inspirasjonsbildene**. Du får et eget utkast med de analyserte bildene og fire motiver. Den første runden lagres så du kan hente den tilbake. Se **Oppskrift → Se bildeanalysen** for kildene til hvert trekk.

Velger du stilbilder, lagrer du dem enkeltvis eller pakker ut ZIP-filen. Velg dem i [Styles → Uploads hos Midjourney](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) med lik vekt. Kontroller at de samme bildene er valgt før hver generering. **Kopier** tar med teksten og parameterne. Bildefilene velger du i Midjourney.

1. Trykk **Kopier** på ett kort og lim inn prompten i Midjourney V9. Ved en ren tekstprøve fjerner du tidligere stilbilder, profiler og vedlegg.
2. Bruk **Legg til resultater** på samme kort. Prøv flere motiver før du velger hva du vil beholde.
3. [Endre én egenskap](https://youtu.be/cGjHUhZv7-E?t=330) og prøv de samme motivene igjen. Se etter hvordan konturer, skygger og materialer går igjen. Motivtekstene bevares. Midjourney kan variere ansiktene.
4. Under **Historikk og sammenligning** kan du hente tilbake en runde eller bruke gamle motiver med dagens stil.

## 4. [Utvalg og bruk](https://youtu.be/cGjHUhZv7-E?t=570)

Vil du vurdere et helt bildeark mot en eksisterende hybrid, åpner du arket i **Utvalg og bruk**. KI-utvalget bruker da rundens bildeprofil når den finnes. Velg **Legg til valgte** for å sammenligne de valgte rutene. Behold alle valgt hvis du vil se hvordan hver enkelt tegning treffer.

Når målet er kjent, kan KI-utvalget foreslå **ingen treff**. Et delvis treff kan fortsatt studeres eller velges manuelt. Nærmest i gruppen betyr ikke automatisk anbefalt.

Trykk **Sammenlign med referansene** for å vurdere enkeltbildene i det synlige utvalget. Hver runde måles mot referansene og blandingen du brukte da runden ble lagret. Eldre runder uten egen analyse bruker dagens referanser og merkes tilsvarende. Velg én runde om du har flere ulike stilgrunnlag. Endringer i fritekst eller effekten av en Midjourney-innstilling kan ikke måles fra referansebildene.

**Treff mot inspirasjonsbildene** sammenligner resultatene med stilprofilen for kontur, skygger, overflatestruktur, lys og farger. **Likhet i serien** sammenligner bildene parvis ut fra kontur, skyggekanter og overflatestruktur. Et jevnt uttrykk kan fortsatt avvike fra forbildene. Begge vurderingene er anslag som påvirkes av utsnitt og bakgrunn. Uten en referanseprofil kan du bruke **Sammenlign bildene** på minst to resultater.

Du får et forslag til nærmeste treff og en vurdering per bilde. Velg selv favoritter med hjertet. Verktøyet endrer ingen favoritter og godkjenner ingen bilder automatisk. Prøv gjerne en favoritt som [stilbilde i neste runde](https://youtu.be/cGjHUhZv7-E?t=441).

Vil du lage en tavle, velger du **Hent favoritter som ZIP**, pakker ut filene og oppretter et [moodboard i Midjourney](https://www.midjourney.com/moodboards). Lim inn koden i verkstedet. Da følger `--p` med i promptene. Prøv et nytt motiv for å se om stilen holder.

Med **Bruk i verkstedet** overfører du den valgte oppskriften til raseatlaset, karakterbiblioteket, arsenalet og scenene. Dette fungerer også uten moodboard. Nye utkast endrer ikke den aktive stilen.

## Hvor ligger tidligere forsøk?

- **Mine stiler** viser utkastene i denne nettleseren. Ta vare på originalbildene. Under **Flere valg** kan du kopiere stiloppskriften som tekst. Bildefilene må lagres separat.
- **Flere valg → Avansert redigering** åpner samme utkast med flere innstillinger. **Fast A/B-prøve** åpner den separate [S1-prøven](stilproeve.md).
- **Flere valg → Bland to bilder** åpner den tidligere veiviseren med egne runder og lagrede blandinger. Velg to bilder eller Explore-lenker, still inn fordelingen og velg de samme bildene og vektene i Midjourney. En lenke alene gir ingen lokal bildeanalyse.

## Ved vurdering i chatten

Skill tegnestilen fra motiv og anatomi. Sammenlign ytterkontur, innerstrek, skyggeplan, materialer og lys. Gi én konkret justering. For den frie oppskriften bruker du `description` på norsk og listene `required` og `optional` med engelske stilord uten parametere. Ved vurdering av resultater er `favorites` en liste med bildenumre fra 1 på arket. For den separate bildeblandingen følger du formatet i oppdraget med `balance`, `feedback` og `favorites`. Hold referansebildene utenfor resultatnumrene.

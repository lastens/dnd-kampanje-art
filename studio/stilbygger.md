# Stilbyggeren i Legacy

[Last ned Legacy.html](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html) og åpne **Stilbygger**. Verkstedet lager prompter og husker valg i denne nettleseren. Bildene lager du selv på [Create](https://www.midjourney.com/imagine).

## Fra to bilder til én stil

1. **Inspirasjon**. Bruk de to bildene som vises, eller legg inn egne bildefiler eller lenker fra Midjourney Explore. Trykk på en bildefil for å se hele bildet. Når du bruker en lenke, trykk på hjertet i Explore. En lenke alene viser ikke et bilde i verkstedet.
2. **Stilblanding**. Start med lik vekt. Skyveknappen lagrer hvor mye du vil hente fra A og B. [I Midjourney](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) stiller du inn samme forhold ved de to bildene. Den samlede stilvekten er 100 til å begynne med.
3. **Prøvetegning**. Velg **Kopier prompt** på den første figuren. Velg begge bildene under **Styles → Liked images** for Explore eller **Styles → Uploads** for filer. Fjern tidligere stilvalg, slå av personalisering og la **Attachments** stå tomt. Lim inn prompten i V9 og kjør én gang. Første motiv er en navnløs halvork. De tre andre er klare til senere. Rase og eventuelt antrekk følger med i teksten. Bildene velges manuelt.
4. **Vurdering**. Velg riktig motiv og legg til resultatbildene. Trykk **Last ned bildeark** og **Kopier oppdrag**. Legg arket og oppdraget i chatten. Resultatene har løpenumre. Referansene ligger sist og er merket A og B. Legg ved bildene separat dersom du bare har lagret lenker.
5. **Finsliping**. Velg **Lim inn vurdering** i trinn fire og lim inn svaret fra chatten. Du kan også justere blandingen selv. Velg **Prøv samme motiv igjen**. Når streken fungerer på det motivet, prøv de tre andre. Du finner tidligere forsøk under **Tidligere runder**.
6. **Lagre stil**. Gi blandingen navn og velg **Godkjenn og bruk stilen**. De andre fanene viser bildene og fordelingen du skal velge i Midjourney. Du kan åpne lagrede stiler igjen og gå tilbake til S1.

Ta vare på bildefilene. Utkast, runder og godkjenning er knyttet til den aktuelle nettleseren. Den offentlige nedlastingen starter uten personlige referansebilder.

### Til den som vurderer arket

Sammenlign strek, skygger, lys og materialer på tvers av motivene. Gi én konkret anbefaling. Avslutt med en JSON-blokk som inneholder `balance` (ønsket andel A fra 0 til 100 i hele tiere), `feedback` (kort norsk begrunnelse) og `favorites` (liste med resultatnumre fra 1 eller tom liste). Utelat referansene fra favorittene. Bruk denne strukturen når oppdraget ber om en blanding. Ved manglende referanser må de faktiske bildene hentes før vurderingen.

## Avansert

Åpne **Avansert** for tidligere utkast, egne stilord, regler, moodboard og den faste A/B-prøven. Denne delen har egne utkast. Trykk **Enkel stilbygger** for å gå tilbake til blandingen. For en stil fra en tekstidé kan du starte med **Legacy · Tusj og skygge**.

### Prøv stilord på fire portretter

1. **[Stilidé · 00:45](https://youtu.be/cGjHUhZv7-E?t=45)**. Beskriv uttrykket på norsk eller engelsk. Trykk **Lag stilforslag**.
2. **[Stilord og regler · 02:18](https://youtu.be/cGjHUhZv7-E?t=138)**. Juster skyveknappene og trykk **Generer stil**. Rediger gjerne de engelske uttrykkene direkte. Faste stilord følger alle motivene. Valgfrie ord krysser du av i neste trinn.
3. **[Fire motiver · 03:48](https://youtu.be/cGjHUhZv7-E?t=228)**. Velg **Fire tilfeldige figurer** under **Motivserie** og **Bare stilord** under **Kilde til stil**. La **Tilfeldige klasser** stå på. Kopier én prompt om gangen til Midjourney V9. Bruk **Legg til resultater** under hvert motiv.
4. **[Moodboard · 09:30](https://youtu.be/cGjHUhZv7-E?t=570)**. Bruk hjertet på bilder med samme strek, skygger og materialer på tvers av ansiktene. [Juster én ting](https://youtu.be/cGjHUhZv7-E?t=330) og gjenta motivene. Vil du teste et [stilbilde](https://youtu.be/cGjHUhZv7-E?t=441), velg **Lås som stilbilde** og legg det inn under **Styles → Uploads** i Midjourney.

**Usikker på hvilke bilder som passer sammen?** Åpne **La meg vurdere bildene**. Send det nummererte bildearket og det kopierte oppdraget i chatten. Velg **Lim inn stilforslag fra chatten** og lim inn JSON-svaret mens samme bildeutvalg vises.

### Slik sammenligner du to stilforslag

Trekk én gruppe og behold den mens du endrer én ting om gangen, for eksempel tykkelsen på konturene. De fire portrettene har samme utsnitt, lys og bakgrunn. Sammenlign hvordan øyelokk, kinnskygger og stoff er tegnet. Verkstedet lagrer beskrivelsene i nettleseren. Midjourney kan likevel tegne ulike ansikter fra gang til gang.

- **Tilfeldige klasser** gir fire ulike klasser med synlige detaljer i klærne. Slå av valget hvis du vil sammenligne ansiktene med enkle linkjortler.
- **Bytt klasser** beholder de fire figurene og gir dem nye klasser og klær.
- **Trekk fire nye** tester den samme stilen på fire andre raseprofiler. Du kan hente tilbake en gruppe under **Historikk og sammenligning → Gjenbruk hele runden**.

Når streken fungerer på to grupper, velg **Kjente karakterer** for å prøve den på kampanjefigurene. For egne motiver kan du skrive direkte i kortene eller velge **Lag oppdrag til chatten**.

### Ta stilen i bruk

Velg **Hent favoritter som ZIP**, pakk ut bildene og opprett et [moodboard i Midjourney](https://www.midjourney.com/moodboards). Lim inn koden i verkstedet. Da følger [`--p` automatisk](https://youtu.be/cGjHUhZv7-E?t=663) med i promptene.

Velg **Bruk i verkstedet** for å bruke stilen i raseatlaset, karakterbiblioteket, arsenalet og scenene. [Figurark · 13:30](https://youtu.be/cGjHUhZv7-E?t=810) er en egen regel under **Fire motiver**. Den gir nærbilde til venstre og helfigur til høyre og erstatter utsnitt og bakgrunn i prøverunden.

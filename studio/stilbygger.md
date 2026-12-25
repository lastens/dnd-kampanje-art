# Lag din egen stil i Legacy

[Last ned Legacy.html](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html) og åpne **Stilbygger → Ny stil**. Du får et tomt utkast. Verkstedet lager prompter. Du lager bildene selv på [Create i Midjourney](https://www.midjourney.com/imagine).

Arbeidsmåten bygger på [Glibatrees demonstrasjon av ImageRAG](https://youtu.be/cGjHUhZv7-E). Du lager en felles stiltekst, prøver den på forskjellige motiver og samler de beste resultatene. Legacy har sin egen lokale implementasjon. Ingen konto hos ImageRAG er nødvendig.

## 1. [Stilidé](https://youtu.be/cGjHUhZv7-E?t=45)

Skriv hva du ønsker at alle bildene skal ha til felles. Trykk **Lag stilforslag**. Fargen på en bestemt kappe eller formen på et sverd hører hjemme i motivet.

- Med **Skriv stilord selv** går du direkte til en tom oppskrift.
- Med **Velg bilder** eller **Fra biblioteket** kan du starte med ett eller flere bilder, også uten tekst. For bilder som kan leses lokalt foreslår verkstedet en palett ut fra farger, metning, lyshet og kontrast. Kombinerer du bilder og egne stilord, blir fargeforslagene valgfrie.
- Er du usikker på hva du liker, åpne **Få hjelp i chatten** og velg **Kopier oppdrag**. Med tom idé ber du om ett visuelt valg om gangen. Har du lagt inn bilder, åpner du i stedet **La meg vurdere bildene** og sender både oppdraget og det nummererte bildearket i chatten.

## 2. [Oppskrift](https://youtu.be/cGjHUhZv7-E?t=138)

Les **Felles stiltekst**. Dette er uttrykket som går igjen i promptene. Rediger de engelske stilordene direkte eller åpne **Finjuster med skyveknapper**. Dra i en skyveknapp for å bruke egenskapen. Fjern avkrysningen for å ta den ut. Under **Valgfrie ord og regler** kan du legge til egne regler for utsnitt eller gjenbruk.

Tekstforslaget bygger på lokale ordregler. Uttrykk som verktøyet ikke kjenner igjen, vises under stilordene og holdes utenfor prompten. Velg **Bruk som engelsk** for uttrykk som allerede er på engelsk. Ellers kan du skrive en oversettelse i feltet over eller be om hjelp i chatten.

Hvis en tidligere jobb feilet med «Unrecognized parameter(s)» ved `-stil`, last inn verkstedet på nytt i samme nettleser. Kopier prompten på nytt fra **Prøvetegning**. Du kan beholde motivene. En ny innsending av den gamle teksten i Midjourney vil gjenta feilen.

Bildeanalysen måler farger. For vurdering av strek, skyggeformer og materialer bruker du bildearket i chatten. Lim inn JSON-delen av svaret via **Lim inn stilforslag fra chatten** mens samme bilder vises.

Et inspirasjonsbilde brukes først som direkte stilreferanse når du velger det under **Bruk bilder som stilreferanse**. Du må da også velge bildet i [Styles hos Midjourney](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference).

## 3. [Prøvetegning](https://youtu.be/cGjHUhZv7-E?t=228)

Velg **Prøv på fire motiver** for fire navnløse figurer med forskjellige raser og klasser. Du kan slå av **Tilfeldige klasser**, velge **Bytt klasser** for å beholde figurene, eller **Trekk fire nye**. For et helt fritt forsøk velger du **Skriv egne motiver** i oppskriften og fyller ut ett eller flere kort. Senere kan du bytte under **Motiver, regler og innstillinger → Motivserie**.

1. Trykk **Kopier** på ett kort og lim inn prompten i Midjourney V9. Ved en ren tekstprøve fjerner du tidligere stilbilder, profiler og vedlegg.
2. Bruk **Legg til resultater** på samme kort. Prøv flere motiver før du velger hva du vil beholde.
3. [Endre én egenskap](https://youtu.be/cGjHUhZv7-E?t=330) og prøv de samme motivene igjen. Se etter hvordan konturer, skygger og materialer går igjen. Motivtekstene bevares. Midjourney kan variere ansiktene.
4. Under **Historikk og sammenligning** kan du hente tilbake en runde eller bruke gamle motiver med dagens stil.

## 4. [Utvalg og bruk](https://youtu.be/cGjHUhZv7-E?t=570)

Sett hjerte på resultater med samme uttrykk på tvers av ulike motiver. Du kan be om en vurdering i chatten, eller prøve en favoritt som [stilbilde i neste runde](https://youtu.be/cGjHUhZv7-E?t=441).

Vil du lage en tavle, velger du **Hent favoritter som ZIP**, pakker ut filene og oppretter et [moodboard i Midjourney](https://www.midjourney.com/moodboards). Lim inn koden i verkstedet. Da følger `--p` med i promptene. Prøv et nytt motiv for å se om stilen holder.

Med **Bruk i verkstedet** overfører du den valgte oppskriften til raseatlaset, karakterbiblioteket, arsenalet og scenene. Dette fungerer også uten moodboard. Nye utkast endrer ikke den aktive stilen.

## Hvor ligger tidligere forsøk?

- **Mine stiler** viser utkastene i denne nettleseren. Ta vare på originalbildene. Under **Flere valg** kan du kopiere stiloppskriften som tekst. Bildefilene må lagres separat.
- **Flere valg → Avansert redigering** åpner samme utkast med flere innstillinger. **Fast A/B-prøve** åpner den separate [S1-prøven](stilproeve.md).
- **Flere valg → Bland to bilder** åpner den tidligere veiviseren med egne runder og lagrede blandinger. Velg to bilder eller Explore-lenker, still inn fordelingen og velg de samme bildene og vektene i Midjourney. En lenke alene gir ingen lokal bildeanalyse.

## Ved vurdering i chatten

Skill tegnestilen fra motiv og anatomi. Sammenlign ytterkontur, innerstrek, skyggeplan, materialer og lys. Gi én konkret justering. For den frie oppskriften bruker du `description` på norsk og listene `required` og `optional` med engelske stilord uten parametere. Ved vurdering av resultater er `favorites` en liste med bildenumre fra 1 på arket. For den separate bildeblandingen følger du formatet i oppdraget med `balance`, `feedback` og `favorites`. Hold referansebildene utenfor resultatnumrene.

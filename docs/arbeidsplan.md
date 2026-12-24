# Arbeidsplan for Legacy-illustrasjoner

**Mål** Lars beskriver et motiv kort eller leverer et eldre bilde. Resultatet skal passe inn i samme tegnede verden, med gjenkjennelige personer og utstyr som kan byttes. [Stilmanualen](stilmanual.md) er grunnlaget for prøvene. [Arbeidsloggen](arbeidslogg.md) skiller fullført arbeid fra forslag.

## Prioritert rekkefølge

- [x] **Fase 1 · Stilmanual.** Dokumenter vertshuset som hovedreferanse. Beskriv strek, lys, materialer, farger og skillet mellom stil, identitet og utstyr.
- [x] **Forbered bildetestene.** Lag [tre NPC-prompter og én stilkonvertering](../prompts/stilproever.md) med samme stiltekst og en protokoll. Første leveranse avsluttes her uten bildegenerering.
- [ ] **Fase 2 · Nye NPC-er.** Prøv A–C fra hver sin korte beskrivelse. Krev tre forskjellige, lesbare personligheter, anatomiske særtrekk og samme tegneteknikk også ute i regn. Vurder alle fem kontrollpunkter i protokollen.
- [ ] **Fase 3 · Eldre kampanjebilde.** Kjør D på den opprinnelige Ashendir-illustrasjonen. Kontroller samme person, gester, komposisjon og våpen. Juster stilen og gjenta berørte prøver ved felles avvik. Vent med utrulling til alle fire er vurdert og Lars har godkjent retningen.
- [ ] **Fase 4 · Utskiftbart utstyr.** Bruk Felix i standard feltantrekk, bytt bare kappen og gå deretter tilbake til standard. Kontroller ansikt, 86 cm høyde, positur og resten av klærne i alle tre bilder. Prøv deretter Brombars armbrøst separat. Bruk teknisk trinn 1–3 nedenfor til kontroll.
- [ ] **Fase 5 · Scener.** Begynn med [Felix i vertshuset](../anchors/midjourney.md#felix-blackwood-i-vertshuset). Kontroller skalaforhold, kontakt med gulvet, romlys og strek. Utvid til fem småfolk først når Felix passer inn. Følg teknisk trinn 4.
- [ ] **Fase 6 · Gjentakbar produksjon.** Gjenta en kort bestilling for hver av de fire oppgavetypene. Dokumenter kildevalg, tidsbruk, antall rettelser og kostnad. Bruk teknisk trinn 5 før eventuell aktivering.

**Neste oppgave** er å vurdere de fire bildene når prøvene faktisk er kjørt. Deretter avgjøres eventuelle endringer i [aktiv stilmal](../prompts/master-style.md) og ferdighet separat. V7-oppsettet er fortsatt i bruk der. Prøvene bruker Midjourney V9. Nano Banana Pro er planlagt for lokale rettelser.

## Teknisk spor

De fem trinnene under gjelder lokal bilderedigering. De kan utvikles parallelt med stilprøvene. Første tekniske test kan gjennomføres uten bildegenerering.

Metoden er inspirert av [Glibatrees ImageRAG](https://glibatree.com/imagerag/). Vi samler utsnitt på et ark, redigerer dem og setter dem tilbake på registrerte koordinater. Første versjon skal kunne brukes med manuell overføring til og fra OpenArt. Ingen ekstern integrasjon eller abonnement er forutsatt.

### Teknisk framdrift

- [x] Registrer Ashendir-originalen, første stilprøve og det nye stilankeret i loggen.
- [ ] 1. Test utsnitt og tilbakeføring uten bildegenerering.
- [ ] 2. Rett ansiktet i ett utsnitt og sammenlign med originalen.
- [ ] 3. Test flere utsnitt og utstyr i samme arbeidsflyt.
- [ ] 4. Prøv en gruppescene med fem småfolk.
- [ ] 5. Dokumenter gjentakbar bruk og ta stilling til aktivering.

### 1. Utsnitt og tilbakeføring

Bruk [Ashendir-originalen](../anchors/style-boards/style-anchor-01.png) som testfil. Den inneholder JPEG-data selv om navnet slutter på PNG. Les filformatet fra innholdet. La originalen stå urørt.

1. Opprett en liten lokal løsning for uttrekk, tilbakeføring og kontroll. Foreslått plassering er `tools/regions/` med tester i `tests/`. Legg kjørekommandoer og avhengigheter ved koden når den finnes.
2. Dekod bildet én gang og lag en tapsfri arbeidskopi i PNG. Bruk samme fargerom og kanaler ved alle sammenligninger.
3. Bruk øvre venstre hjørne som origo. Første utsnitt i originalens 4096 × 4096 piksler er x = 1380, y = 0, bredde = 1280, høyde = 1280. Høyre og nedre grense er eksklusive. Dette tilsvarer 690, 0, 640, 640 i en proporsjonalt nedskalert 2048-kopi. Kontroller plasseringen visuelt ved ny komposisjon.
4. Lagre en JSON-fil per arbeidsark med kildefil og SHA-256, dimensjoner, figur, utsnitts-ID, kildekoordinater, plassering på arket, eventuell skalering og maskefil. Skill mellom utsnittet modellen ser og masken der endringer tillates.
5. Sett det urørte utsnittet tilbake uten skalering. Sammenlign dekodede piksler før og etter. Gjenta med en kontrollendring i én piksel innenfor masken og én utenfor. Bare den innenfor skal overleve tilbakeføringen.
6. Test feil kildefil, ugyldige koordinater og feil størrelse. Avvis alle tre før resultatet skrives. Skriv alltid til en ny fil.

**Ferdig når** uendret rundtur gir null endrede piksler, kontrollendringen havner på riktig sted, og alle feiltestene gir forventet avvisning. Loggfør faktiske målinger. Denne testen bruker ingen OpenArt-kreditter.

### 2. Ashendir – identitet og stil

| Rolle | Kilde | Det som skal bevares |
| --- | --- | --- |
| Identitet | Ashendir i første stilbilde | Øyeform, alder, nese, kjeve og skjevt smil |
| Arbeidsbilde | OpenArt, Legacy – feltprøver, nytt stilanker | Fletter, lærfrakk, rustning, bue, positur og utsnitt |
| Strek og farge | Hobnas fra feltprøvene | Avsmalnende strek, skygger og materialdetaljer |

1. Hent arbeidsbildet og kontroller filen mot loggen. Marker øyne og området rundt dem. La hår, ører og utstyr være utenfor masken. Bruk en myk overgang kun på innsiden av masken.
2. Legg ved det aktuelle utsnittet og originalens ansikt. Kontroller forhåndsvisning og rekkefølge. Hvis den eksterne lenken ikke kan bekreftes, bruk en tilgjengelig, verifisert OpenArt-ressurs eller samle begge på ett merket arbeidsark. Loggfør hvilke bilder som faktisk kan bekreftes.
3. Ved bestilt prøve, bruk Nano Banana Pro i prosjektet «ChatGPT - bruk dette prosjektet», mappen «Legacy – feltprøver». Kontroller pris for valgte innstillinger før kjøring. Behold arbeidsarkets proporsjoner.

Forslag til instruks når arbeidsbildet er først og ansiktsreferansen er nummer to:

```text
Edit only the eye area in the first portrait. Match the second portrait's eyelid curves, eye opening, pupil placement and steel-grey irises. Preserve the adult expression, original brow angle, cheek planes, closed asymmetric smile and clean unfreckled skin. Keep the first portrait's tapered ink lines and layered cel shading. Preserve crop, scale and alignment.
```

4. Kontroller at modellen ikke har flyttet ansiktet. Ved forskyvning, forkast utsnittet. Sett bare godkjent område tilbake gjennom masken. Lag helfigur, ansiktsutsnitt i lik skala og differansebilde.
5. Sammenlign ved 100 % og i normal visningsstørrelse. Registrer identitet, tegnestil og teknisk kvalitet hver for seg.

**Ferdig når** ingen piksler utenfor masken er endret, overgangen er usynlig og øynene samsvarer med originalen uten nye personlige trekk fra Hobnas. Ved tvil beholdes status som prøve.

### 3. Flere utsnitt og utstyr

Bruk to adskilte utsnitt først. Gi hvert felt en fast ID og en kant som hindrer sammenblanding. Test feltene i omvendt rekkefølge og avvis overlappende målmasker. Koble feltene til bilder med ID og kildekontroll. Gjenta pikseltesten fra trinn 1.

Bruk deretter Brombars armbrøst når en godkjent våpenreferanse foreligger. Kontroller kolbevinkel, sammenhengende skaft, størrelse mot kroppen, bæring og hvilke deler kappen skjuler. Kontroller separat at ansikt og øvrig utstyr er urørt.

**Ferdig når** alle utsnitt havner på riktig figur uten synlige skjøter eller endringer utenfor maskene.

### 4. Gruppetesten

Bruk Ashendir, Brombar, Felix, Hobnas og Magna ved et leirbål. Hent godkjente høyder og personreferanser før komposisjon. Registrer plassering, dybde og fotpunkt for hver figur. Sammenlign høyder på samme dybdeplan. Lås bakgrunn, perspektiv og lysretning før ansiktene behandles.

**Ferdig når** alle fem kan identifiseres uten navnelapper, utstyr og anatomiske særtrekk er riktige og pikseltesten består. Før avvik per figur. Gjenta bare berørte utsnitt.

### 5. Beslutning om videre bruk

Sammenlign lokal rettelse og hel nygenerering på samme motiv. Før tidsbruk, bekreftet kredittbruk, forsøk, visuelle avvik og endrede piksler utenfor masken. Skill prisanslag fra belastning. Dokumenter hvilke steg som krever manuell kontroll.

Lars tar stilling til endelig stilanker ut fra sammenligningen. Behold originalen som personreferanse. Ved godkjent bytte, lagre ny stilfil med eget navn, oppdater [stilmalen](../prompts/master-style.md) og test begge promptene. Tilbakerulling skjer ved å gjenopprette forrige stilreferanse. Endre aldri personreferansen som bivirkning av et stilbytte.

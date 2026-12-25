# Legacy-verkstedet

[Last ned Legacy.html](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html) · [Prøv Ashendir direkte](stilproeve.md) · [Alle 48 raseprompter](atlas-eksempler.md) · [Testlogg](../docs/arbeidslogg-033.md)

Åpne HTML-filen i nettleseren. Tekst og oppslag er innebygd. Bilder fra GitHub og eksterne gallerier krever nett. Du kan gjøre alt i verkstedet uten installasjon. Midjourney og Nano Banana Pro kjøres separat.

## Begynn med Ashendir

1. Velg **Stilverksted** og **Ashendir ved kartet**. Slå av annen personalisering i Midjourney. Kjør **Kopier A** og **Kopier B** som to separate jobber. Alle referansene er allerede med i linjene.
2. Legg begge seriene i samme rekkefølge i chatten. Bruk **Kopier vurderingsoppdrag**. Assistenten sammenligner streken, materialene og lyssettingen med originalene og ser på identitet og kroppsbygning separat.
3. Noter beste variant under samme motiv. Prøv fergestedet og låsen før du velger stilbilder for resten av verktøyene. S1 B er forhåndsvalgt som arbeidshypotese. A er like tilgjengelig. De to prøvelinjene endres aldri av dette valget.
4. Når du har en god samling, opprett et [moodboard](https://www.midjourney.com/moodboards). Hold losen utenfor. Bruk koden fra en bestemt generering under **Arbeidsvalg** og velg losen for kontroll med og uten kode.

## Bibliotekene

| Fane | Bruk |
| --- | --- |
| Raseatlas | Søk etter norsk navn eller alias. Velg hodestudie, helfigur, sammenligningsark eller et eget motiv. Se profil og kjeve mot de lenkede studiene. Tegnehøyden er et eksempel. |
| Karakterer | Velg blant 13 profiler. Et godkjent enkeltbilde av personen gir identitet. Gjenbruk front, trekvart, profil og rygg før du bestiller flere. Ved eget bilde velger du det manuelt i Omni Reference. |
| Arsenal | 32 felles utstyrskort. Fra samme beskrivelse kan du lage side, front, trekvart, bakside og detalj. Skill bæring fra form, og lagre magiske varianter med eget navn og egne bilder. |
| Scener | Velg 1–5 personer. Skriv miljø og handling på engelsk. Tilpass plassering og blikk når rollelisten endres. Bruk det beste Midjourney-bildet som bilde 1. Legg til bildene i oppgitt rekkefølge og kopier montasjeteksten til Nano Banana Pro. |
| Metode | Metodebeskrivelser, originalvideoer med kapitler og veiledning til lokale rettelser. |

Fire feltark i [atlaset](../atlas/proever/halflinger/README.md) gir 20 tekniske utsnitt via [koordinatene](crops.json). Bilder av plagg på en person viser bæring. Det gjenstår å lage isolerte visninger der disse mangler. Ved manglende enkeltbilder kan man legge inn egne filer. For flere vinkler av en gjenstand bør ett godkjent objektbilde følge hver ny jobb.

Egne bilder lagres i nettleserens IndexedDB, notater og arbeidsvalg i lokal lagring. De følger ikke automatisk med til andre enheter eller kopier av HTML-filen. Behold originalene. En privat installasjon kan ha flere referanser. Denne utgaven inneholder bare offentlige bildekilder. Å velge filer starter ingen generering og sender dem ikke til chatten eller GitHub.

## Hvor metoden kommer fra

- [Glibatree om konsekvent stil](https://youtu.be/cGjHUhZv7-E) gir rekkefølgen fast mal, kontrollert utprøving og kuratert samling. S1, motivene og valget av tre stilbilder er våre.
- [Karaktermetoden](https://glibatree.com/proven-consistent-character-method/) gir ett ark med ansikt og helfigur, deretter [oppdeling](https://youtu.be/5ISpGjtDijk?t=711), [stillbilder](https://youtu.be/5ISpGjtDijk?t=883) og [lag](https://youtu.be/5ISpGjtDijk?t=1042).
- [Flere personer i samme bilde](https://youtu.be/_tX0XDRCVsA) gir prinsippet om å bruke komposisjonen som mal. Vi kobler hver plass til en nummerert identitet. Se også [riktig referansevinkel](https://youtu.be/mLx__Erg0nk?t=351) og [avgrenset retting](https://youtu.be/mLx__Erg0nk?t=827).
- Midjourney dokumenterer [stilreferanser](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference), [én Omni Reference i V7](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference) og [moodboards uten stilvekt](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards). V7 beholdes fra MB1 slik at vi kan holde personreferansen fast. Omni Reference bruker mer GPU-tid enn vanlig V7.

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
```

Byggeskriptet legger bare inn den offentlige datamodellen. Testen kjører promptfunksjonene med simulerte skjemafelt. Den sier ingenting om hvor godt en modell tegner motivet.

# Fase 1 – én gjenkjennelig tegnestil for Legacy

[Hovedsak og oppgaver](https://github.com/lastens/dnd-kampanje-art/issues/1) · [Verkstedet](README.md) · [Gjennomgang](../docs/arbeidslogg-052.md)

**Status 01.01.2027 · v176.** [Gjeldende status og akseptanse](../docs/status-felix.md). Runde 34 er avsluttet; felles stil uendret. Felix først: redigert portrett 11 fra portrettrunde 6 godkjent. Kropp 2 og 11 i helfigurrunde 2 foretrukket av eier; 5 moteksempel. V176: eier har godkjent halflingstandarden V4 (ca. 5,1 hodehøyder uten hår, skritt til gulv ca. 40 %, ører ca. 31 % av hodehøyden). Felix fortsatt 86 cm. KI får V4-tekst, silhuetter vises bare i atlaset. Ved ny bestilt vurdering, verifiser faktiske separate referansebilder i payload; ingen automatisk godkjenning. Automatisk MJ-referanseoverføring og universell atlasarv gjenstår. Ingen automatisk universell stilgodkjenning.

**Historisk status 27.12.2026.** Arbeidsflyten er prøvd gjennom en hel runde i Chrome. Stabil stil på tvers av motivtyper og gjenbruk av godkjent stil gjenstår. Eksisterende kampanjereferanser og godkjente stilmaler ligger fast.

## Framdrift 27.12.2026

| Arbeid | Status |
| --- | --- |
| #2–4 · versjoner, oppsett og resultatkobling | Fullført i verkstedet |
| [#10 · Privat Site v24](https://github.com/lastens/dnd-kampanje-art/issues/10) | V24 publisert. Native enkeltmotiv, opplasting, medalje, KI-kø og automatisk sammenligning kontrollert med syntetisk resultat i isolert Chrome; avbrutt oppslag simulert. Reelt nettbrudd, fysisk telefon og samtidige endringer fortsatt åpne. |
| [Forenkling av trinn 2 og 3](../docs/arbeidslogg.md) | Én norsk scene gir én engelsk prompt direkte i v24. Eksplisitt lagring, opplasting og riktig motivtype er kontrollert. Firemotivrunder og historikk bevart. |
| [#5 · Blindprøve](https://github.com/lastens/dnd-kampanje-art/issues/5) | Skjul navn på varianter, bruk nye frø og dokumenter spredning. Kontroller eksport, gjenåpning og tilbakeføring før godkjenning. |

Bruk den aktuelle rundens låste oppsett. Tidlige forsøk med to likevektede referanser er historikk. Sammenlign på samme vilkår og skill stilavvik fra motivfeil.

## Hva skal brukeren kunne gjøre?

Begynn med ett eller flere egne bilder. Skriv en hensikt på norsk. Se hva hvert bilde tilfører og juster med enkle valg. Lag én engelsk prompt per scene, prøv i Midjourney og legg resultatene tilbake ved riktig prompt. Bruk firemotivrunder når flere motiver skal sammenlignes. Se hva som traff, endre én ting og sammenlign. En godkjent stil skal kunne åpnes igjen og brukes på et helt nytt motiv.

**Første leveranse er én komplett prøverunde.** Det skal gå an å lukke nettleseren, åpne runden igjen og forklare nøyaktig hvordan hvert resultat ble laget. Dette var den opprinnelige rekkefølgen; fra v98 arbeides raseatlas og karakterbibliotek parallelt etter eierens valg. Den formelle stilakseptansen er fortsatt uavhengig. Fra v99 kan moodboard-arkitekten planlegge dekning og kontrollmotiver uten å evaluere bilder.

## Hva viser gjennomgangen av versjon 19?

| Område | Det som fungerer | Det som mangler |
|---|---|---|
| Referanser | Opplasting, forhåndsvalg og valg av strek, skygger, detaljer, lys og farger per bilde | Vis hvilke konkrete trekk som påvirket forslaget. Første bilde får normalt strek og skygger, neste lys og detaljer etter plassering. Begrunn forslag ut fra hvert bilde. |
| Analyse | Lokal modell måler trekk og kombinerer dem til engelske stilord | Målinger alene avgjør ikke om illustrasjonene ser ut som samme tegner. Vis utsnitt, konflikter, usikkerhet og ett konkret råd. |
| Norsk | Lokal ordliste, nettleseroversettelse og valgfri MyMemory | Fri norsk tekst er avhengig av tilgjengelig oversetter. Bevar navn og skill regi fra motiv. Ikke merk ufullstendig oversettelse som klar. |
| Fire prompter | Komposisjoner, figurark, stilkode og moodboard | Vanligvis får man fire variasjoner av motivet. Det er nyttig i produksjon, men isolerer ikke årsaken til en stilendring. |
| Resultater | Sammenligning, A/B, favoritter og delvis historikk finnes i andre visninger | Koble generatorens resultat direkte til riktig prøve, innstillinger, bildefiler og beslutning. |
| Lagring | Lokal lagring og aktivering finnes | Én fullstendig og flyttbar versjon må følge alle visninger. Skille utkast, kandidat og godkjent stil. |
| Distribusjon | Privat versjon 19 har figurark | Offentlig Legacy.html mangler figurark. Kontroller samsvar i en ren offentlig byggprosess uten private bilder. |

### En konkret feil som kan gjentas

Kjør test-lab.mjs mot versjon 19 med simulerte skjemafelt og bildemålinger. Etter første generateFour med testverdiene 123 og m123, les generator.code, generator.board, W.tpl() og current().runs. Begge koder finnes i teksten. Malen mangler begge, og antall prøverunder er null. buildRun tømmer dessuten moodboard i sin A/B-test. En kontroll kan kreve dette, men endringen må være synlig og tilsiktet.

Når «hele bildet» slås av med uendrede enkeltvalg, er alle fire tekstene identiske. Vedleggslisten endres. Hvis brukeren bare kopierer teksten, vil ikke selve bildefilen følge med. Vis derfor alltid én av to leveranser: **klar til å lime inn** eller **legg først ved disse bildene**. En ferdig tekst kan fortsatt kreve en separat handling i Midjourney.

## Arbeidsflyt og data

1. **Velg stil.** Ett hovedbilde og valgfrie bidrag. Roller for tegnestil, oppsett og kontroll holdes fra hverandre. Et kontrollbilde skal ikke inngå i oppskriften.
2. **Lag prøve.** Illustrasjon er standard. I vanlig bruk varieres utsnitt. I stiltest fryses motiv, kameravinkel, format, lysbeskrivelse og modellinnstillinger. Vis nøyaktig forskjell mellom alternativene.
3. **Vurder.** Last opp enkeltbilder eller et rutenett. Registrer faktisk brukte bilder, koder, personalisering og eventuelle avvik fra prompten. Vis sammenligning også når automatisk analyse er usikker.
4. **Forbedre.** Endre én ting, lag en ny versjon med lenke til den forrige og behold forkastede prøver som historikk. Et favorittvalg er ikke automatisk et nytt stilbilde.
5. **Godkjenn.** Eksporter oppskrift, referanseoversikt, tillatte bildefiler og testlogg privat. Åpne på nytt uten lokal historikk. Manglende vedlegg skal identifiseres med navn. Bare brukerens eksplisitte valg kan erstatte aktiv stil.

Lagre tre sammenkoblede poster. Stilversjonen inneholder referanser med stabile ID-er, roller, trekk, stiltekst, fargevalg, koder og vekter. Prøven inneholder stilversjon, original og oversatt hensikt, motiv, utsnitt, frø, parametere og endelig prompt. Resultatet inneholder prøve-ID, bilde, plass i rutenett, faktiske innstillinger, vurdering og beslutning.

## Første forsøk

Bruk dragonborn som foreløpig mål for strek og skygger. Bruk gnomens front og profil bare som oppsett i denne prøven. Ikke legg inn bestemte referanser som obligatorisk standard for nye stiler.

- **A** – alv forfra og i høyreprofil, fast stiltekst uten stilkode.
- **B** – samme prøve med stilkode 6797328582. Ingen andre endringer.
- **C** – samme som A med dragonborn lagt ved som stilbilde.
- **D** – samme som C med stilkoden i tillegg.

Sammenlign A/B og C/D for effekten av koden, A/C og B/D for effekten av bildet. Hold moodboard av, bruk samme frø der det støttes, og registrer alle faktiske innstillinger. Ikke anta at frøet sikrer samme komposisjon. Vurder alvens anatomi og arkets oppsett separat. Hvis flere varianter fungerer like godt, velg den enkleste å gjenta. Test et eventuelt moodboard separat senere.

## Foreslått godkjenningsprøve

Frys én kandidat. Kjør fem motiver to ganger med ulike frø, fire bilder per motiv og runde. Det gir ti jobber og 40 bilder dersom hver jobb gir fire. Behold alle. Bruk anonyme figurer fra PHB 2024 og minst ett motiv som aldri ble brukt under utviklingen.

| Motiv | Hva prøven avslører |
|---|---|
| Ork i portrett | Ansikt, strek og skygge |
| Alv forfra og i profil | Helfigur, skala og om oppsettet smitter over på anatomien |
| Dverg som reparerer et vognhjul | Bevegelse og skille mellom metall, stoff og tre |
| To reisende i et vertshus | Felles uttrykk i ansikter, interiør og blandet lys |
| Nytt landskap uten figurer, for eksempel en fjellbro i morgensol | Om samme strek og skyggebruk fungerer uten ansikter |

Skjul variantnavn under vurdering. Vis målbildet og sammenlignbare utsnitt. For hvert resultat marker **treffer**, **avviker** eller **usikker** for kontur, skyggeformer, detaljnivå og fargebruk. Vurder sammenheng i varme og kalde farger uten å kreve samme palett i alle miljøer. Et treff krever at strek og skygger sitter og at minst ett av de to andre trekkene sitter. Usikre bilder må vurderes manuelt. Registrer motivfeil separat.

**Foreslått terskel, ikke et målt resultat:** Minst tre av fire bilder må treffe i hver motivtype i begge rundene. Ingen godkjenning basert på gjennomsnitt eller bare favoritter. Ved systematisk avvik skal årsaken undersøkes før ny kandidat. Brukeren avgjør til slutt om serien ser ut som samme illustratør. Lås først når oppskriften også kan gjenåpnes og gjentas.

# Overlevering til Iron · Legacy i ChatGPT Sites

**1. januar 2027 · Privat Site v188. [Gjeldende status og neste kontroller](status-v188.md) · [Oppgave #10](https://github.com/lastens/dnd-kampanje-art/issues/10)**

**Start i eksisterende private Site «Legacy-verkstedet», versjon 188.** Koden og private bilder ligger i det private miljøet; filene i `studio/` er historisk referanse. Behold samme tilgang, adresse og data. [Arbeidslogg](arbeidslogg.md) · [Oppdatert chat-instruks](chat-instruks-legacy.md).

### Gjeldende arbeidsrekkefølge

- V188: Eier har satt videre atlasprøver på pause. Nye karakterprompter bruker få [PHB-grunntags](../atlas/race-basics-2024.json), valgt tegnestil og individuelle karaktertrekk. Bevar eksakt original og faktisk Edit-resultat/ prompt/URL i eget kort. GPT-6.3 Astra er standard for nye stilvurderinger, ikke bevist best mot eierens stil; vurder bare favorittene. Lagre originalprompt og URL under hver opplastet karakterkandidat; direkte MJ-bildeadresse blir med som godkjent Edit-anker. Portrett (valgfri Thinking og 1–3 kjøringer; eier velger 1–4 favoritter som KI stilvurderer) → godkjent portrett + helfigur → animasjoner for vinkler, uttrykk og actionposer. Historikk og Thinking A/B bevart; ikke start nye atlasprøver automatisk. Se [V188-status](status-v188.md).
- Historikk på pause, V184: V181 rapporterte 164 bilder gjennomgått, men ikke full originaljobbmatch. Skog-baseline 1272 ferdig: kort originalprompt led på synlige rasetrekk, ingen 3/4. Eier bestilte kun Thinking på begge prompter; nytt oppsett klart, resultater ikke bekreftet. Rapporter hver rase og felles treff per arm; sammenlign off/on og A/B separat. Se [evidensrapport](raseatlas-evidens.md). Ingen ny bildekjøring uten eksplisitt bestilling.
- Hele moodboardet er standard (60 % samme motivtype, 40 % felles stil). Bruk lagret historikk for sammenlignbare runder. Nye forsøk kan opprettes direkte fra læringsforslag; ingen automatisk regelgodkjenning. Ta med unike bilder og vis eventuelle duplikater.

- Samlet stilanalyse bygger på det synlige moodboardet. Nye prøver blir i rundehistorikken. Originalprompter lagres ved input; selektiv import kan fylle manglende verdier uten å endre øvrig innhold. Både lokal sikkerhetskopi og brukerens synkroniserte Disk-mappe støttes. Før ny A/B-kjøring: bekreft faktisk prompt, jobb-ID og seed fra de to eksisterende jobbene.

- Én oppgave om gangen. Nye prøver: kommenter hver faktisk MJ-opplasting samlet, velg tema og antall berørte. KI analyserer bildene individuelt; eier godkjenner anatomi, identitet og kunst. Skill forslag til raseanatomi fra stil; vurder målrettede negative uttrykk ved gjentakende feil. Ikke lås læring automatisk. Sammenligning → Neste steg.
- KI-status viser fremdrift, lagrede grupper og medgått tid. Hold fanen åpen under gruppene, oppsummeringen og lokal lagring; lukk når «Ferdig og lagret» vises, eller stopp er bekreftet lagret. Gjenoppta tidligere avbrutt vurdering bare etter brukerens bestilling.


- Opprydding: velg riktig stil i Mine stiler, og bruk flervalg i dens bibliotek. Slett en stil med bekreftelse, aldri aktiv godkjent stil. Permanent bibliotekfjerning skiller fra refererte, frosne originaler. Ikke slett brukerdata i test.

- Ved bygg/publisering: den statiske leveransefilen må inneholde den samme headeren som worker-HTML. Kontroller pakken og live-HTML, ikke bare worker-test. V103 retter oppstartsfeilen i v102.

- Felles header ligger i egen komponentfil i den private kildekoden. Behold felles responsive regler og navigasjon, og la konflikthåndteringen være uavhengig av headeren.

- Direkte Upscale-URL: registrer den offentlige, direkte bildeadressen på aktuell stilreferanse; nye prompter bruker URL-en i --sref uten GitHub-kopi. Ingen nedlasting/tilgang til MJ-konto.

- Stilbilder: lagre eksakt originalprompt per bilde, inklusive parametere. Biblioteket for valgt stil har opplasting, liker, skjul og reversibel papirkurv; historikk og aktive referanser beholdes. KI kobler originalprompt til nummerert bilde, uten å gjette når kilden mangler.

- Moodboard-arkitekten gir universelle stil- og motivforslag uten å rangere bilder; kontrollmotiver holdes utenfor tavlen. Slipp/innliming direkte på riktig prøvekort, ingen MJ-kontoautomatisering. Første live kontroll gjelder faktisk MJ→Chrome og KI-svar.

- Stilverksted: rediger og test felles stil, miljø, objekter og motiv separat. Raseatlas og karakterbibliotek kan arbeides med parallelt; ingen automatisk stilgodkjenning.
- Karakter: **Produser karakter**, **Animasjoner og stillbilder**, **Godkjent karakter**. Norske beskrivelser oversettes til engelske prompter. Fag-KI og arbeidskort gir konkrete forslag; kun eieren godkjenner regler og bilder.
- Animasjon: hvert klipp bestiller konkrete målbilder. Midlertidig video knyttes til prompten, KI velger ruter; mål som ikke finnes i samplede rammer meldes. Stillbilder lagres som kandidater. Test først én faktisk MP4 før flere funksjoner.
- Eksisterende KI-integrasjon i Siten brukes etter eksplisitt bestilling. Det opprettes ikke en ny API-løsning eller backend. Bakgrunnskøen gjelder bare innsendte, markerte vurderinger. Ikke gjenta feilende betalte oppgaver automatisk.
- Bygg og tester for v95–98 bestod med simulerte svar; reell video-/mobiltest og blindprøve gjenstår.

### Historikk før v98

Åtte tidligere innsendte KI-vurderinger er kontrollert før/etter publisering. En lokal fullflyt med én scene, opplasting, medalje og syntetisk KI-retur er verifisert uten Chrome-utvidelse; neste kontroll gjelder ekte Midjourney-resultater fra telefon og reelt nettbrudd. Bruk «Send til KI-vurdering» i Sites og deretter «Vurder siste runde» i chatten. Knappen oppretter en privat oppgave.

## 27. desember 2026 · Én scene direkte i Siten

V24 erstatter behovet for lokal Chrome-utvidelse. Trinn 3 → beskriv ett norsk motiv → «Lag én prompt» → «Kopier prompt» → «Lagre som prøverunde og last opp bilder». Referansebilder og vekter i Styles må velges manuelt. Scene-ID, motivtype, prompt, oppskrift, referanser og vurdering lagres sammen. Firemotivrunder beholdes. Sammenligning bruker eksakt forelder eller et eksplisitt valg i den aktuelle runden; KI-oppslag prøves på nytt ved nettfeil. Bruk den åpne oppskriften og egne formater uten å gjenbruke konkrete objekter fra eldre motiver. Test fysisk iPhone og etter reelt nettbrudd før vi kaller synkronisering fullstendig verifisert. Ingen stil er aktivert.

## Beslutning og avgrensning

Lars vil finne en gjenkjennelig tegnestil på tvers av motiver og bruke verkstedet i vanlig Chrome på PC og telefon. Han skal kunne be om vurdering her i chatten. Første leveranse er én komplett prøverunde i Sites. Historiske runder trenger ikke flyttes. Behold dem privat der de ligger.

Vi avslutter videreutvikling på GitHub Pages og Supabase. Automatisk lagring fungerte ved ny opplasting. Det som stoppet arbeidet var at en eldre fane viste en annen versjon, at tilgang til filoversikten ikke gav en pålitelig vei til å se bildene i chatten, og at den automatiske modellvurderingen krevde separat API-betaling. Den første opplastingen fra telefonen skjedde før automatisk lagring. Årsaken til at den manglet i skyen ble aldri endelig fastslått.

GitHub er kildearkiv og arbeidsplan. Behold eksisterende Pages, Supabase, nøkler og data uendret. Ingen privat eksport, signert lenke eller nøkkel skal inn i GitHub. Den nåværende integrasjonen er valgt av eieren; bruk eksisterende API etter uttrykkelig bestilling. Ingen ny ekstern database, separat API-integrasjon eller uoppfordret betalt kjøring.

## Første prøve i Sites

1. Samle referanser, stiloppskrift, prøvetegninger, finjustering og godkjenning i samme arbeidsflyt. Vis brukeren hva som skjer ved neste klikk.
2. Bruk [Ashendir](../anchors/style-boards/style-anchor-01.png) og [Felix](../anchors/style-boards/felix.webp) som stilbilder med lik vekt, samlet `--sw 100`. Dvergsmeden er ute. Skill stil fra identitet, anatomi og oppsett. Raseatlaset er av under stilprøven. Senere skal det kunne slås på per motiv.
3. La Lars beskrive motivet på norsk. Vis fire engelske prompter med synlige, valgbare regler og tags. Behold skillet mellom kopiering med `--sref` og Midjourney på nett med bilder i Styles. Kontroller faktisk kopiert tekst og begge vektene.
4. Bruk gjerne de fire motivene fra runde 13 som kontroll. P1 er en eldre alvemagiker, P2 en kvinnelig menneskeeventyrer, P3 en handelslandsby ved elven og P4 en dverg mot en ork på et vertshus. Test fire bilder per motiv. Vis alle fire samlet med forstørrelse, gull, sølv, bronse, avvisning og mulighet til å angre.
5. Hold brukerens helhetlige kommentar per kjøring, eventuelle historiske rangeringer, tekniske målinger og visuell KI-vurdering adskilt. Vurder kunstnerisk kvalitet, anatomi der relevant, motivtreff og stiltreff på 0–10 med korte begrunnelser. Sammenlign kontur, skravering, skyggeformer, detaljnivå og farger mot begge referansene.
6. Prøv «Vurder siste runde» fra en ny chat. Verifiser at alle 16 bilder faktisk kan ses med rett prompt og rangering. Hvis direkte tilgang mangler, behold én samlet analysepakke og import av vurdering med forhåndsvisning. Oppgi tydelig hvilke manuelle trinn som gjenstår. En knapp skal bare vise «sendt» ved bekreftet levering.
7. Vis endringer før en ny runde opprettes. Behold forrige runde, test gjenåpning og tilbakeføring. Kontroller lagring etter omlasting og fra en annen enhet. Dokumenter begrensninger. En lokal nettlesertest beviser ikke synkronisering.

## Hva finnes i main?

| Kilde | Bruk |
| --- | --- |
| [Verksted](../studio/README.md) og [bygg](../studio/build.py) | Lokal referanse. Kjør `python studio/build.py --check` fra roten. Åpne `studio/Legacy.html#stilvelger` lokalt. |
| [Arbeidsflyt](../studio/style-flow.js), [regler](../studio/style-rules.js) og [prøvelab](../studio/style-lab.js) | Finn logikk for referanser, promptvalg, resultater og historikk før ny implementering. |
| [Arkiv](../studio/style-archive.js) og [vurdering](../studio/style-verdict.js) | Bevar muligheten for sikkerhetskopi og manuell vurdering. |
| [Nettbygg](../studio/index.html), [skyskall](../studio/cloud.html) og [byggeverktøy](../studio/build-cloud.py) | Historisk Pages-klient. Ikke start Sites ved å kjøre skyinnloggingen. Databasen og den eksterne serverfunksjonen følger ikke med. |
| [Faseplan](../studio/fase-1.md) og [logg](arbeidslogg-079.md) | Akseptansekriterier, testgrunnlag og åpne spørsmål. |

## Når er vi ferdige?

Dokumenter hvilke bilder som er lest, hvilken versjon som ble testet og om testen brukte ekte data, simulering eller fysisk telefon. Fullfør [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) før den formelle blindprøven [#5](https://github.com/lastens/dnd-kampanje-art/issues/5). Fire motivgrupper er en funksjonstest. Stilgodkjenning krever fem motivtyper, gjentakelse med nye frø og Lars’ uttrykkelige godkjenning. Først deretter arbeider vi videre med rasespesifikk anatomi og ferdig kampanjekunst.

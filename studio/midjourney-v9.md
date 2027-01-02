# Midjourney V9 i Legacy

[Verksted](README.md) · [Ashendir A/B](stilproeve.md) · [48 raseeksempler](atlas-eksempler.md) · [Prøveinnstillinger](style.json)

**Bruk V9 til tegnestil og komposisjon.** Midjourney gjorde V9 til standard 9. desember 2026. Modellen følger mer detaljerte beskrivelser og gjengir små gjenstander og overflater bedre ifølge [versjonsoversikten](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version). Velger du **Edit with prompt**, bruker Midjourney den oppdaterte **V8.2 Edit Model**, også når V9 står valgt. Derfor tester vi strek og personlikhet hver for seg.

## Velg riktig rolle for bildet

| Du vil styre | På [Create](https://www.midjourney.com/imagine), under Imagine-feltet | Praktisk bruk |
| --- | --- | --- |
| Strek, farger og lys | [Styles → Uploads](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) | Juster bidraget fra hvert stilbilde eller samlet styrke med `--sw`. |
| Ansikt, kropp eller gjenstand | [Attachments → Edit with prompt](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model) | Standardvalget for nye vedlegg. Opptil fire Edit-bilder. Første bilde styrer formatet hvis du utelater `--ar`. |
| Motiv, farger eller komposisjon | [Attachments → Use for inspiration](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Inspiration-Images) | Beskriv sluttbildet. `--iw` gjelder bare disse bildene, fra 0 til 3 med 1 som standard. |

## S1-V9 · første stilprøve

1. I **Settings → Version** velger du V9. I **Image → Resolution** velger du **Standard**. Slå av **Thinking** og **Personalization**. Fjern tidligere stilvalg og alle bilder under **Attachments**.
2. I **Styles → Uploads** velger du [04 · dvergsmeden](../anchors/style-boards/style-anchor-04.webp) og [05 · gjeteren](../anchors/style-boards/style-anchor-05.png). Gi bildene lik innflytelse. Lim inn nettversjonen av **Ashendir ved kartet** uten bildelenker og kjør A.
3. Kontroller at 04 og 05 fortsatt er valgt. Legg bare til [06 · Felix](../anchors/style-boards/style-anchor-06.png) i **Styles** og kjør B med nøyaktig samme tekst. Sjekk at samlet stilvekt er uendret.
4. Sammenlign alle fire bildene i hver serie. Følg ytterkonturen inn i ermefoldene, se på skyggen ved kjeven og se etter ulik glans på lær og stål. Vurder ansikt og kroppsform separat mot [feltarket](../atlas/proever/halflinger/ashendir.webp). Gjeterens lange bein er ikke anatomisk fasit.

Felles innstillinger for Ashendir er `--v 9 --ar 3:4 --sd --sw 300 --stylize 250 --seed 37219`. Verdiene er et forsøk i Legacy. [Stilvekt](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) styrer hvor sterkt referansene påvirker bildet. [Stylize](https://docs.midjourney.com/hc/en-us/articles/32196176868109-Stylize) styrer modellens kunstneriske frihet. Begge går fra 0 til 1000 med standardverdi 100. En felles [seed](https://docs.midjourney.com/hc/en-us/articles/32604356340877-Seeds) gir samme utgangspunkt for sammenligning. Den lagrer verken identitet eller stil.

**I Discord** bruker du alternativet med `--sref` og direkte bildelenker skilt med mellomrom. Bruk én metode per jobb. For Edit-bilder er parameteren `--edit` etterfulgt av én til fire bildelenker. V9 støtter verken `--oref`, `--ow` eller `--q`. Hold private filer og adresser utenfor offentlige kanaler. Vanlige Create-resultater kan bli synlige for andre. Se [Midjourneys personvernvalg](https://docs.midjourney.com/hc/en-us/articles/28014645615373-Keeping-Your-Creations-Private).

## Etter stilprøven

- **Overføring.** Prøv samme stilvalg på fergestedet og revelåsen. Hold losen utenfor [moodboardet](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards). I kontrollparet med losen brukes samme stilbilder og tekst uten `--sw` og `--sv` i begge. Bare B får `--p` med koden fra én bestemt jobb. Tavlens ID følger senere endringer. `--stylize` styrer bidraget fra tavlen.
- **Karakterer og arsenal.** Bruk én godkjent vinkel som Edit-bilde. Be om én endring om gangen, for eksempel «Show the same crossbow from behind. Preserve the stock angle, stirrup and sling mounts.» Åpne et eksisterende bilde i **Create** eller **Organize**, eventuelt en opplastet original i [Edit](https://www.midjourney.com/editor). Skriv endringen i **Describe changes to make…**. [Select, Reframe og Add](https://docs.midjourney.com/hc/en-us/articles/33329329805581-Modifying-Your-Creations) styrer område, utsnitt og inntil tre ekstra bilder i tillegg til originalen.
- **Scener.** Lag plassering, positurer og lys i V9. Bruk resultatet som bilde 1 i **Nano Banana Pro**. I peisscenen bruker vi Felix i trekvart til venstre som bilde 2 og Ashendir i profil til høyre som bilde 3. Sjekk blikkretning, overlapp og føtter mot samme gulvplan. Grensen på fire Edit-bilder gjelder Midjourney.

## Før du bruker mer GPU-tid

**Standard** gir fire bilder per jobb. A og B koster samlet omtrent to GPU-minutter i SD. **Draft** gir 24 mindre bilder på nettet, nyttig for å lete etter komposisjoner. **Thinking** (`--thinking`) kan prøves når en vanskelig handling glipper, med omtrent 2,5 GPU-minutter per V9-jobb i SD. **Run batch as HD** genererer bildene på nytt og kan endre detaljer. Velg **4K Upscale** når du vil forstørre ett bestemt SD- eller HD-bilde, og sjekk ansikt og utstyr igjen.

Kildene er kontrollert mot Midjourneys dokumentasjon 25.12.2026, inkludert [oppløsning](https://docs.midjourney.com/hc/en-us/articles/35577175650957-Resolution) og [anslått GPU-tid](https://docs.midjourney.com/hc/en-us/articles/32016412137741-GPU-Speed-Fast-Relax-Turbo). S1-V9 er fortsatt en uprøvd bildeoppskrift.

## Ny gjennomgang · 2. januar 2027: portrett og småfolk

### Hva Midjourney dokumenterer for V9

- [Prompt Basics](https://docs.midjourney.com/hc/en-us/articles/32023408776205-Prompt-Basics): beskriv sluttbildet med presise, relevante ord. Kort tekst er legitimt; mer tekst er ikke automatisk bedre. Levende forhåndsvisning i Imagine-feltet kan brukes før en jobb, men er ikke identisk med generert resultat.
- [Style Reference](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference): enkel motivtekst og selektive stilord, ingen stilbeskrivelser som konkurrerer med referansen. Moodboard og Style Reference har ulike roller. [Moodboard](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards): stylize påvirker tavlens styrke; bruk faktisk frosset kode fra jobben ved sammenligning. Ikke bruk --sw eller --sv med moodboard.
- [No](https://docs.midjourney.com/hc/en-us/articles/32173351982093-No): en negativ liste er en myk vekting, ikke en anatomisk regelmotor. Modereringen tolker ordene enkeltvis; en liste med f.eks. brede skuldre eller lang kjeve er derfor ikke et pålitelig geometrisk filter. Skriv ønsket trekk positivt, bruk bare relevante, konkrete negative begreper dersom det er nødvendig.
- [Raw](https://docs.midjourney.com/hc/en-us/articles/32634113811853-Raw): reduserer modellens automatiske estetikk. Korte Raw-prompter kan bli fotografiske, så Raw er en kontrollmulighet, ikke et automatisk valg for Legacy. Ved avvik prøv én endring om gangen (Raw eller lavere stylize, aldri begge i samme sammenligning).
- [Resolution](https://docs.midjourney.com/hc/en-us/articles/35577175650957-Resolution): 24 Draft-bilder på web bruker anslagsvis 0,5 GPU-minutt; SD gir fire på omtrent ett minutt. Draft velges for å utforske, ikke for endelig stilgodkjenning. Draft Upscale kan regenerere bildet; ordinær 4K er for et allerede valgt bilde. Thinking er ekstra beregning for vanskelig motiv, ikke kur for motstridende ord. [Repeat](https://docs.midjourney.com/hc/en-us/articles/32757107922061-Repeat) bruker Fast-tid, fjernes fra gjengitt ferdigprompt. Turbo er ikke støttet i V9 ifølge [versjonsoversikten](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version).
- [Edit Model](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model): V9 bruker V8.2 Edit for å bevare og endre en person. På åpnet bilde beskrives bare endringen. Ved Attachments kan opptil fire bilder styre ny komposisjon med ønsket sluttformat. [Video](https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video): Start Frame og bevegelse, ikke repeter all identitets- og stiltekst; Low Motion for små uttrykk og bevegelser.

### Brukererfaringer, ikke dokumenterte V9-treff

- [r/dndai: How do I make better halflings?](https://www.reddit.com/r/dndai/comments/18zijdx/how_do_i_make_better_halflings/) (2024): OP rapporterte i **Bing** at flere attributter og klasseord ga alver/mennesker. I samme tråd skrev en MJ V6-bruker om et forsøk med korte rasetermer og refererte til hobbit. Dette er eldre, blandede modeller; ikke en V9-fasit. Unngå utdaterte, nedsettende betegnelser for kortvokste.
- [r/dndai: Hero Portraits](https://www.reddit.com/r/dndai/comments/1wlnof4/hero_portraits/) (september 2026): skaperen delte en faktisk V8.2-prompt med både halfling og hobbit, få identitetstrekk og motivspesifikke klær. Dette støtter å prøve raseterm som semantisk anker, men ikke å automatisk legge inn begge.
- [Zeno's Ziggurat: Portraits Step by Step](https://zenosziggurat.com/ai-concepts-portraits-step-by-step/) (2024): dokumenterer iterasjoner med bilder hvor halfling ga bedre personlighet enn hobbit i akkurat dette tilfellet, og noen genereringer ble halvalviske. Ikke kopier hele prompten: ord som athletic build og strong jawline er uønsket for en slank halfling.
- [r/dndai: middle-aged halflings](https://www.reddit.com/r/dndai/comments/18m6gsk/) (2023): alder alene ga ofte barn eller gamle. Konkrete synlige aldersmarkører ble foreslått. Ikke tilfør rynker, grått hår eller ansiktshår med mindre individet skal ha dem.
- Søkte særskilt etter V9 fra 9. desember 2026: ingen godt dokumentert, repeterbar halfling-portrettoppskrift med resultater som kan bekrefte kampanjens anatomi. Ikke fremstill eldre eksempler som verifiserte V9-treff.

### Legacy-konklusjon og neste forsøk (forslag, ikke ny publisering)

Brukerens egne enkle prompter er viktigere enn generiske nettoppskrifter. Lagret A/B i skogen (rev. 1272) favoriserte enkel A over 42 rasespesifikke tags B i KI-vurderingen (synlige rasetrekk 5,0 mot 3,25); begge misset målet og høyde kunne ikke kontrolleres grunnet utsnitt. Eldre portrettrunder 1180/1191 inneholdt høyde, ben, hender, føtter, gjentatte ord om voksenhet/ansiktsanatomi og detaljert rolle/klær. Ikke konkluder at ett spesifikt ord alene forårsaket avviket.

**Anbefaling:** «Enkel» portrettprompt som standard: rase først, alder/kjønn i én naturlig frase, få faktisk valgte personlige ansiktstrekk, utsnitt og én kort mediumindikasjon når moodboardet er aktivt. Ikke tilfør klasse, anatomi, stilord eller lange negativer automatisk hvis de ikke er relevante. Ta med klær synlige i utsnittet bare ved behov. Bruk uendret godkjent stilkode. Individuell kropp/høyde/hendene kommer først i helfigur; bevart kildedata, tidligere prompter og detaljerte tags forblir tilgjengelige. Enkle eksempeltekster til direkte manuelt bruk (ikke verifiserte MJ-resultater):

- Grunnprompt: `Portrait of an adult male D&D halfling, slender neck, gentle facial features, short dark brown hair, subtle sideburns, a crooked smile. Inked 2D comic illustration.` Legg på faktisk valgt moodboardkode, format, V9 og stylize.
- Ved behov for alderspresisjon: endre én egenskap i teksten, f.eks. alder/uttrykk. Ikke samtidig endre stil, stylize, Raw, Thinking og rasetags.
- Bevar valgt identitet i Edit, og beskriv bare den ønskede korrigeringen, f.eks. kortere hake og glatt overleppe dersom det er det eieren ønsker.

Ingen ny KI-vurdering, MJ-generering, Site-publisering eller endring i raseregister/karakterdata under gjennomgangen. 

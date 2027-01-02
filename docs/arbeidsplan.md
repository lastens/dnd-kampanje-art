# Legacy · Fra én setning til ferdig kampanjebilde

## Gjeldende arbeidsplan · 1. januar 2027, 23:02

**Eierens nye prioritet: tegnestil og ferdige karakterer. Raseatlasets videre forsknings- og prøverunder er satt på pause.** Behold alle eksisterende raser, måledata, godkjente referanser, historikk og V184 Thinking A/B; ikke start testen automatisk. Detaljerte atlasregler er oppslagsverk, ikke et obligatorisk promptlag eller en produksjonsport. V192 er publisert privat 2. januar kl. 11:17. [Leveranse og kontroller](status-v192.md).

### 1. Enkelt rasegrunnlag

- [x] Ti hovedraser i [Player's Handbook 2024](https://www.dndbeyond.com/posts/1783-the-10-species-in-the-2024-players-handbook) samlet i [kort, separat tagregister](../atlas/race-basics-2024.json): få, relevante visuelle tags per hode/kropp, ikke en lang anatomiprompt. Dette er kampanjens visuelle valg, ikke offisielle anatomiske sitater fra PHB.
- [x] V185 gjør kortregisteret til standard ved ny karakterproduksjon, med detaljert atlas som valgfritt oppslag. Behold underarter og eksisterende karakterers individuelle mål og unntak. Ingen migrering som sletter eller overskriver kildedata.
- [ ] KI skal prioritere personens identitet, utseende og den valgte tegnestilen. Norsk inn, kort engelsk prompt ut. Ingen unødvendige negative eller dobbeltførte tags.

### 2. Portrett → portrett + helfigur → animasjon

- [x] V192: enkel motivtekst som standard, stilreferanse adskilt fra motivord, ekstra regler kun ved valg. Draft for 24 kandidater, 1–4 valgte favoritter, eksakte originaler bevart. Identitet og stil må fortsatt godkjennes av eier. Ingen automatisk ny generering.

- [x] V189–191: norske nedtrekksvalg og bevarte eldre beskrivelser; karakterkortets endringer skal oppdatere nye prompter for begge utsnitt. Fingerantall og håndanatomi hører til helfigur. Tidligere faktiske kjøringer og bildereferanser beholdes. [Kontroller og begrensninger](status-v191.md).

- [x] V188: registrer faktisk Edit-resultat med eksakt original, prompt og URL; godkjenn bare etter eierens valg. Nye stilvurderinger bruker GPT-6.3 Astra; modellen er faglig begrunnet, men ikke blindtestet på kampanjens stil. Ved eksplisitt bestilling sammenlign Astra med GPT-6.1 Terra på eksisterende eier-rangerte bilder uten ny MJ-kjøring.

- [x] V187: kjøringsprompt forhåndsutfylt under hver kandidat; registrer faktisk prompt, bekreftelse og oppskalert bilde-URL. Kildeopplysninger følger portrettet etter godkjenning.

- [x] V186: valgfri Thinking, 1–3 kjøringer og 1–4 portrettfavoritter. KI sjekker stiltreff først; eier velger portrett før videre Edit eller P+HF. Repeat i Fast-modus; ingen automatisk kjøring.

- [x] **Portrett:** én kort prompt med rase, kjønn/alder, ansikt, hår, uttrykk og stil; velg og godkjenn identitet før neste steg.
- [x] **Portrett + helfigur:** bruk godkjent portrett som identitetsreferanse; portrett venstre, helfigur høyre, samme ansikt, høyde, kropp og antrekk, uten annet utstyr med mindre bestilt. Én kort, kopierbar prompt; samme aktive stil og moodboard. Ikke tving frem en ny portrettrunde.
- [x] **Animasjoner (eksisterende funksjon videreført):** start fra godkjente referanser. Én målrettet prompt per kort sekvens for vinkler/profiler, uttrykk og actionposer. Hold kamera, identitet, antrekk og stil stabile der motivet tillater det. Hent ut de beste brukbare stillbildene fra midlertidig opplastet video, med kobling til prompt og tidskode. Eier godkjenner før de lagres som aktive referanser.
- [ ] **Stil:** vurder om karakterene oppleves som tegnet av samme illustratør. Behold valgte stilreferanser og eksisterende stiloppskrift; korriger konkret avvik, ikke skift stil eller bygg mer anatomi uten grunn. Ingen ny betalt vurdering eller MJ-kjøring uten eksplisitt bestilling.

### 3. Leveranse

- [x] V185 publisert med samme private Site. Bygg, korte prompter og regresjonstester med syntetiske inndata bestått. Detaljert atlas og eksisterende animasjonsfunksjon bevart.
- [ ] Kontroller faktisk brukerflyt på publisert Site, inkludert mobil, lagring/gjenåpning, valgt stil og video/stillbilde-flyten med et allerede godkjent bilde. Lokal nettleserforhåndsvisning stoppet ved skylagringsoppslag; ingen reell MJ- eller KI-kjøring utført.
- [ ] Velg deretter én navngitt karakter og ett nyttig resultat sammen med Lars. Ikke krev at atlasets 3/4-kriterium er oppfylt først.

## Historisk arbeidsplan · 1. januar 2027 før prioriteringsendringen (på pause)

**Gjeldende prioritet er en intuitiv og forutsigbar arbeidsflyt for enhver halfling og gnom.** V184 publisert; arkivrevisjon rapportert gjennomført, skog-baseline ferdig og Thinking-paret klargjort. Målet er minst tre av fire riktige per kjøring; hvert relevant anatomikriterium minst 8/10, eierens vurdering foran KI. Baseline favoriserer kort prompt på synlige rasetrekk, men ingen 3/4. V184-resultater ikke verifisert. [Kontrollrapport og avvik](status-felix.md) · [Arbeidslogg](arbeidslogg.md)

Lars velger referanser, godkjenner visuelle resultater og bestemmer når betalte kjøringer starter. Verkstedet skal hente data, bygge prompt, kontrollere avvik og foreslå neste handling. Utvikler har ansvar for lagringstester, regresjonstester og dokumentasjon.

### 1. Evidensrevisjon av eksisterende materiale · P0

- [x] V181 rapporterte gjennomgang av 164 bilder, 64 arkiv og 100 fra 17 senere prøver. Fem dokumenterte importtekster og 17 senere rundetekster. Ikke alle originaljobber er bekreftet. [Evidensplan](raseatlas-evidens.md).
- [x] V181 rapporterte oppdatering av Raseatlas og Karakterbyggeren med underbygde positive og negative rasetags; bevar individuelle avvik og stilseparasjon. Bruk portrett, helfigur og kombinert ark som forskjellige vurderingsformål. Ikke påstå 3/4 fra samlet 9/12 eller usikre jobbkoblinger.
- [ ] **Neste kontroll:** V184 Thinking A/B klar; baseline 1272 bevart. Registrer faktiske originaljobber, scorer per rase og felles treff per fire varianter. Sammenlign hver prompt uten/med Thinking og deretter A mot B innen samme innstilling. En relativ forbedring under 3/4 er ikke godkjenning.
- [ ] Verifiser kopiert prompt ved stilbytte og nye NPC-er for begge raser og alle tre utsnitt. Dokumenter reell treffprosent separat fra programtest. Ikke krev ny opplasting fra eier der kildene allerede er tilgjengelige.

### 2. Rett arbeidsflyten · P0

- [ ] **Første kontroll uten ny bildegenerering:** samme rase- og karakterfelt, stil A → B → av, lagre, åpne på nytt og kopier. Kontroller at samme faste positive/negative rasetags, anatomimål og individuelle referanse beholdes. Bare stilfeltene skal endres. Ikke endre brukerens faktiske data for å teste.
- [ ] Reproduser om årsaken er dataarv eller visning; dersom kildedata er riktige, rydd presentasjonen og navigasjonen. Raseatlas definerer rasen, Stilverkstedet stilen, karakterkortet individet. Karakterbyggeren setter sammen, vurdering skjer separat. Én primær handling, tagger i sidepanel, tydelig kilde per promptblokk.
- [ ] Test den sammenhengende flyten i eksisterende Site på PC/mobil og dokumenter resultatet før videre bildeproduksjon.

### Tidligere tekniske akseptansepunkter (beholdes, ikke ny produksjonsordre)

- [x] Sammenlign lagret prompt med karakterprofil, ansiktsanker og aktivt rasegrunnlag. Skill gammel portrettrunde fra aktiv helfigurrunde.
- [x] Vis karakterkort, valgbare rasetags, negative valg og forhåndsvisning. Samle fungerende bilder og originalprompter ved rasevalget.
- [ ] **Neste oppgave for utvikler** — test i privat verksted på mobil og PC. Lim inn et prøvebilde med prompt i en testpost, lagre, last siden på nytt og kontroller koblingen. Gjenta med filvalg og dra og slipp på PC. Bekreft at eldre eksempler fortsatt finnes.
- [ ] Slå ett positivt og ett negativt valg av og på. Kontroller at kun valgt tekst endres og at kopiert prompt samsvarer med forhåndsvisningen. Sjekk avbrutt lagring og tydelig bekreftelse etter vellykket lagring.
- [ ] Kontroller Forhåndsvis V4 på Portrett + helfigur 2 etter ny innlasting mot sjekklisten i rapporten; tidligere originalprompt skal være uendret. Sammenlign aktiv kopiert produksjonsprompt (86 cm) med godkjent forhåndsvisning. Bekreft redigert 11 som Edit with prompt i faktisk MJ V9-felt og eksplisitt 3:2; kvadratisk anker kan ellers styre formatet. Stopp ved feil portrett, feil høyde, manglende eller motstridende valg. Ingen ny bildeproduksjon før dette er avklart.

### 3. Ferdigstill Felix · P1 (på vent etter eiers korrigering)

- [x] Runde 2 gjennomført med 12 bilder og eierens anatomipoeng. Referansen måtte korrigeres manuelt. KI-rapporter bevart; senere V177–178-kalibrering og runde 3 gjennomført, men fortsatt ingen godkjent helark.
- [ ] Velg kropp fra de to eierforetrukne arkene 2 og 11. Sammenlign med godkjent ansiktsanker; ikke endre kroppen på grunnlag av feilkalibrert KI-score. Ikke bestill ny vurdering bare for å få KI til å samsvare med eier.
- [ ] Høyre helfigur først (eierens valg foran KI): ca. 5,1 hodehøyder uten hår og skritt til gulv ca. 40 %, smale skuldre og brystkasse, slank torso og lemmer, voksne proporsjoner. Kropp er et akseptansekrav, ikke en score som kan oppveies av uttrykk. Deretter ansikt mot anker og samsvar mellom visningene. Skill synlige proporsjoner fra oppgitt høyde.
- [ ] Dersom eier bestiller ny kalibrering: verifiser V4 kropp/skalle som faktiske separate bilder i evalueringspayload uten betalt kall. V176 sender kun tekst. Merkede kroppseksempler er røykprøve; separat sammenligningssett må holdes utenfor eksempelvalg og historiske poeng. Rapportér usikre mål som ikke målbare. Ingen ny betalt vurdering uten bestilling.
- [ ] Ved én lokal feil foreslår KI en avgrenset redigering med engelsk editprompt. Behold førbilde, originalprompt, editprompt og resultat sammen. Ved gjentatt feil i alle serier endres én årsak om gangen.
- [ ] Lars godkjenner ansikt og helfigur sammen før rustningen legges tilbake. Verifiser at begge kan hentes etter ny innlasting og at godkjent versjon kan spores tilbake til kjøringen. Arkiver bare godkjent materiale etter avtalt tilgang.

### 4. Bekreft gjenbruk før flere karakterer · P2

- [ ] Opprett en annen halfling og deretter Tilda som gnom. Kontroller at personlige unntak, kinnskjegg, høyde og klær fra Felix ikke følger med. Bytt tilbake og sjekk at Felix er uendret.
- [ ] Verifiser at KI skiller godkjente regler fra forslag og eksempler. Endring i atlas skal gi synlig differanse før eksisterende karakterer oppdateres.
- [ ] Gjenta kontrollene ved hver endring i promptbygger, lagring eller KI. Loggfør versjon, forventet og faktisk resultat, eventuelt avvik og ansvarlig. Først da åpnes resten av karakterkøen.

**Avgrensning.** Behold gjeldende stil og historikk. Gjenåpne stiltesten bare hvis samme dokumenterte stilavvik går igjen på flere motiver.

## Historisk plan til og med v157

**01.01.2027 · Privat Site v157 er publisert.** [Gjeldende status og akseptanse](status-v157.md) · [Historisk V130](status-v130.md). Runde 34 er avsluttet: P2 er foretrukket karakteroppskrift, B6/B7 samspillsreferanser; felles stil uendret. Felix først: godkjenn ansikt før helfigur, feltantrekk og utstyr. V150 rettet ordrett atlasarv for Felix, universell akseptanse gjenstår. Runde 1–4 er vurdert, runde 5 flyttet til Karakterbyggeren. V157 rettet rapportert feilvalg av prompt; verifiser kopiert og faktisk innsendt tekst før ny kjøring. Kontrollhøyde 91 cm er ikke Felix' ordinære høyde (86 cm). Fysisk iPhone og skylagring for V151 må kontrolleres.

### Historisk status 28.12.2026 · v65

**28.12.2026 · Fase 1 pågår.** [Privat Site v65 med skybasert bildevisning og stor historikk](arbeidslogg.md) er publisert. Trinn 1: referanser, moodboard, hensikt og KI. Trinn 2: fem sideordnede kolonner etter Word-skissen: felles tags, valgte tags, miljø, objekter og motiv. Dette er kun redigerbart tag- og regelbibliotek. På mobil vises én regelgruppe om gangen. Trinn 3 henter relevante uttrykk fra biblioteket ved generering; prompten er ikke på side 2. Overordnede fellesregler arves: bakgrunn (inklusive studio), synlig miljø (landskap/interiør/annet), objekter (karakter og ting), deretter egne underregler. Arvede uttrykk vises; ingen automatisk flytting av gamle data. Klikk en foreldreregel for dens felles tags; egne underregler kan legges til i flere nivåer med + Ny regel. Karakterer → Portretter/Helkropp/Profil; Landskap → Vinter/Skog; Interiør → Innendørs → Vertshus; Handling → Prat/Fight. Prøvetegning velger relevant regel og arver alle overordnede tags; felles tags kan overstyres per regel. Enkeltstående promptsetninger kalles instrukser. Godkjente uttrykk er redigerbare brikker; eksplisitt eierbestilt oppdeling beholder opprinnelig instruks deaktivert og nye tags i riktig omfang. Biblioteket er supplert med 45 redigerbare tags, der motivspesifikke arbeidsforslag ikke regnes som endelig stilgodkjenning. Direkte oppdatering er lagringsrevisjonskontrollert og endrer ikke tidligere runder eller bilder. V65 fjerner kravet om full historikkopi og gammel bildebuffer ved oppstart; metadata leses i minne, ulagrede endringer journalføres lokalt i IndexedDB, skyoriginaler hentes ved behov. Verifisert med 6 MB metadata og 450 bildeposter samt faktisk åpning av produksjonens 12 runder; fysisk iPhone gjenstår. Raseatlas er uavhengig av stilutkast, med redigerbare hode- og kroppstags per rase. Valgt rase viser den samme redigerbare menyen direkte i promptbyggeren på trinn 3; snarvei fra toppen av lagret runde, og nye prompter gjenspeiler endringer uten å endre eldre prompter. Drow er første korrigering; stilen velges separat. Trinn 3 kombinerer miljø, karakter/gjenstand og motivets sammensetning (handling, hverdag, osv.) i tre uavhengige blokker; utsnitt, rase og format velges her, norsk/engelsk i samme felt, separate overstyringer i Avansert. Helkropp og studio er verifisert i faktiske prompter. Trinn 3: fire prompter side om side på PC, med historikk under. Trinn 4: egen vurdering med valgfri kommentar per P1–P4 (følger med KI-oppgaven), KI, navngitte motivkjøringer, rød/grønn før/etter-differanse, alltid synlig forslagsliste øverst (Nye, Endres, Fjernes, Test videre) med eksakt tekst og begrunnelse; direkte valg for godkjennbare forslag, også samlet godkjenning av nye tags i valgt stilregel; negative bilder beholdes som grunnlag for KI-forsøk og erstattes ikke med automatisk lokalt forslag; separat videre test; tilbake til trinn 1. I «Ny stil» får KI bare opplastede bilder som Lars gir medalje. KI foreslår felles og motivspesifikke tags med kildebilder. Overleverte motiver ligger under «Prøvetegninger» i stilen de bygger på. Stil, runde og kilderunde er kontrollert i produksjon. Smierunden (rev 302) og alveportrettene (rev 343 og 361) og helfigurprøvene (rev 384 og 391), 16 bilder hver, er vurdert i produksjon. Neste kunstneriske kontroll er hverdagsliv med personer og synlig miljø (landskapstest 469 avsluttet); fysisk telefonflyt gjenstår (390 px isolert layout kontrollert). Ingen stil er godkjent. V50 retter 413 ved større arbeidsoversikter; eksisterende nettadresse, bilder og vurderinger beholdes. [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) er fortsatt åpen. Pages og Supabase er avsluttet.

### Fra stilbilder til en ferdig scene

| Trinn | Status og neste kontroll |
| --- | --- |
| Velg bilder og beskriv uttrykket | Trinn 1 har opplasting, bibliotek, URL, valgte trekk, separat MJ-valg, moodboard, bruksbeskrivelse og KI-analyse. Avanserte vekter er lukket som standard. Kontroller fysisk telefon og MJ/OpenArt-lenker. |
| Skill felles stil fra motiv | Side 2 viser felles redigerbare stilord, egne tags for valgt regel og separate miljø-, objekt- og komposisjonsgrupper; referanser og avanserte innstillinger åpnes ved behov. Motivet og rasevalget gjøres på side 3. Site v30 velger nøytral motivregel og format fra norsk tekst. Automatiske rase- og karakterregler krever avkrysset raseatlas. |
| Lag prompt og hent prøver | Prøvetegninger viser sist laget runde, bilder og forskjeller mot foregående runde først. Rett norsk/engelsk motivtekst uten ny KI-generering. Velg én prompt eller fire redigerbare varianter med ulik kameravinkel, utsnitt og lys for nytt motiv. Kopiering oppretter ingen runde; eksplisitt lagring og opplasting fungerer i isolert test. V46 testet også første runde i helt ny stil med kun engelsk motivtekst og avhukede referanser. Avhukede offentlige bilder og direkte URL følger selve prompten som --sref; private bilder uten URL velges manuelt i Styles. Eldre runder kan kopieres med oppdaterte referanser fra side 1. Ved manglende lokal oversettelse brukes engelskfelt eller frivillig nettoversettelse. |
| Ranger og sammenlign | Trinn 4 prioriterer stiltreff med differanse, KI-anbefaling og kontrollgrunnlag; velg variant og sammenlign bilder med samme rundes kontroll eller tidligere runde. Tagendringer krever grunnlag og godkjenning; historikk og øvrige valg er tilgjengelige. V47 gir medaljevinduet nær full visningsbredde med ubeskårne bilder i originalformat. Tidligere faktisk retur i Chrome; avbrutt oppslag kan gjentas, og eldre vurderinger beholdes. Simulert nettfeil og syntetisk resultat er kontrollert. Telefon og reelt nettbrudd gjenstår. |
| Godkjenn eller juster | Følg [blindprøven i fase 1](../studio/fase-1.md). Behold forslaget som kandidat til brukeren godkjenner det. |
| Gjenbruk stilen | Planlagt inndeling i karakterer, innemiljøer, utemiljøer og øvrige motiver. Samme grunnstil gjelder overalt. Bruk raseatlas og godkjent karakterprofil separat når personer inngår. |

### Framdriftsplan for stilverkstedet · #10

Arbeid fra første åpne punkt. Før hver endring kontrolleres publisert versjon og siste logg. Ved hver leveranse oppdateres denne listen og loggen med testbevis, avvik og neste kontroll. Raseatlas og karakterproduksjon kan nå utvikles parallelt; ingen rase- eller karakterprøve godkjenner stilen. Ingen automatisk stilgodkjenning.

- [x] **1. Kartlegg bruddet.** Eldre vurderinger har bildebegrunnelser selv når listen med stilordbytter er tom. Bevar disse rundene.
- [x] **2. Fra vurdering til forsøk.** Levert og kontrollert isolert i v30. Vis flere valgbare forslag med kilder, forventning og risiko. Skill KI-forslag fra lokale forsøk. Vis fire prompter før lagring, med uendret kontroll, to enkeltforsøk og en kombinasjon. Test lagring, historikk og gjenåpning i nettleser før publisering.
- [x] **2b. Fra forsøk til stiloppskrift.** Testet kontrollsammenligning, godkjenning, motivomfang, ny prompt og angre i v33.
- [x] **2c. Ny vurdering av samme bilder.** Separate svar, lagret historikk og valg av vurdering er testet. Ny oppgave i privat kø er bekreftet.
- [x] **2d. Motivhistorikk og differanser.** V45 testet automatisk motivnummer og navn, gjenåpning, rødt/grønt før/etter, konkrete tagforslag og fire kontrollerte forsøk på ett valgt motiv. Eksisterende vurderinger uendret.
- [ ] **3. Kontroller i bruk.** Verifiser også at kunsttråden kan returnere laering og at godkjente endringer fungerer i neste ordinære runde. Åpne en tidligere vurdert runde i Chrome, kontroller kontrollprompt og referanser. Etter Lars sitt valg av neste kjøring sammenlignes resultatene med kontrollen og medaljene i kunsttråden. Kontroller også mobil og faktisk retur av nye KI-forslag. Ingen betalt kjøring uten bestilling.
- [x] **4a. Teknisk moodboard-utkast.** Gullvalg, motivdekning, utelatelser og ZIP testet i v30.
- [x] **4a.1. Anbefalinger og lenker.** Over 9,5 i stiltreff per bilde foreslås moodboard. Fra 9,9 vurderes også stilreferanse. Kun Lars velger bruk. Kontroller offentlige GitHub-lenker i Midjourney ved neste prøve.
- [x] **4a.2. Bildebibliotek.** Velg flere tidligere opplastinger eller GitHub-bilder. For private filer krever offentlig kopi godkjenning i GitHub. Verkstedet sjekker kopiene og tar med lenker i nye prompter. Neste kontroll er reell import i MJ.
- [ ] **4b. Sett sammen moodboard med ekte resultater.** Samle favoritter på tvers av motiver i et eget utkast. Vis kilder, manglende motivtyper og hva som bør testes videre. Kontroller at valgene består etter omlasting og at ingen kandidat endrer aktiv stil.
- [ ] **5. Avslutt fase 1.** Gjennomfør blindprøven, dokumenter avvik og innhent Lars sin eksplisitte godkjenning før stilen brukes videre. Hold #10 åpen til akseptansen er dokumentert.

[Overlevering](sites-overlevering.md) · [Videre chat](chat-instruks-legacy.md) · [Arbeidslogg](arbeidslogg.md). Tidligere M02c-sammenligning står på vent. Den tekniske planen nedenfor er bakgrunn for senere illustrasjonsarbeid.

### Karakterarbeid (v98)

- [x] Norsk registrering, faste felt, rase- og individregler, negative tags og promptbygger.
- [x] Arbeidskort for fungerende prompter og forslag til uttrykk, kun manuell godkjenning.
- [x] Tre karakterfaner og eget godkjent-bildekort; direkte slippfelt og KI-vurdering.
- [x] Animasjonsplan med målbilder; midlertidig video og eksakt lagring av KI-valgte kandidater. Syntetisk test av treff/miss, ikke live akseptanse.
- [ ] Reell MP4-test, direkte KI-vurdering og filvelger på mobil; se [v98-kontrollene](status-v98.md#kontroller-og-neste-leveranse).
- [ ] Godkjente identiteter og situasjonsbilder brukt i en faktisk scene.

## Sluttproduktet ligger fast

Lars beskriver en situasjon i vanlig språk eller legger ved et eldre bilde. Leveransen er en brukbar kampanjeillustrasjon. Prompt, modellvalg, filnavn og kontroll av referanser er produksjonsarbeid. Målet er at Lars bare trenger å beskrive motivet og ta stilling til reelle kunstneriske valg.

| Lars skriver | Hva systemet må klare | Slik viser vi at det virker |
| --- | --- | --- |
| «Felix og Ashendir diskuterer ved peisen.» | Hente personer og standardutstyr, plassere dem i riktig skala og lys | Begge gjenkjennes uten navnelapp. De ser på hverandre, og rommet stemmer med vertshuset. |
| «Gi Felix blå reisekappe i denne scenen.» | Endre plagg og nødvendige kontaktflater | Ansikt, kropp og øvrig utstyr er bevart. Neste ordinære scene bruker standardkappen igjen. |
| «En mistenksom mynthandler med dyr smak.» | Lage en ny NPC ut fra én setning | Figuren har en lesbar handling og egen identitet. Ingen tekniske spørsmål til Lars. |
| «Tegn dette gamle bildet i kampanjens stil.» | Overføre tegnestilen og bevare innholdet | Samme personer, handling, kamera og utstyr kan pekes ut før og etter. |

**Dette teller som ferdig** når vi har vist alle fire bestillingene med godkjente bilder og deretter gjentatt dem med nye beskrivelser uten at Lars må velge ankernavn eller modellparametere. Registrer antall forsøk og tidsbruk, særlig for NPC-er. Dagens ferdighet leverer tekst. Bildeproduksjon og eventuell automatisering må verifiseres separat.

## Utgangspunkt

- [x] [Vertshuset](../anchors/style-boards/style-anchor-02.png) gir strek og lys i miljøet. [Dvergsmeden](../anchors/style-boards/style-anchor-04.webp) er Lars’ foretrukne figurstil. De har hver sin rolle. Begge er brukt i B2 og C2. C4-3 er tredje prøvereferanse i F2, F3 og MB1.
- [x] [Første runde](../prompts/stilproever.md) og [B2 og C2](../prompts/stilproever-02.md) er vurdert i [arbeidsloggen](arbeidslogg.md), post 013–014.
- [x] [Stilmanual](stilmanual.md), [raseatlas](../atlas/README.md) og [ankerbibliotek](../anchors/README.md) finnes. Bruk dem før nye bilder bestilles.
- [ ] Gjentakbar stil, konvertering av eldre bilder, skiftbart utstyr og en ferdig scene med flere personer gjenstår.

## Hva vi henter fra Glibatree

Dette er vår anvendelse av Glibatrees publiserte metoder. Figurvalg, testrekkefølge og godkjenningskriterier er våre egne.

| Kilde | Bruk i Legacy |
| --- | --- |
| [How Midjourney PROs Make Any Style Consistent](https://www.youtube.com/watch?v=BeOl7JwCL7g) | Beskriv visuelle kjennetegn presist. Lag én repeterbar mal der utvalgte felt byttes. |
| [How to make a consistent style for all my characters?](https://www.youtube.com/watch?v=cGjHUhZv7-E) | Prøv og juster malen. Bygg deretter en referansesamling med utvalgte resultater. |
| [Karaktermetoden](https://glibatree.com/proven-consistent-character-method/) og [videoen](https://www.youtube.com/watch?v=5ISpGjtDijk) | Ansikt og helfigur hører sammen. Hent brukbare stillbilder fra bevegelse ved behov. Se 11:51 for oppdeling, 14:43 for stillbilder og 17:22 for lag. |
| [ImageRAG](https://glibatree.com/imagerag/) og [video fra 25:34](https://www.youtube.com/watch?v=5ISpGjtDijk&t=1534s) | Samle utsnitt, korriger detaljer og før dem tilbake med kontroll av plasseringen. |

## Arbeidsrekkefølge

### 1. Spikre tegnestilen i Midjourney

- [x] Dokumenter [fast mal MB1](../prompts/moodboard-mb1.md) med samme stiltekst, tre stilreferanser og vekter som F3. Atlaset styrer anatomien. Felix og gnomene er sammenligningsgrunnlag.
- [x] Vurdert M01 og M02. M01-3 er stilkandidat. Ingen gjeter er valgt.
- [x] M02b vurdert. Ingen av de fire gjeterne er valgt.
- [ ] Prøv M02c før flere endringer i anatomiteksten.
- [ ] Prøv deretter skogstrollet, fergestedet og låsen. Kontroller om også andre materialer, utsnitt og miljøer kan stå på samme bokside.
- [ ] Dokumenter hvilken versjon som virker før neste runde. Hold den installerte ferdigheten og produksjonsmalen uendret mens MB1 vurderes.

### 2. Bygg og prøv Legacy – Forgotten Chains

- [ ] Før valgene i [utvalgslisten](moodboard-mb1.md). Ta med høyst én variant per motiv. Bygg gradvis mot 15–25 gode enkeltbilder, med variasjon i lys og motiver.
- [ ] Opprett moodboardet i Midjourney etter utvalget. Dokumenter kode og versjon.
- [ ] Kjør kontrollparet med losen på brygga. Hold både losen og varianter av denne prøven utenfor moodboardet. Fjern stilvekt fra begge kontrollene. Bare den ene bruker moodboardet.

**Videre når** nye motiver følger stilen uten at Lars må velge innstillinger. Behold den enklere malen dersom moodboardet ikke gir jevnere treff.

### Arbeidsdeling etter stilprøven

Midjourney gir separate karakterillustrasjoner og miljøer. Godkjente originaler, raseatlas og utstyr styrer identiteten. Sett målestokken i en montasje. Bruk deretter Nano Banana Pro til å integrere figurene, tilpasse lys og rette lokale detaljer. Første gruppescene er fortsatt Felix og Ashendir ved peisen.

### 3. Konverter én kjent figur og etabler en personreferanse

Bruk [Ashendir-originalen](../anchors/style-boards/style-anchor-01.png). Bruk motivet fra [prøve D](../prompts/stilproever.md) med den valgte stilen fra trinn 2. Bevar ansiktsform, alder, fletter, grep, bue og kameravinkel. Sammenlign med originalen side om side. Bare et godkjent resultat kan bli nytt personark.

Lag deretter et ark med forstørret ansikt og helfigur fra samme godkjente versjon. Del opp i separate bilder. Behold standardutstyr og mål i karakterregisteret. For Felix finnes det allerede [fire vinkler](../anchors/characters/felix-felt.webp). Bruk dem. Ved en manglende vinkel kan en kort, kontrollert bevegelse gi stillbilder. Forkast alle bilder der øyne, høyde, hender eller utstyr endres.

**Videre når** Ashendir er gjenkjennelig både i original komposisjon og i én annen positur, og minst én eldre illustrasjon er godkjent i ny stil.

### 4. Bygg den første ferdige scenen i lag

Bruk vertshuset som bakgrunn. Sett inn Felix i trekvart ved benken, deretter Ashendir. Gjenbruk [Felix-oppsettet](../anchors/midjourney.md#felix-blackwood-i-vertshuset) som komposisjonsbeskrivelse. Tilpass til sist godkjente stil. Lagre bakgrunn, figurer og ferdig scene separat. En rask montasje i riktig målestokk skal vise om plasseringen fungerer før detaljarbeid.

Felix er 86 cm. Ved samme dybde som et sete på 45 cm skal han være omtrent 1,9 setehøyder. Kontroller blikk, føtter, overlapp og skygger. Rett bare avvikende deler. Gå tilbake til siste gode montasje hvis neste redigering endrer identiteten.

**Videre når** diskusjonen ved peisen er leselig uten tekst og begge figurene er godkjent i samme bilde. Denne scenen er første ferdige kampanjebilde.

### 5. Vis at utstyr kan skiftes uten å miste personen

Bytt Felix’ kappe i en kopi av scenen. Behold standardversjonen urørt. Kontroller at neste vanlige bestilling henter standardutstyret. Gjenta med Brombars armbrøst når våpenreferansen er klar. Bruk teknisk trinn 1–3 nedenfor for å verifisere lokal tilbakeføring. En instruks i en prompt er ingen garanti for uendrede piksler.

**Videre når** bare tillatt område er endret, og både standard- og sceneversjon kan hentes frem. Utvid deretter til de fem småfolkene etter teknisk trinn 4.

### 6. Gjør arbeidsflyten enkel å bruke

Gjenta de fire bestillingstypene øverst med nye situasjoner. Assistenten velger kilder, bygger prompt og klargjør kontroll. Lars beskriver, kjører eventuelle manuelle Midjourney-jobber og godkjenner retning og varige karakterendringer. Ved manglende verktøytilgang oppgis det nøyaktig hvilket manuelt steg som gjenstår.

Lagre godkjente kildeversjoner, utstyrsvalg, resultat, avvik, pris og antall forsøk. Marker ukjent der data mangler. Beslutning om aktivering tas separat. Inntil da beholdes [aktiv stilmal](../prompts/master-style.md), personreferanser og installert ferdighet. Nye offentlige bilder krever avklart publisering.

## Teknisk spor

Bruk dette ved faktiske lokale rettelser. Utviklingen kan vente til behovet oppstår. Trinnene nedenfor er egne tekniske tester.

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

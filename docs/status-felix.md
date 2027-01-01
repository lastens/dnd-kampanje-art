# Felix · kontroll av første produksjonsløp

1. januar 2027 · V184 publisert privat kl. 16:48 norsk tid · [Arbeidsplan](arbeidsplan.md) · [Logg](arbeidslogg.md)

## Gjeldende prioritet: V184 og kontrollert rasetest

Eier vil ha et verktøy for en hvilken som helst halfling eller gnom, ikke bare Felix. Minst tre av fire treff per komplett MJ-jobb er akseptansekravet. V180 rapporterer separat rase, stil, karakter og utsnitt; egne vurderingskriterier for portrett, helfigur og kombinert ark; eierpoeng over KI og per-jobb-treff. 51 automatiserte tester og 18 kombinasjoner rapportert bestått. Native publisering bekreftet; faktisk MJ-treff og visuell nettleserflyt fortsatt ubekreftet. ImageRAG ble gjennomgått via offentlig veiledning og eksisterende prosjektkode, ikke eierens private prosjekt, etter avtale.

V181 rapporterer gjennomgang av **164 eksisterende bilder (64 arkiv + 100 fra 17 senere runder)**, fem dokumenterte tekster fra importen og tekster for de 17 rundene. Rasetags i begge verktøy er oppdatert; faktisk jobbmatch for alle arkivbilder er ikke bekreftet. [Evidensrevisjon og akseptanse](raseatlas-evidens.md). Oppdater faste regler i begge verktøy på grunnlag av verifiserte kilder, uten flere opplastingsoppgaver for eier. V182: eier bestilte kontrollert A/B med halflingranger og gnomedruide i skogen; kort originalprompt mot samme med 42 tags, alle andre felter holdt likt. Baseline 1272 ferdig; A led på synlige rasetrekk, ingen arm oppfylte 3/4. V184: bare Thinking lagt til begge prompter etter eiers bestilling, resten bevart; nye resultater ikke bekreftet. Se evidensplanen for separate rase- og felles treffkrav. Ingen automatisert ny produksjon.

## Historikk: arbeidsflyten i verkstedet

Eier avviste videre bilde- og antrekksarbeid som neste steg. Oppgaven er å få en intuitiv, forutsigbar nettside med faste rasetags uavhengig av tegnestil. Produksjonsprøver, kroppsanker og nye betalte vurderinger settes på vent; bevar godkjent ansiktsanker, V4-standard og tidligere runder. Ikke tolk høye poeng som godkjenning.

**Akseptanse uten ny bildekjøring:** samme halfling/Felix, skift stil A → B → av, lagre og åpne igjen; sammenlign faktisk kopiert prompt og kildedata. Positive og negative rasetags, kroppsmål og individuell referanse skal være identiske; kun stilfeltene skal endres. Raseatlas definerer rasen, karakterkortet individet, Stilverkstedet utseendet; Karakterbyggeren setter sammen disse. Vurdering holdes separat. Dersom dataflyten allerede består, lokaliser problemet i presentasjon og navigasjon; ikke påstå en datalagringsfeil uten reproduksjon. Prioriter én tydelig hovedhandling, tagger i eksisterende sidepanel og sporbar originalprompt.

## V177–178: gjennomførte vurderinger og begrensninger

- V177: rapportert blindvurdering av 12 bilder med begge V4-silhuettene som visuelle referanser. V178: fire utvalgte kroppseksempler fra helfigur 2 (2/11 positive, 5/6 negative), åtte øvrige bilder blindvurdert uten eierens poeng. Begge vurderinger ble eksplisitt bestilt; ingen stående godkjenning for nye kjøringer.
- Avvik i absolutte poeng sank 1,875 → 1,50 (20 %). En etterkontroll av de publiserte poengene viser imidlertid kun 5 → 6 korrekt rangerte par av 22 med ulike eierpoeng, fire uendrede likestillinger og 13 → 12 omvendte par. Dette er ikke robust kandidatvalg eller uavhengig validering.
- Runde 3 (1264) gjennomført med 12 bilder. Kopieringsfunksjon med portrettlenke rapportert testet; faktisk MJ-vedleggsmodus ikke verifisert. Eier ga kropp 3 og 6 9/10, KI gav kropp 4 8/10 mot eiers 2/10. Runde 2 og 3 har begge to niere og fire bilder minst 7/10, antall lave (≤4) økte fra 3 til 6. Ikke konkluder med generell forbedring.
- Bilde 6 i runde 3 er ikke det samme som negativt eksempel 6 i runde 2. Ingen nytt kroppsanker, antrekk eller helark er godkjent. Redigert portrett 11 fra portrettrunde 6 er fortsatt godkjent.
- Det tekniske arbeidsløpet er nå viktigere enn flere genereringer og graderinger. Ingen ny release eller betalt API-kjøring i dokumentasjonsøkten.

## Hva sviktet?

Raseatlaset hadde eksempler og karakteren hadde et godkjent ansikt. Det var likevel mulig å stå med to forskjellige Felix-prompter og mangle oversikt over hva som faktisk ble kopiert. Vi hadde testet delene hver for seg. Vi manglet en sammenhengende kontroll fra godkjent eksempel til lagret og kopiert produksjonsprompt.

## Funn før endring

| Kontroll | Resultat |
|---|---|
| Raseprøvene | Bard, farger, kinnskjegg og overgang til rogue ble prøvd trinnvis. Antrekk og kameravinkel ble fulgt opp på karakteren. |
| Portrettrunde 5 og 6 | KI-snitt for anatomi var 5,10 og 5,07. Det gir ikke grunnlag for å kalle kamerabytte en generell forbedring. Redigert bilde 11 ble valgt av Lars. |
| Portrett + helfigur 1 | Lagret kobling til ansiktsankeret, 86 cm og fire kroppstrekk. Ingen resultatbilder ved kontrollen. |
| Avvik | Generell ansiktsbeskrivelse, ingen ordrette treff på de fire aktive ansiktstaggene og ingen negativ parameter. Teksttreff sier ikke alene om anatomien er riktig. |
| Forvekslingsfare | En annen Felix-runde har en eldre portrettprompt på 91 cm. Behold den som historikk. |
| Atlas | Fungerende prompter var vanskelige å finne og adskilt fra bildene. |

## Historikk og beslutning etter første helfigurprøve

- Portrett + helfigur 1 (1210): 12 bilder vurdert etter eksplisitt gjenopptak av avbrutt jobb. Vurderingen tok 15:08 med avbrudd og venting. KI foretrakk bilde 10 samlet og 12 for uttrykk. Eier ga bilde 12 **2/10 på proporsjoner og avviste kroppen**; ikke bruk den som kroppsforslag eller anbefal videre ansiktsedit på dette arket. Godkjent ansiktsanker er fremdeles redigert 11 fra portrettrunde 6, ikke bilde 11 i helfigurrunden.
- V167–170: normalstore ører med diskret spiss, negative rasetags, synlig stiltaggrunnlag i sidepanel og lokal edit-funksjon for enkeltbilder. Kinnskjeggvalg aktiverer tilhørende beskrivelse av myk hake og negative valg mot stubb og kraftig kjeve. Rapportert 19 beståtte programtester; visuell effekt og faktisk responstid ikke verifisert. Ikke bruk generelt skjeggforbud på rasen. [Midjourneys --no-dokumentasjon](https://docs.midjourney.com/hc/en-us/articles/32173351982093-No) beskriver at modereringen tolker negative ord separat; sammensatte negative termer er ikke garanti for lokal bildeeffekt.
- **Portrett + helfigur 2:** rapportert lagret i V170. Godkjent ansiktsanker, 86 cm, fem hodehøyder, enkel linskjorte, smale bukser og støvler. Samme stil og moodboard. Tre kjøringer med 12 bilder er nå gjennomført (1228). Eier korrigerte manglende referanse i kopiert prompt manuelt for denne runden; automatisk referanseoverføring er fortsatt ikke verifisert. Første runde bevart. Ingen ny stiltest.

## V171–175: kroppsgrunnlag og kalibrering

- V173: runde 2 ferdig med alle 12 bilder etter eksplisitt godkjent fortsettelse fra gruppe 2; gruppe 1 bevart. Eierens rangering er separat fra KI-poengene.
- V175: ny eksplisitt bestilt, blind kroppsvurdering av samme 12 bilder med særskilte kriterier for kropp, rasetrekk, karaktertrekk, antrekk, stil og bestilling. Begge rapportene er bevart. Separasjonen er en forbedring av målemetoden, men ikke av rangeringstreff: KI ga eierens 7–10-gruppe 4,0 i snitt, mot 5,75 for 0–5-gruppen. Ikke slå sammen de to måleskalaene.
- Eier ga helfigurene i ark 2 og 11 begge 9/10, mot 3/10 for ark 5. Disse er positive og negative kroppseksempler, ikke godkjent helark eller nytt ansiktsanker. Godkjent ansikt er redigert 11 fra portrettrunde 6. Forslag om lengre bein holdt tilbake. Behold 86 cm, fem hodehøyder og korte bein.
- Rasegrunnlag: [PHB 3.5-referanseoversikt](../atlas/phb-35.md). Bokas kropps- og hodestudier gir generell rasereferanse; 86 cm og fem hodehøyder er prosjektets karakter-/proporsjonsvalg, ikke en påstått PHB-regel. KI bruker tekstlig grunnlag; bokillustrasjonene er ikke lagt inn i vurderingskonteksten.
- Bruk de eksisterende eierpoengene for å velge en brukbar kropp nå. Ikke krev at KI-scoren blir enig før eier kan godkjenne. Hvis eier senere bestiller kontroll av graderingen, hold et lite separat sammenligningssett utenfor læringseksemplene og skjul eierpoengene for gradereren. Ingen ny betalt vurdering bestilt i dette dokumentasjonsarbeidet.

## V176: godkjent kampanjeanatomi V4

Eier har godkjent V4 som rasestandard for halflinger. Den bygger på sammenligning av anatomistudier og eierens egen stiliserte målreferanse, ikke en påstått målregel fra PHB 3.5. Lockwood beholdes som kilde til generell anatomi. Hode og kropp er separate målark; bakre skalledybde er et stiplet anslag.

| Mål | Gjeldende Legacy-mål |
|---|---|
| Høyde i hodehøyder | Ca. 5,1, uten hår |
| Skritt til gulv | Ca. 40 % av total høyde |
| Ørehøyde | Ca. 31 % av hodehøyden |
| Form | Lett og slank ramme, smale skrånende skuldre, synlig slank hals og midje, korte slanke ben |
| Hode | Myk avsmalnende kjeve, liten avrundet hake, normalstore ører med kort skråstilt spiss og avrundet flipp |

Felix er fortsatt 86 cm. Kinnskjegg og glatt hake er individuelle trekk, ikke et universelt raseforbud. Nye prompter og vurderingsgrunnlag får V4-tekst; eldre runder har forhåndsvisning uten overskriving. V176 inkluderer silhuetter i Raseatlas, men **V176 sendte ennå ikke tegningene til KI-vurderingen (V177 rapporterte rettet bildegrunnlag)**. Målene er omtrentlige designmål, ikke sikre målinger fra perspektivbilder. Ved skjult skritt, krone eller såler: ikke påstå presise forhold.

**Tidligere V176-akseptanse (historikk):** kontrollér faktisk evalueringspayload uten betalt API-kall. Kroppssilhuetten skal støtte kroppspoeng, skalle-/øresilhuetten rasetrekk og individuelt godkjent portrett karakterlikhet. Hold eierens poeng adskilt fra selvstendig vurdering; 6,7 % er bidraget fra ett vurdert eierkriterium i en bestemt samlet score, ikke påvirkningsgrad innen kroppskriteriet. Ark 2/11 versus 5 er allerede merkede eksempler og kan kun fungere som røykprøve, ikke blind test. Bruk et separat lite sammenligningssett uten eksempel- eller svarlekkasje hvis ny graderingskontroll bestilles.

Målrettede V4-tester og simulert vurdering av 12 bilder rapportert bestått; fem eldre tester feiler som før. Visuell nettlesertest og reell MJ-bildeeffekt gjenstår. Ingen ny KI-kjøring eller ny release i dokumentasjonsøkten.

## Slik kontrolleres leveransen

1. Åpne Raseatlaset og velg rase. Under «Bilder og prompter som virker» skal et bilde kunne kobles til originalprompt, kilde og notat. Et eksempel blir ikke automatisk en raseregel.
2. Åpne Karakterbyggeren og velg Felix Blackwood, Portrett + helfigur 2. Kontroller karakterkortet og at redigert 11 er ansiktsanker. Ingen tallfestet alder skal gjettes.
3. Åpne Rasetags og forhåndsvis anbefalingen. Kontroller voksen halfling, 86 cm, ca. 5,1 hodehøyder uten hår, skritt til gulv ca. 40 %, smale skrånende skuldre, korte ben, mørkebrunt hår, blågrå øyne, skjevt smil, tydelig kinnskjegg, glatt hake og normalstore ører med liten spiss.
4. Kontroller enkel linskjorte, smale bukser, ankelstøvler og tomme hender. Godkjenn kroppsbygningen før rustning, kappe og øvrig feltantrekk tilbakeføres.
5. Kontroller portrett til venstre og helfigur til høyre, 3:2, gjeldende profil og V9. Én samlet `--no` skal dekke valgte utelukkelser uten å fjerne kinnskjegget. Ingen ekstra stilreferanse.
6. Bruk først godkjent forhåndsvisning i aktiv prompt. Lagre, last på nytt og sammenlign kopiert tekst ordrett, inkludert 86 cm. Bekreft at redigert 11 faktisk er vedlagt i Midjourney V9 som **Edit with prompt**, ikke som inspirasjon eller V7 Omni Reference. Kontroller eksplisitt 3:2 i bildeinnstillingene eller `--ar 3:2` før innsending: Edit Model bruker ellers formatet fra første vedlagte bilde. En intern kobling er ikke bevis på at bildet er vedlagt der, og MJ-forhåndsvisning kan være deaktivert ved vedlegg. [Midjourneys dokumentasjon om Edit Model](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model).

## Visuell akseptanse

Vurder høyre helfigur først: rundt 5,1 hodehøyder uten hår og 40 % skritt til gulv, smale skrånende skuldre og brystkasse, slank torso, tynne armer/håndledd, korte slanke bein og proporsjonale hender/føtter. Kroppssilhuetten må aksepteres av Lars; mimikk, klær og kunstpoeng kan ikke kompensere for feil kropp. Hvis silhuetten bommer, stopp og sammenlign faktisk innsendt prompt med et fungerende arkivbilde og dets originale prompt. Ikke foreslå små ansiktsendringer på en avvist kropp. Bruk lokal edit bare for avgrensede feil på brukbar kandidat.

## Testgrense

Automatiske kontroller omfatter blant annet karakterkort, ansiktsreferanser, halflinggrunnlag, rasetagvalg og promptbygging. Produksjonsbygget gikk gjennom. Den lagrede prompten ble brukt som kontrollgrunnlag. Endelig mobiltest, lagring og gjenåpning i brukerens økt, overføring til Midjourney og visuell godkjenning gjenstår. V177–178-vurderingene og runde 3 er ferdige; faktisk automatisk referanseoverføring til MJ og den stil-uavhengige arbeidsflyten må kontrolleres. Ingen ny kjøring bestilt i denne dokumentasjonsøkten. Privat kildekode, bilder og fullstendige produksjonsprompter holdes utenfor dette arkivet.

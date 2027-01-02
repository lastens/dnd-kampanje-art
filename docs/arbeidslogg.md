# Arbeidslogg for kampanjeillustrasjoner

[Arbeidsplan](arbeidsplan.md) · [Prosjektinstrukser](../AGENTS.md) · [Aktiv stilmal](../prompts/master-style.md)

Sett nyeste post øverst. Bruk dato i norsk tid og løpenummer. Skill gjennomført kontroll fra planlagte tester. Loggen er offentlig.

## 2027-01-02 · 175 · Enkel motivprompt og Draft (v192)

**Status:** V192 publisert privat kl. 11:17 norsk tid. [Leveranse og kontroll](status-v192.md).

- Karakterkortets individuelle motivtekst, ikke automatisk klasse, ekstra rasetags eller lange negative lister. Med stilreferanse: høyst ett kort mediumord; detaljert oppskrift valgfri.
- Draft gir 24 plasser i én jobb; eksakte kildefelter, godkjenning og vurdering av maks fire valgte kandidater bevart. Eldre Repeat og helfigur uendret.
- Isolerte regresjoner og bygg bestått. Reell MJ-identitet og stiltreff gjenstår. Ingen nye godkjenninger, brukerdataendringer eller betalte kjøringer.

## 2027-01-02 · 174 · Synkronisert karakterprompt og portrettutsnitt (v191)

**Status:** V191 publisert privat kl. 10:14 norsk tid. [Leveranse og kontroll](status-v191.md).

- «+ Ny karakter». Endret karakterkort oppdaterer nye prompter for begge utsnitt; hent fra kortet med egen knapp. Originale lagrede runder bevares.
- Norsk menyvalg for kort, sammenpresset ansikt. Hånd-/fingeranatomi med i helfigur, utelatt fra portrett.
- Bygg og regresjonstester bestått; visuell akseptanse gjenstår. Ingen ny KI/MJ-kjøring eller endring av brukerdata.

## 2027-01-02 · 173 · Karakterbygger med nedtrekksvalg (v190)

**Status:** V190 publisert privat kl. 10:02 norsk tid. [Leveranse og kontroll](status-v190.md).

- Norske valg for yrke, ansikt/hår, kropp og antrekk. Fritekst ligger under valgfrie tillegg. Fast engelsk ordlyd for menyvalg sparer API-kall.
- Eldre beskrivelser bevares; eier kan bytte til menyvalg per gruppe og tilbake. Ingen endring i lagrede data eller stiloppskrift.
- Bygg og regresjoner bestått. Lokal preview stoppet ved eksisterende headerproblem, visuell akseptanse gjenstår.

## 2027-01-02 · 172 · Oversettelse med tomme karakterfelt (v189)

**Status:** V189 publisert privat kl. 09:40 norsk tid. [Leveranse og kontroll](status-v189.md).

- Send bare utfylte profilfelt til oversetteren; behold tomme felt og alle individuelle beskrivelser. Ingen ekstra modellkall eller endringer i lagret data.
- Testet blandet språk, tomme hårfelt, begge språkretninger og avvisning av manglende utfylte felt. Build og regresjoner bestått; reell API-oversettelse gjenstår.

## 2027-01-01 · 171 · Eksakt Edit-kilde og stilmodell (v188)

**Status:** V188 publisert privat kl. 23:30 norsk tid. [Leveranse og kontroll](status-v188.md).

- Redigert resultat, faktisk Edit-prompt og URL lagres ved eksakt originalbilde; originalens bytes og kildeprompt bevares også hvis kandidatplassen erstattes.
- Nye stilvurderinger bruker GPT-6.3 Astra; påbegynte eldre API-vurderinger beholder sin frosne modell. Offisiell anbefaling for design, men ikke validert mot kampanjens eierpoeng. Kun favorittene vurderes. Ingen ny betalt vurdering startet.
- Bygg, eksakt bildelinje, modellruting, beregnet kostnad og regresjonstester bestått isolert. Reell API- og mobilakseptanse gjenstår.

## 2027-01-01 · 170 · Kildefelter per karakterkandidat (v187)

**Status:** V187 publisert privat kl. 23:22 norsk tid. [Leveranse og kontroll](status-v187.md).

- Originalprompt og URL under hver opplastet karakterkandidat. Faktisk prompt kan bekreftes og følger KI-vurderingen. URL og prompt følger godkjent portrett til senere Edit. Frosne rapporter uendret.
- Testet per-bilde kilde, avvisning av ugyldig URL, uendret kjøring, bevaring av frosset rapport, godkjent direkte MJ-referanse og reset ved erstatning av Repeat-bilder. Bygg og regresjoner bestått. Ingen reell KI/MJ-kjøring.

## 2027-01-01 · 169 · Repeat og portrettfavoritter (v186)

**Status:** V186 publisert privat kl. 23:18 norsk tid. [Leveranse og kontroll](status-v186.md).

- Én, to eller tre kjøringer med valgfri Thinking. Repeat eksplisitt Fast. Last opp ønskede kandidater og velg 1–4 favoritter; KI sammenligner disse med tilgjengelige stilreferanser. Eier velger identitetsanker etter vurdering.
- Bygg og isolerte tester bestått, inkludert at kun valgte bilder sendes videre. Historikk bevart. Ingen reell MJ- eller betalt KI-kjøring startet.

## 2027-01-01 · 168 · Stil først og karakterproduksjon (v185)

**Status:** V185 publisert privat kl. 23:11 norsk tid. [Leveranse og kontroll](status-v185.md).

- Eier satte videre raseatlas-testing på pause. Ti korte PHB-grunntags, karakterkort og valgt stil er ny standard for produksjon. Detaljert atlas og V184 Thinking A/B er bevart.
- Portrett → godkjent portrett + helfigur → målrettede animasjoner for profiler, uttrykk og actionposer. Ingen ny generering eller betalt KI-vurdering startet.
- Bygg, nye prompttester og regresjonstester for atlas, karakterer, videouttrekk og godkjente bilder bestått. Lokal forhåndsvisning stoppet ved skylagringsoppslaget; faktisk MJ-resultat og publisert mobilflyt gjenstår.

## 2027-01-01 · 167 · Skogstest og Thinking (v183–184)

**Status:** V184 publisert privat kl. 16:48 norsk tid. [Evidensrapport](raseatlas-evidens.md).

- Baseline 1272 ferdig: A rasetrekk 5,0/anatomi 3,25; B rasetrekk 3,25/anatomi uavklart. Ingen 3/4; utsnitt hindrer pålitelig høyde- og kroppskontroll.
- Eier ba om kun Thinking på begge identiske prompter. V183 rapporterte bryter; V184 klargjort par. Samme V9/Legacy/3:2/seed; originalene bevart. Ingen nye resultatbilder verifisert.
- Sammenlign off/on per prompt og A/B med Thinking fast; ikke endre framing samtidig. Ingen ny kjøring eller regelendring i dokumentasjonsøkten.

## 2027-01-01 · 166 · Arkivrevisjon og kontrollert skogstest (v181–182)

**Status:** V182 publisert privat kl. 16:32 norsk tid. [Evidensrapport](raseatlas-evidens.md).

- V181 rapporterte 164 bilder gjennomgått, fem dokumenterte tekster fra originalimporten og tekst for 17 senere runder. Raseatlas og Karakterbyggeren oppdatert; ikke full verifisering av alle opprinnelige jobber. 53 tekniske tester rapportert bestått; faktisk 3/4 uavklart.
- V182: eierbestilt A/B med halflingranger og gnomedruide, kort originalprompt mot 42 aktive tags, øvrige innstillinger identiske. Lagret oppsett rapportert; ingen Resultatbilder bekreftet.
- Vurder hver rase og begge i samme bilde separat per arm. Tidligere skjermbilde er ikke A/B-resultat. Ingen nye kjøringer eller godkjenninger gjort i dokumentasjonsøkten.

## 2027-01-01 · 165 · Generell rasestandard og evidensrevisjon (v179–180)

**Status:** V180 publisert privat kl. 15:25 norsk tid. [Evidensplan](raseatlas-evidens.md).

- Arbeidschatten rapporterte studie av offentlig Glibatree-veiledning og prosjektkode, ikke privat ImageRAG-prosjekt. Rasetags skilt fra stil, individuelle trekk og tre utsnittsvalg.
- Mål: 3/4 per komplett jobb, minst 8/10 på relevante anatomikriterier; eierpoeng foran KI. 51 automatiserte tester, 18 kombinasjoner rapportert; faktisk treff i MJ fortsatt uverifisert.
- Eier bestilte gjennomgang av alle 64 arkivbilder og senere prøver med faktiske originalprompter. Dokumentér jobb/variant og usikkerhet; ikke tilskriv generelle tags individuell karakter eller stil. Ingen nye bildegenereringer i bestillingen.
- Revisjonen pågår i eksisterende teknisk økt; ikke godkjent resultat ennå.

## 2027-01-01 · 164 · Arbeidsflyt før nye bilder (v177–178)

**Status:** V178 publisert privat kl. 14:08 norsk tid. [Gjeldende arbeidsplan](arbeidsplan.md) og [kontrollrapport](status-felix.md).

- V177 rapporterte V4-bildereferanser i vurdering; V178 åtte-bilders blindtest med fire merkede eksempler. Absolutt poengavvik redusert, men riktig parvis rangering kun 5 → 6 av 22.
- Helfigurrunde 3 (1264) fullført, 12 bilder. Eier foretrekker kropp 3 og 6, men bred forbedring ikke påvist. Ingen ny kroppsreferanse godkjent.
- **Eiers siste korrigering:** prioriter intuitiv nettside og fast raseatlas uavhengig av stil. Ikke flere bilde-/antrekksprøver som svar på dette.
- Første arbeidsflytkontroll uten kostnad: samme rase/karakter, skift stil, slå av stil, lagre og kopier. Rase- og karakterdata skal bestå. Skill faktisk datafeil fra utydelig presentasjon. Ingen ny release eller betalt vurdering i dokumentasjonsøkten.

## 2027-01-01 · 163 · Godkjent halflingsilhuett V4 (v176)

**Status:** V176 publisert privat kl. 13:30 norsk tid. [Gjeldende kontrollrapport](status-felix.md).

- Eier godkjente V4 som kampanjens rasestandard: ca. 5,1 hodehøyder uten hår, skritt til gulv 40 %, ørehøyde 31 % av hodehøyden. Slank ramme, korte bein, myk kjeve. Prosjektmål, ikke PHB-mål. Bakhodets dybde anslått.
- Nye tags og tekstbasert vurderingsgrunnlag, silhuetter i Raseatlas, forhåndsvisning for tidligere runder uten overskriving. Felix beholder 86 cm og individuelt godkjent ansikt.
- Målrettede tester og simulert vurdering rapportert bestått; fem eldre feil gjenstår. Visuell nettleserkontroll uferdig. V176 gir KI tekst, ikke faktiske silhuettbilder.
- Før eventuell ny bestilt vurdering: verifiser separat kropps-/skallegrunnlag i faktisk payload uten API-kostnad. Merkede eksempler er ikke blind test. Ikke utled presise mål fra skjulte landemerker eller perspektivbilder.

## 2027-01-01 · 162 · Anatomikriterier og eierens valg (v171–175)

**Status:** V175 publisert privat kl. 12:31 norsk tid. [Felix kontrollrapport](status-felix.md).

- Runde 2 (1228) ferdig etter eksplisitt fortsettelse med første gruppe bevart. Referansen ble rettet manuelt av eier. Automatisk MJ-overføring er ikke akseptert.
- Ny blind vurdering av alle tolv med separat kroppsskala, rasetrekk, karaktertrekk og antrekk. Rapporter bevart. KI rangerte høyt og lavt vurderte kropper motsatt av eier; ikke bland resultatskalaene.
- Eier foretrakk kropp 2 og 11 (9/10), ark 5 som moteksempel. Behold redigert portrett 11 fra portrettrunde 6. Langbeint forslag holdt tilbake; PHB 3.5-grunnlaget gir generell rasereferanse, ikke individuelle mål.
- Neste: velg brukbar kropp etter eiers vurdering; ikke vent på KI-enighet. Ingen ny kjøring eller endring av stil i dokumentasjonsøkten.

## 2027-01-01 · 161 · Kropp før feltantrekk (v167–170)

**Status:** V170 publisert privat kl. 11:39 norsk tid. [Gjeldende kontrollrapport](status-felix.md) og [arbeidsplan](arbeidsplan.md).

- Første helfigurprøve 1210 fullført etter eksplisitt gjeninnsending. Eier avviste kropp i KI-anbefalt bilde 12 (2/10 proporsjoner). Ikke godkjent.
- Normalstore ører med diskret spiss, målrettede negative valg, paring av kinnskjegg og glatt hake, tagger i sidepanel og lokal edit på ett bilde. Programtester rapportert bestått; ikke visuelt godkjent.
- Portrett + helfigur 2 rapportert lagret: ansiktsanker redigert 11, 86 cm, fem hodehøyder, enkel bekledning; tidligere runde bevart. Ingen MJ-resultat bekreftet.
- Prioriter brukbar kroppssilhuett før rustning eller ansiktsendringer. Ved bom, bruk faktiske fungerende arkivbilder og eksakte originalprompter. Ingen ny release eller vurdering i dokumentasjonsøkten.

## 2027-01-01 · 160 · Innsending av karaktervurdering · v166

- Feil meldt av Lars. Karakterkortets redigeringshistorikk brukte en udefinert variabel i PurposeStudio før køkallet. Tolv bilder var lagret, men ingen ny jobb var registrert.
- Rettet oppslag av aktiv karakter. Vis fremdrift ved klargjøring, innsending og køsvar, samt feil over knappen.
- Reprodusert med produksjonskort aktivert i site-purpose-review. Samme test består etter retting og to raske trykk gir én bestilling i simulert kø. Produksjonsbygg og privat publisering bekreftet.
- Ingen betalt test eller ny godkjenning. Tidsbruk ikke målt. Neste kontroll er faktisk innsending fra oppdatert klient og bekreftet køstatus.

## 2027-01-01 · 159 · Felix fra ansiktsanker til produksjon · v158–165

**Status** — v165 publisert privat. [Kontrollrapport](status-felix.md). Første helfigur er fortsatt åpen.

- Mål og kilder — kontroll av Felix mot lagret karakter, godkjent redigert portrett 11, runde 5 og 6, aktivt atlas og begge tilknyttede produksjonsprompter.
- Avvik — eldre 91 cm-portrett ved siden av riktig 86 cm-runde, svak sporbarhet for ansiktstrekk, manglende negative valg og bortgjemte eksempler. Nettleserkontroll fikk tidsavbrudd.
- Endret — karakterkort, valg av positive og negative rasetags, forhåndsvisning før bruk og samlet kort for bilde og fungerende prompt. Lagret produksjonsprompt er ikke overskrevet.
- Kontroll — automatiske tester av kort, rasegrunnlag, ansiktsanker og promptvalg, kontroll mot lagret tekst, produksjonsbygg og publiseringsstatus. Fremdeles ingen godkjent ende-til-ende-test.
- Beslutning — Lars har valgt redigert 11. Ingen ny stil, helfigur eller automatisk regelendring godkjent. Ingen ny betalt bildekjøring eller KI-vurdering. Tidsbruk ikke målt.
- Neste oppgave — utvikler tester innliming, lagring, gjenåpning og kopiering på mobil og PC før videre produksjon.

## 2027-01-01 · 158 · Kontrollserie og overgang til karakterbygger (V153–157)

**Status:** V157 publisert i eksisterende privat Site. [Gjeldende status og akseptanse](status-v157.md).

- Runde 1–4 fullført etter eksplisitte KI-bestillinger. Den tidligere avbrutte 1164 er ferdig. Visuell vurdering og lagret KI-score avviker; ikke bland tallene.
- Eier flyttet antrekksprøve 5 til Felix i Karakterbyggeren. Raseatlas skal levere utprøvde anatomitags, ikke eie karakterprøvene.
- V157 korrigerte rapportert feilvalg av gammel prompt. Første feilkjøring holdes utenfor. Kontrollér kopiert og faktisk innsendt tekst mot runde 4; kun antrekk skal avvike. 91 cm er kontrollbaselinens høyde, 86 cm er Felix' ordinære høyde.
- Kun dokumentasjon oppdatert her; ingen kode, private bilder eller godkjenninger endret.

## 2027-01-01 · 157 · Fra stilprøver til karakterproduksjon (V131–152)

**Status:** V152 publisert i eksisterende privat Site. [Gjeldende status og akseptanse](status-v152.md).

- Prøvegalleri, moodboard-avhuking, eget rasegalleri med referanser/prøver/arkiv og import av chatserier. KI-forslag til anatomi godkjennes separat.
- Runde 34 er avsluttet: P2 er foretrukket karakteroppskrift, B6/B7 samspillsreferanser; felles stil uendret. Felix først: godkjenn ansikt før helfigur, feltantrekk og utstyr. V150 rettet ordrett atlasarv for Felix, universell akseptanse gjenstår. Bardkontroll 1164 ble avbrutt uten lagret resultat. Fysisk iPhone og skylagring for V151 må kontrolleres.
- Halflingens fungerende originalprompter er låst. Felix-portrett 3 bilde 3 fikk 4/10 på anatomi av eier; ikke godkjent referanse.
- V146 lagringsbekreftelse; V148 karakterlæring gjennom lagrede eiergodkjente trekk, ikke omtrening av modellen.
- Ingen automatisk API-omkjøring. Kun dokumentasjon oppdatert her, ingen brukerbilder eller kode endret.

## 2026-12-31 · 156 · Læring og flerfigurtest (v119–130)

**Status:** v130 publisert på eksisterende privat Site. [Gjeldende status og akseptanse](status-v130.md).

- V119–122: enklere A/B-vurdering og hele moodboardet som standard, motivtype 60 % og felles stil 40 %. Runde 27 og 28 vurdert på nytt; behold dagens oppskrift foreløpig.
- V123–124: læring på tvers av sammenlignbare runder og kontrollprøve direkte fra læringsforslag. Historikklæring, ingen omtrening eller automatisk endring.
- V125–128: direkte stilreferanser av i nye prøver etter eierens valg; fjern feilimportert bilde, håndter duplikater, tydeliggjør promptdifferanse, poeng og anbefalt moodboardutvalg. Runde 32 hadde ulikt unikt antall; ikke regn forskjellen som sikker effekt.
- V129–130: runde 34 med to figurer og miljø, visuell «Samme illustratør?» separat fra stilscore. Hele P-kortet tar imot slipp; raske slipp i kø. KI-feltet er simulert testet; runde 34 resultater gjenstår. Bruker fikk slipp til å fungere ved riktig zoom; eksakt årsak uavklart.
- Neste: vurder runde 34 før eventuelt moodboardbytte og gå over til én ferdig karakter om gangen, Ashendir først. Verifiser faktisk MJ-jobbdata og referanseversjon. Native publisering av V130 bekreftet; ingen ny publisering eller dataendring i dokumentasjonsøkten.

## 2026-12-31 · 155 · Moodboard, sikkerhetskopi og kontrollert stiltest (v110–118)

**Status:** v118 publisert på eksisterende privat Site. [Gjeldende status og akseptanse](status-v118.md).

- V110–113: dra/slipp, innliming og URL-ref; direkte lenke kan avvises med 403. Zoomvisning / faktiske bildefiler er prøvd av eier. Bare entydig URL brukes automatisk.
- V114–115: prøver i rundehistorikk, eget synlig moodboardbibliotek, samlet analyse av bilder og originalprompter. 25 bilder bekreftet; oppskriften er ikke endret.
- V116–117: automatisk originalpromptlagring, lokal full sikkerhetskopi eller valgfri synkronisert Google Disk-mappe; selektiv import av manglende prompter uten overskriving. Eier hentet 22/25 originalprompter og analysen ble lagret.
- V118: kontrollert A/B-test med to stiltekster, samme øvrige oppsett; åtte bilder vurdert, men faktisk MJ-prompt er ubekreftet. Før ny prøve, bekreft eksisterende jobbdata; mindre indre strek er separat hypotese.
- Native deploystatus og kilde kontrollert, seks målrettede testfiler kjørt uten feil. Reell mappeeksport og alle plattformvarianter er ikke ferdig akseptert. Ingen private data publisert.

## 2026-12-31 · 154 · Forenklet vurderingsflyt (v105–109)

**Status:** v109 publisert på eksisterende privat Site. [Gjeldende status og akseptanse](status-v109.md).

- V106–107: synlig progresjon, gjenoppta fra lagret gruppe, uavhengig første bildeanalyse, bekreftet faktisk prompt, tydelig lukke-/lagringsstatus. En reell avbrutt vurdering av 16 bilder er ferdigstilt og vist for eier.
- V108–109: ett kommentarfelt per opplastet kjøring med tema og antall berørte bilder; KI vurderer fortsatt hvert bilde. Anatomiinnspill til atlas, teknisk stil til KI, endelige valg hos eier. Forenklet sammenligning og én «Neste steg»-knapp.
- Native publisering av v105–109 kontrollert; nye analysetrinn simulert, 38 tester rapportert bestått. Kommentarfelt og lagrede kommentarer kontrollert i produksjon. Automatisk læring på tvers av runder er ikke dokumentert ferdig.
- Neste: én fokusert akseptanse av kommentarflyt, deretter stilblindprøve og én scene med to godkjente identiteter. Tidligere åpne tester beholdes.

## 2026-12-30 · 153 · Stilbibliotek og sikker flersletting (v104)

**Status:** v104 publisert på eksisterende privat Site. [Dokumentasjon og akseptanse](status-v104.md).

- Mine stiler viser bibliotek og prøver per stil. Gammel stil kan slettes med bibliotek og prøver etter bekreftelse; aktiv godkjent stil er beskyttet.
- Hvert stilbibliotek har avhuking, velg alle treff, skjul, papirkurv, gjenoppretting og permanent fjerning fra bibliotek. Referansevelger åpner aktuell stil, med eksplisitt valg av andre stiler. Ubrukte originaler fjernes fra gjeldende bildelager; originaler brukt av aktive/godkjente stiler, historikk og andre moduler beholdes. Ingen fysisk massesletting av eldre serverkopier.
- Syntetiske tester, worker-test, bygg og kontroll av pakket statisk HTML bestod. Ingen reelle bilder slettet under utvikling; ekte teststil og fysisk telefon gjenstår.

## 2026-12-30 · 152 · Retter oppstart etter headerendring (v103)

**Status:** v103 publisert på eksisterende privat Site. [Dokumentasjon og akseptanse](status-v103.md).

- Feil i v102 bekreftet i faktisk publisert HTML: statisk leveranse manglet den nye headerkomponenten, selv om workerens HTML hadde den. Nettleser kunne stoppe før åpning av bildelager.
- Headeren monteres også i statisk leveranse ved bygg. Oppstart kontrollerer komponenten og melder synkrone feil før stille venting; ingen sletting, migrering eller endring i gjenopprettingslogikken.
- Regresjonstester, worker, bygg og pakket innhold kontrollert. Live-HTML har én header, sju menypunkter og ingen plassholder. Full nettleserinnlasting begrenset av eksisterende fanelås; fysisk iPhone gjenstår.

## 2026-12-30 · 151 · Felles responsiv header (v102)

**Status:** v102 publisert på eksisterende privat Site. [Dokumentasjon og akseptanse](status-v102.md).

- En felles headerkomponent med navigasjon og CSS for alle arbeidsområder; menuen ruller horisontalt på mobil uten overlapp. Lagringsvarslet tilpasses skjermbredden. Ingen endring i synkronisering eller gjenoppretting.
- Isolert Chromium kontrollert ved 320, 390, 600 og 1200 CSS-piksler; dokumentbredde tilsvarte tilgjengelig bredde, ingen overlapp, én aktiv fane. Regresjonstester, worker-test og bygg bestod. Fysisk iPhone gjenstår.
- Eiertilgang bekreftet før publisering. Tidligere oppskrifter og historikk beholdt.

## 2026-12-30 · 150 · Direkte Upscale-URL per stilbilde (v101)

**Status:** v101 publisert på eksisterende privat Site. [Dokumentasjon og akseptanse](status-v101.md).

- Lagre direkte Upscale-bildelenke under stilreferanse, moodboard-kandidat eller bildebibliotek. Valgte bilder benytter lenken i nye `--sref`-prompter med eksisterende vekter; ingen GitHub-opplasting. Originaler og historiske prompter beholdes.
- Regresjonstester og bygg bestod; testet med syntetiske URL-er, avvisning av private/ugyldige lenker, historikk og referansebryter. Reell MJ-akseptanse gjenstår.

## 2026-12-30 · 149 · Originalprompt og bildebibliotek per stil (v100)

**Status:** v100 publisert på eksisterende privat Site. [Gjeldende dokumentasjon og akseptanse](status-v100.md).

- Originalprompt per stilbilde, med negativtekst og parametere bevart. Knytter lagret oppskrift til eksakt nummerert referanse i stildefinisjon og moodboard-plan; ukjent oppskrift gjettes ikke. Tidligere vurderinger og kjøringer endres ikke.
- Eget bildebibliotek for valgt stil med opplasting, søk, liker, skjul, papirkurv og gjenoppretting, samt bruk som stilreferanse. Historiske filer og aktive referanser bevares.
- Regresjonstester, worker-test og bygg bestod. Lokal preview stoppet ved synkroniseringsfeil 500. Reell PC/mobil og KI-bestilling gjenstår.

## 2026-12-30 · 148 · Moodboard-arkitekt og direkte bildeimport (v99)

**Status:** v99 publisert på den eksisterende private Siten. [Gjeldende dokumentasjon og akseptanse](status-v99.md).

- Universell KI-rolle i Stilverkstedet: fem stilbyggesteiner, motivdekning, omtrent 12 varierte kandidater som arbeidsmål og 2–3 neste motiver. Skiller holdout fra kandidater. KI gir ikke poeng eller godkjenninger. Bruker gjeldende oppskrift og scoped tags; stilforslag er manuelle valg. Eksakt faktisk moodboardkode kan registreres uten å endre opprinnelig prompt.
- Dra-og-slipp og Ctrl+V direkte på riktig P-kort, også felt for uavhengige prøver. Bevarer faktisk mottatte bildebytes, ingen automatisk URL-henting fra MJ, kontoautomatisering eller ny backend. Ved URI-only vises kopier-bilde/innliming eller filvelger som reserve.
- Bygg og regresjonstester bestod, inkludert strukturerte forslag uten karaktersetting, holdout, scoped negative tags, native file/paste og avvisning av ren URL. Faktisk MJ→Chrome-slipp, bildekvalitet og live KI-forespørsel gjenstår. Ingen ny stil eller referanse godkjent.

## 2026-12-30 · 147 · Målrettet animasjonsplan og KI-uttrekk (v98)

**Status:** v98 publisert på eksisterende privat Site. Målbilder angis konkret; KI fordeler på nødvendige klipp, identifiserer mål som trenger annet startbilde og velger høyst én beste analyserte rute per mål. Mål uten treff rapporteres og kan informere neste forsøk; ingen tilfeldig reserve. Lagrede prompter, faktiske rutenumre, tidspunkt og kandidater holdes adskilt fra godkjenning. Bygg og regresjonstester bestod med simulert API og bilderuter, inklusive manglende mål og avvisning av duplikater. Reell MP4 og faktisk API-uttrekk gjenstår. [Oppdatert status og akseptanse](status-v98.md).

## 2026-12-30 · 146 · Tre karakterfaner og video til stillbilder (v95–97)

Eget kort for godkjente bilder med visningssilhuetter, dra-og-slipp/filvelger, arkiv ved erstatning og KI-vurdering på riktig karakterkort. Karakterarket er delt i produksjon, animasjoner og godkjent karakter med situasjonsbilder/utstyr. Startbilde og prompt fryses sammen; video beholdes bare midlertidig. KI velger faktiske bilderuter fra kontaktark, og originalrammer lagres som kandidater. Flere videoer kan behandles i rekkefølge ved eksplisitt bestilling. Kontroll med mock-filer og API-svar bestod; ingen reell video eller betalt ny generering i utviklingstestene.

## 2026-12-30 · 145 · Fag-KI og læring per kort (v91–94)

Norsk registrering med faste felt for kjønn, rase/underrase og alder samt individuell fritekst, oversettelse til engelsk. Spesialisert fagchat i eksisterende Site, KI direkte i promptarbeidet og arbeidskort for fungerende prompter per rase og karakter. Negative tags samles etter relevans, individunntak og aktiv stil. Forslag er separate fra godkjente regler. Eksisterende KI-integrasjon og privat lagring videreføres; ingen ny backend eller automatisk betalt prøve. Automatiske tester bestod; reelle direkte KI-kall på de nye visningene må kontrolleres særskilt.

## 2026-12-29–30 · 144 · Raseatlas og referanseproduksjon (fram til v90)

Videreutviklet individ- og rasespesifikke proporsjoner, positive/negative tags og ansiktshårregler; personlig ansiktshår hører til karakteren når rasen tillater variasjon. Dobbel referanse med nærbilde av ansikt og helfigur i samme antrekk, oppdeling og bildebasert promptarbeid for portrett/helfigur. Iterasjoner må bruke konkrete fungerende prompter og faktiske bilder; ikke gjenta identiske forsøk som ikke virker. Gjeldende private karakter- og rasedata er autoritativt produksjonsgrunnlag. Ingen nye private karakterbilder eller prompts publisert.

## 2026-12-29–30 · 143 · Videreføring etter v71

Stilverkstedet er videreutviklet med separat motiv-, stil- og rasekontroll, klare skiller mellom prøver og godkjente regler, valgfritt moodboard/referanser, samt egne KI-oppgaver for rase, karakter, arsenal og scene. Dokumentasjon samles frem til v98 uten å påstå separat kontroll av samtlige mellomrevisjoner. Siten er aktivt arbeidsmiljø; GitHub forblir offentlig dokumentasjon og historisk arkiv. Ingen ny endelig stilgodkjenning. Neste steg: faktisk karakter-/videotest og stilblindprøve. 

## 2026-12-28 · 142 · Mellomrom i KI-forslag

Privat v71 (10e9142). Modellen returnerer ord som settes sammen med mellomrom. Lokal test fanget doble mellomrom, rettet og testet igjen. Første live-svar ga nye uttrykk. Andre viste Lagt til for aktivt uttrykk og to tilgjengelige nye forslag. Samme stilord og lagringsversjon før og etter. To tekstkall, pris ikke målt.

## 2026-12-28 · 141 · Velg KI-forslag enkeltvis

Privat v70 (f7037dc). Strukturert svar med tre stilord og norske begrunnelser. Lokal test av tilføying i felles tags, duplikatvern, reaktivering og simulert serverrespons besto. Aktiv økt viste pågående lagring, derfor ingen omlasting eller endring i ekte stiloppskrift. Live-kontroll gjenstår. Ingen genereringskostnad i lokal test.

## 2026-12-28 · 140 · Tekstforslag i stilverkstedet

Privat v69, cb56cb5. Trinn 2 sender kun teksten i analysefeltet til GPT-4.1 mini via Responses API. Lokal kontroll 401/403/503 besto. Hent stilforslag ga norsk analyse og engelske stilord direkte på siden med en oppdiktet akvarellbeskrivelse. Ingen bilder eller stilregler endret. Ingen pris målt. Testknappen i v67 er også bekreftet med Hei!

## 2026-12-28 · 139 · Tilgangstest i Legacy

Privat v67 publisert. Egen serverrute for fast hilsen til GPT-4.1 mini. Eksisterende MCP har ingen modellfunksjon. Lokal kontroll av simulert svar og tom tekst samt 401, 403 og 503 i bygget Worker besto. En annen fane holdt økten. Servernøkkel og live-test gjenstår. GitHub Actions-kjøring 2 i post 138 besto.

## 2026-12-28 · 138 · Test av modellsvar

Utvidet manuell API-test med en kort hilsen til GPT-4.1 mini via Responses API. Krever fullført svar med tekst. Maks 32 utdata-tokens. Første kjøring gjenstår.

## 2026-12-28 · 137 · Manuell API-test i GitHub Actions

**Status** Venter på første kjøring.

- La til en manuell test av GET /v1/models i .github/workflows/openai.yml etter bestilling. Bare HTTP-status vises ved svar. Ingen bildegenerering.
- Neste trinn er å lagre OPENAI_API_KEY i GitHub Actions og starte testen.

## 2026-12-28 · 136 · Skylagring uten full lokal historikkopi · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v65 (4cf3a6d) publisert på samme adresse med én eier og MCP. Ingen endring i stil, bilder eller lagrede vurderinger.

- Rettet oppstartsfeil «For lite lagringsplass på enheten» ved stor historikk: skyoversikten leses i minne, ikke inn i begrenset localStorage. Ulagrede endringer journalføres i IndexedDB med baserevisjon og beholdes ved konflikt; tidligere ulagret localStorage-tilstand kan fortsatt leses. Originalbilder hentes når de vises fra autentisert, eierisolert blob-rute; ved ren oppstart tømmes kun den gamle lokale bildebufferen, ikke skyoriginalene. Ingen masseoverføring av gamle bilder og ingen sletting i skyen. Ny lagring beholder eksisterende filreferanser, lagrer kun nye originaler og respekterer eksplisitte lokale fjernelser. Full sikkerhetskopi henter og verifiserer originalene ved behov.
- Isolert nettlesertest med tvungen Web Storage-kvotefeil, over 6 MB metadata og 450 syntetiske bildeposter: oppstart, endring, skylagring og gjenåpning besto; alle 450 filreferanser og over 6 MB metadata bevart. Direkte originalbilde vises. Nye kildetester for revisjonsjournal, filreferanser, fjerning og full sikkerhetskopi; worker, eierisolasjon, eksisterende referanseflyt, polling, raseatlas og bygg besto. Produksjonslesing bekreftet rev. 653, 12 runder i valgt stil, siste vurdering og faktiske bilder fra skylager. Fysisk iPhone ikke testet.

## 2026-12-28 · 135 · Anatomitags direkte i Prøvetegninger · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v64 (b57aafe) publisert på eksisterende adresse med én eier og MCP.

- Raseatlas-tagger vises rett i promptbyggeren for valgte raser; separat hode og kropp, individuelle av/på-valg, legg til, blyantredigering og tilbakestilling. Snarvei fra toppen av lagret prøverunde. Samme atlasbibliotek på tvers av stiler; valg er eksplisitt merkede som atlasendringer for nye prompter. Ingen datamigrering, nye stiluttrykk, endringer av bilder eller historiske runder.
- Isolert nettlesertest med syntetisk utkast: valgt rase, deaktivert ett head-tag, generert og lagret prompt, redigert en annen tag via blyant, kontrollert at ny prompt inneholder endringen og utelater deaktivert tag; den lagrede prompten var nøyaktig uendret. Kildetest dekker flere valgte raser, unike felt-ID-er og ugyldiggjøring av forhåndsvisning. Referanseflyt, gruppekommentarer, polling, worker, bygg og git diff besto. Fysisk mobil og brukerens produksjonsvisning er ikke testet.

## 2026-12-28 · 134 · Direkte, sikker oppdatering av tagbibliotek · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v62 (910ff58) og v63 (e7a73bd) publisert på eksisterende adresse. Ingen endring i den ordinære layouten.

- Ny privat, autentisert tagbibliotekoperasjon leser og endrer kun valgt stilutkast ved eksakt lagringsrevisjon. Tags kan legges til med individuelt av/på-valg og begrunnelse. Godkjente instrukser kan deles til tilsvarende tags i riktig scope, mens den opprinnelige instruksen beholdes deaktivert med sporbarhet; duplikater og samtidige endringer håndteres. Ingen bilder, andre stiler, aktiv stil eller lagrede runder endres.
- Lett importvisning benytter samme operasjon uten å laste ned bilder, slik at også store arbeidsområder kan oppdateres ved nettleserbegrensninger. Verifisert i ekte privat arbeidsområde: 45 tags lagt til, tre eksisterende instrukser delt og beholdt inaktive; seks eksisterende globale tags uendret. Nye motivspesifikke arbeidsuttrykk er ikke endelig stilgodkjenning. Private uttrykk og kilder er ikke gjengitt i offentlig logg.
- Worker-test besto for autentisering, eierisolasjon, CAS-konflikt, duplikater, av-valg, sporbarhet, importskjema og uendrede bilder/oppskrifter/historikk. Produksjonslagring er kontrollert. Ingen nye genererte bilder.

## 2026-12-28 · 133 · Klikkbare foreldreregler og utvidbare underregler · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v61 (9497555) publisert på eksisterende adresse med én eier og MCP.

- Kolonnerekkefølge: felles tags, valgte tags, miljø, objekter, motiv. Karakterer og Gjenstander er klikkbare fellesregler med egne underregler (portrett/helkropp/profil, våpen/klær/redskaper). Ingen ekstra tom objektoverregel; eldre lagrede objekttags beholdes og vises hvis de finnes.
- Tomme redigerbare startgrupper: Landskap → Vinter/Skog, Interiør → Innendørs → Vertshus, Handling → Prat/Fight. Velg en regel og «+ Ny regel» for å opprette en underregel. Alle overordnede regler arves, inklusive flernivå; søsken og studio holdes adskilt. Nye gruppe-ID-er er med i oppskriftssnapshotet. Ingen gamle tags eller historiske prompter flyttet/slettet; ingen nye stiluttrykk forhåndsgodkjent.
- Isolert nettlesertest: valgte Karakterer og Helkropp, kontrollerte arvet felles uttrykk; opprettet en underregel under Vertshus og la til testtag. Valgte denne og Prat i prøvetegning; generert prompt viste interiør- og underregeluttrykk. Kildetester dekker flere nivåer, søsken/studio, syklussperre og hierarkisk tagrekkefølge; worker, polling, raseatlas, gruppekommentarer og bygg besto.

## 2026-12-28 · 132 · Stiloppskrift som rent tag- og regelbibliotek · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v60 (9397414) publisert på eksisterende adresse med én eier og MCP.

- Word-skissen gjennomført som fem sideordnede kolonner på brede skjermer: felles tags, valgte tags, motivsammensetning, miljø og objekter. Oppskriften bruker skjermbredden og viser redigerbare uttrykk direkte; mobilfaner beholdes. Ingen promptvisning eller motivskjema på side 2.
- Side 3 kombinerer motivvalgene og henter det relevante tag- og regelgrunnlaget fra stiloppskriften ved generering. Faktisk prompt viser valgte deler; en lukket oversikt gjør det mulig å inspisere hentede uttrykk. Ingen ny datamodell, ingen automatisk flytting eller godkjenning av tags; lagrede runder beholdes.
- Isolert nettlesertest kontrollert: alle fem kolonner på samme rad ved 1363 px, ingen promptfelt på oppskriftsiden, valgt landskapstag kan redigeres, helfigur + gjenstand + interiør bruker aktuelle regler i virkelig generert prompttekst. Kildetester, worker, raseatlas, gruppekommentarer, polling og produksjonsbygg besto. Fysisk telefonvisning ikke testet.

## 2026-12-28 · 131 · Visuell stiloppskrift og separat motivsammensetning · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v59 (50558a8) publisert på samme adresse med én eier og MCP.

- Stiloppskriften grupperer miljø (omgivelsene), objekter (karakterer og ting) og komposisjon i separate fargekodede blokker. Felles og valgte tags redigeres separat; arvede uttrykk og unntak åpnes ved behov. Mobil har faner som viser én gruppe om gangen.
- «Til prompt» viser de relevante regelgruppene og aktive uttrykk fra gjeldende prøvemotiv, med samlet promptutkast. Et tydelig merket portretteksempel brukes når det ikke er angitt motiv. Miljø, objekt og motivsammensetning velges uavhengig i trinn 3; det dupliserte motivskjemaet fra trinn 2 er fjernet. Ingen eksisterende uttrykk, data, omfang eller historiske prompter flyttes/slettes.
- Isolert nettlesertest: Helkropp valgt og tag slått av/på, promptoversikten oppdaterte seg, helfigur med gjenstand og interiør ga de relevante felles, objekt- og miljøuttrykkene. Kildetester verifiserer scope og lesebeskyttet forhåndsvisning; worker, raseatlas, gruppekommentarer, polling og produksjonsbygg besto. Fysisk telefonvisning ikke testet.

## 2026-12-28 · 130 · Stil-uavhengige anatomitags i raseatlaset · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v58 (3281e29) publisert på eksisterende adresse, med én eier og MCP. Alle 35 vurderingsoppgaver er bevart.

- Raseatlaset er et separat felles bibliotek, med redigerbare anatomitags for hode/ansikt og kropp, av/på, legg til, rediger og tilbakestill per rase. Lagres på arbeidsområdet, ikke i et stilutkast; gamle oppskrifter og historiske prompter endres ikke. Kjente figurers egne trekk og mål går foran standard.
- Første drow-utgangspunkt: behold mørk hud, vanligvis lyst hår, høye kinnbein, smal kjeve og lett kroppsbygning; presiser moderate spisse ører og korte bryn som kampanjens redigerbare visuelle valg. Mål og øvrige rasers utgangspunkt er uendret.
- Isolert nettlesertest: valgt drow, deaktivert og reaktivert bryntag, kontrollert endret anatomiprompt, sendt portrett til gjeldende stilutkast og kontrollert at drow-taggene kombineres med den valgte tegnestilen. Kildetest for uavhengig lagring og to stiler, øvrige kildetester, worker, polling, gruppekommentarer og bygg besto. Reell MJ-anatomiprøve og brukeraksept gjenstår.

## 2026-12-28 · 129 · Hierarkiske miljø- og objektregler · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v57 (e856957) publisert på samme adresse, én eier og MCP. Alle 35 vurderingsoppgaver er bevart, inkludert den sist gjennomførte vurderingen.

- Stiloppskrift viser overordnede regler og barneregler. Felles bakgrunn gjelder valgt bakgrunn, også studio. Eldre felles miljøomfang bevarer sin tidligere betydning (synlig scenemiljø, ikke studio), med landskap/interiør/annet under seg. Felles objekt gjelder både karakter og ting; karakter har egne portrett-, helkropp- og profilregler, ting har egne våpen-, kles- og redskapsregler. Ingen automatisk flytting av tidligere uttrykk.
- Overordnede uttrykk vises i barnereglens panel slik at arven er synlig og kan redigeres på riktig nivå. Promptbygger kombinerer relevante grener, unngår duplikater og behandler overordnede uttrykk før barnas endringer i nye oppskrifter. Historiske prompter og vurderinger beholdes. Nye MCP-omfang er tilgjengelige i scoped tagforslag.
- Isolert nettlesertest av helkropp + våpen + interiør ga alle relevante felles- og underregler én gang; helkropp i studio utelot miljø- og tingregler, beholdt felles bakgrunn og objekt/karakter. Test av rent landskap og ren gjenstand, parent-before-child erstatning, worker, polling, gruppekommentarer og øvrige kildetester samt bygg besto.

## 2026-12-28 · 128 · Godkjenn konkrete motivtags; behold avvist bilde som kilde · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v56 (5d761d3) publisert på samme adresse, én eier og MCP. Alle 35 vurderingsoppgaver er bevart.

- Sammenligningen viser nye, begrunnede tags per stilregel med kildebildenes nummer. Ett eller flere forslag godkjennes eksplisitt i valgt gruppe; tre helkroppsforslag fra allerede ferdig runde 544 kan leses fra vurderingens eksplisitte tagliste uten å endre historikken. Nytt valgfritt strukturert MCP-felt for kommende forslag, med validering av omfang, tekst og kilder. Ingen automatisk godkjenning.
- Feilretting: KI-forsøk som siterte et avvist bilde som negativt bevis, ble feilaktig filtrert bort. Nå bevares kildene og KI-forsøkene, og lokale hypotetiske forslag erstatter ikke en eksplisitt KI-anbefaling. Neste kontrollert forsøk tar utgangspunkt i opprinnelig kontroll fremfor en uprøvd tidligere endring. Gruppekommentarer skal tolkes som ros, kritikk eller uklart, adskilt fra medaljer og selvstendig vurdering.
- Isolert nettlesertest: tre forslag godkjent samlet, alle synlige som aktive tags kun i Helkropp, anvendt i helfigurprompt men utelatt fra rent landskap. Kildetester for negativt bevis, kontroll, eksisterende vurdering og nytt strukturert format, worker, polling, gruppekommentarer og bygg besto.

## 2026-12-28 · 127 · Stilregel som taggruppe · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v55 (ccba93c) publisert på samme adresse, én eier og MCP. Alle 33 vurderingsoppgaver, inkludert siste ferdige runde, er bevart.

- Felles tags til venstre, arvede og egne tags for valgt stilregel i midten, grupperte stilregler til høyre. En stilregel er en navngitt taggruppe. Enkeltstående engelske promptsetninger av typen rule vises som instrukser for å skille begrepene; tidligere data og typer beholdes.
- Ny regel og navneendring for egne regler. Ny regel knyttes til eksisterende motiv-, karakter-, gjenstands- eller miljøtype, arver grunnkategorien og kan velges direkte i riktig felt i promptbyggeren. Felles tags kan overstyres i hver regel, uavhengig av de øvrige reglene; ved kombinasjon vinner et eksplisitt av-valg. Ingen automatisk endring av tidligere uttrykk, godkjenninger eller runder.
- Isolert nettlesertest: ny regel opprettet, egen tag tilføyd, felles tag deaktivert bare for valgt regel. Generert prompt inneholdt egen tag og utelot den valgte felles taggen; ved bytte til standardvalget var det omvendt. Ingen horisontal overflyt ved 1363 px. Kildetester for regelgrupper, miljøkombinasjon og helfigur, worker, polling, gruppekommentarer og bygg besto.

## 2026-12-28 · 126 · Egen kommentar per promptgruppe · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v54 (4f9f9bf) publisert på eksisterende adresse, én eier og MCP. Alle 32 vurderingsoppgaver er bevart.

- P1–P4 har hvert sitt valgfri kommentarfelt i egen vurdering, også i storvisning. Teksten lagres per runde og gruppe, vises i sammenligningen og sendes med som nummererte gruppekommentarer til KI og ZIP. Innsendte grupper låses slik at en historisk vurdering ikke får endret grunnlag. Nye runder starter uten kommentarer.
- MCP beskriver gruppekommentarer som brukerpreferanser, med selvstendig visuell poengsetting og konkret begrunnelse i anbefalingen. Uendrede gamle oppgaver beholder identitet.
- Kildetest av fire felt, lagring, gjenåpnet tekst, synk mellom felt og storvisning, trygg tekstvisning, låsing og feilhåndtering besto. Worker/MCP-test av kommentaroverføring, ugyldig gruppe-ID og uendret historisk oppgave besto; bygg, polling og øvrige referanse-/prompt-tester besto. Nettleseren var utilgjengelig for isolert visuell QA; brukeraksept gjenstår.

## 2026-12-28 · 125 · Forenklet promptbygger og faktisk helfigurutsnitt · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v53 (0c885ac) publisert på samme adresse med én eier og MCP. Alle 32 vurderingsoppgaver er bevart.

- Motiv på norsk/engelsk i samme felt; gjenkjennelige engelske uttrykk trenger ingen oversettelse. Rase, utsnitt, miljø og format ligger samlet; øvrige motiv-/oversettelsesoverstyringer er i lukket Avansert. Med valgt rase kan motivteksten utelates for en enkel figurstudie.
- Utsnitt og miljø styrer faktisk prompttekst, ikke bare kategoriutvalg. Helkropp har hode til føtter i alle varianter; profil og gjenstand har separat utsnitt. Studiobakgrunn gir eksplisitt nøytral bakgrunn uten landskapsregler. Valgt rase gir relevante trekk, også kropp i helfigur, uten å gjette kjønn eller utstyr. Eksisterende prompter beholdes.
- Isolert nettlesertest av brukerens konkrete skjermbilde: engelsk helfigurfrasen, generisk karaktervalg, mørkalv, studio og 3:4 ga fire komplette prompter med hode til føtter, hode-/kroppstrekk og studiobakgrunn, ingen miljøregler. Ingen horisontal overflyt ved 1363 px. Kildetester, bygg, worker og polling besto. Reell MJ-generering og brukeraksept gjenstår.

## 2026-12-28 · 124 · Samlet stiloppskrift og uavhengig motivsammensetning · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v52 (3c37c55) publisert på samme adresse med én eier og MCP. Alle 32 vurderingsoppgaver og tidligere oppskrifter er bevart.

- Kombinerer brukerens skisse med ImageRAG-inspirert arbeidsflate: felles uttrykk til venstre, valgte tags og regler i midten, grupperte kategorier til høyre. Godkjente uttrykk vises som brikker i riktig omfang (ikke egen boks), med av/på, redigering og flytting. Antall aktive tags/regler per kategori. Gamle komposisjonsvalg og råtekst ligger under Avansert. Ingen godkjente uttrykk flyttes automatisk.
- Uavhengige kategorier: motiv/komposisjon (eldre), miljø (felles, landskap, interiør, studiobakgrunn, annet), karakter (felles, helkropp, eksisterende portrett, profil), gjenstand (felles, våpen, redskap, klær). Nye uttrykk kan legges til i hver kategori. Promptbyggeren kombinerer valgte karakter-, gjenstands- og miljøtyper med felles stil og komposisjon; forhåndsvisning viser valgene. Begrenser miljø- og karakteruttrykk til relevante valg.
- Isolert nettlesertest: tre godkjente landskapsregler synlige som brikker, eksplisitt flyttet til felles miljø; ny vertshusprompt kombinerte felles-, karakter-, interiør- og miljøregler. Samme prompt uten miljø beholdt karakterstil og utelot de fire miljøuttrykkene. Ny objekttag lagt til og deaktivert. Ingen horisontal overflyt ved 1363 px. Kildetester dekker studioportrett, tomt landskap, profil/våpen og scope-sammensetning. Produksjonsbygg, worker og polling besto. Telefon og faktisk brukeraksept gjenstår.

## 2026-12-28 · 123 · Synlig godkjent læring og miljøomfang · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v51 (5535a18) publisert på samme adresse med én eier og MCP. Samtlige 32 vurderingsoppgaver er bevart uendret. V50 løste produksjonens 413: faktisk lagring over 2 MB og innsending av runde 469 ble bekreftet.

- Godkjente tags og regler vises øverst i Stiloppskrift, gruppert etter omfang, med eksakt tekst, opprinnelig runde, av/på og rediger/flytt. Ingen ny godkjenning eller endring av eksisterende omfang ved publisering; historikk og angrefunksjon er bevart.
- Eget omfang Miljø / bakgrunn: kan flytte aktive additive landskapsregler dit med eksplisitt valg. Promptbygger har Automatisk (landskap, interiør/hverdagsliv og handling), Bruk og Ikke bruk. Nøytral portrettbakgrunn omfattes ikke som standard; brukeren kan eksplisitt velge miljø for portrett. Tidligere lagrede prompter er uendret.
- Isolert nettlesertest med tre syntetisk godkjente landskapsregler: alle synlige; flyttet i én handling, og alle tre med i ny hverdagslivsprompt. Med miljø av ble alle tre utelatt. Ingen horisontal overflyt ved 1363 px. Kildetester, produksjonsbygg, worker og polling besto. Faktisk brukeraccept og telefon gjenstår.
- Runde 469 behandlet og lagret (9,50/10). Tre miljøregler som arbeidsgrunnlag; mindre effekter enn kontrollvariasjon, men gjennomgående lesbart miljø. Ingen nye felles tags foreslått, ingen stilgodkjenning. Neste motiv bør overføre stil og bakgrunn til hverdagsliv med personer.

## 2026-12-28 · 122 · Synkronisering over 1,8 MB · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v50 (cadae43) publisert på samme adresse med MCP. Produksjonslogg viste gjentatte 413 fra arbeidsområdelagringen når oversikten ble for stor; KI-oppgaven ble derfor ikke opprettet.

- Små, eksisterende oversikter beholdes i D1. Større oversikter lagres komprimert i eierisolert R2 med atomisk D1-revisjon; samme API og optimistisk konfliktkontroll. Ingen datamigrering, bildesletting eller ny database. Nye vurderinger fryser bare aktuelle filbeskrivelser og eksisterende oppgavedetaljer, ikke hele den voksende arbeidsoversikten.
- Testet over 2 MB med eksakt tur-retur (UTF-8), samtidige forsøk på samme revisjon (ett lykkes, ett avvises), eierskille, opprinnelig bilde og referanse fra ny oppgave, eksisterende vurdering uendret, og forge-lesing. Bygg, worker, polling og kildetester besto. Separat eldre nettlesertest for historikk/forge kunne ikke kjøres fordi Playwright-pakken ikke var tilgjengelig. Reell lagring og innsending fra åpen brukerfane må bekreftes etter publisering.

## 2026-12-28 · 121 · Forslag til tags og regler først · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v49 (14d5d40) publisert på samme adresse med én eier og MCP. Alle 31 vurderingsoppgaver er uendret.

- Sammenligningen åpner med en samlet, alltid synlig forslagsliste, delt i Nye, Endres, Fjernes og Test videre. Viser antall, type/omfang, eksakt engelsk tekst, KI-begrunnelse, kilder og eventuell kontrolleffekt. Samme forslag fra flere kilder vises én gang; eksplisitt KI-råd om videre test overstyrer lokal anbefaling om fast endring.
- Godkjennbare forslag har direkte valg med eksisterende godkjenningsdialog. Endring/fjerning vises med rød og grønn tekst. Testforslag godkjennes ikke automatisk. Eksisterende detaljgrunnlag, historikk, bildevisning, promptforsøk og referanser er beholdt.
- Isolert nettlesertest: 16 syntetiske bilder, tre synlige testforslag, 0 permanente endringer, riktig omfang og knapp til neste prøverunde; ingen horisontal overflyt ved 1363 px. Kildetester dekker ny/endret/fjernet regel/tag, dublettkontroll og tomt resultat. Produksjonsbygg, worker og polling besto. Telefon og reell brukeraksept gjenstår.

## 2026-12-28 · 120 · Forenklet sammenligningsside · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v48 (1d7d92b) publisert på samme adresse med én eier og MCP. Samtlige 31 vurderingsoppgaver var identiske før og etter publisering.

- Resultat øverst med stiltreff som tydelig hovedscore (to desimaler), øvrige delmål og differanse fra valgt tidligere runde. Ikke vurderbar anatomi og manglende total vises tydelig. Ved ulike motiver vises forbehold.
- «Ta med videre» følger rett etter resultatet: KI-anbefaling, rødt/grønt promptdiff, kontrollvariasjon og de to A/B-effektene, skille mellom godkjennbare endringer og videre forsøk. Når KI anbefaler videre test, tilbys ikke automatisk godkjenning fra den lokale beregningen. Brukeren kan fortsatt redigere stil manuelt. Moodboard-kandidater, referanser, navngitt historikk, godkjenning og tidligere vurderinger finnes i lukkede detaljseksjoner.
- Klikk P1–P4 for bare den aktuelle gruppen (høyeste stilpoeng velges først); før og etter vises side om side med egne runde-/promptetiketter, globale bildenummer, poeng og begrunnelser. For kontrollerte forsøk vises P1 fra samme runde som standard for P2–P4; kan byttes til tidligere runde. Ingen endring i lagrede bilder eller prompter.
- Isolert nettlesertest: 16 vurderte bilder og tidligere kontroll; riktig høyeste variant, to desimaler, rød/grønn promptdiff, tomt godkjenningsgrunnlag tydelig, bytte av P2/P4 og samme-rundes kontroll/forrige runde. Ved 1363 px ingen horisontal overflyt. Kildetester, produksjonsbygg, worker og polling besto. Telefon og reell brukeraksept gjenstår.
- Vurderinger rev 459, 464 og 468 fullført: henholdsvis 9,44, 9,49 og 9,46 i stiltreff. Kontrollvariasjon i rev 468 større enn forsøksgevinstene. Ingen fast stilendring godkjent. Neste prøve bør bruke spesifikt nytt landskap, samme grunnstil.

## 2026-12-28 · 119 · Større medaljevurdering · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v47 (68f34f6) publisert på samme adresse, én eier og MCP. 29 vurderingsoppgaver beholdt.

- «Vurder stort» ved egen vurdering åpner et eget nær fullskjermsvindu (96 % av visningsbredden og inntil 96 % av høyden). Ingen endring i andre dialoger. Bilder beholder originalformat med contain, uten tvunget fast høyde; to kolonner på stor skjerm, én på mobil. Lukkeknappen forblir tilgjengelig ved rulling.
- Isolert nettlesertest på 1348 × 936: dialog ca. 1308 × 899, fire 16:9-bilder ca. 614 × 342, alle synlige, medaljevalg oppdaterte egen vurdering etter lukking. Produksjonsbygg, kildetest, worker og polling besto. Ingen bildegenerering eller produksjonsdata endret.

## 2026-12-28 · 118 · Første prøverunde i ny stil · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v46 (544b95b) publisert på samme adresse, med én eier og MCP. Alle 28 vurderingsoppgaver identiske før og etter publisering.

- Rettet regresjonen der forhåndsvisning av fire varianter i en helt ny stil forsøkte å telle en rundeliste som ikke eksisterte før første lagring. Teller nå 0 og viser neste runde 1 uten å opprette eller endre historikk.
- Engelsk motivtekst alene kan brukes; blir også navn på motivet dersom norsk felt er tomt.
- Isolert nettlesertest med tom rundehistorikk, to valgte referanser og engelsk landskapstekst: fire separate 16:9-prompter kom opp, begge referansene fulgte med, og lagret runde 1 hadde nøyaktig de fire forhåndsviste promptene. Kildetester, produksjonsbygg, worker og polling besto. Ingen produksjonsdata endret.

## 2026-12-28 · 117 · Navngitte motivkjøringer og markerte promptdifferanser · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v45 (66999b3) publisert på samme adresse med én eier og aktiv MCP. Alle 27 eksisterende vurderingsoppgaver var identiske før og etter publisering.

- Trinn 3 og 4: motivhistorikk med nummer stil.motiv.kjøring, motivnavn felles for relaterte kjøringer, valgfritt eget kjøringsnavn og teller for faktisk endret promptoppsett. Identiske gjentakelser markeres. Fire forskjellige motiver i samme runde får egne identiteter; kontrollert videreføring av ett motiv arver motivnummer. Eksisterende historikk utledes uten omskriving; aliaser er egne metadata.
- Sammenligning velger normalt forrige vurderte kjøring av samme motiv, med eksplisitt alternativt valg. Kontrollforsøk sammenlignes med lagret kildeslot. Rødt markerer fjernet tekst, grønt tilføyd tekst i historiske prompter, forslag til tagbytte og individuelle/komplette promptforsøk. Ingen forslag anvendes automatisk.
- Konkrete tag- og regelforslag viser hva som kan godkjennes i stilutkastet; tomt resultat forklares med mulighet for manuell redigering. Promptforsøk lar eieren velge ett av fire forskjellige motiver, med uendret kontroll og to konkrete forslag; ingen blanding av motiv.
- Isolert nettlesertest: navngav samme motiv i to kjøringer, kontrollerte at bare erstattet ord ble markert i alle fire prompter, åpnet tom forslagmeny, så individuelle forsøk og fire oppdaterte prompter, opprettet tredje kjøring og åpnet første kjørings uendrede prompter og vurdering. Kildetester for motivnummer, identiske gjentakelser, multi-motiv og kontrollprompt samt produksjonsbygg, worker og polling besto. Fysisk mobiltest og reell neste kjøring gjenstår. Ingen endring i produksjonsdata, stilgodkjenning eller bildegenerering.

## 2026-12-28 · 116 · Kompakt tagg- og promptarbeidsflate · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v44 (205dba6) publisert på samme adresse med én eier. Alle 27 vurderingsoppgaver var identiske før og etter publisering.

- Trinn 2: felles tags til venstre, tags og regel for valgt motivtype i midten, fem motivtyper til høyre. Klikk taggen for av/på, blyanten for redigering; legg til nye tags direkte. Råtekst og eldre valg bak lukkede menyer. Aktive felles tags bevarer den opprinnelige required-strengen, deaktiverte tags og eksplisitte motivvalg lagres i utkastet, ikke i historiske runder. Nye KI-forslag i en eksplisitt redigert kategori blir tilgjengelige som uvalgte forslag.
- Trinn 3: inntil fire prompter side om side på stor skjerm, egne kopierings- og regelknapper og kompakt rullefelt, historie og rundeselektor under. Mulighet for én eller fire prompter beholdt. Lagring og kopiering ligger øverst i ny forhåndsvisning.
- Isolert nettlesertest: av/på, ny tag og redigert tag kontrollert i alle fire faktiske prompter; lagrede prompter stemte nøyaktig med forhåndsvisning. Forrige runde beholdt sine tags. Ved 1363 px fire kolonner uten sideveis overflyt; ved simulert 390 px en kolonne uten overflyt, historikk under og lagringsknapp over forhåndsvisning. Kildetester, produksjonsbygg, worker og oppfølging av avbrutt KI-oppslag besto. Ingen ny bildegenerering eller endringer i produktdata. Fysisk mobil og neste produksjonsrunde gjenstår.
- Vurdering rev 391: 16 bilder, stil 9,48; kombinasjonen best. Ingen godkjent stilendring. Neste kunstneriske prøve bør ha et annet motiv og et reelt utendørsmiljø.

## 2026-12-28 · 115 · Firetrinns arbeidsflyt etter brukerens skisse · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v43 (145e10a) publisert på samme adresse med én eier. Ingen database- eller lagringsendring; de 23 vurderingsoppgavene var identiske før og etter publisering.

- Arbeidsflyten har fire synlige trinn: Stilreferanser, Stiloppskrift, Prøvetegninger, Sammenligning. Referansevalg, moodboard og hensikt ligger i trinn 1, KI-analyse synlig nederst. Vekting/andre detaljvalg er fortsatt lukket som standard.
- Trinn 2: felles tags, eget motivbibliotek med Handlinger, Portretter, Landskap, Interiør/hverdagsliv og Annet, samt neste motiv og eksplisitt valg fra raseatlas. Motivregler og tags kan aktiveres for nye enkeltmotiver uten å endre tidligere runder. Annet er eget regelsett for enkeltmotiver; de fire historiske prøvegruppene beholdes.
- Trinn 3 beholder rundehistorikken, differanser, kopierbare prompter, opplasting og motivrettelse. Trinn 4 inneholder egen rangering før KI, automatisk teknisk måling i lukket detaljfelt, resultat med totalscore og forslag, referansebilder, aktuelle resultater per variant, tidligere bilder, kandidatvalg og tilbakekobling til trinn 1. Tidligere godkjennings- og detaljfunksjoner er tilgjengelige under valg.
- Kontrollert i isolert nettleser: fire trinn, eksisterende historikk og poeng, egne medaljer og referansevisning; fire nye prompter med særskilt motivregel, tag og eksplisitt rasevalg samt uendrede referanser. Den nye test-runden ble lagret i lokal test, ikke i produksjon. En eldre syntetisk lokal prøve hadde manglende bilde, men en annen historisk prøve viste åtte faktiske testbilder. Kildetest, produksjonsbygg, worker/isolasjonskontroll og avbrutt KI-oppfølging besto. Ingen ny betalt generering. Fysisk mobil og ny reell produksjonsrunde gjenstår; siste gallerijustering kontrollert gjennom build/kildetest.
- Neste kunstneriske kontroll: samme stil i en helfigur utendørs før godkjenning. #10 holdes åpen.

## 2026-12-27 · 114 · Prøvetegninger med resultat først og direkte tekstretting · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v42 (3835cc7) publisert med samme adresse og eiertilgang.

- Trinn 3 starter med sist laget/valgt runde, norsk motiv, antall prompter og bilder, status, dato, samt konkret sammenligning med foregående runde i samme stil. Vis differanser for motiv, engelsk tekst, stilord, referanser, vekter, parametere og prompttekst. Resultatgrupper viser eventuelle bildekopier, separate kopiknapper og opplasting. Prompttekst kan åpnes. Nytt motiv og avanserte valg ligger etter resultatet.
- «Rett motivtekst» lar eieren redigere norsk og engelsk direkte i samme utkast eller i alle fire varianter uten ny KI-oversettelse eller ny promptbygging. Eksakt motivprefiks byttes, alle øvrige ord og parametere beholdes. Sjegg/sack-feilen gir forslag om skjegg/beard. Hvis runden har bilder, vurdering eller importert overlevering, blir rettelsen en egen kopi uten å omskrive originalens historikk. Uten bilder/vurdering beholdes samme runde med registrert tekstretting.
- Isolert Chrome: korrigerte et utkast i samme runde; kontrollert nøyaktig sjegg/sack-rettelse i fire forhåndsviste prompter; lagrede linjer identiske. Lastet ett syntetisk testbilde i P1, rettet igjen, og verifiserte ny kopi uten bilder og uendret originalprompt og originalbilde. Referanse-, worker-, pollingtester og produksjonsbygg bestått. Produksjonens KI-oppgaver uendret. Fysisk telefon ikke testet.
- Versjon 343, alveportretter: 16 bilder ferdig vurdert (stil 9,34/10, samlet 9,28/10, nr. 15 anbefalt kandidat). Ett konkret tagbytte og to valgfrie forsøk er lagret i vurderingen. Ikke endre felles stil automatisk. Sammenligningen med smia gjaldt andre motiver og en ekstra referanse, ikke kontrollert årsakstest. Neste test er fortsatt et utendørsmotiv. Forenkling inspirert av tidligere gjennomgang av ImageRAG; ny visuell inspeksjon på lokal PC var ikke mulig på grunn av tidsavbrudd.

## 2026-12-27 · 113 · Forenklet stiloppskrift · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v41 (4f7a827) publisert på samme adresse med uendret eiertilgang.

- Trinn 2 viser felles redigerbare stilord, stilnavn, antall ord og kompakt oversikt over valgte MJ-referanser først. Én fremoversnarvei til prøvetegninger. Forklaringer og nøyaktige parametere kan åpnes ved behov. KI-forslag ligger separat; ved bruk av et forslag vises oppskriften før man selv går videre.
- Avansert er lukket som standard; alle eksisterende motivregler, tilleggsord, moodboard, stilkode, tidligere oppskrifter, godkjente endringer/angre og detaljerte referanser/vekter er beholdt. Endringer i layout endrer ikke eksisterende stil, prompter, vurderinger eller data.
- Isolert nettleser: åpnet trinn 2, endret en syntetisk oppskrift fra åtte til fem ord, kontrollerte avanserte referanser, genererte fire nye varianter med de fem ordene og korrekt --sref, eldre prompt identisk. Ved omlasting i 390 px iframe ble fem ord beholdt, avansert var lukket, ingen horisontal overflow. Fysisk telefon ikke testet; mobilnavigasjon forbedret etter inspeksjon. Referanse-, worker- og pollingtester samt produksjonsbygg bestått. Produksjonslisten med KI-oppgaver uendret.
- Smierunde rev 302 ferdig vurdert før denne leveransen: stil 9,23/10, samlet 9,01/10 ut fra visuelle vurderinger; 15/16 har stilpoeng minst 9. Nr. 16 er beste stilkandidat, ikke godkjent master. Neste kunstneriske kontroll er et nytt utendørsmotiv i dagslys med samme faste stilord og stilreferanse, ikke videre ombygging av smiemotivet.

## 2026-12-27 · 112 · Valgte stilreferanser i selve prompten · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v40 (20c94d5) publisert med uendret adresse og eiertilgang.

- Avhuking «Ta med i prompt (--sref)» gir synlig forhåndsvisning av samlet stilvekt og faktiske bildelenker på trinn 1. Offentlig GitHub-bilde og direkte URL blir del av selve nye prompten, også ved lagring, ikke bare et tillegg ved kopiering. Doble lenker unngås.
- På trinn 3 kan «Oppdater promptene med valgte stilreferanser» lage en ny prøverunde fra valgt runde, med samme motiv, regler og øvrige parametere, men gjeldende referansevalg. Også manuelt overleverte prompter kan kopieres på denne måten. Kilderunden og tidligere vurderinger beholdes. Private bilder uten offentlig URL varsles fortsatt, ingen automatisk publisering.
- Verifisert med faktisk promptgenerator og tester for lokale/offentlige lenker, avhuking, vekter og kopiering av gammel runde. Isolert Chrome: fjernet Felix fra utkast, opprinnelig runde beholdt begge lenker, ny kopi hadde kun Ashendir, fire nye varianter hadde samme valgte lenke nøyaktig én gang; vist og lagret tekst identisk. Nettleserens utklippstavle kunne ikke bekreftes i testmiljøet. Ingen MJ-generering utført. Worker, polling og build bestått. Produksjon: eksisterende KI-kø uendret og smieutkast runde 10, revisjon 1, kilde runde 8 bevart.

## 2026-12-27 · 111 · Enkel referanseside med URL · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v39 (714e612) publisert på samme adresse og med uendret eiertilgang.

- Trinn 1 har opplasting, synlig bildebibliotek (GitHub-filter først), Fra URL, valg av strek, skygger, detaljer, lys og farger per bilde, separat valg av MJ-stilreferanse og beskrivelse av bruksområde. Avansert vekt og detaljvalg, analyseforslag og moodboard er lukket som standard. Medaljer er adskilt fra MJ-valgene. Elementvekter 1–10 påvirker lokal trekkanalyse og følger nye eksplisitte KI-bestillinger; gamle analyser endres ikke. Bildevekt og samlet --sw beholdes.
- Direkte offentlige HTTPS-bildelenker kan hentes til en lokal referansekopi (PNG/JPG/WebP, maks 10 MB) når opphavet tillater nettlesernedlasting, eller brukes kun som MJ-lenke uten KI-analyse. Avviser lokale adresser, tilgangsnøkler og utløpssignaturer. Ingen automatisk GitHub-publisering; kopier av private bilder krever fortsatt brukerens valg.
- Kontrollert gjennom eksisterende regel-/referansetest, vekt- og URL-tester, worker og simulert polling. Lokalt isolert Chrome med tidligere testhistorikk: bibliotekets GitHub-filter, valgt referanse, element- og MJ-valg uavhengig, elementvekt og beskrivelse bevart etter omlasting, avansert lukket, tidligere prompt urørt. Mobilbredde 390 px i iframe uten horisontal overflow, bibliotek tilgjengelig. Offentlig bildefil importert og MJ-lenke lagt til; ny prompt inneholdt lenken, tidligere runde uendret. Direkte Chromium-automatisering kunne ikke starte i dette byggemiljøet. Fysisk telefon og reell import fra MJ/OpenArt ikke verifisert.
- Etter publisering kontrollert at alle 18 tidligere KI-oppgaver er identiske og smierundens utkast fortsatt har fire prompter og kilde 267. Ingen ny stil eller bildegenerering. Observert tidligere lagringskvotefeil ved innlasting av 185 bilder er en separat sak, ikke rettet i denne avgrensede leveransen.

## 2026-12-27 · 110 · Prøvemotiver i stilens rundehistorikk · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v38 (0c47576) er publisert på samme adresse med uendret eiertilgang.

- Overleverte prøveutkast vises i trinn 3, Prøvetegninger. Velg runde i «Prøverunde». Egen Smia-knapp er fjernet. Import, kopiering, opplasting, finjustering og sammenligning følger valgt stil.
- Verkstedet kobler hver overlevering til den lagrede stil-ID-en og kildeprøven. Et nytt motiv får neste plass i historikken. Samme pakke og revisjon gir samme runde. Kilden kan være en tidligere runde enn den sist lagrede. Sammenligning følger P1–P4 i kilden også ved bytte av motivtype.
- Serveren setter sammen historikken ved lesing. Vanlig lagring tar den med i arbeidsområdet. Originalpakken og eldre historikk beholdes. Oppslag via list_trials og get_trial viser stil, rundenummer, kilderunde og status fra verkstedet.
- Verifisert i produksjon med begge oppslagene og sammenligning av alle fire promptene mot overleveringen. Ingen nye bilder, vurderinger eller stilgodkjenninger i produksjon.
- Isolert test med Worker, D1 og R2 bekreftet gjentatt lesing, stilskille, lagring, fire bildeplasser, medaljer, kø, simulert svar og neste motiv uten duplikat. I nettleser med testdata ble rundevalg, kopiering av alle fire tekster uten ekstra bildelenker og overgang til Finjustering kontrollert. Den automatiserte Chromium-testen kunne ikke starte i byggemiljøet. Fysisk telefon og en full runde med nye originaler i produksjon gjenstår.

## 2026-12-27 · 109 · Smia og overlevering v1 · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v37 (86783e1) er aktiv på samme adresse. Ingen stilgodkjenning, bildegenerering eller publisering av bildedata. Kode og prøvedata holdes adskilt.

- «Smia · Utkast» i Stilverkstedet viser historikk, ansvarlig, neste handling, kopierbare prompter og kvittering. Import fra JSON og privat integrasjon bruker samme kontroll av låst kilde, referanser, stil og lagringsrevisjon. Eksporten er originalutkastet. Slå opp runde-ID og revisjon for oppdatert status.
- Nye handlinger i serveren er `list_trials`, `get_trial` og `create_trial_draft`. Bruk gjeldende `workspace_revision` fra listen sammen med `handoff_json`. Lik pakke-ID, revisjon og innhold gir samme kvittering. Ved konflikt kan man velge ny revisjon eller egen pakke. Kjøringer, medaljer og vurderinger knyttes til den eksplisitte revisjonen. Filgrensen i Smia er 10 MiB per original for direkte KI-lesing.
- Isolert kontroll av syntetiske data besto for feil format, manglende referanser, annen eier, gammel lagring, samtidige endringer, fem kjøringer, 20 unike filer fordelt 4/8/4/4, en duplikat, to svar og en eldre oppgave sist i køen. Variantene teller likt. Grensene er over 9,5 og fra 9,9, uten automatisk godkjenning. Test av v36-synkronisering, avbrudd og gjenåpning besto.
- Isolert Chromium-kontroll med overleveringen og testfiler ved 1100 og 390 piksler bekreftet forhåndsvisning, gjentatt import, gjenåpning, kvittering og alle fire kopierte tekster. Produksjon har én lagret utkastpost. Gjentatt oppslag med runde-ID gjennom eksisterende `get_review` ga samme felt og prompter som overlevert. Kildeoppgaven og arbeidsområdets revisjon er uendret.
- Gjenstår å bekrefte oppslag fra en annen samtale, de nye verktøynavnene i den samtalen og fysisk telefon. Separate nye verktøykall er testet lokalt. Den åpne utviklingsøkten viser fortsatt forrige verktøyliste.

## 2026-12-27 · 108 · Smia, lokal prøve av utkast og historikk · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

V36 er fortsatt publisert. Lokal utviklingsversjon 09d6df9 har separat, eieravgrenset historikk for smieutkast. Ingen produksjonsdata er endret.

- Testet syntetisk import via privat integrasjon i isolert miljø, gjentakelse uten duplikat, feil format, versjonskonflikt, samtidige skribenter og tilgangsskille. To nye Chromium-økter åpnet tidligere revisjon og kopierte eksakt tekst. Tidligere vurderinger og arbeidsdata var uendret i testen. Kontroll av eksisterende oppskrift med testprompter og regresjonstester for synkronisering besto.
- Original overlevering og byggeinstruks mangler i utviklingsmiljøet. Før publisering må format og krav avstemmes mot begge filene, alle fire originalprompter kontrolleres og faktisk utkast testes. Ingen bilder er generert eller godkjent.

## 2026-12-27 · 107 · Tryggere innlasting av bildelageret · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v36 (bf98988) på samme adresse. Ingen opprydding i historikk, endring i stilkanon eller nye KI-kjøringer.

- Bildene kontrolleres to om gangen og lagres fortløpende lokalt. «Prøv igjen» kontrollerer det som allerede er hentet og laster ned det som mangler. Oppstarten viser fase, feilmelding og en knapp for nytt forsøk ved feil eller 90 sekunder uten fremdrift.
- Automatisk lagring venter på ferdig lest bildelager. Før opplasting kontrolleres at forventede bilder er med. Ved lokale endringer på samme skyversjon fylles manglende bilder inn fra skyen. Bevisste fjerninger registreres fra v36. Ulagrede fjerninger fra eldre versjoner kan derfor dukke opp igjen. Ved versjonskonflikt beholdes sperren mot automatisk overskriving.
- Isolerte tester før publisering omfattet avbrutt bildehenting, nytt forsøk, blokkert database, lesefeil, tidsavbrudd, tomt lokalt lager med ventende lagring og bevisst fjerning. Chromium åpnet 185 syntetiske filer på totalt 407 MB og hentet ingen filer på nytt ved omlasting. Testen simulerte filoverføring lokalt.
- Bibliotek, KI-vurderinger, bytte av vurdering, rundehistorikk, tags og regler er kontrollert med testdata. Gjenstår å bekrefte åpning på Lars’ enhet med den faktiske samlingen.

## 2026-12-27 · 106 · Flere KI-vurderinger av samme runde · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v34 (da2487e) og v35 (1340a51) på samme adresse. Ingen nye bilder eller betalte kjøringer.

- «Be om ny KI-vurdering» lager en separat køoppgave fra originalens låste data. Tidligere svar ligger i den private databasen. Velg vurdering i Finjustering eller Sammenligning. Kunsttråden får riktig oppgave-ID via «Kopier bestilling til kunsttråden». Den nye vurderingen vises automatisk når svaret foreligger og panelet er åpent.
- Før publisering besto isolerte tester av kopiering, gjentatte forespørsler, eierisolasjon og uendret original. Chromium-test med syntetisk svar bekreftet kopiert ID, automatisk retur, bytte av vurdering, omlasting og rundehistorikk.
- Etter v34 manglet den bestilte vurderingen i produksjonskøen selv om datamigreringen besto lokalt. Et API-oppslag uten brukeridentitet ble avvist med 401. V35 gjentar den avgrensede migreringen ved autentisert oppstart med samme unike nøkkel. Oppstart og nettleserflyt ble testet på nytt før publisering. Kontroll etter publisering bekreftet ny oppgave i kø, identiske inndata og filliste samt uendret opprinnelig svar.
- Neste kontroll er at kunsttråden leverer en ny selvstendig vurdering med læringsforslag, og at Lars kan velge begge svar i verkstedet. Ingen kunstnerisk vurdering eller stilgodkjenning er gjort i utviklingstråden.

## 2026-12-27 · 105 · Fra sammenligning til godkjente regler og tags · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v33, kildeversjon 8822552. Samme adresse. Ingen automatisk endring av stilkanon, godkjent stil eller historiske vurderinger.

- «Hva tar vi med videre?» viser stilpoeng per gruppe og skiller medaljer, forkastelser og manglende poeng. P2 og P3 sammenlignes hver for seg mot P1 og med den andre regelen til stede i P4. Tidligere kontroll med samme prompt og oppsett gir et anslag på variasjon. Dette er en praktisk tommelfingerregel, ingen statistisk sikker effekt. Lokalt råd blir å teste igjen ved færre enn to gyldige stilpoeng per gruppe, sprik, avvik i registrert tekst eller utslag innenfor observert kontrollvariasjon.
- Kunsttråden kan returnere validerte forslag i laering om å beholde, teste, justere eller fjerne konkrete uttrykk. Brukeren velger tekst, tag eller regel, alle motiver eller én motivtype. Bare eksplisitt godkjente endringer brukes i nye prompter fra stilutkastet. Angre siste valg under Stiloppskrift. Nye varianter med godkjente valg kan åpnes fra sammenligningen. Videreførte kontrollforsøk bruker sine frosne regler.
- Før publisering ble lokal beregning kontrollert med en eksisterende vurdering uten ny bildegenerering. Isolert Chromium med syntetisk KI-svar testet avvisning av ukjent regel, godkjenning, omlasting, nye prompter, angre og uendret original. Tester av motivomfang, erstatning, fjerning, motstridende og ufullstendige data, lagring og kø besto. En test lastet samme modul to ganger i samme testmiljø. Rettet til separat kontekst og kjørt på nytt.
- Gjenstår reell retur av laering fra kunsttråden, fysisk telefon og visuell kontroll i Midjourney. Ingen betalte kjøringer.

## 2026-12-27 · 104 · Bildebibliotek og valgte stilbilder i Midjourney · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v32, kildeversjon d207335. Samme adresse. Ingen brukerbilder er publisert og ingen lagrede vurderinger er endret av utviklingsarbeidet.

- Årsak funnet i v26. «Ny stil» skjulte GitHub-bildene og viste bare bilder i samme stil. Nå kan man åpne et søkbart bibliotek på tvers av stilene og velge flere tidligere opplastinger, prøveresultater, inspirasjonsbilder og GitHub-bilder. Ingen forhåndsvalg i ny stil. Medaljevalg og KI-utvalg er adskilt fra MJ.
- «Bruk i Styles» tar med tilknyttede offentlige kopier i én vektet --sref i forhåndsvisning og kopiert prompt. Koblingene fryses for nye runder. Tidligere runder beholdes. Gamle manuelle lenker finnes under avanserte valg.
- For private bilder klargjøres valgte PNG-kopier på maks 2048 piksler langs lengste side uten originalfilnavn. Last ned hver kopi, åpne GitHub fra verkstedet, last opp med uendrede navn og godkjenn på main. Dette gjør filene offentlige i Git-historikken. Site har ingen GitHub-skrivetilgang. Kontrollen leser råfilene og krever samsvar før lagring. Lag nye prompter etter tilkobling.
- Før publisering ble alle åtte stilfilene funnet i GitHub-mappen og én råfil lest. Første nettlesertest fant feil gruppering av eldre opplastinger. Biblioteket sjekker nå faktisk resultatserie. Isolert Chromium-test med simulert offentlig filserver besto med to opplastinger fra tidligere stil, GitHub-bilde, manglende og bekreftede kopier, kopiering, historikk, omlasting og bortvalg. Bygg, referansetester og oppslag etter nettbrudd besto.
- Det gjenstår å kontrollere faktisk publisering på GitHub og import i Midjourney, telefon og visuell vurdering. Ingen nye betalte kjøringer.

## 2026-12-27 · 103 · Anbefalinger per bilde og offentlige bildelenker · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v31, kildeversjon 752594a. Samme nettadresse. Vurderingskøen er lest uten å skrive til den. Ingen automatisk publisering av bilder eller endring av aktiv stil.

- Sammenligning bruker lagret stiltreff per bilde før avrunding. Over 9,5 gir anbefaling til moodboard. Fra og med 9,9 vises i tillegg valget om å vurdere privat stilreferanse eller bruke en offentlig lenke. Forkastede bilder utelates. Gullvalg følger tidligere praksis, andre anbefalte bilder krever aktivt valg.
- GitHub-filsider og rålenker til PNG, JPG, JPEG og WebP kan legges til i utkastet. Nye prompter får ett --sref med rålenker. Moodboardkode må fjernes først. Lenken valideres lokalt, tilgjengelighet og innhold må kontrolleres ved å åpne den. KI-analyse bruker opplastede bilder.
- Testet før publisering med bygg, grensetester og isolert Chromium med syntetiske vurderinger. Verifisert avvisning av feil vert, konvertering, fire prompter, moodboard uten gull, omlasting, privat valg, fjerning, ZIP, historikk og variantflyt. Første test leste køen for tidlig. Den venter nå på synlig købekreftelse og besto. Ingen betalt generering. Faktisk Midjourney-import, telefon og kunsttrådens neste vurdering gjenstår.

## 2026-12-27 · 102 · Fra vurdering til fire forsøk og moodboard-utkast · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v30, kildeversjon 6bce6bb. Samme nettadresse og tilgang. Listen med 14 vurderingsoppgaver var uendret etter publisering. Ingen ny vurdering, stilgodkjenning eller betalt bildekjøring.

- Vurderte enkeltmotiver med lagrede regler får et forsøkspanel. P1 gjentar prompten med høyest gjennomsnittlig stiltreff blant ikke-forkastede bilder. P2 og P3 får én tilleggsregel hver, P4 begge. Valg, forhåndsvisning og eksplisitt lagring i en ny runde. Sammenligning mot kontroll og opprinnelig prompt.
- Kunsttråden kan levere 2–5 strukturerte forslag med bildekilder, mål, begrunnelse, risiko og engelsk regel i forsok. Eldre svar får merkede lokale testforslag ved treff i begrunnelsene. Det er tekstregler, ingen ny bildeanalyse. For lite grunnlag kan gi færre enn to forslag. Kontroller mulige konflikter med eksisterende regler i forhåndsvisningen.
- Moodboard-utkast per stil med gullvalg, kilder, motivdekning, utelatelser og ZIP. Ingen automatisk overføring til Midjourney. Én scene teller som én type.
- Før publisering besto bygg, test av beregning og promptbygging med tidligere vurderingsdata, isolert Chromium-test med syntetisk KI-svar, rangering, valg, forhåndsvisning, lagring, gjenåpning, kontroll av original, utelatelse etter omlasting og ZIP-nedlasting. Første test ventet på et eldre rangeringsfelt. Rettet til synlig medaljeknapp og kjørt på nytt. Tester for tilgang, ugyldige forslag, kø, ny tilkobling, referanser, atlas, varianter og regelredigering besto.
- Neste kontroll er faktisk bruk i Chrome og på telefon, retur fra kunsttråden med oppdatert verktøy og sammenligning etter en brukerbestilt kjøring. Visuell kvalitet, blindprøve og godkjenning gjenstår.

## 2026-12-27 · 101 · Fire varianter av samme motiv · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v29, kildeversjon f5a7396. «Lag fire varianter» bruker én oversettelse, samme stilord, referansevekter, format og atlasvalg. Lokale kameraregler gir fire forslag med ulik vinkel, utsnitt og lys. Hver variant kan justeres separat. Hvis motivteksten selv angir en bestemt vinkel eller belysning, kan brukeren justere eller slå av tilsvarende regel.

- Kopier én eller alle. Lagring gir én runde med fire separate bildeplasser og regelsett. Sammenligning mellom variantserier følger P1–P4. Én scene teller fortsatt som én motivtype ved stilgodkjenning. Enkeltprompt og fire ulike motiver beholdes.
- Før publisering besto bygg, referanser, regler for alle fire motivtyper, server og avbrutt KI-oppslag. Isolert Chromium (390 og 1360 piksler) bekreftet separate prompter, uavhengig redigering av P2, kopiering uten lagring, felles lagring, opplasting til P4 og gjenåpning etter omlasting, samt av/på for atlas. Enkeltprompt med redigering og gjenåpning besto også.
- Ingen ekstern generering, kunstvurdering, fysisk telefontest eller KI-sammenligning av to ferdige variantserier. Ingen ny stilgodkjenning eller migrering.

## 2026-12-27 · 100 · Rediger regler før første lagring · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v28, kildeversjon d2bc96f. I v27 var første forhåndsvisning skrivebeskyttet. Under «Lag én prompt» åpner «Se og endre regler» nå en redigerbar liste før runden opprettes.

- Slå regler av og på, endre motivregel og stilord, legg til stilord eller tilbakestill. Teksten oppdateres med en gang. Atlas- og karaktertrekk kan slås av og på. Kanontekst og stiloppskrift forblir uendret.
- Valgene gjelder denne forhåndsvisningen. Kopier eller lagre før du endrer motiv, lager ny prompt eller laster siden på nytt. Kopiering oppretter ingen runde. Lagring beholder redigert tekst og regelvalg i runden.
- Bygg, server, referanser og avbrutt KI-oppslag besto før publisering. Isolert Chromium på mobil- og PC-bredde testet avkryssing, redigering, nytt stilord, sperre ved tomt felt, kopiert tekst mot forhåndsvisning, tilbakestilling, lagring, gjenåpning, atlas av/på/av og ny stil med syntetisk KI-svar. Ingen fysisk telefontest eller ny kunstvurdering.

## 2026-12-27 · 099 · Raseatlas følger avkryssingen · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v27, kildeversjon 75f4516. I v26 ble atlaset slått på ubetinget i enkeltmotiver. Egne tillegg aktiverte antrekk og relativ høyde. Feilen ble gjenskapt i Chromium med Felix og Ashendir.

- Nye enkeltmotiver, gjenbruk av godkjent stil og importerte motivplaner leser nå utkastets atlasvalg. Bare eksplisitt avkryssing aktiverer automatiske rase- og karaktertillegg. Forhåndsvisningen viser «Raseatlas av» eller «Raseatlas på». Egen motivtekst, manuelle regelvalg og lagrede prompter bevares. Lag en ny prompt for å få rettelsen.
- Bygg, referanser, server og avbrutt KI-oppslag besto. Før publisering testet vi enkeltmotiver i isolert Chromium med 390 og 1360 piksler. Av/på/av for Felix og Ashendir, dvergsmed med og uten anatomi og høyde, lagret historikk og omlasting besto. En test antok at tankestreken ble bevart i prompten. Den ble rettet til å kontrollere den faktiske beskrivelsen og høyden.
- Gjenbruk av aktiv stil og filimport er gjennomgått i kode, uten egen nettlesertest. Fysisk telefon er ikke testet. Ingen endring av kanon, lagringsformat eller KI-integrasjon.

## 2026-12-27 · 098 · Ny stil starter tom · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Privat Site v26 er publisert på samme adresse med samme eiertilgang og KI-integrasjon. Privat kildeversjon 258ec36. Ingen migrering eller endring av aktiv stil eller kanon.

- «Ny stil» starter uten navn, referanser, stilord, stilbeskrivelse, motivtekst, motivregler eller koder. Manglende navn fylles automatisk ved utprøving av KI-forslaget. Eksisterende utkast beholder sin tidligere flyt.
- KI får bare de 1–3 opplastede bildene som har medalje. Listen «Til KI» viser utvalget. Oppgaven lagrer en avgrenset filliste. Midjourney Styles styres separat. Kopier fortsatt bestillingen til kunsttråden.
- Før publisering besto bygg, referanse-, synkroniserings- og servertester. Isolert Chromium testet tomt utkast etter omlasting, sperret innsending uten medaljer, tre opplastinger med to medaljer, to originaler i køen, avvist oppslag på uvedkommende anker, syntetisk KI-retur, prompt, gjenoppretting og bytte til eldre stil med opprinnelige bilder og ord. V25-flyten ble også kjørt separat.
- Ekte kunstvurdering og fysisk telefon gjenstår. Moodboard er fortsatt neste utviklingsmål.

## 2026-12-27 · 097 · KI-assistert stildefinisjon, tags og regler · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Privat Site v25** viderefører v24 med samme adresse, eiertilgang og lagring. Kildeversjon 9931499 i privat Site-repositorium. Ingen datamigrering, endring i aktiv stil eller karakterkanon.

- Under Stilreferanser rangerer Lars bildene med medaljer uavhengig av Styles-vektene. «Send referanser til KI» låser en oppgave for utvalget og rangeringen. 1–32 bilder, maks 10 MB per bilde. Kopier KI-bestillingen til kunsttråden i ChatGPT. Det kreves fortsatt en chatmelding for å starte den visuelle vurderingen.
- KI henter originalene og returnerer norsk stilbeskrivelse, engelske tags, begrunnelser og bildenummer med save_style_definition. Felles, Portrett, Hverdagsliv, Landskap og Handling vises separat. Serveren validerer felter og kilder. Svaret hentes automatisk på trinn 1 og 2. Endret rangering eller bildeutvalg skjuler tidligere forslag.
- «Prøv i utkast» bruker felles stilord og relevante motivtillegg. Tidligere utkast kan gjenopprettes. Godkjenning er fortsatt separat.
- Før publisering besto bygg, referanse- og prompttester, avbrutt oppslag, eierisolasjon og lagring. Isolert Chromium med Miniflare, 390 og 1360 piksler, testet medaljer, to innebygde referanser og opplastet WebP, uthenting av originaler, avvisning av ugyldige kilder og dobbel lagring, omlasting, automatisk syntetisk svar, motivtillegg, endret rangering og gjenoppretting.
- Avvik: Delt forhåndsvisning fikk tidsavbrudd. Første klikk i isolert test overskred 6,5 sekunder. Ny kjøring med lengre tidsgrense besto. Sites-hjelpeskript manglet. Kilden ble hentet og sendt med Git. Første arkiv ble avvist før lagring fordi dist-prefikset manglet. Korrigert arkiv brukte samme bygg.
- Publisering bekreftet. Listen med ti tidligere KI-oppgaver var identisk før og etter. Denne chatten viste fortsatt gammel verktøyliste. Reserveveien via save_review med strukturert forslag ble derfor også testet isolert med syntetisk svar og besto.
- Gjenstår: ekte stilvurdering i kunsttråden, fysisk telefon og reelt nettbrudd. Deretter moodboard-kandidater før videre raseatlas. Ingen ny bildegenerering.

## 2026-12-27 · 096 · Enkeltmotiv og synkronisering publisert i privat Site · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Status** v24 publisert kl. 10.00 norsk tid. Kildehenting og publisering fungerte fra skymiljøet. Samme private Site, tilgang og nettadresse; ingen endring i databasen, filene eller aktiv stil. Ingen separat Chrome-utvidelse er nødvendig for funksjonene nedenfor.

- Trinn 3 har ett norsk motiv øverst, forhåndsviser én engelsk prompt, velger motivtype og format, og henter relevante rase- og personregler. Nøytrale motivregler hindrer at objekter fra tidligere prøver følger med. Avanserte motivvalg kan overstyres. Faste stilord, stilbilder, individuelle vekter og samlet stilvekt følger åpnet utkast. Begrenset lokal ordliste og tilgjengelig nettleseroversetter; engelsk tekst kan angis ved behov. Ekstern MyMemory-oversettelse bare etter eksplisitt valg.
- Kopiering oppretter ingen runde. Eksplisitt lagring oppretter en egen stabil scene-ID med låst oppskrift, motivtype og én prompt, egen bildeopplasting og rangering. Eldre firemotivrunder, referansepanelet og endringsforslag beholdes. Stilgodkjenning krever egne prøver på flere motivtyper.
- KI-køen prøver henteoperasjoner på nytt ved midlertidig feil og ved synlig fane/gjenopprettet nett. Lagret vurderings-ID følger bildet og den faktiske prompten, uavhengig av senere endring av medaljer. Sammenligningsvalg gjelder den konkrete runden; standard er eksakt forelder hvis den finnes, ellers velger man eksplisitt.
- Testet isolert i Chrome uten utvidelse: teltmotivet ga korrekt engelsk og begge karakterhøyder; kopiering opprettet ingen runde; lagring og opplasting opprettet én ny scene; egen medalje og innsending ble verifisert; syntetisk vurdering kom automatisk tilbake i sammenligning. Deretter ble kampscene lagret med riktig motivtype og format i første bildeplass, og gjenåpnet etter omlasting. Tidligere syntetiske prøver ble beholdt. Dette er ikke en ny visuell bildevurdering eller en test i Lars' private historikk.
- Bygg, serverens eierisolasjon og fil-/revisjonstester, regel-/referansetester og simulert avbrutt KI-oppslag med gjenopptak bestått. Produksjonspublisering bekreftet, fortsatt eiertilgang og KI-integrasjon. Alle åtte tidligere innsendte KI-oppgaver bekreftet uendret før/etter. Ingen testdata eller testinnlogging publisert.
- Gjenstår: faktisk runde fra Lars' telefon, kontroll etter reelt nettbrudd, full blindprøve, stilgodkjenning. Kopier teksten, velg stilbildene i Midjourney, og last tilbake resultatene. På PC kan den gamle lokale utvidelsen være aktiv; slå den av for å se den native visningen etter at lagring er fullført.

## 2026-12-27 · 095 · Én norsk scene gir én engelsk prompt · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Status** Testet i den eksisterende lokale Chrome-utvidelsen 1.2.2. Den private Siten er fortsatt v23. Tilkoblingen til den private Git-serveren på port 443 mislyktes også i denne økten.

- Brukeren valgte én scene som standard. I trinn 2 er de fire manuelle regelsettene sammenfoldet. I trinn 3 brukes ett norsk felt. Knappen «Lag én prompt» eller Ctrl + Enter lager én engelsk tekst med verkstedets egen promptbygger. «Runder og fire motiver» åpner den opprinnelige flyten.
- Oversettelse skjer lokalt i Chrome med en begrenset reserveordliste. Motivord styrer utsnitt, format og hvilke regler som passer. Karakterregister og raseatlas brukes ved treff i ny tekst. Stilbildene styrer aldri hvem som er med. Faste stilord, referanser og vekter leses fra det åpne utkastet. Bildene og innbyrdes vekter må velges i Styles i Midjourney.
- Norsk tekst kan hentes fra en tidligere runde uten å overføre gamle oversettelser. Fanen husker eget sceneutkast per stil ved omlasting. Ny tekst fjerner den forrige oversettelsen. Brukeren kan korrigere tekst, motivtype og utsnitt. Det opprettes ingen runde ved forhåndsvisning eller kopiering.
- Prøvd i Chrome med portrett, samtale, kamp, helfigur, arbeid og landskap. Rettet feiltolkning av kamp og spenning av armbrøst. Kontrollerte at elven ikke utløser alveregler, at aktører forsvinner ved bytte til landskap, og at to utkast viser egne vekter. Innlimt tekst samsvarte tegn for tegn med vist prompt. Antall tidligere runder var uendret. Trinnvalg lagres fremdeles av Siten.
- 149 lokale kontroller av scenefunksjonen og 18 simulerte synkroniseringskontroller bestått. Første synkroniseringstest ble startet fra feil mappe og ble kjørt på nytt fra riktig mappe. Ingen bildegenerering, bildeendring, betalt oversettelse, opplasting eller endring av godkjent stil.
- Neste oppgave er lagring av én scene som egen prøve i den private Siten. Motivet må ha en stabil identitet uavhengig av rekkefølgen i en runde. Kontroller opplasting, medaljer, vurdering, gjenåpning og tidligere firemotivrunder før utrulling. Blindprøven gjelder fortsatt.

## 2026-12-27 · 094 · Enklere stiloppskrift og prøvetegninger · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Status** Lokal Chrome-visning 1.1.1 er aktivert etter godkjenning. Publisert privat Site er fortsatt v23. Kildeserveren var utilgjengelig på port 443 ved to tilkoblingsforsøk. Ingen endring av den publiserte løsningen eller aktiv stil.

- Sammenholdt [Glibatrees metode](https://youtu.be/BeOl7JwCL7g), ImageRAG og arbeidsplanen. Felles stil og regler for bestemte motiver vises separat. Ingen ord eller bilder ble hentet inn i stilmalen fra ImageRAG.
- Trinn 2 viser kjent stiltekst på norsk, ett valgt motiv, utsnitt og tilleggsord. Trinn 3 viser ett motiv om gangen. Hvis bare ett har resultater, åpnes det først. Originale tekstfelt, kopiering, opplasting og full visning er beholdt. Fire tekstforslag behandles fortsatt i bakgrunnen.
- Testet i Chrome med både tomt utkast og lagret runde. Kontrollert bytte av motiv, visning av originaltekst, valg av nytt motiv, vekter, full visning og retur. Samme lagrede prompt. 18 simulerte tester av eksisterende synkronisering bestått. Fullstendige sikkerhetskopier før og etter har samme filer og identiske tidligere runder. Trinnvalg og oppstart av utkast lagres av verkstedet.
- Ingen ny generering, opplasting eller ny vurdering. Gjenstår å prøve endret motivregel gjennom en hel ny runde, støtte reelt enkeltmotiv, overføre til privat Site og kontrollere telefon. Blindprøve og brukerens stilgodkjenning gjenstår.

## 2026-12-27 · 093 · Kontroll av skygger og synkronisering · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Runde 10 ferdig vurdert. Fire originaler, samme motiv som i runde 9. Noe mer nyanserte skygger i enkelte varianter, men ingen fast seed eller sikker årsakssammenheng. Ingen stilgodkjenning. Bekreftet automatisk overgang fra kø til samlet vurdering og skylagring uten manuell oppdatering i Chrome. Nettbrudd ble ikke fremprovosert. Sammenligningen valgte runde 7 som standard og ble satt til runde 9 manuelt.

## 2026-12-27 · 092 · Skyggeprøve · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Runde 10 er lagret med fire urangerte originaler fra én Midjourney-jobb. Bare skyggefrasen ble byttet etter godkjenning. Samme motiv, stilreferanser, vekter 1:1:3 og --sw 100. Ingen fast seed i noen av de to promptene. Ti runder synlige. Ingen endring i aktiv stil. Retur av vurdering kan først testes etter rangering og kølegging.

## 2026-12-27 · 091 · Synkronisering · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Chrome viste «Failed to fetch» selv om vurderingen var ferdig. Ny innlasting etter full sikkerhetskopi hentet resultatet. Kontroll av begge kopier bekreftet alle tidligere felt i ni runder og samme kontrollsummer for 102 filer. Privat Git-vert var utilgjengelig på port 443. Ingen utrulling i Sites. Etter godkjenning er en lokal Chrome-utvidelse installert som gjentar avbrutte GET-kall. 18 simulerte tester bestått. Bekreftet resultatvisning etter oppstart. Automatisk retur for en ny køoppgave ved nettbrudd gjenstår å teste i drift.

## 2026-12-27 · 090 · Stilkontroll · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Runde 9 er ferdig vurdert. Fire originaler kontrollert mot begge hovedankre før medaljene ble åpnet. Tredje referanse overskred visningsgrensen. Lagring bekreftet på samme køoppgave. Gjentakende tap av mellomtoner i hud og lær begrunner ett forslag til skyggeordlyd. Ingen aktiv stilendring. Avventer godkjenning.

## 2026-12-27 · 089 · Import og metodekontroll · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

**Status** Runde 9 er klar for brukerens rangering. Fire originale PNG-filer fra én jobb er lagt inn på ett motiv i det private verkstedet. Kontrollert at prompten samsvarer med jobben, at referansene er låst til 1:1:3 med `--sw 100`, og at alle fire er urangert etter import. Skylagring bekreftet. Ingen ny generering eller KI-vurdering.

Sammenligning med [Glibatrees metode](https://youtu.be/BeOl7JwCL7g) viser at faste og valgfrie stilord er på plass. P2 krevde manuell tilpasning av utsnitt og fjerning av verktøy fra motivet. Verkstedet teller fortsatt fire motiver ved én prøve. Anbefaler en egen dialogregel og import av én faktisk kjørt prompt med tilhørende innstillinger. Stilordene er uendret. Fase 1 står åpen til blindprøve og uttrykkelig godkjenning. Neste steg er brukerens medaljer før uavhengig vurdering.

## 2026-12-27 · 088 · Kontrollert motivprøve · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Gjennomført én Midjourney-jobb med fire varianter av et nytt motiv med to personer i halvfigur. Faste stilord fra forrige runde beholdt. Kontrollert de tre referansene visuelt og lest av vektene 1:1:3 og --sw 100 etter innliming. Den ferdige jobben viser samme referanser, vekt 3 på tilleggsbildet, V9, 3:2 og sw 100. Ansiktene er lesbare, men enkelte trekk fra tilleggsbildet følger med. Nytt motiv gir ingen isolert måling av vekteffekt. Ingen stilgodkjenning.

## 2026-12-27 · 087 · Vurdering med tre referanser · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Alle 16 bilder i ny motivprøve vurdert og lagring kontrollert som done. Stiltreff 7,9/10 og totalscore 8,2/10. Portretter ligger nærmest referansene. Mørke scener mister mellomtoner i ansikt og lær. Ikke en kontrollert sammenligning med forrige runde fordi stilord og referanser er endret, faktisk vekting er usikker og rangeringen var kjent. Anbefaler ett nytt kampanjemotiv med verifiserte vekter før flere endringer. Ingen stil godkjent.

## 2026-12-27 · 086 · Private stilreferanser og synkronisering · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Stilen er fortsatt under arbeid etter Lars’ vurdering. Ved ny versjonskonflikt ble en full lokal sikkerhetskopi kontrollert. En separat leseøkt bekreftet samtlige bilder og rangeringer i den nye skyversjonen. Ingen historikk ble erstattet. Midjourney hadde annen vekt på en referanse enn verkstedet. Rettet blandingen i Chrome og kontrollert at tre referanser med avtalte vekter og samlet styrke beholdes ved innliming og ny innlasting. Ingen generering. Kopiering overfører fortsatt bare tekst når en lokal referanse brukes. Privat Git-vert for Sites var utilgjengelig på port 443. Ingen utrulling. Gjenstår å håndtere samtidige endringer uten overskriving og gjøre skillet mellom lagret blanding og kopiert tekst tydelig i verkstedet.

## 2026-12-26 · 085 · Stil på nye motiver · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Alle 16 originaler fra fire nye motiver er vurdert mot begge stilankrene. Lagret resultat kontrollert som done. Stiltreff og totalscore 8,6/10, begge uendret etter avrunding. Vurderingen var ikke blind etter gjenopprettingen. Moderne lamper og feil høydeforhold håndteres i motiv og målestokk. Anbefaling for #10 er å gå videre til praktisk karakterillustrasjon med godkjent feltprofil. Stiloppskriften er fortsatt en kandidat. Ingen endring av aktiv stil.

## 2026-12-26 · 084 · Gjenoppretting av motivprøve · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Versjonskonflikt etter parallelt arbeid i to nettlesere. Ny innlasting alene løste ikke konflikten. Kontrollerte sikkerhetskopien og gjenopprettet motivprøven fra originalene. Bekreftet alle 16 bilder og rangeringer mot sikkerhetskopien i en separat nettleser. Ingen stilendring eller ny KI-vurdering. Unngå parallelle endringer i samme verksted.

## 2026-12-26 · 083 · Ny motivprøve · [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)

Ny motivprøve opprettet fra kandidaten med 8,6/10 i privat Site. Fire nye prompter er klare. Kontrollert skylagring og låste stilvekter (Ashendir og Felix 1:1, --sw 100). Konturforslaget er utsatt. Ingen endring av aktiv stil. Fire tidligere vurderinger er ferdige. Ny bildeprøve gjenstår. Bruk de to første resultatene per motiv før rangering og vurder alle innsendte bilder.

Se [082](arbeidslogg-082.md) · [081](arbeidslogg-081.md) · [080](arbeidslogg-080.md).

## 2026-12-26 · [079 · Overlevering til Iron](arbeidslogg-079.md)

**26.12.2026 · Privat Site v20 er publisert. Neste steg er [#10 – test hele arbeidsflyten i Chrome](https://github.com/lastens/dnd-kampanje-art/issues/10).** Les [overleveringen til Iron](sites-overlevering.md). GitHub er kildearkiv. Videreutvikling på Pages og Supabase er avsluttet. Ingen ny stil er godkjent.

[078 · Sites v20](arbeidslogg-078-site.md) · [078 · API-test](arbeidslogg-078.md) · [077](arbeidslogg-077.md) · [076](arbeidslogg-076.md) · [075](arbeidslogg-075.md) · [074](arbeidslogg-074.md) · [073](arbeidslogg-073.md) · [072](arbeidslogg-072.md) · [071](arbeidslogg-071.md) · [070](arbeidslogg-070.md) · [069](arbeidslogg-069.md) · [068](arbeidslogg-068.md) · [067](arbeidslogg-067.md) · [066](arbeidslogg-066.md) · [065](arbeidslogg-065.md) · [064](arbeidslogg-064.md) · [063](arbeidslogg-063.md) · [062](arbeidslogg-062.md) · [061](arbeidslogg-061.md) · [060](arbeidslogg-060.md) · [059](arbeidslogg-059.md) · [058](arbeidslogg-058.md) · [057](arbeidslogg-057.md) · [056](arbeidslogg-056.md) · [055](arbeidslogg-055.md) · [054](arbeidslogg-054.md) · [053](arbeidslogg-053.md) · [052](arbeidslogg-052.md)

## 2026-12-25 · 032 · Felix i vertshuset som stilreferanse

Lars valgte [den siste versjonen av Felix](../anchors/style-boards/style-anchor-06.png), der han er mindre i forhold til bordet og benken. Original PNG er lagt til i ankerbiblioteket. Neste stilprøve bruker [Ashendirs feltprofil](../atlas/proever/halflinger/ashendir.webp) til proporsjoner, ansikt og klær.

## 2026-12-25 · 031 · Halflinggjeteren som stilreferanse

Lars valgte [første versjon](../anchors/style-boards/style-anchor-05.png) og vurderte stilen til 96 %. Original PNG er registrert i ankerbiblioteket. Den kortere varianten er ikke valgt. Første gjeter er for langstrakt som anatomisk modell. Neste prøve bruker [Felix’ feltprofil](../atlas/proever/halflinger/felix.webp) til ansikt, proporsjoner og antrekk i vertshuset.

## 2026-12-24 · 030 · M02b vurdert

I visningsrekkefølge har 1 store hengende ører og store øyne, 2 et mer voksent ansikt med svært brede ører, 3 kraftig nese og vannrette ørespisser, 4 de mest diskrete ørene, men kort underansikt og korte bein. Tærne er synlige i 1, 3 og 4 selv om prompten ber om støvler. Ingen valgt til moodboardet.

Neste kontroll er M02c med og uten C4-3. Vi kjenner ikke originaljobbens seed. Årsaken er fortsatt uavklart. Ingen generering eller publisering av bilder.

## 2026-12-24 · 029 · M01 og M02

Åtte innsendte varianter, nummerert innen hvert motiv. M01-3 har tydelig ansiktsmodellering og godt skille mellom pergament, hud og stoff. Kartet ligger flatt i alle fire. Ingen viser tydelig søm gjennom en bokrygg. M02-1 og 2 har store øyne, 3 svært brede ører og 4 runde kinn og kort underansikt. Ingen M02 valgt.

Lars etterlyser mer presise rasebeskrivelser. [M02b](../prompts/moodboard-mb1.md) endrer anatomiteksten. Årsaken til avviket er uavklart. Ingen nye bilder publisert, ingen generering og ingen endringer av aktive stilankre.

## 2026-12-24 · 028 · Fast mal og første utvalg til moodboard

[MB1](../prompts/moodboard-mb1.md) viderefører stilteksten og referansene fra F3 til fem nye motiv uten personreferanse. [Utvalgslisten](moodboard-mb1.md) inneholder kontrollparet med losen. I kontrollparet utelates stilvekt i begge forsøk fordi moodboards ikke støtter den. Oppdatert arbeidsplan og inngang fra forsiden. Første sammenligning er M01 og M02.

Bare tekst og dokumentasjon. Ingen generering, kredittbruk eller opprettelse av moodboard. Produksjonsmal og installert ferdighet er uendret.

## 2026-12-24 · 027 · Felix F3 vurdert

Fire [F3-varianter](../prompts/felix-f3.md) i visningsrekkefølge. Visuelt anslag fra hårtopp til såle delt på hårtopp til hake. [Trekvartprofilen](../atlas/proever/halflinger/felix-trekvart.jpg) ligger rundt fem hodehøyder. Hår, positur og perspektiv gir usikkerhet.

| Variant | Ca. hodehøyder | Vurdering |
| --- | --- | --- |
| 1 | 5,4 | Godt smil og kinnskjegg. Lengre nese og hake i profil. |
| 2 | 5,6 | Tydelig personlighet. Langstrakt kropp, spiss hake og overdrevet smil. |
| 3 | 5,0 | Nærmest proporsjonene og de kantete skyggene. Strengt uttrykk. |
| 4 | 5,3 | Beste helhet for Felix. Skjevt smil og gjenkjennelig lugg. |

Hodet er bedre balansert enn i F2. Møblene ser små ut i forhold til Felix, og ulik dybde hindrer presis kontroll av 86 cm. Neste forslag er å beholde F3-stilen og bruke et menneskebord i samme dybde som målestokk. Ingen publisering av bilder, ankerendring eller ny generering.

## 2026-12-24 · 026 · Halflingprofiler og F3

Lars ba om fire [OpenArt-profiler i raseatlaset](../atlas/proever/halflinger/README.md). Feltarkene for Felix, Hobnas, Brombar og Ashendir er lagt inn med fire vinkler hver. Registeret har individuelle høyder og filstier. Ingen endring av grunnrasens høydetabell.

[F3](../prompts/felix-f3.md) beholder stilreferansene og vektene fra F2. Mer presis anatomi, felles gulvfuge og separat trekvartbilde fra feltpakken. Prompten er klar. Ingen bildegenerering eller kredittbruk.

## 2026-12-24 · 025 · Proporsjoner før stilvekt

Lars presiserer at halflinger skal ha mer menneskelige voksenproporsjoner. Litt større hode, øyne, nese og ører kjennetegner gnomene. Dette følger [raseatlaset](../atlas/ark/smaafolk.md#halfling).

Ved visuell sammenligning fra hårtopp til hake relativt til helfiguren har [Felix i trekvart](../anchors/characters/felix-trekvart.jpg) omtrent fem hodehøyder, F2-4 knapt fire. Hår og vinkel påvirker anslaget. F2-4 er ikke en anatomisk referanse. F2-1 ligger nærmest i serien.

Neste anbefaling er å beholde stilvekten på 300 og presisere proporsjonene i motivteksten. Sammenlign ved samme tegnede høyde. Ingen ny generering eller endring av ankre.

## 2026-12-24 · 024 · Felix F2 sammenlignet med F1

Vurdert fire bilder i innsendt rekkefølge. F2-prompten la til [C4-3](../anchors/style-boards/candidate-c4-3.webp) som tredje stilreferanse i [F1](../prompts/felix-c4.md). Faktiske innstillinger og startfrø er ikke bekreftet.

| Variant | Observasjon |
| --- | --- |
| F2-1 | Godt smil og kjent kappe, men rundere kinn og skjeggstubb langs kjeven. |
| F2-2 | Tydelig hevet bryn og kinnskjegg. Myke kinn og nytt rustrødt hetteparti. |
| F2-3 | God materialtegning i nagler og underarmsbeskytter. Bredere nese og overdrevet glis. |
| F2-4 | Nærmest samlet med korte kinnstreker, kantete skygger og gjenkjennelig hårlugg. Stort hode og større øyne enn på feltprofilen. |

F2 er jevnere i positur og kappefarge. Ingen klar forbedring i ansikt og materialer gjennom hele serien. Benkene virker lave i forhold til Felix. Dybdeforskjeller hindrer sikker høydemåling. Anbefaler fortsatt kandidatstatus for C4-3 og en ny sammenligning med samme startfrø i begge oppsett. Ingen publisering av nye bilder eller endring av aktive ankre.

## 2026-12-24 · 023 · Felix i vertshuset F1

Fire innsendte [F1-varianter](../prompts/felix-c4.md) vurdert i visningsrekkefølge mot [Felix](../anchors/characters/felix-trekvart.jpg), dvergsmeden og C4-3. F1-2 er mitt valg for figurstil og positur. F1-1 ligger nærmest feltprofilen samlet.

| Variant | Observasjon |
| --- | --- |
| 1 | Kompakt figur, tydelige bryn, kjent rustning og kappe. Mykere ansiktsmodellering og ekstra skjeggstubb. |
| 2 | Tydelige skyggeflater i kappen, skarpt kinnskjegg og godt blikk over skulderen. Smalere ansikt og mer langstrakt figur. |
| 3 | Godt samspill med ildstedet. Større hode i forhold til kroppen og rundere ansikt. |
| 4 | Varmt og kaldt lys i rommet. Brun kappe, større øyne og mer fremtredende nese. |

Ingen sikker målestokk for 86 cm. Neste anbefalte prøve beholder stil og personreferanse og plasserer Felix og benkens nærmeste bein på samme gulvfuge. Ingen nye bilder publisert eller ankre endret. Faktiske innstillinger og kostnad er ikke bekreftet.

## 2026-12-24 · 022 · C4-3 og Felix

Lars valgte [C4-3](../anchors/style-boards/candidate-c4-3.webp) som kandidat til utendørs stilanker. Originalvedlegget er registrert uten endringer. [Felix i vertshuset](../prompts/felix-c4.md) er klar som stående prøve med C4-innstillingene. Ingen generering eller endring av aktive stilreferanser.

## 2026-12-24 · 021 · Gnomebudet C4 i Midjourney

Fire innsendte bilder vurdert i visningsrekkefølge mot dvergsmeden og [kvinneprofilen](../atlas/proever/gnom-01.md). C4-3 er mitt stilvalg. C4-2 viser gnomtrekkene tydeligst.

| Variant | Strek og lys | Gnomtrekk |
| --- | --- | --- |
| 1 | God strek i treverk og kappe. | Smal profil, langbeint silhuett. |
| 2 | Store svarte felt i stolpen, markerte skygger på klærne. | Kompakt, rund nesetipp og store øyne. Spissere hake enn på arket. |
| 3 | Nærmest smeden i skyggeflater, hånd, lær og metall. | God voksen profil, men smalere øyne og brattere ørespisser. |
| 4 | Tydelige folder, finere strek på hendene. | Voksent ansikt og store ører. Foroverbøyd positur gjør proporsjonene usikre. |

Alle viser utbrettet papir. Neste anbefalte prøve beholder stil og referanser og endrer bare beskrivelsen av den lukkede konvolutten. Faktiske parametere og kostnad er ikke kontrollert. Ingen nye bilder publisert eller ankre endret.

## 2026-12-24 · 020 · Gnomprofiler og gnomebud C3

Lars valgte mannsprofilen og ønsket litt større øyne og ører på begge gnomene. Oppdatert [kvinne](../atlas/proever/gnom-01.md) og [mann](../atlas/proever/gnom-02.md) med ChatGPT-bilder. Den tidligere kvinneprofilen er bevart.

C3 er en privat sceneprøve med den justerte kvinneprofilen som personreferanse og dvergsmeden som stilreferanse. Hetten er nede. Senket blikk skjuler noe av øynene. Lyset er varmere enn i C2. Ingen OpenArt-kreditter brukt. Avventer vurdering av scenen.

## 2026-12-24 · 019 · Publisert G1 og tegnet mannlig gnom

Lars godkjente offentlig publisering av [kvinnearket](../atlas/proever/gnom-01.md). Original PNG er lagt inn uten endringer. Laget en separat mannlig studie i ChatGPT-bilder med samme front- og sidevisning. Finwick ga rund nesetipp og markerte bryn, Brimop ga lett kroppsbygning og definert kjeve. Kontrollert øyehøyde, belte og grunnlinje visuelt. Mannsarket er privat og avventer vurdering. Ingen OpenArt-kreditter brukt.

## 2026-12-24 · 018 · Kvinnelig gnom forfra og fra siden

Lars godkjente G1-2 med større ører. Laget [to helfigurer](../atlas/proever/gnom-01.md) på ett ark i ChatGPT-bilder, 1254 × 1254 piksler. Kontrollert grunnlinje, øyehøyde, hake og belte visuelt. Den nye skjorten har tydeligere knapper og beltet avviker litt. Trekvartbildet er fortsatt personreferansen. Ingen endring av rasens høydetabell eller kampanjens stilankre. Ingen OpenArt-kreditter brukt.

## 2026-12-24 · 017 · G1-2 valgt for videre arbeid

Lars foretrekker G1-2 og ønsker 5–10 % større ører. Dette erstatter anbefalingen av G1-1 i post 016. Laget en privat prøve med ChatGPT-bilder med mål om ca. 8 % forstørrelse rundt ørefestet. Synlig øre stikker litt lenger ut. Det andre er skjult. Nøyaktig prosent er ikke målt. Små endringer i strek, ansikt og stoffolder gjør at originalen beholdes som utgangspunkt. Ingen nye bilder publisert eller raseankre godkjent.

## 2026-12-24 · 016 · G1 vurdert mot Finwick, Brimop og dvergsmeden

**Status** Fire innsendte [G1-varianter](../atlas/proever/gnom-01.md) vurdert i visningsrekkefølge. G1-1 er anbefalt for videre prøve. Ingen godkjent som raseanker.

| Variant | Anatomi | Tegnestil |
| --- | --- | --- |
| 1 | Best samlet. Rundere nesetipp, bredt ørefeste og lett kropp. Halsen virker lang. | Tydelige skyggeflater under kjeven og i foldene. Lysere og renere enn smeden. |
| 2 | Klarest middelaldrende. Markert kjeve, men smalere hode i forhold til skuldrene. | Korte ansiktsstreker og gode stoffskygger. |
| 3 | Smal nese og langstrakt silhuett gir et mer alvisk preg. | Blankere høylys på kinn og hake. |
| 4 | Kompakt silhuett, men mindre utstående ører og smalere nesetipp enn ønsket. | Gode konturer og dyp skygge under haken. |

Alle løfter haken, og synsvinkelen virker lav. Foreslått kontroll er G1-1 rett forfra med vannrett blikk, synlige ører og samme klær. Absolutt høyde kan ikke leses av bildene. Ingen ny generering, publisering av bilder eller endring av ankre. Faktiske innstillinger og opprinnelig kostnad er ukjent.

## 2026-12-24 · 015 · Første anatomiprøve for gnom

**Status** [G1](../atlas/proever/gnom-01.md) er klar for Midjourney etter bestilling fra Lars. Sammenlignet Finwick og Brimop med atlasprofilen og D&D 3.5. Beholdt C2-stil og parametere, fjernet miljø og utstyr. Kortere ørespisser prøves uten å endre raseprofilen.

Ingen generering, kredittbruk eller publisering av personbilder i denne økten. Neste steg er å vurdere ansikt, gnomtrekk, kropp og tegnestil hver for seg i første serie.

## 2026-12-24 · 014 · Gnomebudet C2

**Status** Fire innsendte varianter av [C2](../prompts/stilproever-02.md) vurdert i vedleggsrekkefølge mot dvergsmeden, mynthandleren B2-4 og [raseatlaset](../atlas/ark/smaafolk.md#gnome). Lars opplever at figurene avviker fra kampanjens gnomer.

| Variant | Tegnestil | Figurtrekk |
| --- | --- | --- |
| 1 | Nærmest. Klar skyggekant under hetten, markerte folder og korte tusjstreker på skinnet. | Ungt ansikt, lange vannrette ører og skjult hals. |
| 2 | God slitasje på tøy og vesker. | Brede, hengende ører og store gule øyne dominerer. |
| 3 | Nummer to. Tydelig strek i kappe og utstyr, mykere kinn. | Store øyne og liten hake gir et ungt preg. |
| 4 | Tydelige stoffolder, jevnere modellering av ansiktet. | Runde kinn og svært store øyne gir det mest barnlige uttrykket. |

C2-1 anbefales som stilprøve. Ingen godkjent som gnomreferanse. Ingen publisering av bilder, endring av ankre eller ny generering. Faktiske Midjourney-innstillinger, tidsbruk og opprinnelig kostnad er ukjent.

**Neste prøve** Behold stilen. Kontroller først et voksent gnomeansikt i trekvart vinkel uten hette mot Finwick, Brimop og atlaset. Vurder øyne, nesevinger, ører, kjeve og synlig hals før budet settes tilbake ved elva.

## 2026-12-24 · 013 · Mynthandleren B2

**Vurdering** Variant 2 og 4 er nærmest dvergsmedens tegnestil. Lars pekte på 4, som også er mitt førstevalg for strek og skyggeformer. Nummerering følger lenkerekkefølgen fra 1 til 4.

| Variant | Strek og skygger | Egen identitet | Stoff, mynt og rom | Avvik |
| --- | --- | --- | --- | --- |
| 1 | Delvis | Ja | Ja, rommet er mykt | Mange smale fargeoverganger i skjegget og tettere modellering i ansiktet. |
| 2 | Ja | Ja | Ja, bakgrunnen er dempet | Tydelige skyggeflater på kinn og hånd. Mer ornamentikk enn hos smeden. |
| 3 | Delvis | Ja | Ja | Runde lokker og mykere kinn. Mest leselig rom av de fire. |
| 4 | Ja | Ja | Ja, bakgrunnen er myk | Store skyggeflater og korte streker ved leddene. Øynene ser lukket ut, så mistanken er mindre tydelig. |

To av fire når den foreslåtte grensen. Sammenligningen med første B tyder på bedre stiltreff, men isolerer ikke effekten av referansene. Faktisk oppsett og kostnad er ikke bekreftet. Anbefalt neste steg er [C2 uten endringer](../prompts/stilproever-02.md). Ingen bilder er publisert og ingen aktive ankre er endret.

## 2026-12-24 · 012 · Samlet plan etter Glibatrees metoder

**Status** Retningen er fast. [Arbeidsplanen](arbeidsplan.md) samler fire leveranser i én rekkefølge og knytter dem til Glibatrees egne metodebeskrivelser. Første ferdige scene er planlagt med Felix og Ashendir ved peisen.

- Neste prøve er bare [mynthandleren B2](neste-proeve.md). Bruk eksisterende serie hvis den finnes. Teksten og parametrene er beholdt fra forrige plan. C2 avventer vurderingen.
- Avklar stilen før moodboard, nye vinkler og større grupper. Bruk eksisterende personark før eventuell video. Lokale feil behandles separat fra felles stilavvik.
- Ingen bilder generert, ingen kreditter brukt og ingen nye bilder publisert. Det foreligger ingen ny godkjenning. Aktiv stilmal, ferdighet og tekniske kontrollinstrukser er bevart.

## 2026-12-24 · 011 · Dvergsmeden som figurstil

Lars foretrekker prøven av dvergsmeden og har gitt tillatelse til å publisere den. [Originalen](../anchors/style-boards/style-anchor-04.webp) er registrert som stilreferanse for [B2 og C2](../prompts/stilproever-02.md).

- Samme motivbeskrivelser, V9, 3:4, stilvekt 150 og stylize 250. Dvergsmeden er lagt til ved siden av vertshuset med lik relativ vekt.
- Ingen nye bilder generert eller kreditter brukt. Aktiv stilmal og installert ferdighet er uendret. Neste vurdering gjelder ansikt, skravering og skyggeformer i begge prøver samt om personlige kjennetegn fra smeden følger med.

## 2026-12-24 · 010 · Elvebudet og ny vurdering av A–C

**Status** Lars opplever at prøvene spriker i stil. Samlet stiltest er ikke bestått. Ingen av de tre er valgt som stilanker. [Vertshuset](../anchors/style-boards/style-anchor-02.png) er fortsatt hovedreferanse.

- **Korrigering av 008 og 009.** Vurderingen la for stor vekt på fargepalett og lys. Smeden har brede, kantede skyggeflater. Mynthandleren har tett skravering i hud og skjegg. Budets ansikt har store øyne og myke toneoverganger. Ulik alder, rase og bildeutsnitt gjør det vanskelig å isolere årsaken.
- **C, silhuett og motiv.** Kappe, brev, rødt segl og elvebredd er leselige. Figuren virker yngre enn den voksne gnomen i bestillingen. Høyden kan ikke måles sikkert.
- **C, strek, lys og materialer.** Kjølig utelys fungerer. Pålen og metallbåndene har tydelig strek. Siv, ferge og himmel er langt mykere enn rommet i hovedreferansen. I vertshuset er selv flaskene bak disken tegnet med leselige konturer.
- **Anbefalt kontrollprøve.** Behold samme vertshus, utsnitt, plassering og lys. Prøv én figur om gangen med samme relative detaljnivå. Bruk et godkjent ansiktseksempel for å styre figurtegningen før flere motiver produseres.
- Kun visuell vurdering av innsendt bilde. Faktiske modellinnstillinger og kostnad er ukjent. Ingen bilder publisert eller stilinnstillinger endret.

## 2026-12-24 · 009 · Visuell vurdering av prøve B

**Status** Mynthandleren er vurdert mot dvergsmeden, vertshuset og [stilmanualen](stilmanual.md). Stiltreffet er sterkest mellom de to figurene. Ingen bilder publisert eller ankre endret.

| Kontroll | Vurdering | Observasjon |
| --- | --- | --- |
| Silhuett og skala | Delvis vurdert | Hånd og mynt leses tydelig mot mørk bakgrunn. Utsnittet viser ikke hele kroppsbygningen. |
| Strek | Mindre avvik | Konturer og kantede skyggeflater ligner smedens. Kinn, skjegg og hender har tettere skravering. Alder og nærmere utsnitt forklarer noe av forskjellen. |
| Lys og farge | Bestått | Kjølig vindu, varmt lys på hud og dempede rødfarger passer vertshuset. Bakgrunnen har langt mykere kanter enn i hovedreferansen. |
| Materialer | Bestått | Broderi, ring, skjegg og mynt skilles tydelig i forgrunnen. |
| Motivtrohet | God med små avvik | Han gransker én mynt og holder den andre hånden over pungen. Skjegget er rufsete og jakken rødere enn beskrevet. |

- Innsendt resultat. Modellinnstillinger og kredittbruk er ikke bekreftet.
- Behold oppsettet til C. Se om landskapet får dybde gjennom enklere linjer og lavere kontrast eller gjennom kraftig uskarphet. Vurder bakgrunnen separat fra figurstilen.

## 2026-12-24 · 008 · Visuell vurdering av prøve A

**Status** Ett innsendt bilde vurdert mot [dvergsmeden](../prompts/stilproever.md) og [stilmanualen](stilmanual.md). God kandidat til videre sammenligning. Ingen endring av aktive ankre.

| Kontroll | Vurdering | Observasjon |
| --- | --- | --- |
| Silhuett og skala | Bestått visuelt | Bred overkropp, korte bein og kraftige støvler gir tydelig dvergsilhuett. Eksakt høyde er ikke målt. |
| Strek | Bestått | Tydelige ytterkanter og fine, avbrutte streker på skjorte, dør og mur. Bakrommet er mykere enn i vertshuset. |
| Lys og farge | Bestått | Varm smie og kjølig dagslys på steinen gir dybde. |
| Materialer | Bestått | Skarpe metallreflekser, slitte lærkanter og myke stoffolder leses separat. |
| Motivtrohet | Avvik | Redskapet ender i en krok. Et separat hengsel i tangkjeftene er ikke tydelig. Kinnmerket ligner mer et kutt enn et gammelt brannarr. |

- Oppsettet i prøve A er planlagt for Midjourney V9. Faktiske parametere og kredittbruk er ikke bekreftet. Bildet er ikke publisert her.
- Behold felles stiltekst til B og C. Vurder deretter om bakgrunnens detaljnivå bør justeres på tvers av motivene. Ved ny A-prøve, presiser hengslets to plater, bolthull og ledd samt arrets uregelmessige, tilhelede overflate.

## 2026-12-24 · 007 · Vertshuset som stilreferanse

**Status** [Stilmanual 1.0](stilmanual.md) og [fire Midjourney-prompter](../prompts/stilproever.md) er utarbeidet. Ingen bilder er generert eller vurdert i denne runden. Ingen kreditter brukt.

- Kontrollert vertshusbildet mot GitHub-versjonen. Hentet seks fargeprøver og brukt utsnitt av tre, stein, vindu og peis. Skilt personidentitet og utskiftbart utstyr fra felles tegnestil.
- Lagt opp tre nye prøvefigurer med støtte i raseatlaset. Valgt originalen av Ashendir til stilkonvertering fordi vi kan sammenligne konkrete ansiktstrekk, klær, bue og håndgrep.
- [Arbeidsplanen](arbeidsplan.md) prioriterer nå prøve A–D før videre karakterproduksjon. Beholdt tekniske tester for utsnitt og tilbakeføring. Aktiv stilmal, installert ferdighet, ankre og originalbilder er uendret.
- Neste vurdering gjelder om alle tre NPC-ene oppleves som tegnet av samme illustratør, og om Ashendir fortsatt er gjenkjennelig. Noter avvik før eventuelt stilbytte.

## 2026-12-24 · 006 · Felix Blackwood i vertshuset

**Status** [Feltprofil og åtte utsnitt](../anchors/README.md#felix-blackwood) klare. [Midjourney-prøven](../anchors/midjourney.md#felix-blackwood-i-vertshuset) er skrevet, men ikke generert.

- Profilark 01 D, 2048 × 1711. Fire helfigurer, to ansikter, rustning og støvler. Visuell kontroll av alle utsnitt. Kilde, koordinater og filidentitet i registeret.
- Første scene bruker vertshuset som miljø og stil, samt Felix i trekvart i helfigur og nærbilde. Feltprofilen viser ingen våpen. Aktiv stilmal og ferdighet er uendret.
- Ingen generering eller kredittbruk. Kontroller etter første prøve at Felix vises én gang, er 86 cm i scenens målestokk og beholder kinnskjegg, ansikt og antrekk.

## 2026-12-24 · 005 · Ankerbibliotek og Midjourney-prøver

**Status** [Galleri](../anchors/README.md) med tre originaler og tolv tekniske utsnitt. [Fem testoppsett](../anchors/midjourney.md) for manuell bruk.

- Kontrollerte Git-filidentitet og dimensjoner for originalene. Inspiserte utsnittene visuelt og utvidet bueutsnittet til begge ender var med. Registrerte kildekoordinater i [index.json](../anchors/index.json).
- Vertshuset er stilmål i sceneprøvene. Ingen endring i aktiv stilmal, personreferanser, atlas eller installert ferdighet. Ingen nye upubliserte originaler er lagt ut.
- Inntil fire Edit-bilder per oppsett. Ingen bildegenerering, ingen kreditter brukt. Midjourney-resultatene er ikke vurdert.
- Neste prøve er Ashendir i vertshuset med sammenligning av strek, skala, ansikt og grep. Felix er første prioritet for nye publiserbare karakterreferanser. Teknisk test i arbeidsplanen står fremdeles åpen.

## 2026-12-24 · 004 · Raseatlas med bilder og anatomiske kjennetegn

**Status** [Raseatlaset](../atlas/README.md) er kontrollert lokalt. Referansene er eksempler for anonyme voksne. Ingen ny karakter eller stilreferanse er godkjent.

- Utvidet det eksisterende registeret fra 47 til 48 profiler. Tallfellow fikk egen oppføring fordi 3.5 oppgir en nedre høydegrense på fire fot. De 47 opprinnelige målesettene er bevart. Personopplysninger og individuelle unntak er utelatt fra den offentlige utgaven.
- Lagt inn [grunnrasene i 3.5](../atlas/phb-35.md), 12 oppslag, søk med alias og sammenligning av to profiler. Kildene er oppført i [kildelisten](../atlas/kilder.md). 40 portretter, 40 figurutsnitt og 30 supplerende bilder ble åpnet og gjennomgått. Bildene vises fra kildenes nettsteder. Åtte varianter bruker katalogbilder av grunnrasen, og enkelte har egne tilleggsillustrasjoner.
- Kontrollert 84 høyde- og masseverdier mot 3.5 SRD, 384 interne lenker og samsvar mellom JSON og 15 Markdown-sider. Testet alle 48 valg samt søk og nullstilling i Chromium med lokale kopier av bilde- og registerdata. Kontrollert visningen ved 390 og 1140 pikslers bredde.
- Første nettleserstart feilet fordi Chromium manglet i testmiljøet. Testene ble kjørt med en separat Chromium-installasjon. Ett verktøygenerert anker i kodeblokken ga feilvarsel i første lenketest. Etter avgrensning til atlasets egne ankre besto kontrollen.
- Ingen bildegenerering eller bruk av OpenArt-kreditter. Egne tegnede ark per rase og eventuell godkjenning gjenstår. Enkelte kilder viser bare deler av kroppen. Ingen endring i stilmal, karakterark, installerte instrukser eller fremdrift for lokale bilderettelser.
- Neste arbeid med atlaset er å vurdere egne visninger forfra og i profil for rasene som mangler fullstendige studier. Skill generiske eksempler fra personreferanser.

## 2026-12-24 · 003 · Arbeidsplan opprettet

**Status** Klar for teknisk test. Utgangspunktet er [prosjektversjonen før arbeidsplanen](https://github.com/lastens/dnd-kampanje-art/tree/f611b6e966bb1169ca2b66d8b7a4fb59aaee50bd).

- Lagt inn arbeidsplan, testkriterier, logg og instrukser for videre prosjektarbeid.
- Kontrollert format, dimensjoner og SHA-256 på de tre bildefilene nedenfor. Originalen er JPEG med PNG-filnavn. Aktiv stil og karakterreferanse er uendret.
- Ingen kode for automatisk tilbakeføring er implementert eller testet. Ingen ny generering eller kjøp av ImageRAG-abonnement i denne arbeidsøkten.
- Neste oppgave er trinn 1 i planen. Registrer pikselavvik og resultater for feiltestene i neste post.

## 2026-12-24 · 002 · Innstrammet Ashendir

**Status** Lagret som egen stilreferanse `style-anchor` i OpenArt. Avventer vurdering før eventuell aktivering i kampanjen.

- Nano Banana Pro, bilde til bilde, 2048 × 2048, i «Legacy – feltprøver». Arbeidsfilen er lagret som `style-anchor.png`. Sammenligningsarket heter `Ashendir-tre-versjoner.png`.
- Fregnene er borte og uttrykket virker mer voksent. Øynene er smalere enn på originalen. Ingen pikselmåling bekrefter at resten av bildet er identisk.
- **Korrigering for begge prøver** Det ble sendt inn to referanser per bestilling. OpenArt-resultatene viser bare én oppføring i `inputImages` per kjøring, henholdsvis Hobnas og første Ashendir-prøve. Bruk av originalen via ekstern lenke er uavklart. Dette beviser heller ikke at den ble utelatt.
- Prisanslag var 40 kreditter per prøve ved valgte innstillinger. Faktisk belastning er ikke bekreftet.

## 2026-12-24 · 001 · Første stilprøve

**Status** Gjennomført og sammenlignet visuelt med originalen.

- Nano Banana Pro, bilde til bilde, 2048 × 2048. Målet var Hobnas' detaljnivå med Ashendirs identitet, positur og utstyr.
- Tydeligere hår, strek og materialer. Fregner, større øyne og yngre ansiktsuttrykk ga avvik. Beslutning om ny prøve med strammere føringer for ansiktet.

### Kontrollsummer for de opprinnelige bildefilene

| Fil eller prøve | SHA-256 |
| --- | --- |
| [Ashendir, 4096 × 4096](../anchors/style-boards/style-anchor-01.png) | `d9c7fd4dee3ff44a80998d007d6271595610c2692a13636f687ee6c27820f057` |
| Første prøve, PNG | `159cd9066b31948353cc2b05a15b8b840da1c73f0d083e13159cc03ea213259c` |
| Nytt stilanker, PNG | `f80530d26863750508d98a5d1616bd26c4f5652e71cd83f4f1add7a325073b27` |

## Mal for neste post

```markdown
## ÅÅÅÅ-MM-DD · NNN · Kort oppgavetittel

**Status** Planlagt / pågår / testet / avvist / godkjent

- Mål og trinn i planen
- Kilder, versjon og bekreftede referansebilder
- Utført arbeid, modell, innstillinger og resultatfil
- Testresultater, endrede piksler utenfor masken og visuelle avvik
- Tidsbruk, prisanslag og eventuell bekreftet belastning
- Beslutning og hvem som godkjente eventuell endring
- Neste konkrete oppgave
```

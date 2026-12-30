# Legacy-verkstedet · status 30.12.2026, v98

[Arbeidsplan](arbeidsplan.md) · [Arbeidslogg](arbeidslogg.md) · [Overlevering](sites-overlevering.md) · [Akseptanse #10](https://github.com/lastens/dnd-kampanje-art/issues/10)

## Hvor står vi?

Versjon 98 er publisert på den eksisterende private ChatGPT Siten. GitHub er fortsatt dokumentasjon, offentlige referanser og historisk kildearkiv; **den aktive applikasjonen og dens private data ligger i Sites**. Lokal Legacy.html, Pages og Supabase er ikke produksjonsutgaven. Behold adresse, tilgang, eksisterende bilder og runder. Ikke opprett en ny installasjon.

Forrige offentlige arbeidslogg var v71 den 28.12. Denne statusen samler utviklingen frem til v98. Det er en oversikt over funksjoner, ikke en påstand om at alle mellomversjoner er separat verifisert.

| Område | Levert | Gjenstår |
| --- | --- | --- |
| Stilverksted | Redigerbart hierarki av miljø, objekter og motiv; positive og negative uttrykk, separate stil- og moodboardvalg, før/etter-differanser, historikk, separate prøver og KI-vurdering. | Stabil stil på ulike motiver og formell blindprøve. Ingen ny produksjonsstil er endelig godkjent. |
| Raseatlas | Rasespesifikke og arvede hode-/kroppstags, negative uttrykk og eksplisitt godkjente regelforslag. Individuell variasjon og ansiktshår skal ikke ukritisk gjøres til raseregler. | Visuell kontroll av de aktuelle rasene og dokumentasjon av hva som faktisk virker i MJ. |
| Karakterproduksjon | Norsk registrering, strukturert kjønn/rase/underrase og visuell aldersgruppe, individuell høyde, fritekst for hår, ansikt, kropp og antrekk. Oversettelse til engelsk; én sammensatt negativliste for ny tegning. Referanseark med portrett til venstre og samme helfigur til høyre. | Kontrollere faktisk oversettelse og treff i V9; godkjente identitetsbilder skal ikke automatisk bli stilankre. |
| Fag-KI | Egen visuell fagchat i Siten, fagprompt direkte på karaktersiden og arbeidskort i atlas og karakterbibliotek. Fungerende prompter beholdes som bevis; forslag til regler godkjennes enkeltvis. | Bekrefte nye direkte API-funksjoner med små, reelle innsendte eksempler. |
| Godkjent karakter | Eget kort med godkjente referanser, visningssilhuetter, dra-og-slipp samt filvelger, tidligere bilder arkivert ved erstatning. KI-vurdering mot karakterkort/atlas og andre valgte identitetsbilder. Godkjente situasjonsbilder og personlig utstyr. | Reell mobil-/PC-kontroll og bildebasert vurdering. Når ingen separat identitetsreferanse finnes, oppgi at vurderingen bygger på tekstprofilen. |
| Animasjon til stillbilder | Separat animasjonsfane med faktiske startbilder, norske målbilder, 1–3 videoprompter ved behov, midlertidige videoer knyttet til riktig prompt, KI-uttrekk og manuell korreksjon. | Første verifiserte gjennomkjøring med virkelig MP4 og faktisk KI-svar; deretter kontroll av brukbare situasjonsbilder i scene. |
| Arsenal og scener | Eksisterende egne prøver og kort er beholdt. Godkjent personlig utstyr kan registreres på karakteren; det brukes ved eksplisitt valg av utstyr i produksjonen. | Ferdig scene og kontroll av identitet, skala, stil, utstyr og naturlig plassering. |

## Karakterarbeidsflyt fra v97–98

1. **Produser karakter.** Lag grunnark, vurder prøvene og velg faktisk identitet. Del grunnarket i enkeltbilder. Karaktertekst og gjeldende atlas/stil er separate kilder; bruk V9 til ny tegning og Edit-modellen når en godkjent identitet skal bevares. Ingen automatisk godkjenning.
2. **Animasjoner og stillbilder.** Velg ett ekte startbilde. Skriv ønskede målbilder (for eksempel profil, skeptisk uttrykk eller en bestemt holdning). KI fordeler dem på høyst tre klipp med maks tre sammenhengende mål per klipp. Ikke press inn positurer som er utenfor startbildets utsnitt. Statisk kamera, naturlig bevegelse og tydelige holdte positurer. Bruk særskilte video-innstillinger, normalt Low Motion og batchstørrelse én. Se [offisiell videoveiledning](https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video).
3. Last ned originalvideo fra Midjourney og legg den i riktig promptplass. Videoene ligger midlertidig i nettleserøkten, ikke i det varige bildebiblioteket. Verkstedet samler opptil 12 nummererte bilderuter og sender kontaktarket, relevant karakterkontekst og eventuelt klippets frosne startbilde til KI ved eksplisitt bestilling. Valgte originale rammer lagres som kandidater med tidspunkt, prompt og begrunnelse. Ved målstyrt uttrekk velges høyst én rute per mål; manglende mål rapporteres for de analyserte rutene og kan informere en senere prompt. Ingen video genereres av selve verkstedet.
4. **Godkjent karakter.** Velg selv hvilke referanser og situasjonsbilder som er godkjent. Arkiver tidligere referanser ved utskifting. Registrer personlig utstyr separat. KI-vurdering, medaljer og KI-uttrekk godkjenner aldri bilder automatisk.

## Teknisk beslutning og sikkerhet

Private Sites beholdes som eneste aktive vertsmiljø, med eksisterende skylagring og eieravgrenset tilgang. Den offentlige GitHub-utgaven er ikke en kopi av privat kode eller prosjektdata. Den eksisterende serverintegrasjonen mot OpenAI Responses API brukes kun ved eksplisitt bestilling i UI; modell og resultat er atskilt fra autoritativt karakterkort, atlas og stil. Bakgrunnsvurdering fortsetter bare for innsendte, markerte oppgaver; feil skal ikke automatisk utløse nye betalte kall. Det må ikke opprettes separat ekstern database eller publiseres private bilder, private lenker, prompts, persondata eller nøkler.

## Kontroller og neste leveranse

**Bekreftet:** v95–98 er publisert på samme private Site. Bygg og automatiserte regresjonstester bestod, blant annet isolerte bildeplasser, arkiv, scope for regler, norsk karakterregistrering, strukturert KI-retur og uendret historikk. V97–98s bildeuttrekk er kontrollert med simulerte bilderuter og API-svar, inkludert eksakt måltilordning, manglende mål, korrekt karakter, opprinnelige rammer og ingen automatisk godkjenning. Dette er ikke en verifisert reell video- eller fysisk enhetstest.

- [ ] Bruk én eksisterende kort MP4; ett faktisk synlig målbilde og ett fraværende mål. Bekreft riktig originalramme og tidspunkt, og at det andre merkes «Ikke funnet» uten å overskrive godkjente bilder. Hvis målet finnes i videoen, men ikke blant valgte stillbilder, undersøk sampling og valg før ny MJ-kjøring. Hvis målet mangler i videoen, juster regien.
- [ ] Kontroller dra-og-slipp på PC, filvelger på telefon og gjenåpning av samme karakter og tidligere referanser. Test uten å endre eierens godkjente bilder.
- [ ] Kontroller én full norsk→engelsk karakterprompt med relevante positive/negative uttrykk og ett reelt visuelt KI-svar mot korrekt referanse.
- [ ] Lag én scene med to etablerte karakterer på samme dybdeplan og faktisk godkjente referanser. Sammenlign strek, skyggeflater, farger og identitet; ikke la stilpoeng kompensere for feil karakter.
- [ ] Gjennomfør [fase 1-blindprøven](../studio/fase-1.md) og innhent uttrykkelig stilgodkjenning. Hold #10 åpen til akseptansen er dokumentert.

**Prioritet:** én gjennomført virkelighetstest av den nye karakter- og videoflyten før flere funksjoner. Bruk eksisterende bilder/video fremfor å bestille nye på måfå.

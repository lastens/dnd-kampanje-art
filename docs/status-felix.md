# Felix · kontroll av første produksjonsløp

1. januar 2027 · [Arbeidsplan](arbeidsplan.md) · [Logg](arbeidslogg.md)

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

## Slik kontrolleres leveransen

1. Åpne Raseatlaset og velg rase. Under «Bilder og prompter som virker» skal et bilde kunne kobles til originalprompt, kilde og notat. Et eksempel blir ikke automatisk en raseregel.
2. Åpne Karakterbyggeren og velg Felix Blackwood, Portrett + helfigur 1. Kontroller karakterkortet og at redigert 11 er ansiktsanker. Ingen tallfestet alder skal gjettes.
3. Åpne Rasetags og forhåndsvis anbefalingen. Kontroller voksen halfling, 86 cm, fem hodehøyder, smale skrånende skuldre, korte ben, mørkebrunt hår, blågrå øyne, skjevt smil, tydelig kinnskjegg og glatt hake.
4. Kontroller brun naglerustning, to messingspenner, mørk olivengrønn kappe med hetten nede, lærbeskyttere, fingerløse hansker, lysebrune bukser, oppbrettede støvler og tomme hender.
5. Kontroller portrett til venstre og helfigur til høyre, 3:2, gjeldende profil og V9. Én samlet `--no` skal dekke valgte utelukkelser uten å fjerne kinnskjegget. Ingen ekstra stilreferanse.
6. Bruk først godkjent forhåndsvisning i aktiv prompt. Lagre, last på nytt og sammenlign kopiert tekst ordrett, inkludert 86 cm. Bekreft at redigert 11 faktisk er vedlagt i Midjourney V9 som **Edit with prompt**, ikke som inspirasjon eller V7 Omni Reference. Kontroller eksplisitt 3:2 i bildeinnstillingene eller `--ar 3:2` før innsending: Edit Model bruker ellers formatet fra første vedlagte bilde. En intern kobling er ikke bevis på at bildet er vedlagt der, og MJ-forhåndsvisning kan være deaktivert ved vedlegg. [Midjourneys dokumentasjon om Edit Model](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model).

## Testgrense

Automatiske kontroller omfatter blant annet karakterkort, ansiktsreferanser, halflinggrunnlag, rasetagvalg og promptbygging. Produksjonsbygget gikk gjennom. Den lagrede prompten ble brukt som kontrollgrunnlag. Endelig mobiltest, lagring og gjenåpning i brukerens økt, overføring til Midjourney og visuell godkjenning gjenstår. Ingen ny kjøring er bestilt. Privat kildekode, bilder og fullstendige produksjonsprompter holdes utenfor dette arkivet.

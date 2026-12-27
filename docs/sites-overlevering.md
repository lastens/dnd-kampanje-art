# Overlevering til Iron · Legacy i ChatGPT Sites

**27. desember 2026 · Neste oppgave [#10](https://github.com/lastens/dnd-kampanje-art/issues/10)**

**Start i den private Siten «Legacy-verkstedet», versjon 24. [Arbeidslogg 096](arbeidslogg.md) dokumenterer publiseringen.** [Rangering først og nye motiver](arbeidslogg-082.md). [Instruks til videre chat](chat-instruks-legacy.md). [Vurdering og ny runde fra KI-forslag](arbeidslogg-081.md). [Publiseringslogg v20](arbeidslogg-078-site.md) og [rettelse v21](arbeidslogg-080.md) dokumenterer videreføringen og gjenopprettingen av referanser i trinn 2–4. Koden for denne versjonen ligger i privat kilderepositorium. Filene i `studio/` er historisk referanse. Fortsett i eksisterende Site med samme tilgang.

Åtte tidligere innsendte KI-vurderinger er kontrollert før/etter publisering. En lokal fullflyt med én scene, opplasting, medalje og syntetisk KI-retur er verifisert uten Chrome-utvidelse; neste kontroll gjelder ekte Midjourney-resultater fra telefon og reelt nettbrudd. Bruk «Send til KI-vurdering» i Sites og deretter «Vurder siste runde» i chatten. Knappen oppretter en privat oppgave.

## 27. desember 2026 · Én scene direkte i Siten

V24 erstatter behovet for lokal Chrome-utvidelse. Trinn 3 → beskriv ett norsk motiv → «Lag én prompt» → «Kopier prompt» → «Lagre som prøverunde og last opp bilder». Referansebilder og vekter i Styles må velges manuelt. Scene-ID, motivtype, prompt, oppskrift, referanser og vurdering lagres sammen. Firemotivrunder beholdes. Sammenligning bruker eksakt forelder eller et eksplisitt valg i den aktuelle runden; KI-oppslag prøves på nytt ved nettfeil. Bruk den åpne oppskriften og egne formater uten å gjenbruke konkrete objekter fra eldre motiver. Test fysisk iPhone og etter reelt nettbrudd før vi kaller synkronisering fullstendig verifisert. Ingen stil er aktivert.

## Beslutning og avgrensning

Lars vil finne en gjenkjennelig tegnestil på tvers av motiver og bruke verkstedet i vanlig Chrome på PC og telefon. Han skal kunne be om vurdering her i chatten. Første leveranse er én komplett prøverunde i Sites. Historiske runder trenger ikke flyttes. Behold dem privat der de ligger.

Vi avslutter videreutvikling på GitHub Pages og Supabase. Automatisk lagring fungerte ved ny opplasting. Det som stoppet arbeidet var at en eldre fane viste en annen versjon, at tilgang til filoversikten ikke gav en pålitelig vei til å se bildene i chatten, og at den automatiske modellvurderingen krevde separat API-betaling. Den første opplastingen fra telefonen skjedde før automatisk lagring. Årsaken til at den manglet i skyen ble aldri endelig fastslått.

GitHub er kildearkiv og arbeidsplan. Behold eksisterende Pages, Supabase, nøkler og data uendret. Ingen privat eksport, signert lenke eller nøkkel skal inn i GitHub. Ingen separat API-betaling eller ny ekstern database som forutsetning for Sites.

## Første prøve i Sites

1. Samle referanser, stiloppskrift, prøvetegninger, finjustering og godkjenning i samme arbeidsflyt. Vis brukeren hva som skjer ved neste klikk.
2. Bruk [Ashendir](../anchors/style-boards/style-anchor-01.png) og [Felix](../anchors/style-boards/felix.webp) som stilbilder med lik vekt, samlet `--sw 100`. Dvergsmeden er ute. Skill stil fra identitet, anatomi og oppsett. Raseatlaset er av under stilprøven. Senere skal det kunne slås på per motiv.
3. La Lars beskrive motivet på norsk. Vis fire engelske prompter med synlige, valgbare regler og tags. Behold skillet mellom kopiering med `--sref` og Midjourney på nett med bilder i Styles. Kontroller faktisk kopiert tekst og begge vektene.
4. Bruk gjerne de fire motivene fra runde 13 som kontroll. P1 er en eldre alvemagiker, P2 en kvinnelig menneskeeventyrer, P3 en handelslandsby ved elven og P4 en dverg mot en ork på et vertshus. Test fire bilder per motiv. Vis alle fire samlet med forstørrelse, gull, sølv, bronse, avvisning og mulighet til å angre.
5. Hold brukerens rangering, tekniske målinger og visuell KI-vurdering adskilt. Vurder kunstnerisk kvalitet, anatomi der relevant, motivtreff og stiltreff på 0–10 med korte begrunnelser. Sammenlign kontur, skravering, skyggeformer, detaljnivå og farger mot begge referansene.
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

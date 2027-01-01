# V188 – eksakt Edit-kilde og sterkere stilvurdering

Publisert privat 01.01.2027 kl. 23:30 norsk tid. Samme Site, eiertilgang, lagring og tidligere bilder.

## Edit av en kandidat

- Under hvert karakterbilde: «Edit-resultater» → «Legg inn Edit av dette bildet». Last opp selve redigeringen, lim inn faktisk Edit-prompt og eventuell direkte bilde-URL.
- Originalens eksakte bytes kopieres til en uforanderlig privat kilde med originalprompt, URL og SHA-256. Redigeringen får egen bildelagring og metadata. Originalbildet kan senere erstattes uten at tidligere Edit-versjoner mister kilden.
- Original og redigering vises side om side. Ved eksplisitt godkjenning følger originalkilden, originalprompt/URL, faktisk Edit-prompt og redigert URL med til portrett-/grunnarkkortet. Ingen automatisk godkjenning eller overskriving av tidligere vurderinger.

## KI-modell for stil

- Nye stilvurderinger og karaktervurderinger der stil er valgt bruker **GPT-6.3 Astra, medium reasoning**, med bildeinput. Favorittlisten er fortsatt begrenset til eierens 1–4 utvalgte portretter. Stilspesifikk fag-KI (stilkontroll av referanser/moodboard/utvalg) bruker samme modell.
- OpenAI beskriver Astra som flaggskipet for design og kompleks analyse. [Modellsiden](https://developers.openai.com/api/docs/models/gpt-6.3-astra) og [modellvalg](https://developers.openai.com/api/docs/guides/model-selection) fremhever også GPT-6.1 Terra for konkret visuell tolkning; disse er generelle anbefalinger, ikke et bevis på samsvar med eierens eksakte tegnestil. Astra er et begrunnet førstevalg, ikke en validert vinner i kampanjen.
- Standard kortkontekst-priser for Astra per million tokens er USD 8 input, 0,40 cached input, 40 output. Estimatet i vurderingen bruker modellens sats. Allerede påbegynte tidligere vurderinger beholder sin frosne modell og kostnadsestimat. Ingen automatisk fallback eller ny betaling ved modellfeil.
- Foreslått neste faglige kontroll, bare etter eksplisitt bestilling: bruk samme eksisterende eier-rangerte kandidatsett og stilbilder til blind A/B mellom Astra og GPT-6.1 Terra; mål faktisk samsvar og begrunnelser, ikke bare poengsnitt. Ingen ny MJ-kjøring trengs.

## Kontroll

Build og native publisering V188 bekreftet. Isolerte tester: bevart original og separat Edit-byteinnhold, faktisk prompt/URL, uendret frosset KI-rapport også etter bytte av originalplass, godkjenning av Edit med riktig originalkilde. Modellrutingen, riktig kostnadsestimat og videreføring av eksisterende Terra-jobb er bekreftet med syntetiske forespørsler. Regresjoner for portretter, favorittvurdering, atlas og animasjoner bestått. Faktisk API-tilgang/visuell vurderingskvalitet i produksjon, og mobilflyt, gjenstår. Ingen betalt KI- eller MJ-kjøring startet.

[Tidligere V187](status-v187.md) · [Arbeidsplan](arbeidsplan.md) · [Arbeidslogg](arbeidslogg.md)

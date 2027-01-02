# Legacy-verkstedet v192 – 2. januar 2027

**Status:** Publisert privat kl. 11:17 norsk tid på eksisterende Site. Ingen endring i lagrede karakterkort, stiloppskrifter, bilder, godkjenninger eller tidligere kjøringer.

## Endringer
- Karakterproduksjon bygger som standard én enkel engelsk motivbeskrivelse fra karakterkortet. Rase én gang, individuelle trekk, utsnitt og synlige klær. Ingen automatisk innsetting av klasse, ekstra rasetags eller lange negative lister. Høyde, kropp og håndanatomi utelates i portrett, beholdes i helfigur når oppgitt.
- Med moodboard eller stilreferanse aktiv brukes referansen og høyst ett kort mediumuttrykk fra oppskriften. Uten referanser brukes den valgte tekstbaserte stiloppskriften. Avansert valg, av som standard, legger tilbake lagrede rasetags, ekstra karakterregler, negative tags og stilord. Eksisterende detaljer og historikk er bevart.
- Portrett kan velge Standard eller Draft på nett. Draft gir én jobb med 24 kandidater, uten Thinking, Repeat eller SD/HD-parameter. Last opp bare ønskede kandidater eller alle; 1–4 valgte favoritter sendes til eventuell betalt KI-vurdering. Kandidatplass 1–24, faktisk prompt, URL og godkjenning følger samme eksisterende bildearkiv. Standard Repeat og portrett + helfigur uendret i antall.
- Eksakt portrett brukt til videre Edit beholdes. Ingen avviste kandidater blir godkjent automatisk.

## Kontroll
- `site-character-first.mjs`: enkel standard, ingen gjentatt rase, ikke unødvendig anatomi/negativer, stilreferanse kontra tekst, ekstra regler eksplisitt, Draft og eldre Repeat.
- `site-180-flow.mjs`: 24 plasser, faktisk kildeprompt på bilde 24, bare valgte favoritter i simulert KI-payload. Tidligere 18 flyter, Repeat og Edit-proveniens bestått.
- `site-run-hits`, `site-approved-characters`, `site-npc-norwegian`, `site-atlas-flow`, `site-character-translator`, `site-worker`, bygg og diffkontroll bestått.
- Publisering verifisert. Faktisk brukerflyt i publisert nettleser, nye MJ-resultater og stil-/identitetsakseptanse gjenstår. Eieren avviste tre separate portrettkandidater som feil person; ikke bruk dem som identitetsreferanser. Ingen betalt KI/MJ-kjøring utført av verkstedet i denne arbeidsøkten.

[Kildegrunnlag for V9](../studio/midjourney-v9.md) og [oppløsning/Draft](https://docs.midjourney.com/hc/en-us/articles/35577175650957-Resolution).

# Arbeidslogg for kampanjeillustrasjoner

[Arbeidsplan](arbeidsplan.md) · [Prosjektinstrukser](../AGENTS.md) · [Aktiv stilmal](../prompts/master-style.md)

Sett nyeste post øverst. Bruk dato i norsk tid og løpenummer. Skill gjennomført kontroll fra planlagte tester. Loggen er offentlig.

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

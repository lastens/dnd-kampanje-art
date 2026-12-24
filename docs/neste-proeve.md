# Neste prøve · Mynthandleren B2

**Én jobb.** Finn ut om smedens tegnestil overføres til et helt annet ansikt. Hvis du allerede har kjørt B2, bruk det eksisterende resultatet. Vent med gnomebudet.

| Figurens strek og skygger | Rommets strek og materialer |
| --- | --- |
| <img alt="Dvergsmeden" src="../anchors/style-boards/style-anchor-04.webp" width="215"> | <img alt="Vertshuset" src="../anchors/style-boards/style-anchor-02.png" width="460"> |

**Lars gjør dette** — Kjør teksten under én gang i Midjourney via `/imagine` og del hele den første serien i chatten. På nettsiden kan du legge [vertshuset](../anchors/style-boards/style-anchor-02.png) og [dvergsmeden](../anchors/style-boards/style-anchor-04.webp) i Style Reference med like vekter. Da stopper du teksten før `--sref`. Hold øvrige innstillinger lik første B-prøve.

```text
An aging, portly human merchant with a neatly trimmed copper-red beard and an expensive plum wool doublet sits at a wooden tavern table. He squints at a single silver coin pinched between thumb and forefinger, one eyebrow lifted, his other hand covering a leather purse. Waist-up view with both hands clearly visible. Cool light through a leaded window catches the coin, warm lamplight grazes the embroidered cuffs. Hand-inked 2D fantasy comic illustration, expressive tapered black contours, finer broken interior lines, broad muted earth-tone color shapes, restrained cel shadows, sparse material-specific hatching, clear silhouettes, light and contact shadows grounded in the scene, small accents of saturated color. --ar 3:4 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp
```

**Assistenten gjør dette** — Sammenlign alle variantene med smeden i lik ansiktsstørrelse. Se også på bakgrunnen i helfigur eller hel komposisjon. Før én linje per variant i [loggen](arbeidslogg.md). Registrer faktisk oppsett hvis det er kjent. Bruk «ja», «nei» eller «uklart».

| Variant | Ligner strek og skygger på smedens? | Er han fortsatt en egen person? | Er stoff, mynt og rom leselige? | Første synlige avvik |
| --- | --- | --- | --- | --- |
| B2-… | | | | |

- **Se på kinn og hender.** Søk tydelige skyggeflater og korte innvendige streker. Rynker og skjegg er tillatt. Se om tett skravering overtar modelleringen.
- **Se etter overføring av feil detaljer.** Arr, smieverktøy og smedens ansikt skal ikke følge med. Den mistenksomme handelsmannen skal fortsatt granske mynten.
- **Skill stil fra tegnefeil.** En skjev mynt registreres som en lokal feil. Ikke skriv om stilmalen av den grunn.

**Én beslutning etterpå** — Hvis minst halvparten av variantene både treffer figurstilen og bevarer egen identitet, og Lars mener uttrykket er riktig, prøver vi [C2](../prompts/stilproever-02.md) uendret. Dette er en foreslått arbeidsgrense for å unngå å velge ett tilfeldig lykketreff. Ett enkelt bilde gir bare en foreløpig vurdering.

Ved svakt treff velger assistenten ett gjennomgående avvik og endrer bare én del av malen. Ved vedvarende tett skravering kan første forsøk være å erstatte `sparse material-specific hatching` med `broad clean shadow shapes on cheeks and hands, fine broken ink strokes reserved for seams and hair`. Sammenlign samme motiv igjen. Etter to runder uten klar bedring, stopp og sammenlign de beste og svakeste utsnittene før mer generering.

[Arbeidsplan](arbeidsplan.md) · [Stilmanual](stilmanual.md) · [Første prøve B](../prompts/stilproever.md)

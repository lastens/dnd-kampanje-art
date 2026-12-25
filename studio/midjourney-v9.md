# Midjourney V9 i Legacy

[Verksted](README.md) · [Ashendir A/B](stilproeve.md) · [48 raseeksempler](atlas-eksempler.md) · [Prøveinnstillinger](style.json)

**Bruk V9 til tegnestil og komposisjon.** Midjourney gjorde V9 til standard 9. desember 2026. Modellen følger mer detaljerte beskrivelser og gjengir små gjenstander og overflater bedre ifølge [versjonsoversikten](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version). Velger du **Edit with prompt**, bruker Midjourney den oppdaterte **V8.2 Edit Model**, også når V9 står valgt. Derfor tester vi strek og personlikhet hver for seg.

## Velg riktig rolle for bildet

| Du vil styre | På [Create](https://www.midjourney.com/imagine), under Imagine-feltet | Praktisk bruk |
| --- | --- | --- |
| Strek, farger og lys | [Styles → Uploads](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) | Juster bidraget fra hvert stilbilde eller samlet styrke med `--sw`. |
| Ansikt, kropp eller gjenstand | [Attachments → Edit with prompt](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model) | Standardvalget for nye vedlegg. Opptil fire Edit-bilder. Første bilde styrer formatet hvis du utelater `--ar`. |
| Motiv, farger eller komposisjon | [Attachments → Use for inspiration](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Inspiration-Images) | Beskriv sluttbildet. `--iw` gjelder bare disse bildene, fra 0 til 3 med 1 som standard. |

## S1-V9 · første stilprøve

1. I **Settings → Version** velger du V9. I **Image → Resolution** velger du **Standard**. Slå av **Thinking** og **Personalization**. Fjern tidligere stilvalg og alle bilder under **Attachments**.
2. I **Styles → Uploads** velger du [04 · dvergsmeden](../anchors/style-boards/style-anchor-04.webp) og [05 · gjeteren](../anchors/style-boards/style-anchor-05.png). Gi bildene lik innflytelse. Lim inn nettversjonen av **Ashendir ved kartet** uten bildelenker og kjør A.
3. Kontroller at 04 og 05 fortsatt er valgt. Legg bare til [06 · Felix](../anchors/style-boards/style-anchor-06.png) i **Styles** og kjør B med nøyaktig samme tekst. Sjekk at samlet stilvekt er uendret.
4. Sammenlign alle fire bildene i hver serie. Følg ytterkonturen inn i ermefoldene, se på skyggen ved kjeven og se etter ulik glans på lær og stål. Vurder ansikt og kroppsform separat mot [feltarket](../atlas/proever/halflinger/ashendir.webp). Gjeterens lange bein er ikke anatomisk fasit.

Felles innstillinger for Ashendir er `--v 9 --ar 3:4 --sd --sw 300 --stylize 250 --seed 37219`. Verdiene er et forsøk i Legacy. [Stilvekt](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) styrer hvor sterkt referansene påvirker bildet. [Stylize](https://docs.midjourney.com/hc/en-us/articles/32196176868109-Stylize) styrer modellens kunstneriske frihet. Begge går fra 0 til 1000 med standardverdi 100. En felles [seed](https://docs.midjourney.com/hc/en-us/articles/32604356340877-Seeds) gir samme utgangspunkt for sammenligning. Den lagrer verken identitet eller stil.

**I Discord** bruker du alternativet med `--sref` og direkte bildelenker skilt med mellomrom. Bruk én metode per jobb. For Edit-bilder er parameteren `--edit` etterfulgt av én til fire bildelenker. V9 støtter verken `--oref`, `--ow` eller `--q`. Hold private filer og adresser utenfor offentlige kanaler. Vanlige Create-resultater kan bli synlige for andre. Se [Midjourneys personvernvalg](https://docs.midjourney.com/hc/en-us/articles/28014645615373-Keeping-Your-Creations-Private).

## Etter stilprøven

- **Overføring.** Prøv samme stilvalg på fergestedet og revelåsen. Hold losen utenfor [moodboardet](https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards). I kontrollparet med losen brukes samme stilbilder og tekst uten `--sw` og `--sv` i begge. Bare B får `--p` med koden fra én bestemt jobb. Tavlens ID følger senere endringer. `--stylize` styrer bidraget fra tavlen.
- **Karakterer og arsenal.** Bruk én godkjent vinkel som Edit-bilde. Be om én endring om gangen, for eksempel «Show the same crossbow from behind. Preserve the stock angle, stirrup and sling mounts.» Åpne et eksisterende bilde i **Create** eller **Organize**, eventuelt en opplastet original i [Edit](https://www.midjourney.com/editor). Skriv endringen i **Describe changes to make…**. [Select, Reframe og Add](https://docs.midjourney.com/hc/en-us/articles/33329329805581-Modifying-Your-Creations) styrer område, utsnitt og inntil tre ekstra bilder i tillegg til originalen.
- **Scener.** Lag plassering, positurer og lys i V9. Bruk resultatet som bilde 1 i **Nano Banana Pro**. I peisscenen bruker vi Felix i trekvart til venstre som bilde 2 og Ashendir i profil til høyre som bilde 3. Sjekk blikkretning, overlapp og føtter mot samme gulvplan. Grensen på fire Edit-bilder gjelder Midjourney.

## Før du bruker mer GPU-tid

**Standard** gir fire bilder per jobb. A og B koster samlet omtrent to GPU-minutter i SD. **Draft** gir 24 mindre bilder på nettet, nyttig for å lete etter komposisjoner. **Thinking** (`--thinking`) kan prøves når en vanskelig handling glipper, med omtrent 2,5 GPU-minutter per V9-jobb i SD. **Run batch as HD** genererer bildene på nytt og kan endre detaljer. Velg **4K Upscale** når du vil forstørre ett bestemt SD- eller HD-bilde, og sjekk ansikt og utstyr igjen.

Kildene er kontrollert mot Midjourneys dokumentasjon 25.12.2026, inkludert [oppløsning](https://docs.midjourney.com/hc/en-us/articles/35577175650957-Resolution) og [anslått GPU-tid](https://docs.midjourney.com/hc/en-us/articles/32016412137741-GPU-Speed-Fast-Relax-Turbo). S1-V9 er fortsatt en uprøvd bildeoppskrift.

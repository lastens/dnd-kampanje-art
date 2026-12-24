# Legacy – Forgotten Chains · fast Midjourney-mal MB1

[Arbeidsplan](../docs/arbeidsplan.md) · [Utvalg og kontroll](../docs/moodboard-mb1.md) · [Visuell stilmanual](../docs/stilmanual.md)

**Status** Fast mal for første utvalgsrunde. Begynn med M01 og M02. Se dem sammen før resten kjøres. Dette er vår utprøving av [Glibatrees tre trinn](https://www.youtube.com/watch?v=cGjHUhZv7-E). Vi har valgt motivene, vektene og vurderingskriteriene.

## Fra én setning til ferdig prompt

1. Skriv motivet og én synlig handling. For steder og gjenstander beskriver du hva øyet møter først.
2. Angi utsnitt og proporsjoner. Hent rasetrekk fra [atlaset](../atlas/README.md). Gi nye personer en egen silhuett.
3. Velg et par materialer og én detalj som forteller noe om bruken. Beskriv hvor lyset kommer fra og hva det treffer.
4. Sett inn den engelske motivteksten i malen. Bruk 3:4 for figur, NPC og monster, 16:9 for sted og scene, 1:1 for gjenstand og token. Behold alt annet gjennom serien.

```text
[Subject and action]. [Framing and proportions]. [Materials and distinctive detail]. [Setting and directional light]. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar [ratio] --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Stilteksten og parameterne kommer fra [F3](felix-f3.md). [Dvergsmeden](../anchors/style-boards/style-anchor-04.webp) styrer figurstreken, [vertshuset](../anchors/style-boards/style-anchor-02.png) gir miljøet, og [C4-3](../anchors/style-boards/candidate-c4-3.webp) prøves som tredje referanse. C4-3 er fortsatt kandidat. Ingen personreferanse i denne serien. Slå av annen personalisering. Bruk hver ferdige linje én gang i Midjourney. Ikke legg til de samme referansene en gang til i grensesnittet.

## M01 · Kartbinderen

```text
A middle-aged human mapbinder with a long angular face and close-cropped black curls draws a linen thread taut through the spine of a leather atlas. Half-length view, both hands visible. Worn indigo sleeves, brass thimble, curled parchment. A shaft of late afternoon light crosses the workbench in a cool stone workshop. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Se på kinn, fingre og bokrygg ved siden av dvergsmeden. Har hud, skinn og metall hver sin overflate?

## M02 · Halflingen på heia

```text
A solitary adult male halfling shepherd pauses on a windswept heath, one hand resting on an ashwood crook. Full figure, lean adult build, roughly five head lengths tall, visible neck, small pointed ear tips, brown eyes of ordinary size. A patched russet wool coat lifts in the wind. Pale morning sun catches the wet grass beneath slate clouds. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Kontroller voksen kjeve og hode mot halflingarkene. Se etter samme strek i ull og ansikt ute i dagslys.

## M02b · Samme gjeter med tydeligere anatomi

Bytt bare anatomibeskrivelsen fra M02. Behold de tre stilbildene. Bruk [feltprofilene](../atlas/proever/halflinger/README.md) til sammenligning etterpå. For nye NPC-er beskrives voksen alder, kropp og lemmer, ørefeste, øyne og kjeve ut fra raseatlaset før antrekket. Velg individuelle trekk separat.

```text
A solitary adult male halfling shepherd pauses on a windswept heath, one hand resting on an ashwood crook. Full figure, standing upright. A wiry middle-aged man in miniature, about five head lengths from crown to soles. Defined jaw, weathered cheekbones, narrow brown eyes beneath low brows, straight nose. Short ears lie close to the skull with just a slight point at the upper rim. Visible neck, lean shoulders, slim wrists, long shins and proportionate boots. A patched russet wool coat lifts in the wind. Pale morning sun catches the wet grass beneath slate clouds. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Kontroller ørenes plassering, ansiktsform og forholdet mellom hode og kropp hver for seg. Ved samme avvik, sammenlign M02b med og uten C4-3 med lik seed i paret. Det tester om stilbildet bidrar til formen.

## M02c · Kontroll av gnomebudet som stilreferanse

De fire M02b-bildene er vurdert i [utvalgslisten](../docs/moodboard-mb1.md). Bruk samme seed i begge jobber. Hvis originaljobben har en kjent seed, kan den brukes i B i stedet for 37219, med den opprinnelige M02b-jobben som A. Ellers kjøres begge linjene under. Sammenlign alle fire varianter per serie. Dette er en utforskende prøve.

**A · Med C4-3**

```text
A solitary adult male halfling shepherd pauses on a windswept heath, one hand resting on an ashwood crook. Full figure, standing upright. A wiry middle-aged man in miniature, about five head lengths from crown to soles. Defined jaw, weathered cheekbones, narrow brown eyes beneath low brows, straight nose. Short ears lie close to the skull with just a slight point at the upper rim. Visible neck, lean shoulders, slim wrists, long shins and proportionate boots. A patched russet wool coat lifts in the wind. Pale morning sun catches the wet grass beneath slate clouds. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp --seed 37219
```

**B · Uten C4-3**

```text
A solitary adult male halfling shepherd pauses on a windswept heath, one hand resting on an ashwood crook. Full figure, standing upright. A wiry middle-aged man in miniature, about five head lengths from crown to soles. Defined jaw, weathered cheekbones, narrow brown eyes beneath low brows, straight nose. Short ears lie close to the skull with just a slight point at the upper rim. Visible neck, lean shoulders, slim wrists, long shins and proportionate boots. A patched russet wool coat lifts in the wind. Pale morning sun catches the wet grass beneath slate clouds. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --seed 37219
```

Vurder ørelengde og -vinkel, synlige voksenproporsjoner og øyestørrelse før strek og lys. Hvis begge seriene avviker, prøv deretter en annen kroppsbeskrivelse uten «in miniature». Hold det forsøket separat.

## M03 · Skogstrollet

```text
A solitary lanky forest troll crouches beside a shallow stream, carefully freeing a tiny kingfisher from a tangle of roots. Full figure, long knuckled fingers, mossy grey skin, a broken tusk and a faded rope belt. Copper leaves catch a narrow beam of sunlight under the dark alder canopy. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 3:4 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Er handlingen lesbar i liten størrelse? Se om hud og røtter skilles med strek og skygge.

## M04 · Fergestedet

```text
An empty riverside ferry landing after a rainstorm, wide establishing view from the muddy bank. A plank ramp leads to a timber tollhouse on stone stilts, a heavy chain dips into the river, distant wooded cliffs fade into mist. One amber lantern reflects in cold blue water. Empty scene, no characters. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 16:9 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Sammenlign treverk, vann og avstand med C4-3. Sjekk at tusjstreken holder også uten en figur i forgrunnen.

## M05 · Låsen med revehodet

```text
A single antique iron padlock shaped like a sleeping fox, its curled tail forming the closed shackle. Close three-quarter view on a scarred oak tabletop, entire silhouette visible. A polished brass keyhole, chipped black iron and one tiny garnet eye. Low window light grazes the metal and casts a crisp shadow across the grain. Expressive hand-inked fantasy comic illustration, bold tapered black contours, angular cel-shaded shadows, broken interior ink lines, restrained crosshatching, beautifully observed material wear, muted earthy colors, rich atmospheric depth, warm highlights against cool shadows --ar 1:1 --v 7 --stylize 250 --sw 300 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-04.webp https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/candidate-c4-3.webp
```

Se etter korte metallreflekser, tydelig silhuett og treverk som kan høre hjemme i vertshuset.

## Når vi justerer

Gjenta ett svakt motiv med én endring. Behold utsnitt, versjon og referanser når du tester tekst. Ved store ører på tvers av raser kan du prøve samme motiv uten C4-3. Før avvik og det nye forsøket i utvalgslisten. Lag en ny malversjon først når samme forbedring går igjen på et annet motiv.

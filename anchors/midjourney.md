# Seks Midjourney-prøver

[Til biblioteket](README.md) · [Edit Model](https://docs.midjourney.com/hc/en-us/articles/48495453462797-Edit-Model) · [Style Reference](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) · [Versjoner](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version)

Disse er testforslag. Ingen av promptene er kjørt i Midjourney. I Discord bruker du hele linjen i promptfeltet til `/imagine`. På nettsiden velger du V9 og legger bildene i de angitte rollene i oppgitt rekkefølge. Bruk teksten frem til `--sref` når bildene er lagt til i grensesnittet. Første Edit-bilde styrer normalt formatet, derfor er formatet angitt eksplisitt.

V9 bruker den oppdaterte V8.2-modellen for redigering. Velg opptil fire Edit-bilder. Bruk gjerne ett stilbilde først. Ved flere stilbilder blandes uttrykkene. I V7 kan én Omni Reference brukes i stedet for Edit. Unngå å blande V7- og V9-syntaks i samme jobb.

Kontroller identitet, skala, grep og bueender mot kildene. Ved feil i våpenet kan et separat utsnitt gå til Nano Banana Pro. En tekstinstruks alene låser ingen piksler. [Plan for lokal kontroll](../docs/arbeidsplan.md).

## Felix Blackwood i vertshuset

**Edit** – 1. [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png) · 2. [Felix · Skrått forfra](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/felix-trekvart.jpg) · 3. [Felix · Ansikt i trekvart](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/felix-ansikt-trekvart.jpg)

**Style Reference** – [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png). Bruk én figur. Benkesetet skal nå omtrent til hoften.

```text
Preserve the wide tavern in image 1, including the stone arch, blue window, tables and fireplace. Add just one person: Felix Blackwood, an adult male halfling, 86 cm tall, standing on the flagstones at the left end of the foreground bench. The seat reaches his hips. Show him head to toe, turned slightly toward the fire, glancing back with a crooked, mischievous smile. Match the compact build and outfit in image 2 and the face in image 3: tousled dark hair, pointed ears, neat sideburns and expressive brows. Keep his studded brown leather armor, dark hooded cloak, tan trousers and cuffed boots. Empty hands, unarmed. Draw him with the tavern's fine black ink contours, muted earth colors and restrained cel shading. Amber light from the right, cool window light from the left, contact shadows under both boots. --ar 16:9 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/felix-trekvart.jpg https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/felix-ansikt-trekvart.jpg
```

## Ashendir i vertshuset

**Edit** – 1. [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png) · 2. [Ashendir i felt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png) · 3. [Ashendir · ansikt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/ashendir-hode.jpg)

**Style Reference** – [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png)

```text
Keep the tavern layout from image 1. Place the adult halfling archer from image 2 at the end of the bench nearest the fireplace. Preserve the facial features from image 3. Match the ink line weight of the surrounding scene, warm firelight on his right side and cool window light on the opposite side. Keep both feet planted and cast a contact shadow. --ar 16:9 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/ashendir-hode.jpg
```

## Ashendir i felt

**Edit** – 1. [Ashendir i felt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png) · 2. [Ashendir · ansikt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/ashendir-hode.jpg) · 3. [Brystplate og remmer](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/outfits/ashendir-bryst.jpg)

**Style Reference** – [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png)

```text
Show the same adult halfling fighter from image 1 in a full-length frontal view on a plain light grey background. Keep the face from image 2 and the crossed straps and rivets from image 3. Preserve his compact build, two red braids, boots and complete bow. Use fine interior ink lines and controlled flat shadows. --ar 3:4 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/characters/ashendir-hode.jpg https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/outfits/ashendir-bryst.jpg
```

## Kontroll av buegrep

**Edit** – 1. [Ashendir i felt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png) · 2. [Langbue](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/weapons/ashendir-bue.jpg) · 3. [Venstre hånd og buegrep](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/weapons/ashendir-grep.jpg)

**Style Reference** – [Ashendir i felt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png)

```text
Keep the composition of image 1. Match the continuous wooden stave and single bowstring in image 2. Refine only the grip of the archer's left hand on the viewer's right using image 3, keeping the string clear of the fingers. --ar 1:1 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-01.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/weapons/ashendir-bue.jpg https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/weapons/ashendir-grep.jpg
```

## Tomt vertshus

**Edit** – 1. [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png)

**Style Reference** – [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png)

```text
Keep the vaulted bar, stone hearth, and placement of the tables. Empty scene, no characters. Emphasize fine black ink contours and warm pools of light against cool blue daylight. --ar 16:9 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png
```

## Lykt på vertshusbordet

**Edit** – 1. [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png) · 2. [Blå flammelykt](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-03.png) · 3. [Gravert metall](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/materials/metall.jpg)

**Style Reference** – [Vertshuset](https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png)

```text
Keep the room from image 1. Place the lantern from image 2 on the foreground table, preserving the engraved details from image 3. Add a restrained cool reflection on the wood. Keep the fire warm and the room empty. --ar 16:9 --v 9 --sw 150 --stylize 250 --sref https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png --edit https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-02.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/style-boards/style-anchor-03.png https://raw.githubusercontent.com/lastens/dnd-kampanje-art/main/anchors/materials/metall.jpg
```

# Lokal modell for illustrasjoner

`style-model.js` inneholder et lite nevralt nettverk som kjører i nettleseren. Det krever ingen API-nøkkel, server eller nedlasting av modellvekter. De 42 inndataverdiene fra `inference.js` beskriver mørke og lyse strøk, kontrast og overganger på fire skalaer. Nettverket har 24 skjulte nevroner og fire numeriske utganger mellom 0 og 1.

| Felt | Hva modellen anslår |
| --- | --- |
| ink | Styrken på mørke konturer |
| bold | Relativ strekbredde når det er tydelige konturer |
| hard | Hvor brått lys går over i skygge |
| texture | Mengden korte strøk og finkornet struktur |

`StyleModel.predict(rgba, width, height)` forventer RGBA-piksler etter nedskalering til maks 512 piksler på lengste side og utflating av gjennomsiktige områder mot hvitt. Ensfargede prøver har ikke nok informasjon til å beskrive strek og skygger. Oppløsning, bakgrunn, motiv og bildekomprimering kan påvirke vurderingen. Sammenlign helst enkeltbilder i lignende oppløsning.

## Trening og kontroll

`sample.cjs` tegner 4 200 syntetiske prøver med variasjon i former, lys, streker, skygger og tekstur. Det bruker ingen kampanjebilder. 840 prøver holdes utenfor trening og validering. På disse prøvene ble gjennomsnittlig absolutt feil 0,144 for kontur, 0,140 for bredde, 0,100 for skygger og 0,106 for tekstur. Å bruke gjennomsnittet fra treningssettet gir tilsvarende 0,249, 0,253, 0,258 og 0,258.

Kontrollen gjelder de syntetiske prøvene. Den sier ikke hvor pålitelig modellen er på vilkårlige tegninger. Tallene er anslag på visuelle egenskaper. Modellen gjenkjenner ikke bestemte personer, materialtyper eller handlinger. Beskrivelser og stilord settes sammen av stilbyggeren.

Kjør fra rotmappen. Kontroll av ferdig modell krever bare Node.js.

```sh
node studio/vision/test-model.cjs
```

Ny trening erstatter `studio/style-model.js`. Testet med Node.js 24, @napi-rs/canvas 0.1.100, Python 3.12, NumPy 2.3.5, SciPy 1.17.0 og scikit-learn 1.8.0. Frøet er 94715.

```sh
python3 studio/vision/train.py
node studio/vision/test-model.cjs
python3 studio/build.py
```

For å sammenligne egne bildefiler lokalt med samme inferens, kjør `node studio/vision/evaluate.cjs fil1.webp fil2.webp` med @napi-rs/canvas installert.

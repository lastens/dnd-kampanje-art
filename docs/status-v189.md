# V189 – oversettelse av karakterkort med tomme felt

Publisert privat 2. januar 2027 kl. 09:40 norsk tid på eksisterende Site. Ingen endringer i lagrede karakterer, bilder, stilreferanser eller modell for stilvurdering.

## Problem og rettelse
Eldre karakterkort kan ha hår beskrevet i ansiktsfeltet og tomme separate hårfelt. Ved oversettelse kunne modellen fylle ut de tomme feltene, som deretter ble avvist av valideringen. En blanding av norsk og engelsk skal være gyldig input. Den strukturerte oversettelsen sender nå bare utfylte felt til modellen og bygger hele resultatformatet tilbake med tomme felt deterministisk. Felt skal oversettes hver for seg, uten å flytte, trekke ut eller kopiere detaljer. Manglende eller ugyldige svar for faktisk utfylte felt avvises fortsatt; kildeteksten forblir uendret. Ingen ekstra automatiske API-kall.

## Kontroll
Regresjonstester for blandet språk, tomme hårfelt, utilsiktede modellverdier, manglende utfylt felt og begge språkretninger bestått. De eksisterende testene for karaktereditor, promptbygger, karakterflyt og Worker-tilgang består. Build og privat publisering bekreftet. Ingen betalt API-test; reell oversettelse kan prøves ved å klikke lagring igjen i den åpne editoren uten å laste siden på nytt.

[Forrige versjon V188](status-v188.md) · [Arbeidslogg](arbeidslogg.md)

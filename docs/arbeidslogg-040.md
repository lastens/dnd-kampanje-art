# 2026-12-25 · 040 · Lokal KI i stilbyggeren

[Forrige post](arbeidslogg-039.md) · [Arbeidsplan](arbeidsplan.md) · [Bruksanvisning](../studio/stilbygger.md)

**Status** Analyse, stilforslag og sammenligning er implementert og testet.

- Tidligere målte verktøyet bare farger og kontrast. En [liten modell](../studio/vision/README.md) anslår nå konturer, strekbredde, skyggekanter og tekstur. Treningen brukte syntetiske prøver. Ingen kampanjebilder inngår i vektene.
- Hybridforslaget viser fellestrekk, forskjeller, begrunnelse, valg per egenskap og engelske stilord før bruk. Resultater sammenlignes mot lagret bildeprofil. Manuelle stilord og identitet vurderes ikke av modellen.
- Første test avdekket at valg av skygger kunne endre en separat valgt kontur. Skilte trekkene, supplerte breddeanslaget med direkte måling av mørke streker og rettet skyveknapper og gjenbruk av runder.
- Kontrollerte tre referanser, valg fra tre ulike kilder, fire prompter og omlasting i nettleser. Testet modell, begge HTML-utgaver, avbrudd, manglende fil, filter, favoritter og historikk med ulike referanser i Node. Analysen gir anslag. Faktiske tegninger er ikke en validert fasit for modellen.
- Ingen endring i aktiv stil, fast S1-prøve eller godkjenninger. Ingen bestilling av bilder eller betalte modellkall.

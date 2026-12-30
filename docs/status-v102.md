# Legacy-verkstedet · Status v102 (30.12.2026)

V102 er bygget, testet og lagret som ny versjon. Publisering avventer avklaring av tilgangsinnstilling. V101 er siste bekreftede liveversjon. V101 og alle tidligere arbeidsområder, oppskrifter og historikk beholdes.

## Felles responsiv header

- Hovedmenyens HTML, navigasjon og responsive CSS ligger samlet i en egen komponentfil `public/legacy-header.html` i den private kildekoden. Serveren setter inn den samme komponenten på begge inngangsadressene. Arbeidsområdene bruker samme ruteoversikt og setter valgt fane; ingen separate mobilregler kun for Stilverkstedet.
- På smale skjermer står logo og Midjourney-knapp på første linje, med en separat horisontalt rullbar menylinje. Lenker kan ikke krympe inn over hverandre. Aktiv fane får én markering, og automatisk posisjonering ruller bare menyen, ikke hele dokumentet.
- Lagringsvarslet og gjenopprettingsknappene har begrenset bredde og tekstbryting på mobil. Selve synkroniserings-, konflikt-, gjenopprettings- og lagringslogikken er uendret. Ingen brukerdata er flyttet eller overskrevet.

## Kontroll og neste trinn

- Isolert ekte Chromium-visning av den nye komponenten og eksisterende grunn-CSS ved 320, 390, 600 og 1200 CSS-piksler med et simulert konfliktsvarsel. Målt dokumentbredde var lik tilgjengelig bredde ved alle fire størrelser, ingen overlapp mellom menylenkene, nøyaktig én aktiv fane, og header og gjenopprettingsknapp innenfor bredden. Skjermvisning kontrollert ved mobil- og desktopbredde.
- Automatiserte tester for alle ruter og eldre aliaser, lokal menyposisjonering og bevart gjenopprettingskode. Worker-test bekrefter én innmontert header i både rot og index.html. Regresjonstester, JavaScript-syntaks, bygg og worker-test bestod.
- Fysisk iPhone/Safari med faktisk arbeidsøkt gjenstår. Ved et reelt lagringskonfliktvarsel må den lokale kopien sikres før skyversjonen åpnes; denne UI-endringen gjør ikke automatisk konfliktgjenoppretting.
- Øvrige kontroller: [v101](status-v101.md#kontroll), [v100](status-v100.md#kontroll-og-neste-trinn), [v99](status-v99.md#kontroll-og-neste-trinn) og [#10](https://github.com/lastens/dnd-kampanje-art/issues/10).

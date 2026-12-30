# Legacy-verkstedet · Status v103 (30.12.2026)

V103 er publisert på samme private Site. Ingen brukerdata, godkjente bilder, lagringsjournaler eller historiske prompter er endret av feilrettingen.

## Oppstartsfeil i v102

V102 flyttet headeren til en separat komponent. Den servergenererte HTML-en inneholdt komponenten, mens den statiske produksjonsressursen kunne leveres først og fremdeles inneholdt plassholderen uten header. Dette ble observert i den faktiske publiserte siden. Når klientens oppstart deretter forsøkte å lese headerens ruter, kunne den stoppe ved «Leser bildelageret …» før selve bildelageret ble åpnet.

- V103 beholder komponentfilen. Byggsteget setter den også inn i den statiske leveransefilen; workerens genererte HTML og den ferdige statiske HTML-en er identiske.
- Oppstart kontrollerer komponenten før lokal bildebuffer eller lagringsjournal behandles. Synkrone feil i oppstartsskriptet fører til lesbar feil og «Prøv igjen», ikke en stille ventetilstand.
- Ingen endring i konfliktgjenoppretting eller permanente bilder. Ingen sletting eller gjenoppretting av eierens data utført.

## Verifikasjon

- Tester for manglende header før oppstartsdata, feil under skriptstart, ferdig statisk HTML mot worker-HTML, alle regresjonstester, worker og bygg bestod. Pakke kontrollert: én header og ingen plassholder i leveransefilen.
- Etter publisering bekreftet i live-HTML: header finnes, sju navigasjonslenker, ingen plassholder. Full innlasting i nettlesertest var avgrenset av en eksisterende fanelås, som ikke ble overstyrt.
- Reell iPhone-gjenåpning og full innlasting gjenstår. Ikke slett lokal data eller overstyr et konfliktsvarsel for å få siden til å åpne. Hvis varsel om annen fane, lukk øvrige verkstedfaner og prøv igjen.
- [V102](status-v102.md#kontroll-og-neste-trinn), [V101](status-v101.md#kontroll) og [#10](https://github.com/lastens/dnd-kampanje-art/issues/10) har øvrige akseptansepunkter.

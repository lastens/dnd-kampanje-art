## 2026-12-26 – 061 – KI-vurdering per bilde

**Status** Testet lokalt med simulerte KI-svar

- Lars valgte både ChatGPT-pakke og OpenAI API. Begge bruker samme kriterier for kunst, anatomi og bestilling. Ingen endring av originaler, stilmal eller manuelle vurderinger.
- Studio/Legacy.html inneholder eksport, JSON-kontroll og visning per runde. Start-KI.cmd kjører ki_server.py lokalt. API-valget sender én JPEG-kopi med tilhørende tekst per forespørsel til gpt-5.4-mini etter bekreftelse. Avbrutte runder lagrer ikke delvise svar. Tidligere forespørsler kan ha kostet penger.
- Rettet navnekollisjon med blindtesten. Byggkontroll, test-lab, test-files, test-regions og test-results ved 390 og 1360 piksler passerte. Kontrollert feil runde, gyldig import, gjenåpning, simulerte API-svar og øktkode på lokal server med simulert ekstern tjeneste.
- Ingen API-nøkkel tilgjengelig, ingen betalt kjøring eller faktisk bildevurdering. Neste kontroll er reelle vurderinger mot manuell gjennomgang. Lokal kopi uten Git-metadata, ikke publisert.

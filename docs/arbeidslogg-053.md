## 2026-12-26 · 053 · Stilversjoner og prøvehistorikk (#2)

- [x] Hentet verkstedets kildefiler via GitHub-integrasjonen fra main. Direkte git clone feilet. Lokalt arbeidsutvalg uten komplett bildearkiv og Git-historikk.
- [x] Lagret stiloppskrifter og generatorprøver i lab.recipes og lab.trials. lab.runs er fortsatt for A/B og kontroller. Valgt versjon overføres eksplisitt til A/B uten å overskrive verkstedets utkast eller aktiv stil.
- [x] Kontrollert gjenåpning, versjonslenker, stilkode, moodboard og vedleggsvalg med simulerte felt. Alle 18 mjs-tester og vision/test-model.cjs passerte. Første filtest manglet style-anchor-04.webp. Hentet originalen og kontrollerte Git-objektet. Rettet en foreldet testreferanse etter bytte av utkast.
- [ ] Python var utilgjengelig. Lokal HTML satt sammen med Node fra offentlige data og fillistene i build.py. Verifiser ordinært Python-bygg og mobil før publisering. Edge ga ingen lesbar testutskrift.
- [ ] Kontroller manglende bildefiler og lagringsgrenser i nettleser. Ingen faktiske Midjourney-prøver eller stilgodkjenning.

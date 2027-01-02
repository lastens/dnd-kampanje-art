# Legacy-verkstedet v191 – 2. januar 2027

**Status:** Publisert privat kl. 10:14 norsk tid på eksisterende Site. V190 beholdes i historikken.

## Endringer
- «+ Ny karakter» og «Ny karakter» erstatter NPC-betegnelsen i karakterbyggeren.
- Karakterkortet er kilde for nye prompter. Endret beskrivelse oppdaterer portrett og portrett + helfigur automatisk; midlertidig redigering beholdes så lenge den aktuelle kortbeskrivelsen er uendret. «Hent fra karakterkort» nullstiller utkastet på valgt utsnitt. Lagrede runder og eksakte originalprompter berøres ikke.
- Nytt norsk valg «Kort, sammenpresset ansikt» gir direkte engelsk beskrivelse av kortere midt- og underansikt.
- Hånd-, finger- og tommelanatomi er utelatt fra portrettets beskrivelse, karakterregler og relevante stilord, men bevares i helfigur. Negative kroppsdetaljer filtreres per utsnitt. Eksempel med fire fingre på venstre hånd og fem på høyre er testet, uten å endre brukerens lagrede karakterkort.

## Kontroll
- `site-character-first.mjs`: endret kort oppdaterer begge utkast, uendret kort bevarer utkast, repeat beholdes, fingerantall kun i helfigur, ingen endring av historisk materiale.
- `site-npc-norwegian.mjs`: norsk valg direkte til engelsk uten API, eldre oversettelser og menyvalg fortsatt gyldige.
- `site-character-translator.mjs`, `site-worker.mjs`, bygg og `git diff --check` bestått.
- Privat publisering bekreftet. Visuell akseptanse og Midjourney-resultater gjenstår. Tidligere lokal forhåndsvisning hadde et headerproblem; ingen ny KI- eller MJ-kjøring, ingen endring i lagrede brukerdata.

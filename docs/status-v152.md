# Gjeldende status · V152 · 1. januar 2027

**Produksjon:** V152 er publisert på eksisterende privat Site, bekreftet vellykket kl. 03:32 norsk tid. Ingen ny Site, migrering eller endring av tilgang i dokumentasjonsøkten. GitHub er dokumentasjon og historisk kildearkiv. Tidligere [V130](status-v130.md) beholdes som historikk.

## Utvikling siden V130

| Versjon / område | Gjennomført eller rapportert kontroll |
|---|---|
| V131 | Prøvegalleri for alle tidligere og nye stilprøver: 434 bildeposter rapportert, 31 runder med bilder. Sortering, filtrering, favoritter, arkiv og originalprompt. Moodboard-medlemskap er en egen avhuking og vurderingskilde; endrer ikke Midjourneys eksterne moodboard automatisk. |
| Runde 34 | Åtte bilder visuelt gjennomgått. Eier godkjente P2 som karakterstandard og B6/B7 som samspillsreferanser; felles stiloppskrift uendret, direkte MJ-stilreferanser fortsatt av. Forskjell i score liten og opprinnelige enkeltvurderinger ikke fullt rekonstruerbare etter endret grunnlag. |
| V132–139 | Raseatlas forenklet, eget galleri per rase med godkjent/prøve/arkiv. Chatserier importert med registrert opprinnelse og godkjenningsgrunnlag (116 bilder, 44 referanser og 72 prøver rapportert i arbeidschatten). KI-forslag avledet av godkjente bilder, godkjennes enkeltvis. Eier valgte ansiktsjusteringer for halfling og gnom, men beholdt kroppsproporsjoner og negative tagger. |
| V140–145 | Regressjon i halflingprøver førte til gjenopprettede, ordrett låste originalprompter for bard og magihandler (V143). Felles anatomi brukt som grunnlag for nye halflinger (V145); individuelle mål og særtrekk beholdes. Eier velger ansikt først, deretter helfigur og utstyr. |
| V146 | Synlig lagringsbekreftelse med klokkeslett og revisjon, status for lagret/allerede lagret/ikke lagret. Logikken ble rapportert testet, endelig synkronisering må fortsatt kontrolleres når skyversjonen avviker. |
| V147–149 | Karakterspesifikk læring i V148: lagrede eiergodkjente trekk og bildereferanser, egen personlighet/mimikk-vurdering og kombinasjonsforslag. Dette er kontekst og hukommelse, ikke fintrening av modellen. |
| V150 | Feil i karakterbygger/atlas-prioritet rettet for Felix: henter godkjent ansiktstekst ordrett, med karaktertrekk som tillegg og sperre mot fjerning. Testene rapportert bestått, men generell håndheving for alle raser og karakterer er ikke bekreftet. |
| V151 | Innlimingsknapp og støtte for mobilens langt trykk/lim inn; import av portrettkandidater rapportert klargjort. Fysisk iPhone og endelig skylagring må fortsatt aksepteres. |
| V152 | Kontroll av original halflingbard som portrett, kun utsnitt endret. Native publisering bekreftet. Vurdering av fire bilder i prøve 1164 ble avbrutt før lagret resultat; ingen konklusjon eller automatisk ny API-kjøring. |

## Beslutninger og rekkefølge

- Runde 34 er utført; ikke gjenåpne generell stilutvikling. Karakterstandarden er ikke det samme som endelig universell stilgodkjenning.
- Én karakter om gangen. Start med ansiktet, godkjenn identitet, bruk det som referanse for helfigur, deretter feltantrekk og utstyr. Felix er nå aktiv; Ashendir senere.
- Raseatlas bestemmer godkjent anatomi. Karakterkort tilfører individuelle særtrekk og uttrykkelige unntak; stilverksted leverer tegnestil. KI vurderer de tre separat og kan foreslå, aldri overskrive låst grunnlag.
- Halfling: små og lette voksne proporsjoner, smale skrånende skuldre, korte slanke ben, normale hender/føtter og menneskestore ører med en liten spiss. Behold kinnskjegg dersom karakteren har det; glatt hake/overleppe er individuelt for Felix, ikke raseforbud.
- Felix-portrettene er fortsatt kandidater. Eierens Portrett 3 bilde 3 er 4/10 på anatomi, ikke godkjent anatomifasit. Lagret KI-vurdering av prøve 1160 gir 3,95/10 i gjennomsnitt; den godkjente karakteridentiteten er ikke erstattet.
- Kontrollprøven med barden isolerer utsnittet fra karaktertillegg. Før flere prompter endres, sammenlign mot den låste originalen og vurder faktisk resultat (1164 avbrutt).

## Åpne akseptansepunkter

1. Universell arv: kontroller to ulike raser og en uten godkjent anatomi. Portrett skal bruke godkjent ansiktstekst ordrett; helfigur både ansikt og kropp; manglende kilde skal varsles. Kontrollér at stil og individuelle særtrekk ikke erstatter rasegrunnlag. Ikke regn Felix-fiksen som universell.
2. Fysisk iPhone: lim inn ett bilde med eksplisitt brukerhandling, skill bildebytes fra URL, kontroller riktig prøvekort, synlig «Lagret i skyen» og gjenåpning. Ingen test mot aktivt brukerinnhold uten samtykke.
3. Vurder halvlingbarden med eksisterende kandidater hvis eier eksplisitt fortsetter. Ikke start ny betalt kjøring på grunnlag av avbrutt jobb.
4. Behold øvrige åpne akseptansepunkter i [oppgave #10](https://github.com/lastens/dnd-kampanje-art/issues/10).

**Kildegrunnlag:** native Sites-versjonsliste/deploystatus og eierens beslutninger samt arbeid rapportert i den dedikerte arbeidschatten. Lagret KI-status er kontrollert separat. Dokumentasjonsoppdateringen innebærer ingen ny kjøring, kodeendring, godkjenning eller endring av private bilder.

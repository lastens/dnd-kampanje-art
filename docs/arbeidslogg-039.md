# 2026-12-25 · 039 · Ugyldige parametere fra stilord

[Forrige post](arbeidslogg-038.md) · [Arbeidsplan](arbeidsplan.md) · [Bruksanvisning](../studio/stilbygger.md)

**Status** Feilen er gjenskapt og rettelsen er testet.

- Et sammensatt ord som «fantasy-stil» kunne gi et løst `-stil` i alle fire prompter. Midjourney V9 tolket resten av setningen som ukjente parametere. Verktøyet hadde også lagt uoversatte ord fra idéfeltet inn i stilteksten.
- Rettet tolkningen av sammensatte stilord og uttrykk for tydelige særtrekk. Ukjente uttrykk vises separat. Brukeren kan legge til engelske uttrykk manuelt. Frie tekstfelt renses før parametere legges til. Bindestreker inne i ord som «three-quarter» bevares.
- Rettet gjenbruk av berørte utkast og kopiering fra historikken. De lagrede originalrundene forblir uendret. Beholdt [V9-innstillingene](../studio/midjourney-v9.md) og den faste S1-prøven.
- Testet seks skrivemåter, ukjent fritekst, fire prompter med lik stil, aktiv stil, manuelle justeringer, lagrede runder og omlasting i simulert nettleserlager. Bygg-, atlas- og verkstedstestene bestod i begge utgavene.
- En manuelt korrigert kontrollprompt ga fire bilder i V9. Verkstedstestene kjørte uten nettbestillinger. Den oppdaterte generatoren er testet lokalt uten å sende flere bildejobber.

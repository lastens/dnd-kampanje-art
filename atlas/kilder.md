<!-- Bygges fra Raseregister.json med atlas.py --build -->

[Raseatlas](README.md) · [Grunnrasene i 3.5](phb-35.md)

# Kilder og avgrensning

28 oppføringer fra de reviderte 5.5-utgivelsene Player’s Handbook (2024), Eberron, Lorwyn, Ravenloft og D&D Beyond Drops, supplert med 20 varianter og eldre raser. Inkluderer alle sju grunnrasene fra PHB 3.5. Avgrenset til kampanjens utvalg av eldre kilder. Tredjepartsutgivelser, Warcraft og testmateriale er utelatt.

## Slik leser du tallene

Utgangspunktet er kampanjens raseregister. Høyde og masse for de sju grunnrasene er kontrollregnet fra SRD. Øvrige profiler viderefører mål og kildehenvisninger fra registeret. Noen av kildene er sekundære, og disse tallene er ikke kontrollert på nytt mot hver enkelt bok.

For en tabellprofil legger vi forventet høydekast til grunnhøyden i tommer. Grunnmassen i pund får et tillegg som er høydekastet multiplisert med en uavhengig massefaktor. Vi regner om med 2,54 cm per tomme og 0,45359237 kg per pund. Yttergrensene følger minste og største mulige kast.

For en mannlig gnom gir 36 tommer og 2d4 et forventet resultat på 41 tommer, altså 104,1 cm. De samme fem ekstra tommene gir fem pund utover de 40 grunnpundene, altså 20,4 kg.

## Bruk ved illustrasjon

- Mål en oppreist voksen fra anatomisk isse til fotsåle eller klauv. Utelat sko, hår, horn, vinger, hale, antenner og flammer. Masse gjelder uten utstyr.
- Følg eksplisitte rettelser og individuelle mål, deretter godkjent basis og målestokk, lokale varianter, 3.5 og til slutt 5.5 ved manglende eller uforenlige data. En raseprofil endrer aldri en etablert figur.
- 3.5_dice_table gir terningenes yttergrenser og forventningsverdi. Intervallene er ikke biologiske grenser. Bruk profilen som passer individet.
- illustration_default_cm og illustration_default_mass_kg er avrundede arbeidsverdier for en anonym voksen. En kildebeskrivelse, analogi eller intervallmidte kan ligge til grunn. Ikke avled proporsjoner fra BMI.
- Hold utgavenes tall atskilt. Bruk fallback_small bare ved et eksplisitt valg av Small. null betyr at en verdi mangler.
- body_build og anatomy beskriver illustrasjonsvalg. Slå opp nærmeste spesifikke profil med ID eller alias. Bruk grunnprofilen hvis varianten er ukjent.
- visual_references peker på bilder hos kildene. Når relation er parent, viser katalogbildene grunnrasen. Se også særskilte studier i studies. Bruk profilens egne mål.
- Tallfellow har en nedre grense. Tegnehøyden er et avrundet eksempel ved denne grensen.

## Bilder

Portretter og figurutsnitt følger [D&D Beyonds artskatalog](https://www.dndbeyond.com/species). Noen detaljsider krever tilgang til boken. Figurutsnittene viser ofte bare overkroppen. Tegneanvisningene i tabellene er egne tolkninger og kan vise en annen variant enn katalogbildet.

Forhåndsvisninger hentes fra utgiverens eller kunstnerens nettsted og kan endres. Åpne bildelenken for å se originalkilden. Bildene tilhører sine respektive rettighetshavere. Det følger ingen rett til viderebruk med dette registeret.

| Studie | Kunstner eller kilde |
| --- | --- |
| [Halfling · hode og skalle](https://www.toddlockwood.com/halflings-1/) | Todd Lockwood |
| [Gnom · hode og skalle](https://www.toddlockwood.com/gnomes/) | Todd Lockwood |
| [Dverg · hode og skalle](https://www.toddlockwood.com/dwarves/) | Todd Lockwood |
| [Kroppsbygning · kvinner](https://www.toddlockwood.com/female-demikind/) | Todd Lockwood |
| [Kroppsbygning · menn](https://www.toddlockwood.com/male-demikind/) | Todd Lockwood |
| [Fra menneske til ork](https://www.toddlockwood.com/human-to-orc/) | Todd Lockwood |
| [Halvork · hodevariasjoner](https://www.toddlockwood.com/half-orcs/) | Todd Lockwood |
| [Alver i Faerûn](https://www.toddlockwood.com/elves/) | Todd Lockwood |
| [Halflinger, halvork og halvalver](https://www.toddlockwood.com/halflings/) | Todd Lockwood |
| [Changeling · ulike skikkelser](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines) | D&D Beyond |
| [Kalashtar · ansikt i profil](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines) | D&D Beyond |
| [Khoravar · hode og overkropp](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines) | D&D Beyond |
| [Shifter · hender, ansikt og holdning](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines) | D&D Beyond |
| [Warforged · ledd og kroppsplater](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines) | D&D Beyond |
| [Goliather · skuldre, rygg og armer](https://www.dndbeyond.com/posts/1783-the-10-species-in-the-2024-players-handbook) | Hinchel Or |
| [Tieflinger · variasjon i hodeform og horn](https://www.dndbeyond.com/posts/1783-the-10-species-in-the-2024-players-handbook) | Clint Cearley |
| [Kithkin · to ansikter i profil](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Sam Guay |
| [Boggart · snuter og ører](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Iris Compiet |
| [Lorwyn-alver · horn og ansiktsprofil](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Sam Guay |
| [Flamekin og rimekin · varm og kald ild](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Iris Compiet |
| [Faerie · vinger og ledd](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Omar Rayyan |
| [Lorwyn Changeling · fugleskikkelse](https://magic.wizards.com/en/news/magic-story/planeswalkers-guide-to-lorwyn-eclipsed) | Ilse Gort |
| [Dypgnom · helfigur](https://www.dndbeyond.com/monsters/17211-deep-gnome-svirfneblin) | D&D Beyond · eldre monsterillustrasjon |
| [Duergar · helfigur](https://www.dndbeyond.com/monsters/16850-duergar) | D&D Beyond · eldre monsterillustrasjon |
| [Bugbear · helfigur](https://www.dndbeyond.com/monsters/16817-bugbear) | D&D Beyond · eldre monsterillustrasjon |
| [Hobgoblin · helfigur](https://www.dndbeyond.com/monsters/16925-hobgoblin) | D&D Beyond · eldre monsterillustrasjon |
| [Goblin · helfigur](https://www.dndbeyond.com/monsters/16907-goblin) | D&D Beyond · eldre monsterillustrasjon |
| [Ork · helfigur](https://www.dndbeyond.com/monsters/16972-orc) | D&D Beyond · eldre monsterillustrasjon |
| [Kobold · helfigur](https://www.dndbeyond.com/monsters/16939-kobold) | D&D Beyond · eldre monsterillustrasjon |
| [Drow · ansikt og hår](https://www.dndbeyond.com/monsters/17133-drow) | D&D Beyond · eldre monsterillustrasjon |

## Bøker og oppslag

<a name="srd35"></a>

**srd35** · 3.5 · [System Reference Document – Description, Random Height and Weight](https://www.d20srd.org/srd/description.htm)

<a name="phb35"></a>

**phb35** · 3.5 · Player’s Handbook 3.5 (2003), kapittel 2 · Physical Description

<a name="faerun35"></a>

**faerun35** · 3.5 · Player’s Guide to Faerûn (2004) · tabell 1–13, Random Height and Weight

<a name="stone35"></a>

**stone35** · 3.5 · Races of Stone (2004), goliath, s. 54, Physical Description

<a name="dragon35"></a>

**dragon35** · 3.5 · Races of the Dragon (2006), Dragonborn of Bahamut, Height and Weight

<a name="phb24"></a>

**phb24** · 5.5 / 2024 · [Player’s Handbook (2024) · Character Origins, ni åpne artsbeskrivelser](https://www.dndbeyond.com/sources/dnd/br-2024/character-origins)

<a name="aasimar24"></a>

**aasimar24** · 5.5 / 2024 · [Player’s Handbook (2024), Aasimar](https://roll20.net/compendium/dnd5e/Races%3AAasimar?expansion=32231)

<a name="eberron35"></a>

**eberron35** · 3.5 · Eberron Campaign Setting (2004), s. 27, Random Height and Weight

<a name="eberron25"></a>

**eberron25** · 5.5 / 2025 · [Eberron: Forge of the Artificer · de fem reviderte oppføringene](https://www.dndbeyond.com/posts/2017-how-eberron-forge-of-the-artificer-reimagines)

<a name="orc35"></a>

**orc35** · 3.5 · [SRD – Orc](https://www.d20srd.org/srd/monsters/orc.htm)

<a name="gnome35"></a>

**gnome35** · 3.5 · [SRD · Gnome, Deep Gnome og Forest Gnome](https://www.d20srd.org/srd/monsters/gnome.htm)

<a name="goblin35"></a>

**goblin35** · 3.5 · [SRD – Goblin](https://www.d20srd.org/srd/monsters/goblin.htm)

<a name="hobgoblin35"></a>

**hobgoblin35** · 3.5 · Monster Manual V (2007), Hobgoblin, Typical Physical Characteristics

<a name="bugbear35"></a>

**bugbear35** · 3.5 · Monster Manual v.3.5, s. 29, Bugbear

<a name="kobold35"></a>

**kobold35** · 3.5 · [SRD – Kobold](https://www.d20srd.org/srd/monsters/kobold.htm)

<a name="legacy"></a>

**legacy** · Kampanje · Raseregister, visuelle sammenligninger

<a name="catalog55"></a>

**catalog55** · 5.5 · [D&D Beyond – artskatalog, utvalg kontrollert 24.12.2026](https://www.dndbeyond.com/species)

<a name="ravenloft26"></a>

**ravenloft26** · 5.5 / 2026 · [Ravenloft: The Horrors Within – offisiell liste](https://www.dndbeyond.com/posts/2179-organized-play-update-ravenloft-the-horrors-within)

<a name="libris35"></a>

**libris35** · 3.5 · Libris Mortis, Half-vampire template (størrelsen endres ikke)

<a name="duskling35"></a>

**duskling35** · 3.5 · Magic of Incarnum, Table 1–4 og rasens fysiske beskrivelse

<a name="bariaur35"></a>

**bariaur35** · 3.5 · Book of Exalted Deeds · Bariaur (sekundæroppslag)  
Høyden er anslått fra en sekundærkilde som sammenligner med mennesker.

<a name="bariaur55"></a>

**bariaur55** · 5.5 / 2026 · D&D Beyond Drops, Bariaur (sekundær gjengivelse av mål)

<a name="duskling55"></a>

**duskling55** · 5.5 / 2026 · D&D Beyond Drops, Duskling (sekundær gjengivelse)

<a name="lorwyn25"></a>

**lorwyn25** · 5.5 / 2025 · [Lorwyn: First Light · artsvarianter og rettelser](https://www.dndbeyond.com/forums/d-d-beyond-general/release-issues-support/232520-lorwyn-first-light-issues-and-support-thread)

<a name="boggart55"></a>

**boggart55** · 5.5 · Boggart · Lorwyn: First Light (sekundæroppslag)

<a name="faerie55"></a>

**faerie55** · 5.5 · Lorwyn-faerie · Lorwyn: First Light (sekundæroppslag)

<a name="flamekin55"></a>

**flamekin55** · 5.5 · Flamekin · Lorwyn: First Light (sekundæroppslag)

<a name="rimekin55"></a>

**rimekin55** · 5.5 · Rimekin · Lorwyn: First Light (sekundæroppslag)

<a name="lorwyn_changeling55"></a>

**lorwyn_changeling55** · 5.5 · Lorwyn Changeling · Lorwyn: First Light (sekundæroppslag)

<a name="dhampir55"></a>

**dhampir55** · 5.5 · Dhampir · Ravenloft: The Horrors Within (sekundæroppslag)

<a name="lupin55"></a>

**lupin55** · 5.5 · Lupin · Ravenloft: The Horrors Within (sekundæroppslag)

<a name="reborn55"></a>

**reborn55** · 5.5 · Reborn · Ravenloft: The Horrors Within (sekundæroppslag)

<a name="hexblood55"></a>

**hexblood55** · 5.5 · Hexblood · Ravenloft: The Horrors Within (sekundæroppslag)

<a name="khoravar55"></a>

**khoravar55** · 5.5 · Khoravar / Eberron-halvalv · Eberron: Forge of the Artificer (sekundæroppslag)

<a name="shifter55"></a>

**shifter55** · 5.5 · Shifter · Eberron: Forge of the Artificer (sekundæroppslag)

<a name="warforged55"></a>

**warforged55** · 5.5 · Warforged · Eberron: Forge of the Artificer (sekundæroppslag)

<a name="changeling55"></a>

**changeling55** · 5.5 / 2025 · Eberron: Forge of the Artificer, s. 42 (sekundær gjengivelse)

<a name="kalashtar55"></a>

**kalashtar55** · 5.5 / 2025 · Eberron: Forge of the Artificer · Kalashtar (sekundæroppslag)

<a name="halfling35"></a>

**halfling35** · 3.5 · [SRD – Halfling, Tallfellow](https://www.d20srd.org/srd/monsters/halfling.htm)

<a name="frcs30"></a>

**frcs30** · 3.0 · kun bilde · Forgotten Realms Campaign Setting (2001), s. 11 · Matt Wilson, dverger og gnomer med menneske som referanse

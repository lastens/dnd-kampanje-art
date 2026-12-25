"""Bygg eller kontroller raseatlaset og slå opp profiler. Python 3.10+."""
from pathlib import Path
from html import escape
import argparse
import json
import re
import unicodedata

ROOT = Path(__file__).resolve().parent
DB = json.loads((ROOT / 'Raseregister.json').read_text(encoding='utf-8'))
RACES = DB['races']
GROUPS = DB['groups']
STUDIES = DB['studies']
GROUP_OF = {key: slug for slug, group in GROUPS.items() for key in group['ids']}
LABEL = {'male': 'Mann', 'female': 'Kvinne', 'unisex': 'Felles'}
BANNER = '<!-- Bygges fra Raseregister.json med atlas.py --build -->\n\n'
MJ_NAMES = {
    'changeling': 'Eberron changeling', 'faerie': 'Lorwyn faerie',
    'lythari': 'lythari elf in elven form', 'svirfneblin': 'deep gnome (svirfneblin)',
    'tallfellow': 'tallfellow halfling', 'lorwyn_elf': 'Lorwyn elf',
    'lorwyn_changeling': 'Lorwyn changeling',
}


def norm(label):
    value = unicodedata.normalize('NFKD', label.casefold().replace('aa', 'a').replace('ø', 'o').replace('æ', 'ae'))
    return ''.join(c for c in value if c.isalnum())


def load_midjourney():
    data = json.loads((ROOT / 'midjourney.json').read_text(encoding='utf-8'))
    if data.keys() != RACES.keys():
        raise ValueError(f'Avvik i Midjourney-profiler: {sorted(data.keys() ^ RACES.keys())}')
    fields = {'head', 'body', 'example', 'check'}
    for key, parts in data.items():
        if not isinstance(parts, dict) or parts.keys() != fields:
            raise ValueError(f'Feil felter i Midjourney-profilen {key}')
        for field, value in parts.items():
            if (not isinstance(value, str) or not value.strip() or len(value.splitlines()) != 1
                    or '--' in value or '://' in value):
                raise ValueError(f'Ugyldig tekst i {key}.{field}')
    if len({row['example'] for row in data.values()}) != len(data):
        raise ValueError('Hver Midjourney-profil skal ha et eget motiv')
    return data


def mj_subject(key, parts):
    species = MJ_NAMES.get(key, key.replace('_', ' '))
    return f'Adult {species}, {parts["head"]}, {parts["body"]}, {parts["example"]}'


def validate():
    result = {}
    if sorted(key for g in GROUPS.values() for key in g['ids']) != sorted(RACES):
        raise ValueError('Hver ID må være med i nøyaktig én gruppe')
    for key, study_row in STUDIES.items():
        if not all(study_row[f].startswith('https://') for f in ('page', 'thumbnail')):
            raise ValueError(f'Ugyldig studie {key}')
    for key, row in RACES.items():
        if not re.fullmatch(r'[a-z]+(_[a-z]+)*', key):
            raise ValueError(key)
        for term in [key, row['name'], *row['aliases']]:
            if not norm(term) or result.setdefault(norm(term), key) != key:
                raise ValueError(f'Ugyldig eller flertydig alias {term} i {key}')
        for field in ('front', 'profile', 'silhouette', 'distinction'):
            if not row['anatomy'][field].strip():
                raise ValueError(f'{key} mangler {field}')
        mass = row['illustration_default_mass_kg']
        if row['illustration_default_cm'] <= 0 or (mass is not None and mass <= 0):
            raise ValueError(f'{key} har ugyldige mål')
        if row.get('parent') and row['parent'] not in RACES:
            raise ValueError(f'Ukjent grunnrase for {key}')
        if row.get('size_analogue') and row['size_analogue'] not in RACES:
            raise ValueError(f'Ukjent analogi for {key}')
        for profile in row['size_data'].get('profiles', {}).values():
            for field in ('height_cm', 'mass_kg'):
                values = profile[field]
                if not 0 < values['min'] <= values['expected'] <= values['max']:
                    raise ValueError(f'Ugyldig intervall i {key}')
        for source in source_ids(row) + [row.get('excluded_source_id')]:
            if source and source not in DB['sources']:
                raise ValueError(f'Ukjent kilde {source} i {key}')
        refs = row['visual_references']
        catalog_id = refs['catalog_id']
        if refs['relation'] not in ('own', 'parent') or catalog_id != (key if refs['relation'] == 'own' else row['parent']):
            raise ValueError(f'Feil motiv for {key}')
        if not all(DB['catalog_images'][catalog_id][x].startswith('https://') for x in ('head', 'figure_detail', 'page')):
            raise ValueError(f'Ugyldig bildekilde i {key}')
        if any(x not in STUDIES for x in refs['studies']):
            raise ValueError(f'Ukjent studie for {key}')
    return result


def source_ids(row):
    refs = [*row['size_source_ids'], *row.get('appearance_sources', []),
            row.get('comparison_source_id'), row.get('fallback_small', {}).get('source_id')]
    return list(dict.fromkeys(s for s in refs if s))


def fmt(number):
    return '–' if number is None else str(number).replace('.', ',')


def name(key):
    return RACES[key]['name'].split(' / ')[0].split(' (')[0]


def link(key, prefix=''):
    return f'[{name(key)}]({prefix}ark/{GROUP_OF[key]}.md#{key})'


def img(url, alt, width, target):
    return f'<a href="{escape(target)}"><img src="{escape(url)}" alt="{escape(alt)}" width="{width}"></a>'


def table(header, rows):
    line = lambda cells: '| ' + ' | '.join(cells) + ' |'
    return '\n'.join([line(header), line(['---'] * len(header)), *(line(row) for row in rows)])


def study(key, width):
    s = STUDIES[key]
    return img(s['thumbnail'], s['title'], width, s['page'])


def heading(key):
    return f'<a name="{key}"></a>\n\n## {RACES[key]["name"]}'


def image_row(key):
    refs = RACES[key]['visual_references']
    subject = refs['catalog_id']
    art = DB['catalog_images'][subject]
    buttons = [img(art[t], f'{name(subject)} · {alt}', w, art['page'])
               for t, alt, w in (('head', 'hode', 145), ('figure_detail', 'figurutsnitt', 170))]
    studies = refs['studies']
    if refs['relation'] == 'parent':
        buttons = [study(k, 230) for k in studies[:2]] + buttons[:1]
        desc = f'Det siste portrettet viser grunnrasen [**{name(subject)}**]({art["page"]}).'
    else:
        if studies:
            buttons.append(study(studies[0], 210))
        if 'female-demikind' in studies and studies[0] != 'female-demikind':
            buttons.append(study('female-demikind', 210))
        desc = f'Portrett og figurutsnitt fra [D&D Beyond]({art["page"]}).'
    if studies:
        artists = ', '.join(dict.fromkeys(STUDIES[k]['artist'] for k in studies))
        desc += ' ' + ' · '.join(f'[{STUDIES[k]["title"]}]({STUDIES[k]["page"]})' for k in studies)
        desc += f'  \nSupplerende illustrasjoner · {artists}.'
    return ' '.join(buttons) + '\n\n' + desc


def measure(row):
    pieces = [f'**Tegneeksempel** · {fmt(row["illustration_default_cm"])} cm · '
              + (f'{fmt(row["illustration_default_mass_kg"])} kg' if row["illustration_default_mass_kg"] else 'ukjent masse')
              + '  \n**Grunnlag** · ' + row['basis']]
    size = row['size_data']
    if 'profiles' in size:
        def cells(measurement):
            return ' / '.join(fmt(measurement[t]) for t in ('min', 'expected', 'max'))
        pieces.append(table(['Profil', 'Høyde i cm · min / forventet / maks', 'Masse i kg · min / forventet / maks'],
                            [[LABEL[k], cells(v['height_cm']), cells(v['mass_kg'])] for k, v in size['profiles'].items()]))
    else:
        for dim, label, unit in [('height_cm','Høyde','cm'), ('mass_kg','Masse','kg')]:
            value = size[dim].get('typical_range')
            if value:
                pieces.append(f'{label} i kilden · {fmt(value[0])}–{fmt(value[1])} {unit}')
    for field in ('size_note', 'standard_size_note'):
        if row.get(field):
            pieces.append(row[field])
    for k, v in row.items():
        if re.fullmatch(r'rules_\d{4}_height_cm', k):
            profiles = v if isinstance(v, dict) else {'': v}
            pieces.append(f'Sammenligning med {k[6:10]} · ' + ' · '.join(
                f'{t} {fmt(pair[0])}–{fmt(pair[1])} cm'.strip() for t, pair in profiles.items()))
    if row.get('fallback_small') and not any(k.startswith('rules_') for k in row):
        lo, hi = row['fallback_small']['height_cm']
        pieces.append(f'Ved valgt Small · {fmt(lo)}–{fmt(hi)} cm')
    if row.get('legacy_typical_height_cm'):
        low, high = row['legacy_typical_height_cm']
        extra = row.get('legacy_local_exception_max_cm')
        pieces.append(f'Lokalt i kampanjen · typisk {low}–{high} cm' + (f', unntaksvis opptil {extra} cm.' if extra else '.'))
    return '\n\n'.join(pieces)


def profile(key):
    row = RACES[key]
    a = row['anatomy']
    aliases = [a for a in row['aliases'] if a != key]
    blocks = [heading(key)]
    if len(aliases) > 3:
        blocks.append(f'<details><summary>Oppslag · <code>{key}</code></summary>\n\n' + ' · '.join(aliases) + '\n\n</details>')
    else:
        blocks.append(' · '.join([f'`{key}`', *aliases]))
    blocks.append(image_row(key))
    if row['visual_references'].get('note'):
        blocks.append('> ' + row['visual_references']['note'])
    blocks.append(table(['Kjennetegn', 'Veiledning for tegning'], [
        ['Hode forfra', a['front']], ['Hode i profil', a['profile']],
        ['Kroppsbygning', a['silhouette']], ['Sammenlign', a['distinction']]]))
    blocks.extend([row['body_build'], measure(row)])
    source_links = ' · '.join(f'[{x}](../kilder.md#{x})' for x in source_ids(row))
    related = [r for r,d in RACES.items() if d.get('parent')==key]
    if row.get('parent'):
        related.insert(0, row['parent'])
    if related:
        blocks.append('Beslektede profiler · ' + ' · '.join(link(k,'../') for k in related))
    blocks.append(f'Kilder · {source_links} · [Til oversikten](../README.md)')
    return '\n\n'.join(blocks)


def chapter(slug):
    group = GROUPS[slug]
    keys = group['ids']
    slugs = list(GROUPS)
    i = slugs.index(slug)
    menu = ['[Alle profiler](../README.md)', '[Grunnrasene i 3.5](../phb-35.md)']
    if i:
        menu.insert(0, f'[← Forrige]({slugs[i-1]}.md)')
    if i < len(slugs)-1:
        menu.append(f'[Neste →]({slugs[i+1]}.md)')
    nav = ' · '.join(menu)
    intro = [nav, f'# {i+1:02d} · {group["title"]}',
             table(['Profil','Høyde','Masse','Slik ser du forskjellen'],
                   [[f'[{name(k)}](#{k})',f'{RACES[k]["illustration_default_cm"]} cm',
                     (fmt(RACES[k]["illustration_default_mass_kg"])+' kg' if RACES[k]["illustration_default_mass_kg"] else 'Ukjent'),
                     RACES[k]['anatomy']['distinction']] for k in keys]),
             'Målene gjelder anonyme voksne. Bildene har ulik målestokk. Klikk på et bilde for å åpne kilden.']
    return '\n\n'.join(intro+['\n\n---\n\n'.join(profile(key) for key in keys), nav])


def core():
    keys = DB['core_35']
    blocks = ['[Raseatlas](README.md) · [Kilder](kilder.md)', '# De sju grunnrasene i PHB 3.5',
              'Sammenlign brystkasse, bekken og lemlengde i helfigurene. Se deretter på neserygg, ørefeste og kjeve i hodestudiene. Klikk på bildene for å åpne Todd Lockwoods galleri.',
              table(['Kvinnelige figurer', 'Mannlige figurer'],
                    [[study('female-demikind',440), study('male-demikind',440)]]),
              'Fra venstre på begge ark · ' + ' · '.join(link(k) for k in keys),
              '## Hodestudier',
              table(['Halfling','Gnom','Dverg','Halvork'],[[study(k,220) for k in ('halflings-1','gnomes','dwarves','half-orcs')]]),
              'Se særlig på overgangen fra panne til nese og hvor ørene sitter i forhold til kjeveleddet. Dvergens brede kjeve skal være lesbar også uten skjegg.',
              '## Høyde og kroppsmasse',
              'Tabellen viser forventningsverdier beregnet fra [3.5 SRD](https://www.d20srd.org/srd/description.htm). Tegneeksemplet er en avrundet arbeidsverdi. Se profilen for terningenes yttergrenser.']
    rows = []
    for k in keys:
        data = RACES[k]['size_data']['profiles']
        pair = lambda sex: fmt(data[sex]['height_cm']['expected'])+' cm · '+fmt(data[sex]['mass_kg']['expected'])+' kg'
        rows.append([link(k),pair('female'),pair('male'),str(RACES[k]['illustration_default_cm'])+' cm'])
    blocks.extend([table(['Profil','Kvinne','Mann','Tegneeksempel'],rows),
                   '## Tre sammenligninger',
                   table(['Menneske, halvork og ork','Alver i Faerûn','Halflinger og blandet opphav'],
                         [[study(k,300) for k in ('human-to-orc','elves','halflings')]]),
                   'Det første arket viser hvordan underkjeve, nakke og armlengde endrer seg. I det midterste står en solalv, en skogalv, en månealv, en drow og en villalv foran et menneske. Det siste viser forskjeller mellom enkeltpersoner innen samme gruppe.',
                   '*Illustrasjoner av Todd Lockwood © Wizards of the Coast. Studiene av grunnrasene ble laget til tredje utgave. De vises fra kunstnerens nettsted som visuelle referanser. Bruk målene i tabellen ved skalering.*'])
    return '\n\n'.join(blocks)


def sources():
    blocks = ['[Raseatlas](README.md) · [Grunnrasene i 3.5](phb-35.md)', '# Kilder og avgrensning',
              DB['scope'], '## Slik leser du tallene',
              'Utgangspunktet er kampanjens raseregister. Høyde og masse for de sju grunnrasene er kontrollregnet fra SRD. Øvrige profiler viderefører mål og kildehenvisninger fra registeret. Noen av kildene er sekundære, og disse tallene er ikke kontrollert på nytt mot hver enkelt bok.',
              'For en tabellprofil legger vi forventet høydekast til grunnhøyden i tommer. Grunnmassen i pund får et tillegg som er høydekastet multiplisert med en uavhengig massefaktor. Vi regner om med 2,54 cm per tomme og 0,45359237 kg per pund. Yttergrensene følger minste og største mulige kast.',
              'For en mannlig gnom gir 36 tommer og 2d4 et forventet resultat på 41 tommer, altså 104,1 cm. De samme fem ekstra tommene gir fem pund utover de 40 grunnpundene, altså 20,4 kg.',
              '## Bruk ved illustrasjon', '\n'.join(f'- {rule}' for rule in DB['rules']),
              '## Bilder',
              'Portretter og figurutsnitt følger [D&D Beyonds artskatalog](https://www.dndbeyond.com/species). Noen detaljsider krever tilgang til boken. Figurutsnittene viser ofte bare overkroppen. Tegneanvisningene i tabellene er egne tolkninger og kan vise en annen variant enn katalogbildet.',
              'Forhåndsvisninger hentes fra utgiverens eller kunstnerens nettsted og kan endres. Åpne bildelenken for å se originalkilden. Bildene tilhører sine respektive rettighetshavere. Det følger ingen rett til viderebruk med dette registeret.',
              table(['Studie', 'Kunstner eller kilde'], [[f'[{v["title"]}]({v["page"]})',v["artist"]] for v in STUDIES.values()]),
              '## Bøker og oppslag']
    for k, v in DB['sources'].items():
        label = f'[{v["title"]}]({v["url"]})' if v.get('url') else v['title']
        blocks.append(f'<a name="{k}"></a>\n\n**{k}** · {v["edition"]} · {label}' + ('  \n'+v['note'] if v.get('note') else ''))
    return '\n\n'.join(blocks)


def home():
    blocks = ['[Kampanje](../README.md) · [Grunnrasene i 3.5](phb-35.md) · [Kilder og metode](kilder.md) · [JSON](Raseregister.json)',
              '# Raseatlas', f'{len(RACES)} profiler for voksne figurer. Velg en rase i tabellen for å se hode, kroppsbygning, mål og kjennetegn. [Sammenlign de sju grunnrasene](phb-35.md) for å se dem på samme ark.',
              '[Last ned Legacy-verkstedet](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/studio/Legacy.html#atlas) og åpne HTML-filen i nettleseren. Velg **Raseatlas** for å lage en Midjourney-prompt. [Bruksanvisning](../studio/README.md) · [Engelske beskrivelser og norske kontrollpunkter](midjourney.json)',
              '[Last ned sammenligningsvisningen](https://github.com/lastens/dnd-kampanje-art/raw/refs/heads/main/atlas/sammenlign.html) og åpne HTML-filen i nettleseren. Du kan søke på navn eller alias og sammenligne to profiler. Nettforbindelse trengs til bilder og oppdatert register.',
              table(['Halfling · hode','Gnom · hode','Dverg · hode','Kroppsbygning'],
                    [[study(k, w) for k,w in zip(('halflings-1','gnomes','dwarves','female-demikind'),(165,165,165,330))]]),
              '*Konseptstudier av Todd Lockwood © Wizards of the Coast. Klikk på en skisse for å åpne kunstnerens galleri.*',
              '## Finn en rase']
    rows = []
    for i,(slug, group) in enumerate(GROUPS.items(), 1):
        rows.append([f'[{i:02d} · {group["title"]}](ark/{slug}.md)', ' · '.join(link(k) for k in group['ids'])])
    blocks += [table(['Oppslag','Profiler'],rows),'## Slik bruker du atlaset',
               'Begynn med profilen for riktig slektslinje. Har figuren egen høyde eller godkjent anatomi, går den foran raseprofilen. Mål til issen uten hår, horn eller sko. Bildene har ulik målestokk.',
               'En halfling på 91 cm og en dypgnom på 97 cm er nesten like høye. Se på ørefeste, nesebredde og kinnbein før du justerer høyden. En dverg på 124 cm har dessuten langt mer volum over bryst, skuldre og bekken.',
               DB['scope'], '## Fra anatomi til Midjourney',
               'Hver ID har en beskrivelse av hodet (`head`) og kroppen (`body`), et eksempelmotiv (`example`) og et visuelt kontrollpunkt (`check`). Eksemplene er egne tolkninger av atlaset. Valg som hudfarge, horn og antrekk gjelder den enkelte prøven. Bytt ut motivet og tilpass trekkene når du bruker en kjent figur.',
               'Eksemplet under viser motivdelen for en voksen halfling. Bruk samme stilinnstillinger når du sammenligner flere raser.',
               '```text\n' + mj_subject('halfling', load_midjourney()['halfling']) + '\n```',
               '## Oppslag og vedlikehold',
               'Kjør fra prosjektroten med Python 3.10 eller nyere. Oppslag godtar ID, norsk navn og alias. Flere søkeord gir flere profiler i samme svar.',
               '```sh\npython3 atlas/atlas.py småfolk gnom dypgnom\npython3 atlas/atlas.py "half elf" --json\npython3 atlas/atlas.py småfolk gnom --mj\npython3 atlas/atlas.py dypgnom --mj --json\npython3 atlas/atlas.py --check\n```',
               'Med `--mj` får du en engelsk motivlinje og en norsk kontroll per profil. Legg til `--json` for å hente feltene hver for seg. Ved nye profiler trenger [midjourney.json](midjourney.json) samme ID som i registeret. Hold stilvalg, bildelenker og modellparametere utenfor disse feltene.',
               'Rediger [Raseregister.json](Raseregister.json) og kjør `python3 atlas/atlas.py --build`. Legg hver nye ID inn én gang i `groups`. Oppdater kilder, bilder og alias sammen. Kjør deretter `--check` for å sammenligne oppslagene med registeret. Kontrollen krever ingen nettverkstilgang og sjekker ikke om eksterne nettsteder svarer.']
    return '\n\n'.join(blocks)


def pages():
    result = {'README.md': home(), 'phb-35.md': core(), 'kilder.md': sources()}
    result.update({f'ark/{slug}.md': chapter(slug) for slug in GROUPS})
    return {k: BANNER+v+'\n' for k,v in result.items()}


def main():
    args = argparse.ArgumentParser(description=__doc__)
    mode = args.add_mutually_exclusive_group()
    mode.add_argument('--check', action='store_true', help='Kontroller data og oppslag')
    mode.add_argument('--build', action='store_true', help='Bygg Markdown fra registeret')
    mode.add_argument('--mj', action='store_true', help='Vis motiv og kontrollpunkt for Midjourney')
    args.add_argument('--json', action='store_true', help='Skriv resultatet som JSON')
    args.add_argument('navn', nargs='*', help='ID, navn eller alias')
    opts = args.parse_args()
    aliases = validate()
    if opts.check or opts.build:
        if opts.navn or opts.json:
            args.error('Velg enten et oppslag eller kontroll/bygging')
        files = pages()
        for rel, value in files.items():
            dest = ROOT / rel
            if opts.build:
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(value, encoding='utf-8')
            elif not dest.exists() or dest.read_text(encoding='utf-8') != value:
                raise SystemExit(f'Bygg oppslagene på nytt. Avvik i {rel}')
        print(f'{len(RACES)} profiler, {len(aliases)} søkeord og {len(files)} sider kontrollert.')
        return
    if not opts.navn:
        args.print_help()
        return
    selection = {}
    for term in opts.navn:
        key = aliases.get(norm(term))
        if not key:
            args.error(f'Ukjent profil «{term}»')
        selection[key] = RACES[key]
    if opts.mj:
        parts = load_midjourney()
        if opts.json:
            print(json.dumps({k: parts[k] for k in selection}, ensure_ascii=False, indent=2))
        else:
            for k, row in selection.items():
                print(f'\n{row["name"]} · tegneeksempel {row["illustration_default_cm"]} cm')
                print(mj_subject(k, parts[k]))
                print(parts[k]['check'])
    elif opts.json:
        images = {row['visual_references']['catalog_id'] for row in selection.values()}
        studies = {s for row in selection.values() for s in row['visual_references']['studies']}
        refs = {s for row in selection.values() for s in source_ids(row)}
        print(json.dumps({'races': selection, 'catalog_images': {k: DB['catalog_images'][k] for k in sorted(images)},
                          'studies': {k: STUDIES[k] for k in sorted(studies)},
                          'sources': {k: DB['sources'][k] for k in sorted(refs)}}, ensure_ascii=False, indent=2))
    else:
        for k, row in selection.items():
            print(f'\n{row["name"]} · {row["illustration_default_cm"]} cm · {row["basis"]}')
            for field in ('front','profile','silhouette','distinction'):
                print(row['anatomy'][field])
            print(f'ark/{GROUP_OF[k]}.md#{k}')


if __name__ == '__main__':
    main()

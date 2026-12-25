"""Bygg et lesbart Midjourney-oppslag fra raseatlaset og stilprøven. Python 3.10+."""
import argparse
import json
from pathlib import Path
import runpy

HERE = Path(__file__).resolve().parent
OUT = HERE / 'atlas-eksempler.md'


def render():
    atlas = runpy.run_path(str(HERE.parent / 'atlas/atlas.py'))
    atlas['validate']()
    parts = atlas['load_midjourney']()
    db = atlas['DB']
    style = json.loads((HERE / 'style.json').read_text(encoding='utf-8'))
    anchors = json.loads((HERE.parent / 'anchors/index.json').read_text(encoding='utf-8'))
    urls = {a['id']: a['url'] for a in anchors['anchors'] if 'url' in a}
    refs = ' '.join(urls[k] for k in style['refs'])
    suffix = (f'{style["suffix"]} --v {style["v"]} --ar 3:4 '
              f'--stylize {style["stylize"]} --sw {style["sw"]} --sref {refs}')
    index = ['| Raseark | Gå til motiv |', '| --- | --- |']
    blocks = []
    for slug, group in db['groups'].items():
        sheet = f'../atlas/ark/{slug}.md'
        links = ' · '.join(f'[{atlas["name"](k)}](#{k})' for k in group['ids'])
        index.append(f'| [{group["title"]}]({sheet}) | {links} |')
        blocks.append(f'## {group["title"]}')
        for key in group['ids']:
            row = db['races'][key]
            ref = row['visual_references']
            head = db['catalog_images'][ref['catalog_id']]['head']
            label = 'Grunnrasens hode' if ref['relation'] == 'parent' else 'Hode'
            blocks.append(f'<a name="{key}"></a>\n\n### {row["name"]}')
            blocks.append(f'[{label}]({head}) · [Raseark]({sheet}#{key}) · '
                          f'{row["illustration_default_cm"]} cm · [↑](#oversikt)')
            subject = atlas['mj_subject'](key, parts[key])
            frame = 'Full body, head to toe, hands in view.'
            if key in ('bariaur', 'lorwyn_elf'):
                frame = 'Full body, horns to hooves, hands in view.'
            blocks.append(f'```text\n{subject}. {frame} {suffix}\n```')
            blocks.append(f'**Kontroll** · {parts[key]["check"]}')
    intro = [
        '<!-- Bygges med python3 studio/eksempler.py -->',
        '[Legacy-verkstedet](README.md) · [Raseatlas](../atlas/README.md) · '
        '[Grunnrasene i 3.5](../atlas/phb-35.md)',
        f'# {len(parts)} Midjourney-motiver · {style["version"]} under utprøving',
        'Velg en profil og kopier hele linjen til Midjourney. Sammenlign resultatet med '
        'hodet og rasearket. Høydene er tegneeksempler for anonyme voksne. '
        'Kjente figurer følger egne mål og karakterark.',
        'De tre stilbildene styrer strek, farger og lys. Gjeteren er for langstrakt '
        'til å være anatomisk modell. Produksjonsmalen er uendret.',
        '## Oversikt', '\n'.join(index),
    ]
    return '\n\n'.join(intro + blocks) + '\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Sammenlign uten å skrive')
    args = parser.parse_args()
    page = render()
    if args.check:
        if not OUT.exists() or OUT.read_text(encoding='utf-8') != page:
            raise SystemExit('Kjør python3 studio/eksempler.py for å oppdatere oppslaget.')
        print(f'{OUT.name} er oppdatert.')
    else:
        OUT.write_text(page, encoding='utf-8')
        print(f'Skrev {OUT.name}.')

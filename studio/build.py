"""Bygg én HTML-fil fra kampanjens offentlige data. Python 3.10+."""
from pathlib import Path
import json
import sys

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / 'atlas'))
import atlas
s = root / 'studio'
def read(name):
    return json.loads((s / name).read_text(encoding='utf-8'))

def data():
    atlas.validate()
    db = atlas.DB
    prompts = atlas.load_midjourney()
    races = {}
    for group, g in atlas.GROUPS.items():
        for k in g['ids']:
            r = atlas.RACES[k]
            v = r['visual_references']
            races[k] = dict(name=r['name'], aliases=r['aliases'], group=group,
                en=atlas.MJ_NAMES.get(k,k.replace('_',' ')), anatomy=r['anatomy'],
                cm=r['illustration_default_cm'], basis=r['basis'], studies=v['studies'],
                catalog=db['catalog_images'][v['catalog_id']], parent=v['relation']=='parent',
                **prompts[k])
    lib = read('library.json')
    chars = {c['id']:c for c in lib['characters']}
    assert len(chars) == len(lib['characters']) and all(c['race'] in races for c in chars.values())
    assert len({i['id'] for i in lib['items']}) == len(lib['items'])
    assert all(i['owner'] is None or i['owner'] in chars for i in lib['items'])
    for i in list(chars.values()) + lib['items']:
        assert all(v.startswith(('atlas/proever/','anchors/')) and '..' not in v for v in i['views'].values())
    return dict(races=races, studies=db['studies'], crops=read("crops.json"),
                style=read('style.json'), anchors={a['id']:a['file'] for a in read('../anchors/index.json')['anchors']}, **lib)

def render(extra=None):
    values = data()
    values['local'] = extra or {}
    raw = json.dumps(values,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    source = (s / 'app.html').read_text(encoding='utf-8')
    scripts = ['style-engine.js', 'style-files.js', 'style-motifs.js', 'style-builder.js', 'guide-art.js', 'style-guide.js', 'style-palette.js', 'style-model.js', 'style-vision.js', 'style-analysis.js', 'style-grid.js', 'style-sheet.js', 'style-regions.js', 'style-verdict.js', 'style-desk.js', 'style-lab.js']
    scripts.extend(['style-rules.js','style-flow.js','style-archive.js'])
    js = '\n'.join((s / fn).read_text(encoding='utf-8') for fn in scripts)
    css = '\n'.join((s / fn).read_text(encoding='utf-8') for fn in ('style-builder.css','style-guide.css','style-desk.css','style-analysis.css','style-sheet.css','style-lab.css'))
    return (source.replace('/*STYLE-BUILDER-CSS*/', css)
                  .replace('/*STYLE-BUILDER-JS*/', js)
                  .replace('/*DATA*/null', raw))

if __name__ == '__main__':
    out = s / 'Legacy.html'
    content = render()
    if '--check' in sys.argv:
        if out.read_text(encoding='utf-8') != content:
            sys.exit('Kjør python3 studio/build.py')
    else:
        out.write_text(content,encoding='utf-8',newline='\n')
    print(out.name, len(content), 'tegn')


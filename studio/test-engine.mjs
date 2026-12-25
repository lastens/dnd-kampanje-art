// Kjør med node studio/test-engine.mjs. Ingen nettverk, bygg eller bildegenerering.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = file => readFileSync(new URL(file,import.meta.url),'utf8');
const {suggest,compile,fromIdea,axisOptions,promptText,savedLine} = runInNewContext(read('style-engine.js') + '\nStyleEngine');
const demo = 'Håndtegnet fantasytegneserie i tusj. Avsmalnende konturer, brutte innerstreker og kantede skygger. Dempede jordfarger, varme høylys og kjølige skygger. Naturlige proporsjoner for hver rase.';
const world=fromIdea('Fantasy tegneseriestil, med bakgrunn i D&D-raser');
assert.equal(world.unmatched.length,0);
assert.doesNotMatch(compile(world).required.join(', '),/bakgrunn|raser|D&D/i);
const standard = compile(suggest(demo));
assert.equal(standard.required.join(', '),JSON.parse(read('style.json')).suffix);
assert.match(standard.optional.join(' '),/proportions.*ancestry/);
assert.equal(standard.rules.length,3);
assert.equal(standard.rules[0].name,'Figurark');
assert.match(standard.rules[0].text,/face on the left.*full-length figure on the right.*neutral.*shadow beneath the feet.*solid-color/);
assert.doesNotMatch(standard.rules.slice(1).map(r=>r.text).join(' '),/on the right|neutral standing/);

const goals = [demo,'','Karikatur','Løs og leken akvarellkarikatur','Watercolor caricature',
  'Tynn strek, svart-hvitt i tusj','Classic pen and ink','Grafitt','kulltegning','Colored pencil',
  'Oil painting','Oljemaleri med impasto','Maleri i akryl','Gouache','Pixel art','Vektortegning',
  'Nordisk tresnitt','Manga','Svart og hvitt fotografi','D&D comic, ink, realistic proportions',
  'Fantasytegneserie i tusj, stram, leken, realistisk, monokrom'];
const ids = new Set();
for(const goal of goals) {
  const form = suggest(goal), snapshot = JSON.stringify(form);
  const result = compile(form);
  assert.equal(JSON.stringify(form),snapshot);
  assert.ok(form.axes.length>=5 && form.axes.length<=7);
  assert.equal(new Set(form.axes.map(axis=>axis.id)).size,form.axes.length);
  assert.doesNotMatch(JSON.stringify(result),/undefined|\[object Object\]|--|https?:\/\/|[<>]/);
  for (const axis of form.axes) {
    ids.add(axis.id);
    assert.ok(axis.label && axis.left && axis.right);
    assert.equal(new Set(axis.words).size,5);
    assert.ok(Number.isInteger(axis.value) && axis.value>=0 && axis.value<=4);
    const saved = axis.value;
    const descriptions = new Set();
    for(let i=0;i<5;i++) {
      axis.value=String(i);
      const art = compile(form);
      assert.ok(art.required.join(', ').includes(axis.words[i]),goal);
      descriptions.add(art.description);
    }
    assert.equal(descriptions.size,5,goal);
    axis.value=saved;
  }
}
const sketch = suggest('Løs, leken akvarellkarikatur, kraftig overdrevet');
const value = (f,id) => f.axes.find(a=>a.id===id)?.value;
assert.equal(value(sketch,'stroke'),1);
assert.equal(value(sketch,'tone'),3);
assert.equal(value(sketch,'wash'),2);
assert.equal(value(sketch,'shape'),4);
assert.equal(value(suggest('Stram klassisk akvarellkarikatur'),'stroke'),4);
assert.equal(value(suggest('Photo, shallow depth of field'),'focus'),0);
assert.equal(value(suggest('Oljemaleri med impasto'),'paint'),4);
assert.doesNotMatch(compile(suggest('Tusj i sort og hvitt')).required.join(' '),/earthy|natural colors/);
const english = suggest('watercolor caricature with burnt sienna and ultramarine, scumbling');
assert.ok(english.keywords.includes('burnt sienna and ultramarine'));
assert.ok(english.keywords.includes('scumbling'));
sketch.medium='Egg tempera';
sketch.keywords=['silverpoint','Silverpoint','Egg tempera'];
const changed = compile(sketch);
assert.equal(changed.required[0],sketch.medium);
assert.equal(changed.optional.length,1);
assert.match(changed.optional[0],/silverpoint/i);
sketch.axes[0].words[0]='overwritten';
assert.notEqual(suggest('Akvarellkarikatur').axes[0].words[0],'overwritten');
const noisy = suggest('Watercolor, <b>sfumato</b>, https://example.invalid/a --v 10, www.example.invalid/foo');
noisy.medium = '<span>Gouache painting</span> --ar 16:9';
noisy.keywords.push('https://example.invalid', '--p xyz');
assert.doesNotMatch(JSON.stringify([suggest('https://example.invalid --seed 1'),compile(noisy)]),/example|--|[<>]/);
const empty = fromIdea('   ');
assert.equal(empty.medium,'');
assert.equal(empty.axes.length,0);
assert.equal(compile(empty).required.length,0);
assert.equal(compile(empty).description,'');
const all=axisOptions();
assert.equal(all.length,ids.size);
assert.ok(all.every(a=>a.enabled===false && a.value===2 && a.words.length===5));
all[0].words[2]='overwritten';
assert.notEqual(axisOptions()[0].words[2],'overwritten');
const free = fromIdea('Fantasytegneserie i tusj');
assert.equal(free.axes.filter(a=>a.enabled).length,0);
const freeTags=compile(free).required.join(', ');
assert.match(freeTags,/ink/i);
assert.match(freeTags,/comic/i);
assert.match(freeTags,/fantasy/i);
assert.doesNotMatch(freeTags,/expressive|earthy|atmospheric|shadows|contours/i);
const watercolor=fromIdea('Leken akvarell med mykt lys og tynne konturer');
assert.equal(watercolor.unmatched.length,0);
assert.equal(watercolor.axes.filter(a=>a.enabled).map(a=>a.id).sort().join(','),'contour,light,tone');
const initial=compile(watercolor).required.join(' ');
assert.match(initial,/Watercolor/);
const off=watercolor.axes.find(a=>a.id==='wash');
off.value=4;
assert.equal(compile(watercolor).required.join(' '),initial);
off.enabled=true;
assert.match(compile(watercolor).required.join(' '),/drybrush/);
const fragments=fromIdea('Watercolor with burnt sienna and ultramarine, mother of pearl, no ink');
assert.ok(fragments.unmatched.includes('no ink'));
const text=compile(fragments).required.join(' ');
assert.match(text,/burnt sienna and ultramarine/);
assert.match(text,/mother of pearl/);
assert.doesNotMatch(text,/ink/i);
assert.doesNotMatch(JSON.stringify(fromIdea('https://example.invalid/a, <b>sfumato</b> --v 9')),/example|--|[<>]/);
const trait='Noe som gjør karakterenes særtrekk tydelige';
for(const goal of ['Tegneserie i fantasy-stil','Fantasy tegneserie–stil','Fantasytegneseriestil',
                    'Tegneserie i fantasystil','Fantasy comic book‑stil','Tegneserie i D&D-stil']){
 const form=fromIdea(goal+'. '+trait), words=compile(form).required.join(', ');
 assert.match(words,/Comic book illustration/);
 assert.match(words,/fantasy/);
 assert.match(words,/distinctive facial features/);
 assert.doesNotMatch(words,/stil|særtrekk|Noe|\s-/);
 assert.equal(form.unmatched.length,0);
}
const unknown=fromIdea('Tusj, med rare ord vi ikke kjenner');
assert.ok(unknown.unmatched.length);
assert.equal(compile(unknown).required.join(', '),'Pen and ink drawing');
assert.equal(promptText('Chest-up, three-quarter, cel-shaded, -stil, -ink'),'Chest-up, three-quarter, cel-shaded, ink');
const end=' --ar 1:1 --v 9 --sd --stylize 100';
assert.equal(savedLine('Three-quarter view. Comic book illustration, fantasy, -stil, '+trait+end),
 'Three-quarter view. Comic book illustration, fantasy, clearly defined, distinctive facial features'+end);
assert.equal(savedLine('Three-quarter view.'+end),'Three-quarter view.'+end);
console.log('Stilmotor kontrollert med', goals.length, 'mål og fem trinn på', ids.size, 'ulike skalaer.');

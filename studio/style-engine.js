// Lokal, regelbasert stilhjelp. Hvert trinn har et engelsk promptuttrykk og en norsk lesetekst.
const StyleEngine = (() => {
  function scale(label, left, right, tags, norsk) {
    return {label, left, right, words: tags.split('|'), norsk: norsk.split('|')};
  }
  const scales = {
    contour: scale('Konturer', 'Tynne', 'Kraftige',
      'hairline contours|fine tapered outlines|varied contour weight|bold tapered black contours|heavy brush outlines',
      'hårfine konturer|tynne, avsmalnende konturer|variert strektykkelse|kraftige, avsmalnende svarte konturer|tunge penselkonturer'),
    shade: scale('Skyggekanter', 'Myke', 'Kantede',
      'softly diffused shadows|feathered shadow edges|simplified shadow shapes|angular cel-shaded shadows|sharp geometric blocks of shadow',
      'diffuse skygger|myke skyggekanter|forenklede skyggeformer|kantede skyggeflater|skarpe, geometriske skyggefelt'),
    ink: scale('Innerstreker', 'Sparsomme', 'Tette',
      'clean open forms|sparse broken interior lines|broken interior ink lines, restrained crosshatching|layered ink hatching|dense engraved crosshatching',
      'åpne flater|få brutte innerstreker|brutte innerstreker med lett krysskravering|skravering i flere lag|tett krysskravering'),
    wear: scale('Materialer', 'Nye', 'Slitte',
      'pristine surfaces|subtle surface texture|fine material grain|beautifully observed material wear|deep scratches and frayed edges',
      'plettfrie overflater|diskret overflatestruktur|fin materialstruktur|tydelige spor av bruk i materialene|dype riper og frynsete kanter'),
    palette: scale('Fargemetning', 'Nesten grå', 'Intens',
      'nearly desaturated colors|muted earthy colors|balanced natural colors|vivid saturated colors|electric high-chroma colors',
      'nesten grå farger|dempede jordfarger|naturlige farger|mettede farger|intense, lysende farger'),
    depth: scale('Romfølelse', 'Flat', 'Dyp',
      'flat graphic space|shallow pictorial space|distinct overlapping planes|rich atmospheric depth|far distance fading into haze',
      'flatt billedrom|liten dybde|tydelige overlappende plan|rik atmosfærisk dybde|fjerne former som svinner i dis'),
    light: scale('Lys og skygge', 'Jevnt', 'Dramatisk',
      'even ambient light|soft diffuse illumination|gentle directional light|warm highlights against cool shadows|dramatic chiaroscuro',
      'jevnt lys|mykt, diffust lys|rolig retningslys|varme høylys mot kjølige skygger|dramatisk lys og mørke'),
    stroke: scale('Strøk', 'Løse', 'Stramme',
      'spontaneous sweeping strokes|loose gestural strokes|rhythmic flowing strokes|controlled precise strokes|meticulous tightly drawn marks',
      'frie, sveipende strøk|løse, raske strøk|rytmiske strøk|kontrollerte strøk|stramme, presise strøk'),
    tone: scale('Uttrykk', 'Klassisk', 'Lekent',
      'formal classical styling|restrained elegance|lively expressive styling|playful whimsical shapes|exuberant comic shapes',
      'klassisk formspråk|avdempet eleganse|levende uttrykk|lekne former|overstrømmende humor'),
    shape: scale('Proporsjoner', 'Realistiske', 'Overdrevne',
      'closely observed realistic proportions|natural proportions with subtle stylization|gently exaggerated features|distinctive caricatured proportions|wildly exaggerated shapes and proportions',
      'realistiske proporsjoner|naturlige proporsjoner med lett stilisering|forsiktig overdrevne trekk|tydelige karikaturtrekk|svært overdrevne proporsjoner'),
    wash: scale('Akvarell', 'Vått', 'Tørt',
      'wet-on-wet pigment blooms|flowing soft-edged washes|layered transparent washes|crisp wet-on-dry washes|broken drybrush marks',
      'vått i vått|flytende laveringer|gjennomsiktige lag|skarpe laveringer på tørt papir|brutte tørrpenselstrøk'),
    paper: scale('Papirkorn', 'Glatt', 'Grovt',
      'smooth hot-pressed paper|fine paper tooth|visible paper grain|textured cold-pressed paper|coarse handmade paper fibers',
      'glatt papir|svakt papirkorn|synlig papirkorn|strukturert akvarellpapir|grovt, håndlaget papir'),
    paint: scale('Malingslag', 'Tynne', 'Tykke',
      'thin translucent glazes|smooth blended layers|visible layered brushwork|thick textured brushwork|sculptural impasto',
      'tynne lasurer|jevne overganger|synlige penselstrøk i lag|tykke penselstrøk|tykke relieffer i malingen'),
    edges: scale('Formkanter', 'Myke', 'Skarpe',
      'misty dissolving edges|soft blended edges|selective lost and found edges|clearly defined shapes|razor-sharp cutout shapes',
      'oppløste kanter|myke overganger|veksling mellom myke og skarpe kanter|tydelig avgrensede former|skarpe, utskårne former'),
    detail: scale('Detaljnivå', 'Enkelt', 'Detaljrikt',
      'minimal abstract shapes|broad simplified forms|selective focal detail|finely observed details|intricate detail throughout',
      'enkle abstrakte former|store, enkle former|detaljer i fokusområdet|fine detaljer|rike detaljer i hele bildet'),
    contrast: scale('Kontrast', 'Myk', 'Kraftig',
      'delicate low contrast|soft tonal transitions|balanced tonal contrast|strong light and dark masses|stark graphic contrast',
      'svært lav kontrast|myke toneoverganger|balansert kontrast|tydelige lyse og mørke felt|skarp grafisk kontrast'),
    focus: scale('Dybdeskarphet', 'Liten', 'Stor',
      'very shallow focus with soft bokeh|shallow depth of field|selective focus|broad depth of field|deep focus from foreground to horizon',
      'svært liten dybdeskarphet|liten dybdeskarphet|selektiv skarphet|stor dybdeskarphet|skarphet fra forgrunn til horisont'),
    grain: scale('Filmkorn', 'Rent', 'Grovt',
      'clean smooth tones|very fine film grain|subtle analog grain|pronounced film grain|coarse gritty film grain',
      'rene flater|svært fine filmkorn|diskrete filmkorn|tydelige filmkorn|grove filmkorn')
  };

  // Mer spesifikke medier prøves før samlebetegnelser som «tegning».
  const media = [
    [/akvarell|watercolou?r|water colou?r/, 'Watercolor illustration', 'Akvarell', 'water'],
    [/gouache|guasj/, 'Gouache painting', 'Gouachemaleri', 'paint'],
    [/oljemal|oil paint|oils\b/, 'Oil painting', 'Oljemaleri', 'paint'],
    [/akryl|acrylic/, 'Acrylic painting', 'Akrylmaleri', 'paint'],
    [/kullteg|charcoal/, 'Charcoal drawing', 'Kulltegning', 'draw'],
    [/fargeblyant|colou?red pencil/, 'Colored pencil illustration', 'Fargeblyanttegning', 'draw'],
    [/blyant|grafitt|pencil|graphite/, 'Graphite pencil drawing', 'Blyanttegning', 'draw'],
    [/tresnitt|woodcut|linosnitt|linocut/, 'Block print illustration', 'Grafisk trykk', 'ink'],
    [/tusj|\bink(?:ed|ing)?\b|penn og blekk|blekkteg|blekkstrek/, 'Pen and ink drawing', 'Tusjtegning', 'ink'],
    [/malerisk|maleri|paint|penselstr/, 'Painterly illustration', 'Malerisk illustrasjon', 'paint'],
    [/fotografi|foto\b|photo(?:graph\w*)?\b/, 'Fine art photography', 'Fotografi', 'photo'],
    [/manga|anime/, 'Manga illustration', 'Manga', 'ink'],
    [/tegneserie|comic\b|comics\b|graphic novel/, 'Comic book illustration', 'Tegneserie', 'ink'],
    [/vektor|vector/, 'Vector illustration', 'Vektorillustrasjon', 'graphic'],
    [/pixel art|pikselkunst/, 'Pixel art', 'Pikselkunst', 'graphic'],
    [/skisse|sketch|tegning|drawing/, 'Hand-drawn illustration', 'Håndtegnet illustrasjon', 'draw']
  ];
  const legacy = 'Expressive hand-inked fantasy comic illustration';
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae');
  const clean = s => String(s ?? '')
    .replace(/<[^>]*>|[<>]|(?:[a-z]+:\/\/|www\.|\/\/)\S*|(?:javascript|data):\S*|--[^,;\n]*/gi,' ')
    .replace(/\s+/g,' ').trim();
  const unique = list => [...new Map(list.filter(Boolean).map(s=>[s.toLowerCase(),s])).values()];
  const features = 'clearly defined, distinctive facial features';
  const distinctive = /\b(?:(?:noe\s+)?(?:som\s+)?(?:gjør|gjer|fremhever?|framhever?|fremhev|framhev|vektlegg(?:er)?)\s+)?(?:tydelige?\s+)?(?:(?:karakter|figur|person)(?:en|ene)?s?\s+)?(?:særtrekk(?:ene)?|ansiktstrekk(?:ene)?)(?:\s+tydelige?)?\b/gi;
  const withoutSuffix = s => s
    .replace(/[-‐‑‒–—−]\s*stil(?:en)?\b/gi,'')
    .replace(/\b(fantasy|tegneserie|tusj|akvarell|manga|anime|comic|tegnefilm)stil(?:en)?\b/gi,'$1');

  // Midjourney tolker også én frittstående bindestrek foran et ord som et
  // parameter. Behold bindestreker inne i ord som «three-quarter» og «cel-shaded».
  function promptText(value) {
    return withoutSuffix(clean(value).normalize('NFC')).replace(distinctive,features)
      .replace(/(^|[\s,;])[-‐‑‒–—−]+\s*/g,'$1')
      .replace(/,\s*(?:,\s*)+/g,', ').replace(/^[,. ]+|[,. ]+$/g,'').trim();
  }

  // Les eldre, ferdig formaterte linjer uten å tolke parameterne på nytt.
  function savedLine(line) {
    const at=line.indexOf(' --ar ');
    if(at<0)return line;
    const body=line.slice(0,at);
    return promptText(body)+(body.endsWith('.')?'.':'')+line.slice(at);
  }

  // Små, konkrete tillegg som ikke dekkes av en egen skyveknapp.
  const terms = [
    [/hver rase|each (?:fantasy )?(?:race|ancestry)|ancestry-specific/, 'natural proportions specific to each fantasy ancestry'],
    [/pastellfarg|pastel (?:colou?r|palette)/, 'pale pastel palette'],
    [/begrenset (?:farge)?palett|limited palette/, 'limited color palette'],
    [/varme (?:farger|fargetoner)|warm palette/, 'warm color palette'],
    [/kjolige farger|kalde farger|cool palette/, 'cool color palette'],
    [/blekksol|tusjsprut|ink splatter/, 'ink splatters'],
    [/torrpensel|dry.?brush/, 'dry brush texture'],
    [/prikketeknikk|punkttegning|stippling/, 'fine stippling'],
    [/motlys|backlit|backlighting/, 'backlighting'],
    [/kantlys|rim light/, 'thin rim light'],
    [/gullblad|bladgull|gold leaf/, 'gold leaf accents'],
    [/vannsprut|malingssprut|paint splatter/, 'paint splashes'],
    [/trykkraste|rasterprikk|halftone/, 'halftone dots'],
    [/sprukket maling|craquelure/, 'fine craquelure'],
    [/nordisk|nordic/, 'Nordic design motifs'],
    [/eventyrbok|storybook/, 'storybook styling'],
    [/gotisk|gothic/, 'Gothic detailing'],
    [/art nouveau|jugendstil/, 'Art Nouveau ornament'],
    [/art deco/, 'Art Deco geometry'],
    [/solnedgang|sunset/, 'sunset glow']
  ];

  const profiles = {
    water: ['stroke','wash','paper','edges','light','detail','palette'],
    paint: ['stroke','paint','edges','detail','light','depth','palette'],
    ink: ['stroke','contour','ink','shade','contrast','detail','palette'],
    draw: ['stroke','paper','edges','detail','contrast','palette'],
    photo: ['focus','grain','contrast','light','depth','palette'],
    graphic: ['tone','edges','detail','contrast','depth','palette']
  };

  function suggest(goal = '') {
    const input = String(goal ?? '').split(/[,;\n.!?]+(?=\s|$)|[,;\n]/).map(clean).filter(Boolean);
    const g = normalize(input.join(' '));
    const has = re => re.test(g);
    const [pattern, base, , family] = media.find(([re])=>has(re)) || [null,'Illustration','','graphic'];
    const caricature = has(/karikatur|caricatur/);
    const comic = has(/tegneserie|comic\b|comics\b|graphic novel/);
    const fantasy = has(/fantasy|fantasi|d&d|dungeons? (?:and|&) dragons?/);
    const s1 = comic && fantasy && family === 'ink';
    const subject = caricature ? (!pattern ? 'Caricature' : base + ' in caricature style')
      : s1 ? legacy : fantasy ? 'Fantasy ' + base.toLowerCase() : base;
    const keywords = terms.filter(([re])=>has(re)).map(([,en])=>en);
    const bw = /(?:svart|sort)(?: og |.?)(?:hvit)|black[ -]and[ -]white|monochrom|monokrom/;
    const mono = has(bw) || (!has(/farge|colou?r/) && /Graphite|Charcoal/.test(base));
    const medium = mono ? 'Black and white ' + subject.toLowerCase() : subject;
    if (family === 'water' && has(/tusj|\bink\b/)) keywords.push('fine ink accents');
    if (comic && !s1 && !/Comic/.test(base)) keywords.push('comic book styling');
    if (has(/tresnitt|woodcut/)) keywords.push('woodcut texture');
    if (has(/linosnitt|linocut/)) keywords.push('linocut marks');

    const values = {
      contour: has(/tynn|fine line|thin|delicate outline/) ? 1 : has(/tykk|heavy|thick/) ? 4 : s1 || has(/avsmaln|bold|kraftig/) ? 3 : 2,
      shade: has(/myk|soft/) ? 1 : has(/kantede|angular|cel.shad/) || s1 ? 3 : 2,
      ink: has(/uten skrav|no hatch/) ? 0 : has(/tett|dense/) ? 4 : has(/sparsom|sparse/) ? 1 : 2,
      wear: has(/\bnye?\b|pristine/) ? 0 : has(/svaert slitt|frayed/) ? 4 : s1 || has(/slitt|weathered|wear/) ? 3 : 2,
      palette: has(/pastel/) ? 2 : has(/demp|jordfarg|muted|earthy/) ? 1 : has(/neon|electric/) ? 4 : has(/mettet|sterke farger|fargerik|vivid|colou?rful|saturated/) ? 3 : s1 ? 1 : 2,
      depth: has(/\bflat/) ? 0 : has(/\btake\b|haze/) ? 4 : s1 || has(/dybde|atmospher/) ? 3 : 2,
      light: has(/dramati|chiaroscuro/) ? 4 : has(/jevnt lys|even light/) ? 0 : has(/diffus|soft light|mykt lys/) ? 1 : s1 || has(/varme hoylys|warm highlights/) ? 3 : 2,
      stroke: has(/stram|tight|precise|presis/) ? 4 : has(/\blos[et]?\b|loose|ledig|skisse|sketch/) ? 1 : 2,
      tone: has(/klassisk|classic/) ? 0 : has(/lek[en]|playful|whimsic/) || caricature ? 3 : 2,
      shape: has(/realisti|natural proportion|naturlige proporsjon/) ? 0 : has(/overdrev|exaggerat/) ? 4 : caricature ? 3 : 1,
      wash: has(/vatt i vatt|wet.on.wet/) ? 0 : has(/torrpensel|dry.?brush/) ? 4 : has(/flytende|watery|loose/) ? 1 : 2,
      paper: has(/glatt|smooth/) ? 0 : has(/grovt|coarse|rough/) ? 4 : 2,
      paint: has(/impasto/) ? 4 : has(/tykk|thick/) ? 3 : has(/lasur|glaz/) ? 0 : 2,
      edges: has(/myk|soft|dus[e t]/) ? 1 : has(/skarp|sharp|crisp/) ? 3 : 2,
      detail: has(/minimal/) ? 0 : has(/enk[el]|simple/) ? 1 : has(/detalj|detailed|intricate/) ? 3 : 2,
      contrast: has(/myk|soft|low contrast/) ? 1 : has(/kraftig|sterk|bold|high contrast/) ? 3 : 2,
      focus: has(/bokeh|shallow/) ? 0 : has(/deep focus|stor dybdeskarphet/) ? 4 : 2,
      grain: has(/kornet|grainy/) ? 3 : 1
    };
    let ids = caricature
      ? ['stroke','tone','contrast','shape','palette',family === 'water' ? 'wash' : family === 'ink' ? 'contour' : 'edges', family === 'paint' ? 'paint' : 'detail']
      : s1 ? ['contour','shade','ink','wear','palette','depth','light'] : profiles[family];
    // La et uttrykkelig ønske få plass selv om mediet har andre standardvalg.
    for (const [id,re] of [
      ['shape', /realisti|overdrev|exaggerat/], ['tone', /klassisk|classic|lek[en]|playful|whimsic/],
      ['stroke', /\blos[et]?\b|stram|loose|tight/], ['light', /hoylys|highlights|dramatisk lys|chiaroscuro/]
    ]) {
      if (!has(re) || ids.includes(id)) continue;
      if (ids.length < 7) ids.push(id);
      else {
        const replace = ['detail','wear','depth','paper','edges','contrast'].find(k=>ids.includes(k));
        if (replace) ids[ids.indexOf(replace)] = id;
      }
    }
    if (mono) ids = ids.map(id=>id === 'palette' ? 'contrast' : id);
    const axes = [...new Set(ids)].map(id=>{
      const {label,left,right,words} = scales[id];
      return {id,label,left,right,value:values[id],words:[...words]};
    });

    // Ta med frie engelske stikkord. Vanlige norske beskrivelser blir oversatt av reglene over.
    for (const phrase of input.flatMap(t=>t.split(/\s+with\s+/i))) {
      const key = normalize(phrase);
      if (bw.test(key) || terms.some(([re])=>re.test(key)) || media.some(([re])=>re.test(key))) continue;
      if (/[æøå]/i.test(phrase) || /\b(og|med|for|jeg|en|et|som|i|av|fra|til|den|skal|gjerne|vil|tynne?|tykke?|sterke?|slitt|skarp[et]?|detaljert)\b/.test(key)) continue;
      if (/karikatur|caricatur|d&d|fantasy|demp|jordfarg|strek|kontur|skygge|farge|proporsjon|klassisk|lek[en]|stram|kantede|realistisk|overdrev|myk|kraftig|malingslag/.test(key)) continue;
      if (/^(loose|tight|classic|classical|playful|soft|bold|realistic|exaggerated|muted|vivid|detailed|earthy|warm highlights|cool shadows)$/i.test(key)) continue;
      if (!axes.some(a=>a.words.includes(key))) keywords.push(phrase);
    }
    return {medium,axes,keywords:unique(keywords)};
  }

  // En fri stil får bare egenskaper som står i idéen. Profilen velger hvilke
  // ledige kontroller som er mest nyttige, uten å sette dem inn i prompten.
  const hints = [
    [/tynn\w* (?:ytter)?(?:strek|linj|kontur)\w*|fine (?:lines?|outlines?)|thin (?:lines?|outlines?)/,'contour',1,'fine outlines','tynne konturer'],
    [/avsmaln\w* (?:kontur|strek)\w*|tapered (?:lines?|outlines?)/,'contour',2,'tapered outlines','avsmalnende konturer'],
    [/(?:tykk|kraftig|tydelig|grov)\w* (?:ytter)?(?:strek|linj|kontur)\w*|(?:bold|heavy|thick) (?:lines?|outlines?|contours?)/,'contour',3,'bold outlines','kraftige konturer'],
    [/myk\w* skygge\w*|soft shadows?/,'shade',1,'soft shadows','myke skygger'],
    [/kant\w* skygge\w*|cell?[ -]?shad\w*|angular shadows?/,'shade',3],
    [/(?:harde|skarpe|tydelige) skygge\w*|hard shadows?/,'shade',4,'hard-edged shadows','skarpe skyggefelt'],
    [/brutte innerstreker|broken interior lines/,'ink',2,'broken interior lines','brutte innerstreker'],
    [/tett\w* (?:kryss)?skrav\w*|dense (?:cross)?hatching/,'ink',4],
    [/slitt\w* (?:laer|ler|stoff|material\w*|overflat\w*)|materialslitasje|weathered surfaces|material wear/,'wear',3],
    [/(?:demp\w* )?jordfarg\w*|(?:muted )?earth(?:y colors| tones)/,'palette',1],
    [/demp\w* (?:farger|palett|fargepalett|fargetoner)|muted (?:colou?rs?|palette)/,'palette',1,'muted colors','dempede farger'],
    [/naturlige farger|natural colou?rs/,'palette',2],
    [/(?:mette\w*|sterke|klare) farger|fargerik\w*|(?:vivid|saturated) colou?rs/,'palette',3],
    [/neonfarg\w*|neon colou?rs/,'palette',4,'neon colors','neonfarger'],
    [/flatt? (?:billedrom|bilde)|flat (?:space|perspective)/,'depth',0],
    [/atmosferisk dybde|atmospheric depth/,'depth',3],
    [/jevnt lys|even light/,'light',0],
    [/(?:mykt|diffust|dust) lys|(?:soft|diffuse) light(?:ing)?/,'light',1],
    [/varme hoylys (?:mot|og) (?:kalde|kjolige) skygger|warm highlights (?:and|against) cool shadows/,'light',3],
    [/dramatisk lys|dramatic light(?:ing)?|chiaroscuro/,'light',4],
    [/los[et]?(?: (?:pensel)?strok| strek)?|loose(?: brushwork| strokes)?/,'stroke',1],
    [/(?:stram|presis)\w* (?:strek|strok|linj)\w*|precise lines?/,'stroke',4],
    [/klassisk\w*|classical/,'tone',0],
    [/leken|lekne|playful|whimsical/,'tone',3],
    [/(?:realistiske|naturlige) proporsjon\w*|(?:realistic|natural) proportions?/,'shape',0],
    [/overdrev\w* (?:form|proporsjon)\w*|exaggerated proportions?/,'shape',4],
    [/vatt i vatt|wet.on.wet/,'wash',0],
    [/glatt papir|smooth paper/,'paper',0],
    [/papirkorn|paper grain/,'paper',2],
    [/(?:grovt|rufsete) papir|rough paper/,'paper',4,'rough paper','grovt papir'],
    [/lasur\w*|translucent glazes/,'paint',0],
    [/synlige penselstrok|visible brushstrokes/,'paint',2],
    [/impasto/,'paint',4],
    [/myk\w* (?:kant|overgang)\w*|soft edges?/,'edges',1],
    [/skarpe kanter|sharp edges?/,'edges',3,'sharp edges','skarpe kanter'],
    [/enkle former|simple shapes/,'detail',1],
    [/fine detaljer|detaljert\w*|detailed/,'detail',3],
    [/detaljrik\w*|rike detaljer|intricate detail\w*/,'detail',4],
    [/lav kontrast|low contrast/,'contrast',0],
    [/(?:hoy|kraftig|sterk|skarp) kontrast\w*|strong contrast|high contrast/,'contrast',3,'high contrast','høy kontrast'],
    [/bokeh/,'focus',0],
    [/liten dybdeskarphet|shallow depth of field/,'focus',1],
    [/stor dybdeskarphet|deep focus/,'focus',4],
    [/filmkorn|film grain/,'grain',2]
  ];
  const freeTerms = [
    [/d&d|dungeons (?:and|&) dragons/,'fantasy'],
    [/svart[ -]?(?:og )?hvit\w*|sort[ -]?(?:og )?hvit\w*|black[ -]and[ -]white|monokrom\w*|monochrome/,'black and white'],
    [/mork fantasy|dark fantasy/,'dark fantasy'], [/fantasi|fantasy/,'fantasy'],
    [/kritt|chalk/,'chalk'], [/glodende monstre/,'glowing patterns'],
    [/karikatur\w*|caricature/,'caricature'], [/handtegnet|hand-drawn/,'hand-drawn'],
    [/grafisk|graphic/,'graphic'], [/realistisk\w*|realistic/,'realistic'],
    [/varme hoylys|warm highlights/,'warm highlights'], [/(?:kjolige|kalde) skygger|cool shadows/,'cool shadows'],
    [/slitt|weathered/,'weathered textures'], [/tegnefilm\w*|cartoon/,'cartoon'],
    [/rough linework/,'rough linework'], [/uskarp bakgrunn|blurred background/,'blurred background'],
    [/stovete|dusty/,'dusty'], [/mork\w*|dark/,'dark'], [/minimalistisk\w*|minimalist/,'minimalist'],
    ...terms
  ];
  // Vanlige småord fjernes bare ytterst, slik at f.eks. «mother of pearl»
  // kan beholdes som en sammenhengende frase.
  const filler = /^(?:jeg|vil|ha|onsker|gjerne|meg|en|et|med|og|i|pa|av|til|som|stil|uttrykk|the|an|a|and|with|in|of|style|[-‐‑‒–—−])$/;
  const bound = re=>new RegExp('\\b(?:'+re.source+')\\b');
  // Godta kjente frie engelske fagord. Andre rester krever et eksplisitt valg.
  const artWords=new Set([
    ...Object.values(scales).flatMap(x=>x.words),...media.map(x=>x[1]),...terms.map(x=>x[1]),
    'and of the in with a on mother pearl ultramarine burnt raw sienna umber ochre cobalt viridian crimson',
    'red orange yellow green blue indigo violet purple pink white ivory black grey gray pale deep sepia',
    'copper silver gold bronze charcoal graphite silverpoint scumbling sfumato copperpoint etching engraving',
    'ink line linework lines drawing brushwork fine clean crisp textured paper grain pen wash washes print'
  ].join(' ').toLowerCase().split(/[^a-z]+/).filter(Boolean));
  const knownEnglish=s=>/^[a-z]+(?:[ -][a-z]+)*$/i.test(s)&&s.toLowerCase().split(/[ -]/).every(t=>artWords.has(t));

  function axisOptions(ids=Object.keys(scales)) {
    return ids.map(id=>{
      const {label,left,right,words}=scales[id];
      return {id,label,left,right,words:[...words],enabled:false,value:2};
    });
  }

  function fromIdea(goal='') {
    const parts = withoutSuffix(String(goal??'').normalize('NFC')).split(/[,;\n.!?]+(?=\s|$)|[,;\n]|\s+(?=(?:uten|ikke|unngå|avoid|without|no|not)(?:\s|$))/i).map(clean).filter(Boolean);
    const form = {free:true, ideaVersion:2, medium:'', axes:[], keywords:[], unmatched:[]};
    if (!parts.length) return form;
    const axes = new Map();
    let family = 'graphic';
    for (const part of parts) {
      let rest = part;
      // Erstatt bare treffet. Behold både skrivemåte og rekkefølge på frie uttrykk.
      function take(re) {
        const match = key.match(re);
        if (!match) return false;
        const end = match.index + match[0].length;
        rest = rest.slice(0,match.index)+' '+rest.slice(end);
        key = key.slice(0,match.index)+' '+key.slice(end);
        return true;
      }
      // Negasjoner skal ikke tolkes som ønsker om det motsatte.
      if (/^(uten|ikke|unnga|avoid|without|no|not)\b/.test(normalize(part))) {
        form.unmatched.push(part);
        continue;
      }
      rest=rest.replace(/\b(?:med\s+)?(?:utgangspunkt|bakgrunn)\s+i\s+d\s*&\s*d[- ‐‑–]*ras(?:er|ene)\b/gi,' ');
      rest=rest.replace(distinctive,()=>{form.keywords.push(features);return ' '});
      let key=normalize(rest.replace(/æ/gi,'e'));
      if(take(bound(/(?:bred(?:ere)?|variert|rikere|storre) (?:farge)?palett|flere farger|mer fargevariasjon|(?:broad(?:er)?|wide(?:r)?|varied) (?:colou?r )?palette/)))form.wide=true;
      for (const [pattern,id,value,en,no] of hints) {
        if (axes.has(id) || !take(bound(pattern))) continue;
        const {label,left,right,words} = scales[id];
        const axis = {id,label,left,right,words:[...words],enabled:true,value};
        if (en) {axis.words[value]=en;axis.note={value,no}}
        axes.set(id,axis);
      }
      // Ord for en teknikk kan inngå i et lengre medienavn (f.eks. tegneserie).
      if (take(/karikatur\w*/)) form.keywords.push('caricature');
      for (const [pattern,english,,group] of media) {
        if (!take(new RegExp('(?:'+pattern.source+')\\w*(?: book(?: illustration)?| illustration)?'))) continue;
        if (!form.medium) {form.medium = english; family = group}
        else if (form.medium !== english) form.keywords.push(english);
      }
      for (const [pattern,english] of freeTerms) {
        if (take(bound(pattern))) form.keywords.push(english);
      }
      const words = rest.replace(/(^|\s)[-‐‑‒–—−]+|[-‐‑‒–—−]+(?=\s|$)/g,' ').trim().split(/\s+/);
      let start=0,end=words.length;
      while(start<end && filler.test(normalize(words[start]))) start++;
      while(end>start && filler.test(normalize(words[end-1]))) end--;
      const extra = words.slice(start,end).join(' ');
      if(extra) (knownEnglish(extra)?form.keywords:form.unmatched).push(extra);
    }
    for(const axis of axisOptions(profiles[family]))if(!axes.has(axis.id))axes.set(axis.id,axis);
    form.axes = [...axes.values()];
    form.keywords = unique(form.keywords);
    form.unmatched = unique(form.unmatched);
    return form;
  }

  function compile(form) {
    const medium = clean(form.medium);
    const tags = [medium];
    const notes = [];
    for (const axis of form.axes || []) {
      if (axis.enabled === false || !Object.hasOwn(scales,axis.id)) continue;
      const step = Math.max(0,Math.min(4,Math.round(Number(axis.value) || 0)));
      const scale = scales[axis.id];
      tags.push(...clean(axis.words?.[step] ?? scale.words[step]).split(/,\s*/));
      notes.push(axis.note?.value === step ? axis.note.no : scale.norsk[step]);
    }
    const required = unique(tags);
    const extra = Array.isArray(form.keywords) ? form.keywords : String(form.keywords || '').split(/[,;\n]/);
    const optional = unique(extra.map(clean)).filter(v=>!required.some(s=>s.toLowerCase() === v.toLowerCase()));
    if (form.free) {
      required.push(...optional);
      optional.length=0;
    }
    const base = media.find(([,en])=>medium.toLowerCase().includes(en.toLowerCase()))?.[2] || 'Illustrasjon';
    const name = medium.toLowerCase().includes(legacy.toLowerCase()) ? 'Håndtegnet fantasytegneserie i tusj'
      : /caricature/i.test(medium) ? (base === 'Illustrasjon' ? 'Karikatur' : base + ' i karikaturstil')
      : /\bfantasy /i.test(medium) ? base + ' i fantasystil' : base;
    const title = name + (/^Black and white /i.test(medium) ? ' i svart-hvitt' : '');
    const description = form.free && !required.length ? '' : title + (notes.length ? ' med ' + notes.slice(0,-1).join(', ') + (notes.length>1 ? ' og ' : '') + notes.at(-1) : '') + '.';
    const rules = [
      {name:'Figurark', text:'Two views of the same character, a close-up of the face on the left and a full-length figure on the right in a neutral standing pose. Matching features and clothing, both feet visible, soft even shadow beneath the feet, clean solid-color background.'},
      {name:'Scene', text:'One continuous scene with a clear focal action, readable silhouettes and a shared light source.'},
      {name:'Enkel bakgrunn', text:'Plain neutral backdrop with a subtle contact shadow and ample clear space around the subject.'}
    ];
    return {description,required,optional,rules};
  }
  // Fargebredde styrer hvilke kulører som kan møtes. Metningen styres separat.
  const wideText='broad color palette with distinct warm and cool hues across materials and clear local colors';
  const wideNote='Bred fargepalett med tydelig forskjell på varme og kjølige materialfarger';
  function wideArt(art,measured){
    function expand(terms){
      return unique(terms.map(t=>{
        if(t===measured||t===wideText)return '';
        const palette=t.match(/^(muted|balanced|saturated) (?:palette of .+|[\w -]+ palette(?: with .+ accents)?)$/i);
        if(palette)return palette[1].toLowerCase()==='balanced'?'':palette[1]+' colors';
        if(/^muted earthy colors$/i.test(t))return 'muted colors';
        if(/^(?:(?:limited|warm|cool|restricted) (?:colou?r )?(?:palette|scheme)|monochrome(?: grayscale values)?|near-monochrome values with a subtle tint|grayscale tones|black and white)$/i.test(t))return '';
        return t
      }).filter(Boolean))
    }
    return {...art,required:[...expand(art.required),wideText],optional:expand(art.optional)}
  }
  return {suggest,fromIdea,axisOptions,compile,promptText,savedLine,wideArt,wideText,wideNote};
})();

from pathlib import Path
p=Path(__file__).parent
read=lambda f:(p/f).read_text(encoding='utf-8-sig')
src=read('Legacy.html')
archive=read('style-archive.js')
reader=archive[archive.index(' async function hash'):archive.index(' async function snapshot')]+archive[archive.index(' async function read'):archive.index(' const btn=')]
shell=read('cloud.html').replace('<script>',"""<script>
function boot(prefs,name,mark){
 window.legacyPrefs=prefs;window.cloudName=name;window.markCloud=mark;
 return new Promise((ok,no)=>{
 window.loadedCloud=ok;window.failedCloud=no;
 const script=document.createElement('script');script.textContent=document.getElementById('workshopSource').textContent;document.body.append(script)
 })
}
function reader(){"""+reader+"""return {read,hash}}
""")
src=src.replace('<script>','<script type="text/plain" id="workshopSource">').replace('localStorage.','legacyPrefs.').replace("indexedDB.open('legacy-workshop',1)",'indexedDB.open(window.cloudName,1)').replace('return {pack,read,keys}','return {pack,read,keys,hash}').replace('openStore().then(render);',"""openStore().then(()=>{
if(!db)throw Error('Bildelager utilgjengelig');
const begin=db.transaction.bind(db);
db.transaction=(...args)=>{const tx=begin(...args);if(args[1]==='readwrite')tx.addEventListener('complete',window.markCloud);return tx};
render();window.loadedCloud(LegacyArchive)
}).catch(window.failedCloud);""").replace('<body>','<body>'+shell)
(p/'index.html').write_text(src,encoding='utf8')

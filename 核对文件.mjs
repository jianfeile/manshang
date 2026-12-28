/* 从交接包中读取本地模型和原料数据。仅核对文件，不连接网络或改写项目。 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'; import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('./bot/', import.meta.url));
const read = f=>readFileSync(join(root,f),'utf8'), json = f=>JSON.parse(read(f));
const ctx = vm.createContext({}); ctx.window=ctx;
const load = f => vm.runInContext(read(f),ctx,{filename:f,timeout:5000});
const same = (a,b,label) => assert.deepEqual([...a].sort(),[...b].sort(),label);
const files = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
for (const file of [...files,'css/style.css']) assert(statSync(join(root,file)).size>0,file);
const groups = json('dev/ids.json'), models = files.filter(f=>f.startsWith('js/b/'));
same(models.map(f=>f.split('/').pop()),Object.keys(groups.per),'模型分组');
/* 点开才加载的栏目分组，清单在 dev/cols.json。它们的文件不许写进 index.html */
const cols=existsSync(join(root,'dev/cols.json'))?json('dev/cols.json'):{groups:{}}, live=Object.entries(cols.groups).filter(([,G])=>!G.dev), seg=new Set();
for(const G of Object.values(cols.groups)) for(const f of [...G.run,...G.b,...G.art]) assert(!files.includes(f),'栏目文件不能写进 index.html：'+f);
/* 照 index.html 的顺序加载，以后新加的同步数据文件自动带上；跳过要 WebGL 或页面元素的六个 */
for (const f of files) if (!/^js\/(shaders|engine|cups|audio|wall|app)\.js$/.test(f)) load(f);
load('dev/kit.js');
const ids=Object.keys(ctx.DATA.ING), maps=ctx.BOT.maps, app=read('js/app.js');
/* 分享码按下标认的五张表：只许在末尾追加 */
const sha=a=>createHash('sha1').update(a.join()).digest('hex').slice(0,12), arr=re=>JSON.parse(app.match(re)[1].replace(/'/g,'"'));
assert.equal(sha(ids.slice(0,145)),'f2249da84a35','原料表前 145 个变了（删了、改名了或换了顺序）'); assert.equal(sha(Object.keys(ctx.DATA.GARN).slice(0,23)),'092e207a2a10','装饰表前 23 个变了');
assert.equal(sha(arr(/const GL = (\[[^\]]+\])/).slice(0,6)),'1382772b9b16','杯型表 GL 前 6 个变了'); assert.equal(sha(arr(/HK = (\[[^\]]+\])/).slice(0,5)),'ce808747443e','手法表 HK 变了'); assert.equal(sha(arr(/TK = (\[[^\]]+\])/).slice(0,5)),'e77e6af61461','标记表 TK 变了');
assert(ids.length<=255,'原料超过 255 样'); for(const id of ids) assert(/^[a-z]/.test(id),'原料 id 要以小写字母开头：'+id);
const covered=[];
for (const [file,orig] of Object.entries(groups.per)){
  load('dev/art/'+file);
  const rec=json('dev/review/'+file.replace(/\.js$/,'.json'));
  same(rec.bottles.map(b=>b.id),orig,'复查分组 '+file);
  covered.push(...orig);
}
same(ids,covered,'原料与复查表');same(ids,Object.keys(ctx.BOT.DEF),'原料与瓶型');
same(ids,Object.keys(maps.hi),'高清贴图');
same(groups.need,Object.keys(maps.lo),'酒标图集');
for(const key of groups.need) assert(ctx.ART.LIB[key],'缺少绘制源文件 '+key);
let labels=ids.map(id=>id+'.webp');
for(let i=0;i<maps.n;i++) labels.push('sheet-'+i+'.webp');
/* 运行时的加载清单在 app.js 的 PACKS，要和 cols.json 一致。过一遍 JSON 是因为两个环境里的数组直接比不相等 */
const PACKS=JSON.parse(JSON.stringify(vm.runInNewContext('('+((app.match(/const PACKS = (\{.*?\});/)||[])[1]||'{}')+')')));
for(const g of Object.keys(PACKS)) assert(live.some(([k])=>k===g),'app.js 的 PACKS 里有没登记的组或测试组：'+g);
for(const [g,G] of live){
  assert(/^[a-z0-9]+$/.test(g)&&G.page0>=100&&G.page0%100===0&&!seg.has(G.page0),'组名或起始页号不合规矩：'+g); seg.add(G.page0); assert.deepEqual(PACKS[g],G.run,'app.js 的 PACKS 和 cols.json 的 run 不一致：'+g);
  for(const f of [...G.run,...G.b,...G.art]) assert(statSync(join(root,f)).size>0,f);
  const ik=Object.keys(ctx.DATA.ING).join(), gk=Object.keys(ctx.DATA.GARN).join(), def0=new Map(Object.entries(ctx.BOT.DEF)), lo0=new Map(Object.entries(maps.lo)), hi0=new Map(Object.entries(maps.hi)), n0=maps.n;
  for(const f of G.run) load(f);
  assert(Object.keys(ctx.DATA.ING).join()===ik&&Object.keys(ctx.DATA.GARN).join()===gk,'点开才加载的脚本往原料表或装饰表里写了东西：'+g); assert(ctx.BOT.maps===maps&&maps.n===n0,'栏目位置表不能换掉 BOT.maps，也不能改 n：'+g);
  for(const [id,d] of def0) assert(ctx.BOT.DEF[id]===d,'栏目脚本盖掉了已有的瓶型：'+id); for(const [k,v] of lo0) assert(maps.lo[k]===v,'栏目位置表盖掉了已有的酒标：'+k); for(const [k,v] of hi0) assert(maps.hi[k]===v,'栏目位置表盖掉了已有的清晰图：'+k);
  for(const f of G.art) load(f);
  for(const [k,v] of Object.entries(maps.lo)) if(!lo0.has(k)){ assert(v[0]>=G.page0&&v[0]<G.page0+100,'页号不在这一组的段里：'+k+' '+v[0]); assert(ctx.ART.LIB[k],'缺少绘制源文件 '+k); if(!labels.includes('sheet-'+v[0]+'.webp')) labels.push('sheet-'+v[0]+'.webp'); }
  for(const [id,d] of Object.entries(ctx.BOT.DEF)) if(!def0.has(id)){ assert(/^[a-z][a-z0-9_-]*$/.test(id),'瓶子 id 要以小写字母开头：'+id); assert(!ctx.DATA.ING[id]&&!ctx.DATA.FRESH[id],'瓶子 id 和原料撞名：'+id); const art=[...(d.labels||[]),...(d.parts||[]),...(d.cap||[]),...(d.inside||[])].map(l=>l.art).filter(Boolean); for(const a of art) assert(maps.lo[a],'酒标不在位置表里：'+id+' '+a); if(art.length){ assert(maps.hi[id],'没有清晰图的位置：'+id); labels.push(id+'.webp'); } }
}
same(readdirSync(join(root,'labels')).filter(f=>!f.startsWith('.')),labels,'labels/ 里的文件和清单对不上（多了或少了）');
same(readdirSync(join(root,'js')).filter(f=>/^labels-.+\.js$/.test(f)),live.map(([g])=>'labels-'+g+'.js'),'js/ 里的栏目位置表和清单对不上');
for(const file of labels){
  const b=readFileSync(join(root,'labels',file));
  assert(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'&&b.readUInt32LE(4)+8===b.length,'贴图异常 '+file);
}
console.log('原料和模型 '+ids.length+' 款，酒谱 '+ctx.DATA.DRINKS.length+' 杯，调酒师 '+Object.keys(ctx.DATA.MASTERS).length+' 位。');
console.log('酒标图案 '+groups.need.length+' 个，贴图 '+(ids.length+maps.n)+' 份，复查清单覆盖 '+covered.length+' 款。静态检查通过。');
console.log('五张顺序表没变。栏目分组 '+live.length+' 个，栏目贴图 '+(labels.length-ids.length-maps.n)+' 份。');

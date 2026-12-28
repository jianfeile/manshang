/* 查一遍交的文件：字段齐不齐、有没有不许用的东西 */
const fs=require('fs'),vm=require('vm');const f='<交接包>/bot/dev/out/biao/b/b3.js',s=fs.readFileSync(f,'utf8');
for(const [n,r] of [['Math.random',/Math\.random|\brandom\b/],['Date',/\bDate\b/],['图片',/drawImage|new Image|\.png|\.jpe?g|data:image/]])console.log(n,r.test(s)?'有!':'没有');
const Z={};const c=vm.createContext({TAG:{zhen:(i,o)=>Z[i]=o,U:{rnd:()=>()=>.5}},Path2D:class{},Math});vm.runInContext(s,c);
for(const [i,o] of Object.entries(Z))console.log(i,o.w,JSON.stringify(o.y),(o.y[1]-o.y[0]).toFixed(1),o.cap.col,o.cap.mat,'把握',o.bawo,'说',o.shuo.length,'来源',o.src.length,o.w>9.6?'太宽!':'');

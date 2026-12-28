const fs=require('fs'),vm=require('vm');const D=process.argv[2],ids=process.argv.slice(3);const T={};const ctx={console};ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(D+'/list.js','utf8'),ctx);ctx.HONG.say=o=>Object.assign(T,o);
for(const f of fs.readdirSync(D).filter(f=>/^t-/.test(f)))vm.runInContext(fs.readFileSync(D+'/'+f,'utf8'),ctx);
const W=Object.values(ctx.HONG).find(v=>Array.isArray(v)&&v.some&&v.some(x=>x&&x.id==='w-opus-one'))||[];
for(const id of ids){const w=W.find(x=>x.id===id)||{},t=T[id]||{};console.log('##',id,JSON.stringify(w).slice(0,420));console.log('  label',JSON.stringify(t.label));console.log('  story',JSON.stringify(t.story));console.log('  myth',JSON.stringify(t.myth));console.log('  src',JSON.stringify(t.src));}

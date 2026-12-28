const _lu = p => decodeURIComponent(new URL(p + '/', import.meta.url).pathname).replace(/\/$/, ''), _BAO = _lu('../../../../../../..'), _CAO = _lu('../../../../..');
// 看源：node kan.mjs <批> <id1,id2,...>
import { readFileSync } from 'fs';
const Y=(_CAO + '/gong3/yu/');
const [,,b,ids]=process.argv; const j=JSON.parse(readFileSync(Y+'zi/'+b+'.json','utf8'));
for(const id of ids.split(',')) for(const k in j){ if(k.split('.')[0]!==id) continue; const v=j[k]; if(typeof v==='string'){console.log(k.slice(id.length+1)+' = '+v);continue;} const o={...v}; delete o.zh; const ex=Object.keys(o).length?'   «'+JSON.stringify(o)+'»':''; console.log((ex?'\n#### ':'')+k.slice(id.length+1)+' = '+v.zh+ex); }

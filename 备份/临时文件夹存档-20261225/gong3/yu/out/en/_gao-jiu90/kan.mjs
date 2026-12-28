// node kan.mjs <batch> <from> <to> [zh]   list English (and optionally Chinese) with wine names
import { readFileSync } from 'fs'; import { dirname } from 'path'; import { fileURLToPath } from 'url';
const Y = dirname(dirname(dirname(dirname(fileURLToPath(import.meta.url))))) + '/';
const [, , b, f, t, zh] = process.argv; const z = JSON.parse(readFileSync(`${Y}zi/hong-jiu-${b}.json`, 'utf8')), e = JSON.parse(readFileSync(`${Y}out/en/hong-jiu-${b}.json`, 'utf8'));
Object.keys(z).slice(+f - 1, +t).forEach((k, i) => { const n = +f + i; console.log(`${n} ${k} [${z[k].jiu}]\n   ${zh ? z[k].zh + '\n   ' : ''}${e[k]}`); });

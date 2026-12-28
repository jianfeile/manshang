# 比定义：bash cmpdef.sh <根目录> <改前目录>
cd "$1" && node -e '
const fs=require("fs"),vm=require("vm"),B=process.argv[1]+"/bot/js/b/",fl=fs.readdirSync(B).filter(f=>f.endsWith(".js")),
load=d=>{const c=vm.createContext({});c.window=c;vm.runInContext(fs.readFileSync("bot/js/bottle.js","utf8"),c);for(const f of fl)vm.runInContext(fs.readFileSync(d+f,"utf8"),c);return c.BOT.DEF},
S=v=>JSON.stringify(v,(k,x)=>typeof x==="function"?String(x):x),a=load(B),b=load("bot/js/b/");let n=0;
for(const id of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[id]||{},y=b[id]||{},d=[...new Set([...Object.keys(x),...Object.keys(y)])].filter(k=>S(x[k])!==S(y[k]));if(d.length){n++;console.log(id,"变了",d.join("、"))}}
console.log("比了",fl.join(" "),"，变了",n,"瓶")' "$2"

#!/bin/bash
# 把项目主人点过头的样稿写进网站。同一套步骤，先在临时副本上演，再真写。
#   演一遍（不碰网站）：bash 最终方案/工具/逐瓶复查/写进网站.sh 演 五瓶 螺纹 果汁 自制四样 糖浆      （不写步骤名就是这五步）
#   真写：              bash 最终方案/工具/逐瓶复查/写进网站.sh 写 "他点头的原话" 五瓶 螺纹 …
# 瓶口、五样、方瓶 三步 2026-12-24 已经写进网站，不要再写（再写会报原文对不上，停下来，什么都不动）。
# 这三步退回以后要再写进去：先把 备份/P1-前-20261223/ 里的 p1.3-1、p1.3-2、方瓶发黑 改个名字，脚本看到老备份还在就不写。
# 哪一步没写进去，脚本当场停下，退出码不是 0；写完会列出变了哪几瓶、动了哪几个文件。
# 真写之前，把要动的文件整套拷到 备份/P1.4-写进网站-前-<日期时间>/，原话也记在里面。退回去：把那里的 bot/ 拷回来。
# 步骤有先后：螺纹排在五瓶后面（第 7 批以外的瓶子不受影响，五瓶那份是整个文件替换）。没点头的步骤不要写在命令里。
#   瓶口 四瓶补玻璃瓶口（苦精、橙皮酒、两瓶莫林糖浆）    五样 照推荐 A 改的五样（龙舌兰糖浆、甜姜汁、菠萝汁、淡奶油、全蛋）
#   方瓶 方瓶侧面不发黑（改引擎的着色器）                五瓶 葡萄酒组第一批
#   螺纹 27 瓶补螺纹，再加第一批 4 瓶换成圆的             果汁 五样现榨果汁
#   自制四样 草莓汁、红薯泥、蜂蜜糖浆、盐水             糖浆 糖浆浸泡酒三批 15 样（“五样”没写进去的话，甜姜汁还是敞口）
# 五瓶、果汁、自制四样、糖浆换了酒标、水果、叶子的画法，写完还要重新生成一遍贴图（/bake）才看得到新画法。那一步要他另外点头，这里不跑。
set -eo pipefail; H="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$H/../../.." && pwd)"; MODE="$1"; shift || true; ALL="瓶口 五样 方瓶 五瓶 螺纹 果汁 自制四样 糖浆"; TODO="五瓶 螺纹 果汁 自制四样 糖浆"
usage() { sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }
P=最终方案/验收/P1; Y=最终方案/工具/逐瓶复查
step() { case "$1" in
  瓶口) node $P/第二批-套用脚本.mjs . 1 --write | tail -1 ;;
  五样) node $P/第二批-套用脚本.mjs . 2a --write | tail -1; grep -q 'agave: 18.24' 最终方案/工具/瓶口余量.mjs || sed -i '' 's/beet: 22.68,/beet: 22.68, agave: 18.24,/' 最终方案/工具/瓶口余量.mjs ;;
  方瓶) if grep -qF "smoothstep(.40,.20," bot/js/shaders.js; then echo "网站里已经有这一段，停下"; return 1; fi; node $P/方瓶发黑-套用脚本.mjs . --write ;;
  螺纹) for b in 1 2 3 4 5 6 7; do node $P/旋盖螺纹/套用脚本.mjs . $b --write | tail -1 | cut -c1-120; done ;;
  五瓶) V=$P/wn-1/样稿; D="$(mktemp -d "${TMPDIR:-/tmp}/bing.XXXX")"; node $Y/并进去.mjs wn "$D" $V port:port cocchi:cocchi quinq:quinq mart: | tail -1; python3 $P/wn-1/并马天尼.py "$D/js/wn.js"
        node $Y/比零件.mjs "wn=$D/js/wn.js" --瓶 $V/port/b.js,$V/cocchi/b.js,$V/mart/b.js,$V/quinq/b.js; node --check "$D/js/wn.js"; node --check "$D/art/wn.js"; cp "$D/js/wn.js" bot/js/b/wn.js; cp "$D/art/wn.js" bot/dev/art/wn.js; rm -rf "$D" ;;
  果汁) D="$(mktemp -d "${TMPDIR:-/tmp}/bing.XXXX")"; cp bot/js/b/jc.js "$D/js.js"; cp bot/dev/art/jc.js "$D/art.js"; python3 $P/jc-1/并果汁.py "$D/js.js" "$D/art.js"; node $Y/比零件.mjs "jc=$D/js.js" --瓶 $P/jc-1/样稿/b.js; node --check "$D/js.js"; node --check "$D/art.js"; cp "$D/js.js" bot/js/b/jc.js; cp "$D/art.js" bot/dev/art/jc.js; rm -rf "$D" ;;
  自制四样) V=$P/home-2/样稿; D="$(mktemp -d "${TMPDIR:-/tmp}/bing.XXXX")"; cp bot/js/b/jc.js "$D/jc.js"; cp bot/js/b/sy1.js "$D/sy1.js"; cp bot/dev/art/jc.js "$D/art.js"
        node $Y/并函数瓶.mjs "$D/jc.js" $V/b-jc.js strawc,sweetpot "草莓、红薯、罐里的泥和它们的螺纹（逐瓶复查时重画的）"; node $Y/并函数瓶.mjs "$D/sy1.js" $V/b-sy1.js honey,saline "卡扣瓶的铁丝：从颈箍两边起来，插进瓷塞两侧，前面垂一个扳手。弯管截面的方向一路传下去，弯得急也不会拧扁"; node $Y/并图案.mjs "$D/art.js" $V/art-jc.js "草莓、红薯重画，草莓汁胶带上的字收窄一点"
        node $Y/比零件.mjs "jc=$D/jc.js" --瓶 $V/b-jc.js; node $Y/比零件.mjs "sy1=$D/sy1.js" --瓶 $V/b-sy1.js; for f in jc sy1 art; do node --check "$D/$f.js"; done; cp "$D/jc.js" bot/js/b/jc.js; cp "$D/sy1.js" bot/js/b/sy1.js; cp "$D/art.js" bot/dev/art/jc.js; rm -rf "$D" ;;
  糖浆) D="$(mktemp -d "${TMPDIR:-/tmp}/bing.XXXX")"; cp bot/js/b/sy2.js "$D/sy2.js"; cp bot/dev/art/sy2.js "$D/art.js"; if grep -q 'agave: 18.24' 最终方案/工具/瓶口余量.mjs; then K1=新瓶口; else K1=旧瓶口; echo "甜姜汁用敞口（“五样”还没写进去）"; fi
        bash $P/sy2-共用/并糖浆.sh "$D/sy2.js" "$D/art.js" $K1 | tail -1; cp "$D/sy2.js" bot/js/b/sy2.js; cp "$D/art.js" bot/dev/art/sy2.js; rm -rf "$D" ;;
  *) echo "没有这一步：$1"; exit 2 ;; esac; }
# 两个 bot 目录比一比：变了哪几瓶，动了哪几个文件
bian() { echo "—— 变了的瓶"; node -e '
const fs=require("fs"),vm=require("vm"),p=require("path");const L=d=>{const c=vm.createContext({});c.window=c;vm.runInContext(fs.readFileSync(p.join(d,"js/bottle.js"),"utf8"),c);for(const f of fs.readdirSync(p.join(d,"js/b")).filter(f=>f.endsWith(".js")))vm.runInContext(fs.readFileSync(p.join(d,"js/b",f),"utf8"),c);const D=vm.runInContext("BOT.DEF",c);return Object.fromEntries(Object.entries(D).map(([k,d])=>{const{_s,...x}=d;return[k,JSON.stringify(x,(q,v)=>v===undefined?"〈空〉":typeof v==="function"?String(v):v)]}))};
const a=L(process.argv[1]),b=L(process.argv[2]),ch=Object.keys(b).filter(k=>a[k]!==b[k]);console.log(ch.length,"瓶：",ch.join(" "),"；一共",Object.keys(b).length)' "$1" "$2"
  echo "—— 动了的文件"; (cd "$2"; find js dev/art -type f | sort) | while read -r f; do cmp -s "$1/$f" "$2/$f" || echo "$f"; done; }
check() { echo "—— 自检"; node 核对文件.mjs; echo "—— 瓶口筛查"; node 最终方案/工具/瓶口筛查.mjs bot | sed -n 1p; echo "—— 瓶口余量"; node 最终方案/工具/瓶口余量.mjs bot | tail -1; }
case "$MODE" in
演) [ $# -gt 0 ] || set -- $TODO; for s in "$@"; do [[ " $ALL " == *" $s "* ]] || { echo "没有这一步：$s"; usage; }; done
  T="$(mktemp -d "${TMPDIR:-/tmp}/yan.XXXX")"; trap 'rm -rf "$T"' EXIT; mkdir -p "$T/bot" "$T/最终方案/验收" "$T/备份"
  cp -R "$R/bot/js" "$R/bot/css" "$R/bot/labels" "$R/bot/index.html" "$T/bot/"; [ -d "$R/bot/fonts" ] && cp -R "$R/bot/fonts" "$T/bot/"; mkdir "$T/bot/dev"; for d in art review ids.json groups.json kit.js bake.html index.html; do cp -R "$R/bot/dev/$d" "$T/bot/dev/"; done
  mkdir -p "$T/最终方案/工具" "$T/$P"; cp "$R"/最终方案/工具/*.mjs "$T/最终方案/工具/"; cp -R "$H" "$T/最终方案/工具/"; cp "$R/$P"/*.md "$R/$P"/*.mjs "$T/$P/"; for d in 旋盖螺纹 wn-1 jc-1 home-2 sy2-共用 sy2-1 sy2-2 sy2-3; do mkdir -p "$T/$P/$d"; (cd "$R/$P/$d" && tar cf - --exclude '*.jpg' .) | (cd "$T/$P/$d" && tar xf -); done
  cp "$R/核对文件.mjs" "$R/逐瓶复查.json" "$T/"; cp -R "$R/备份/P1-前-20261223" "$T/备份/" 2>/dev/null || true; cd "$T"; for s in "$@"; do echo "—— $s"; step "$s"; done; check
  bian "$R/bot" "$T/bot"; if [ -n "$KEEP" ]; then trap - EXIT; echo "副本留着：$T"; fi ;;
写) W="$1"; shift || true; [ -n "$W" ] && [ $# -gt 0 ] || usage; for s in "$@"; do [[ " $ALL " == *" $s "* ]] || { echo "没有这一步：$s"; usage; }; done; cd "$R"
  K="备份/P1.4-写进网站-前-$(date +%Y%m%d-%H%M%S)"; mkdir -p "$K/bot/dev"; cp -R bot/js "$K/bot/"; cp -R bot/dev/art "$K/bot/dev/"; cp 最终方案/工具/瓶口余量.mjs "$K/"; printf '时间：%s\n步骤：%s\n项目主人的原话：%s\n' "$(date '+%F %T')" "$*" "$W" > "$K/说明.txt"; echo "备份在 $K"; for s in "$@"; do echo "—— $s"; step "$s"; done; check; bian "$K/bot" bot ;;
*) usage ;; esac

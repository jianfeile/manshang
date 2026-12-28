#!/bin/bash
# 在 bot/dev/out/<名字>/ 搭一份网站副本，拿来试改法、走演练，碰不到网站本身。用完删掉那个文件夹。
#   bash 最终方案/工具/回归/P3/搭副本.sh p3v                              照现在的 bot/ 搭
#   bash 最终方案/工具/回归/P3/搭副本.sh p3v bot/dev/out/jie               换一份当底（只拿 index.html、css/、js/）
#   bash 最终方案/工具/回归/P3/搭副本.sh p3v bot P3.5                      搭好再把 P3 的改法套到这一步（P3.2、P3.4、P3.5）
# 网址是 http://127.0.0.1:18790/dev/out/<名字>/index.html。labels/ 是真文件夹、里面放软链接：测试组的产物能写进副本，写不坏网站的贴图。
set -e; cd "$(dirname "$0")/../../../.."; N="$1"; BASE="${2:-bot}"; UP="$3"
[[ "$N" =~ ^[a-zA-Z0-9_-]+$ ]] || { sed -n '2,7p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }
O="bot/dev/out/$N"; [ ! -e "$O" ] || [ -f "$O/.p3副本" ] || { echo "$O 已经有了，不是这个脚本搭的，换个名字"; exit 1; }
rm -rf "$O"; mkdir -p "$O/labels" "$O/dev"; touch "$O/.p3副本"; cp -L "$BASE/index.html" "$O/"; cp -RL "$BASE/css" "$BASE/js" "$O/"; if [ -d "$BASE/hong" ]; then cp -RL "$BASE/hong" "$O/"; fi
for f in bot/labels/*.webp; do ln -s "../../../../labels/$(basename "$f")" "$O/labels/"; done
cp bot/dev/bake.html bot/dev/shotd.mjs bot/dev/kit.js "$O/dev/"; cp -R bot/dev/art "$O/dev/"; [ ! -f bot/dev/cols.json ] || { cp bot/dev/cols.json "$O/dev/"; cp -R bot/dev/test "$O/dev/"; }
if [ -n "$UP" ]; then for s in P3.2 P3.4 P3.5; do node 最终方案/任务/P3-改法/改.mjs "$O" $s; [ "$s" != P3.5 ] || cp -R 最终方案/任务/P3-改法/新文件/dev/. "$O/dev/"; [ "$s" != "$UP" ] || break; done; fi
node --check "$O/js/app.js"; node --check "$O/js/bottle.js"; echo "搭好 ${O}（$(du -sh "$O" | cut -f1 | tr -d ' ')）　/dev/out/$N/index.html"

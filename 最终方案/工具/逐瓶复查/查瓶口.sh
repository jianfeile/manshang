#!/bin/bash
# 在临时目录里套上改过的瓶型，跑瓶口余量和瓶口筛查，不动网站。用法：bash 最终方案/工具/逐瓶复查/查瓶口.sh <组> <b.js，可以用逗号连几份> <id,id>
# “余量”对任何一瓶都算：盖子罩着的那一段，玻璃（螺纹、唇边）离盖子还剩多少，要 ≥ 0.04 厘米。“露出玻璃”不到 0.9 厘米会写“不过”，短脖子的罐子本来就这样，看图定。
R="$(cd "$(dirname "$0")/../../.." && pwd)"; T=$(mktemp -d "${TMPDIR:-/tmp}/chk.XXXX"); mkdir -p "$T/bot/dev"; cp -R "$R/bot/js" "$R/bot/index.html" "$T/bot/"; cp "$R/bot/dev/ids.json" "$T/bot/dev/"; (IFS=,; for f in $2; do echo; echo ';'; cat "$f"; done) >> "$T/bot/js/b/$1.js"; node --check "$T/bot/js/b/$1.js" || exit 1
P=$(echo "$3" | tr ',' '|'); sed -E "s/^const FROM = \{.*\};/const FROM = { $(echo "$3" | sed 's/,/: 0, /g'): 0 };/; s/'15 瓶全部通过/Object.keys(FROM).length + ' 瓶全部通过/" "$R/最终方案/工具/瓶口余量.mjs" > "$T/y.mjs"
echo "余量："; node "$T/y.mjs" "$T/bot"; echo "筛查（最后一栏是 - 就没有标记）："; node "$R/最终方案/工具/瓶口筛查.mjs" "$T/bot" "$1" | grep -E "^组|[[:space:]]($P)[[:space:]]"; rm -rf "$T"

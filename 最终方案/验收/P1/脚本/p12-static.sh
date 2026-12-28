#!/bin/bash
_BAO="$(cd "$(dirname "$0")/../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../../../备份/临时文件夹存档-20261225" && pwd)"
# P1.1 写入 + P1.2 前 6 行（不用渲染服务）。在交接包根目录跑。
S=${_CAO}; V=最终方案/验收/P1; mkdir -p $V; set -o pipefail
{ echo "# P1.1 核对　$(date '+%Y-%m-%d %H:%M')"; echo; echo "## 改之前"; bash $S/p11check.sh; } > $V/p1.1-核对.txt
grep -c '原文 1 次　新文 0 次' $V/p1.1-核对.txt | grep -qx 13 || { echo '改之前核对不对，停'; cat $V/p1.1-核对.txt; exit 1; }
for f in wn lq2 jc; do cmp -s 备份/接手前-20261223/bot/js/b/$f.js bot/js/b/$f.js || { echo "$f.js 和接手时不一样，停"; exit 1; }; done
node $S/apply.mjs 最终方案/附录/F-瓶口修复规格.md bot/js/b --write || exit 1
{ echo; echo "## 改之后"; bash $S/p11check.sh; echo; echo "## 每份文件改了几行"; for f in wn lq2 jc; do echo "$f.js $(diff 备份/接手前-20261223/bot/js/b/$f.js bot/js/b/$f.js | grep -c '^>')"; done; } >> $V/p1.1-核对.txt
echo "改后核对：新文 1 次的有 $(sed -n '/改之后/,$p' $V/p1.1-核对.txt | grep -c '原文 0 次　新文 1 次') 行"; tail -3 $V/p1.1-核对.txt
{ echo "# P1.2 第 1–6 行　$(date '+%Y-%m-%d %H:%M')"; echo; echo "## 1 语法（没有输出就是过）"; for f in wn lq2 jc; do node --check bot/js/b/$f.js; done; echo; echo "## 2 自检"; node 核对文件.mjs; echo; echo "## 3 瓶口筛查"; node 最终方案/工具/瓶口筛查.mjs bot | head -1; echo; echo "## 4 这 15 瓶的瓶口高和标记"
node 最终方案/工具/瓶口筛查.mjs bot | awk -F'\t' '$2 ~ /^(svermouth|bianco|dvermouth|oloroso|px|marsala|port|cocchi|quinq|kijoshu|yuzusake|prosecco|champagne|montenegro|beet)$/ {print $2, $5, $9}'
echo; echo "## 5 剩下还带标记的"; node 最终方案/工具/瓶口筛查.mjs bot | awk -F'\t' 'NR>2 && $9!="-" {print $2, $9}'; echo; echo "## 6 余量"; node 最终方案/工具/瓶口余量.mjs bot; echo; echo "## 只有这 15 瓶变了"; node $S/cmp.mjs 备份/接手前-20261223/bot bot; } > $V/p1.2-静态检查.txt 2>&1; cat $V/p1.2-静态检查.txt

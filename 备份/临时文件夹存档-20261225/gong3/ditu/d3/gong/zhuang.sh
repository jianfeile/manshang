#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../../.." && pwd)"
# 装一遍看样子：真边界 + d1 的真底图（只在我这儿临时拼）
set -e; S=${_CAO}; D=$S/gong3/ditu/d3; cd $D; cp $S/gong3/ditu/out/zhen-xin.json zl/
python3 - <<'P'
import os; S='${_CAO}/gong3/ditu/'; b=open(S+'out/base.json').read().strip(); open(S+'d3/zl/base.js','w').write('HONG.geo("base",'+b+');\n')
P
node he.mjs zl data | head -3
for c in ${=1}; do [ -f $S/gong3/ditu/out/fine-$c.json ] && { [ -f data/geo/$c.js ] || echo "" > data/geo/$c.js; printf 'HONG.geo("fine-%s",' $c >> data/geo/$c.js; cat $S/gong3/ditu/out/fine-$c.json >> data/geo/$c.js; printf ');\n' >> data/geo/$c.js; }; done
python3 zuo.py hong-d3 | tail -2

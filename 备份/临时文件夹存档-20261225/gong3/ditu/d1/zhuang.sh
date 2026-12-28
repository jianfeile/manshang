#!/bin/sh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 out/ 里自己的成品放进自己的 zl/，装到 bot/dev/out/hong-d1/（只动自己的）
cd ${_CAO}/gong3/ditu/d1 || exit 1
rm -f zl/fine-*.json zl/hill*.webp zl/hill.json; cp ../out/base.json ../out/land.json ../out/fine-*.json zl/ || exit 1
[ -f ../out/hill.json ] && cp ../out/hill.json ../out/hill-*.webp zl/
node he.mjs zl data | head -${1:-6} && python3 zuo.py hong-d1

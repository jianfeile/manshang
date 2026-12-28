#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../../.." && pwd)"
# 装一遍：把成品放进副本的资料夹，合成，垫上真底图，装到 hong-d2
S=${_CAO}; cd $S/gong3/ditu/d2 && cp gz/zhen-eu.tmp.json zl/zhen-eu.json && cp gz/huan/nuo.json zl/zhen-eu-nuo.json && node he.mjs zl data | cut -c1-300 | head -5 && node gz/jia-di.mjs && python3 zuo.py hong-d2

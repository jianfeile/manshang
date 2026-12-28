#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
B=${_CAO}/gong3/biao/b2
OUT="${_BAO}/bot/dev/out/biao/b/b2.js"
cat $B/[0-9][0-9]-*.js > "$OUT" && node --check "$OUT" && wc -c "$OUT"

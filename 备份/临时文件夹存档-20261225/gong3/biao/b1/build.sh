#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 src 里的一段段拼成交的那一个文件。给了 DBG 就在末尾多塞一段（只在自己试画的时候用，试完要不带 DBG 再拼一次）
D=${_CAO}/gong3/biao/b1
OUT="${_BAO}/bot/dev/out/biao/b/b1.js"
{ for f in $D/src/*.js; do cat "$f"; done; [ -n "$DBG" ] && cat "$D/$DBG"; echo '})();'; } > "$OUT.tmp" && node --check --input-type=commonjs < "$OUT.tmp" 2>&1 | head -20
mv "$OUT.tmp" "$OUT"; node --check "$OUT" && wc -c "$OUT"

#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 src 里的一段段拼成交的那一个文件
T=${_CAO}/gong3/biao/b1-tiao
OUT="${_BAO}/bot/dev/out/biao/b/b1.js"
{ for f in $T/src/*.js; do cat "$f"; done; echo '})();'; } > $T/new.js && node --check $T/new.js && cp $T/new.js "$OUT" && wc -c "$OUT"

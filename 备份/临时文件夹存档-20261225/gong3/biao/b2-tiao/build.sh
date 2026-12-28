#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 src 里的小段拼成 b2.js，过一遍语法再放过去
D=${_CAO}/gong3/biao/b2-tiao
OUT="${_BAO}/bot/dev/out/biao/b/b2.js"
cat $D/src/[0-9][0-9]-*.js > $D/b2.new.js && node --check $D/b2.new.js && cp $D/b2.new.js "$OUT" && wc -c "$OUT"

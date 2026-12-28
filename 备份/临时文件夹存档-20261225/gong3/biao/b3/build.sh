#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 src 里的一段段拼成一个文件
D=${_CAO}/gong3/biao/b3/src
O="${_BAO}/bot/dev/out/biao/b/b3.js"
cat $D/*.js > "$D/../b3.out" && node --check --input-type=commonjs < "$D/../b3.out" && cp "$D/../b3.out" "$O" && wc -c "$O"

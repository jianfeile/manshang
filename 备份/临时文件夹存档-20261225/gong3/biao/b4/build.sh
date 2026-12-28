#!/bin/sh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 拼成交的那一个文件
D=${_CAO}/gong3/biao/b4/src
O="${_BAO}/bot/dev/out/biao/b/b4.js"
cat $D/*.js > "$O" && node --check "$O" && wc -c "$O"

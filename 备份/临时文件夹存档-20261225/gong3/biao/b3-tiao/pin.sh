#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 把 src 里的一段段拼回交的那个文件（先过语法检查）
D=${_CAO}/gong3/biao/b3-tiao
O="${_BAO}/bot/dev/out/biao/b/b3.js"
cat $D/src/*.js > $D/b3.out && node --check --input-type=commonjs < $D/b3.out && cp $D/b3.out "$O" && wc -c "$O"

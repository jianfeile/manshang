#!/bin/sh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
D=${_CAO}/gong3/biao/b4-tiao/src
O="${_BAO}/bot/dev/out/biao/b/b4.js"
cat $D/*.js > ${_CAO}/gong3/biao/b4-tiao/b4.new.js && node --check ${_CAO}/gong3/biao/b4-tiao/b4.new.js && cp ${_CAO}/gong3/biao/b4-tiao/b4.new.js "$O" && wc -c "$O"

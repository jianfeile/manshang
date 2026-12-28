#!/bin/bash
# 用法：sheet.sh 组名...   每 8 瓶渲染一张，输出 dev/out/all-组-序号.jpg
cd "$(dirname "$0")/.." || exit 1
for g in "$@"; do
  [[ "$g" =~ ^[a-z0-9]+$ ]] || exit 2
  python3 -I -c "
import json;p=json.load(open('dev/ids.json'))['per']['$g.js']
for i in range(0,len(p),8): print(i//8, ','.join(p[i:i+8]))" | while read n ids; do
    t0=$(date +%s); r=$(curl -s -m 100 "http://127.0.0.1:18790/shot?files=$g&ids=$ids&out=all-$g-$n.jpg&w=1760&h=560"); echo "$g-$n $(( $(date +%s)-t0 ))s ${r##*/}"
  done
done

#!/bin/bash
# 用法：sheet2.sh 前缀 "额外参数" 组名...   每 8 瓶一张
cd "$(dirname "$0")/.." || exit 1
pre=$1; extra=$2; shift 2
for g in "$@"; do
  [[ "$g" =~ ^[a-z0-9]+$ ]] || exit 2
  python3 -I -c "
import json;p=json.load(open('dev/ids.json'))['per']['$g.js']
for i in range(0,len(p),8): print(i//8, ','.join(p[i:i+8]))" | while read n ids; do
    r=$(curl -s -m 100 "http://127.0.0.1:18790/shot?files=$g&ids=$ids&out=$pre-$g-$n.jpg&w=1760&h=560&$extra"); echo "${r##*/}"
  done
done

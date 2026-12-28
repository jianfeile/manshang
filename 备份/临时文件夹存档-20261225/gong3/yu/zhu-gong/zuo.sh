#!/bin/zsh
_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
[ "$1" = 我知道 ] || { echo "别跑：它把 src/ 退回更早的样子，补上的 P3 和最后一轮小修都会丢。src/ 就是源头，直接改 src/。"; exit 1; }
# 从 yc 的原文件一路做到 src/：改了哪一段，跑这个就全部重来
cd ${_CAO}/gong3/yu || exit 1
python3 zhu-gong/gai-about.py && python3 zhu-gong/gai-app-1.py && python3 zhu-gong/gai-app-2.py && python3 zhu-gong/gai-app-3.py && python3 zhu-gong/gai-app-4.py && python3 zhu-gong/gai-html.py && { [ -f zhu-gong/gai-css.py ] && python3 zhu-gong/gai-css.py || true } && node --check src/js/app.js && node --check src/js/about.js && node --check src/js/yu.js && echo 全好

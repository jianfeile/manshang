#!/bin/bash
# 出示意图。先要有本地渲染服务（node bot/dev/shotd.mjs，端口 18790），然后：
#   node 最终方案/示意图/源/build.mjs && bash 最终方案/示意图/源/出图.sh            # 全部
#   bash 最终方案/示意图/源/出图.sh m-free d-free                                   # 只出指定的
# 图先存到 bot/dev/out/mk-*.jpg，再拷到 最终方案/示意图/。小图拼图（th-*）要先出，别的图会用到。
cd "$(dirname "$0")" || exit 1
ROOT="$(cd ../../.. && pwd)"
# 在沙箱里直连本机端口会被拦，走沙箱给的代理；平时直连
if [ -n "$HTTP_PROXY" ]; then VIA=(--noproxy '' -x "$HTTP_PROXY"); else VIA=(); fi
if [ $# -gt 0 ]; then LIST="$*"; else LIST="th-t1 th-t2 th-t3 th-t4 th-t5 th-t6 m-free m-free-pour m-shelf m-guide d-free d-guide"; fi
for n in $LIST; do
  echo "== $n"
  curl -sS -m 280 "${VIA[@]}" -X POST -H 'content-type: application/json' --data-binary @"jobs/$n.json" 'http://127.0.0.1:18790/ui' | tee "jobs/$n.out" | grep -o '"error":"[^"]*"\|"shot":"[^"]*"'
  # 推荐稿（a-*）原名拷回；备选稿手机四张（m-*）存成 b-m-*；电脑初稿（d-*）已被 a-d-* 取代，放进 初稿/
  case "$n" in
    th-*|ms-*|ms2-*|msa-*|tk-*) ;;
    m-*) [ -f "$ROOT/bot/dev/out/mk-$n.jpg" ] && cp "$ROOT/bot/dev/out/mk-$n.jpg" "../b-$n.jpg" ;;
    d-*) mkdir -p ../初稿; [ -f "$ROOT/bot/dev/out/mk-$n.jpg" ] && cp "$ROOT/bot/dev/out/mk-$n.jpg" "../初稿/$n.jpg" ;;
    *) [ -f "$ROOT/bot/dev/out/mk-$n.jpg" ] && cp "$ROOT/bot/dev/out/mk-$n.jpg" "../$n.jpg" ;;
  esac
done

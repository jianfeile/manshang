#!/bin/bash
# 把本目录的回归脚本挨个发给渲染服务（http://127.0.0.1:18790/ui），每个脚本的返回存成同名 .out.json，最后打印汇总。
#   ./跑一遍.sh                 全部跑一遍（49 个脚本：33 个功能回归 + 16 个取景数字，约 40 分钟，取决于有没有别人在排队）
#   ./跑一遍.sh d-              只跑电脑的          ./跑一遍.sh m- s-     只跑两种手机尺寸
#   ./跑一遍.sh v-              只跑取景数字（16 种屏幕，约 15 分钟），跑完用 node 比取景.mjs 和 基线/ 里的对
#   ./跑一遍.sh d-home m-free   只跑点名的几个（按名字开头匹配）
#   SITE=/dev/out/yu/index.html ./跑一遍.sh …    量副本里的那一张中文页（要放在 bot/ 里头）。不写就是网站自己的 /index.html。这些脚本靠中文字认东西，外文页跑不了，外文页用 吧台验收.mjs --站 量
# 前提：渲染服务已经开着（见 本地运行.md）。出图是排队的，一次一个，所以这里不并发。
# 在 Claude 的沙箱里（环境里有 HTTP_PROXY）自动走代理；普通终端里直连。
# 偶尔返回 500 会隔 5 秒重试一次。不管中途怎样，最后都会跑 z-restore.json 把浏览器里的存储还原。
cd "$(dirname "$0")" || exit 1
URL="http://127.0.0.1:${MS_PORT:-18790}/ui"   # 用第二个渲染服务时：MS_PORT=18791 ./跑一遍.sh …
SITE="${SITE:-/index.html}"; case "$SITE" in /*.html) ;; *) echo "SITE 要写成 /dev/out/yu/index.html 这样" >&2; exit 2;; esac; [ -f "../../../bot$SITE" ] || { echo "没有这一张网页：bot$SITE" >&2; exit 2; }
[ "$SITE" = /index.html ] || echo "量的是 bot$SITE"
if [ -n "$HTTP_PROXY" ]; then PX=(--noproxy '' -x "$HTTP_PROXY"); else PX=(--noproxy '*'); fi
post() { # $1 脚本名（不带 .json）
  local n="$1" code try
  for try in 1 2; do
    code=$(sed "s#/index\.html?#$SITE?#g" "$n.json" | curl -sS -m 900 "${PX[@]}" -o "$n.out.json.part" -w '%{http_code}' -X POST -H 'content-type: application/json' --data-binary @- "$URL")
    if [ "$code" = "200" ]; then mv -f "$n.out.json.part" "$n.out.json"; return 0; fi
    echo "   HTTP $code，5 秒后重试一次" >&2; sleep 5
  done
  rm -f "$n.out.json.part"; echo "   $n 没跑成（服务连不上或一直报错）" >&2; return 1
}
T0=$(date +%s); N=0
for f in [dmsv]-*.json; do
  case "$f" in *.out.json) continue;; esac
  n="${f%.json}"
  if [ $# -gt 0 ]; then hit=0; for a in "$@"; do case "$n" in "$a"*) hit=1;; esac; done; [ $hit = 1 ] || continue; fi
  t1=$(date +%s); printf '%s … ' "$n"; post "$n" && echo "$(( $(date +%s) - t1 )) 秒"; N=$((N+1))
done
printf 'z-restore … '; post z-restore && echo 好
echo "跑了 $N 个脚本，共 $(( $(date +%s) - T0 )) 秒"
node 汇总.mjs "$@"

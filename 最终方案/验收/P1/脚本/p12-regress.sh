#!/bin/bash
_BAO="$(cd "$(dirname "$0")/../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../../../备份/临时文件夹存档-20261225" && pwd)"
# P1.2 第 12 行：没带坏别的。在交接包根目录跑（会覆盖 工具/回归/ 外层的 .out.json 和 bot/dev/out/fa-t-*.jpg，改前的都已另存）。
S=${_CAO}; R="${_BAO}"; cd "$R" || exit 1
RG=最终方案/工具/回归; P0=最终方案/验收/P0; V=最终方案/验收/P1; O=$V/p1.2-回归.txt; L="d-share d-smoke d-home d-cabinet d-free d-mix-negroni m-mix-negroni s-mix-negroni"
n1=$(ls $P0/回归截图-接手时 | wc -l | tr -d ' '); [ "$n1" -ge 177 ] || { echo "改前截图没另存好（$n1 张），停"; exit 1; }
echo "== 功能回归 $(date +%T)"; bash $RG/跑一遍.sh $L > $S/regress-run.txt 2>&1; tail -3 $S/regress-run.txt
{ echo "# P1.2 第 12 行　$(date '+%Y-%m-%d %H:%M')"; echo; echo "## 功能回归，现在"; node $RG/汇总.mjs $L | tail -1; echo "## 功能回归，接手时"; node $RG/汇总.mjs --dir 基线 $L | tail -1
echo; echo "## 逐项和接手时比（去掉用时和毫秒）"; norm() { sed -E 's/[0-9.]+ ?(秒|毫秒|ms|帧)//g'; }; node $RG/汇总.mjs --全 $L | norm > $S/rg-now.txt; node $RG/汇总.mjs --全 --dir 基线 $L | norm > $S/rg-old.txt; diff $S/rg-old.txt $S/rg-now.txt && echo 一样
echo; echo "## 截图和改前比（不同的像素数 / 总像素；允许每个通道差 2%）"; for n in d-home-1 d-cabinet-1 d-free-1 d-mix-negroni-1 d-mix-negroni-pour-svermouth m-mix-negroni-pour-svermouth s-mix-negroni-pour-svermouth; do a=$P0/回归截图-接手时/fa-t-$n.jpg; b=bot/dev/out/fa-t-$n.jpg; [ -f "$a" ] && [ -f "$b" ] || { echo "$n 缺图"; continue; }; echo "$n $(magick compare -metric AE -fuzz 2% "$a" "$b" null: 2>&1) / $(magick identify -format '%[fx:w*h]' "$b")"; done; } > $O 2>&1
echo "== 吧台验收 酒瓶、进场 $(date +%T)"; node 最终方案/工具/吧台验收.mjs 基线 --视口 390x844,1440x900 > $S/bar-now.txt 2>&1
node -e '
const fs=require("fs"),[a,b]=process.argv.slice(1).map(f=>fs.readFileSync(f,"utf8").split("\n")),cut=t=>{const o={};let k="",v="";for(const l of t){let m=l.match(/^## (\S+)/);if(m){k=m[1];v="";continue}m=l.match(/^\*\*(\d+×\d+)\*\*/);if(m){v=m[1];continue}if(k&&v&&l.startsWith("|"))(o[k+" "+v]??=[]).push(l)}return o},A=cut(a),B=cut(b);
console.log("\n## 吧台验收，和接手时同屏幕的表比");for(const k of Object.keys(B)){const s=JSON.stringify(A[k])===JSON.stringify(B[k]);console.log(k,s?"一样":"不一样");if(!s){console.log("  接手时",A[k]);console.log("  现在　",B[k])}}' $RG/吧台验收-接手时.txt $S/bar-now.txt >> $O
echo "== 完 $(date +%T)"; cat $O

#!/bin/bash
# 糖浆浸泡酒 15 样（三批）一起并进 sy2.js、art/sy2.js 的副本。只改给它的两份副本，不碰 bot/；最后逐个零件和样稿核对。
#   用法（在交接包根目录跑）：bash 最终方案/验收/P1/sy2-共用/并糖浆.sh <瓶型 sy2.js 的副本> <图案 sy2.js 的副本> [旧瓶口]
#   第三个参数写“旧瓶口”：甜姜汁还用敞口（第二批的五样没点头、只点了糖浆的时候用）。不写就是尖嘴的新瓶口。
set -e; P=最终方案/验收/P1; Y=最终方案/工具/逐瓶复查; J="$1"; A="$2"; [ -f "$J" ] && [ -f "$A" ] || { sed -n '2,5p' "$0"; exit 2; }
B1="$P/sy2-1/样稿/sy2-1-b-含新瓶口（点头以后用）.js"; [ "$3" = 旧瓶口 ] && B1="$P/sy2-1/样稿/sy2-1-b-b.js"
python3 $P/sy2-共用/展开蓝盖瓶.py "$J"; python3 $P/sy2-共用/并共用.py "$J"
node $Y/并函数瓶.mjs "$J" $P/sy2-1/样稿/sy2-1-a-并网用.js buttergin,pandan,rich "斑斓叶（逐瓶复查时重画的）"
node $Y/并函数瓶.mjs "$J" "$B1" cocorum,gingersy "烤椰丝、吊牌、姜和擦丝（逐瓶复查时重画的）"
node $Y/并函数瓶.mjs "$J" $P/sy2-2/样稿/sy2-2-a-b.js whey,colasy,cocosy "蓝盖瓶和盐曲椰子的方瓶"
node $Y/并函数瓶.mjs "$J" $P/sy2-2/样稿/sy2-2-b-并网用.js lemonsh,dillsh "罐子旁边的柠檬皮、罐口那片糖液，瓶子旁边的莳萝"
node $Y/并函数瓶.mjs "$J" $P/sy2-3/样稿/sy2-3-a-b.js eucal,buckw,lavhoney "尤加利枝、两只夹子，薰衣草花穗、麻绳蝴蝶结"
node $Y/并函数瓶.mjs "$J" $P/sy2-3/样稿/sy2-3-b-b.js spicran,spicesy "卡扣罐的铁丝和胶圈、蔓越莓，肉桂、丁香"
python3 $P/sy2-共用/去旧零件.py "$J"
node $Y/并图案.mjs "$A" $P/sy2-1/样稿/sy2-1-b-art.js "吊牌、烤椰丝、姜重画（逐瓶复查）"; node $Y/并图案.mjs "$A" $P/sy2-2/样稿/sy2-2-a-art.js "刻度、两条胶带重画（逐瓶复查）"; node $Y/并图案.mjs "$A" $P/sy2-2/样稿/sy2-2-b-art.js "柠檬皮、莳萝重画（逐瓶复查）"; node $Y/并图案.mjs "$A" $P/sy2-3/样稿/sy2-3-a-art.js "尤加利叶和胶带、荞麦牛皮标重画（逐瓶复查）"
node --check "$J"; node --check "$A"
node $Y/比零件.mjs "sy2=$J" --瓶 "$P/sy2-共用/b.js,$P/sy2-1/样稿/sy2-1-a-b.js,$B1,$P/sy2-2/样稿/sy2-2-a-b.js,$P/sy2-2/样稿/sy2-2-b-b.js,$P/sy2-3/样稿/sy2-3-a-b.js,$P/sy2-3/样稿/sy2-3-b-b.js"

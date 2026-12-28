#!/bin/bash
_BAO="$(cd "$(dirname "$0")/../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../../../备份/临时文件夹存档-20261225" && pwd)"
# P1.2 第 7–12 行要的图和测量，按顺序跑。在交接包根目录跑。
S=${_CAO}; R="${_BAO}"; V="$R/最终方案/验收/P1"; cd "$R" || exit 1; export MS_ROOT="$R"
echo "== 真实界面 重点四瓶 $(date +%T)"; node $S/real.mjs post dm svermouth,kijoshu,champagne,beet; cp $S/real-post-dm.txt $S/real-key4.txt
echo "== 闭盖改后 $(date +%T)"; bash $S/p1-shots.sh post
echo "== 数像素 $(date +%T)"; node $S/pixdiff.mjs "$V/p1.2-闭盖数像素.txt"
echo "== 去盖特写 $(date +%T)"; bash $S/p1-shots.sh open
echo "== 倾倒 一瓶一张 $(date +%T)"; for id in svermouth bianco dvermouth oloroso px marsala port cocchi quinq kijoshu yuzusake prosecco champagne montenegro beet; do case $id in montenegro) f=lq2;; beet) f=jc;; *) f=wn;; esac; (cd $S && bash shot.sh "ids=$id&files=$f&open=1&tilt=110&hv=37&zoom=-5&w=960&h=480&out=p1-pour-$id.jpg"); done
echo "== 真实界面 其余 $(date +%T)"; node $S/real.mjs post dm bianco,dvermouth,oloroso,px,marsala,port,cocchi,quinq,yuzusake,prosecco,montenegro; cat $S/real-key4.txt $S/real-post-dm.txt > "$V/p1.2-真实界面.txt"
echo "== 页面改后 $(date +%T)"; node $S/pages.mjs post
echo "== 完 $(date +%T)"

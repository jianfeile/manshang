_BAO="$(cd "$(dirname "$0")/../../../../.." && pwd)"; _CAO="$(cd "$(dirname "$0")/../../.." && pwd)"
# 一圈一圈量：zsh lun.sh <名字> <语言> <宽x高[t]> [段]
cd ${_CAO}/gong3/yu
MS_PORT=18790 node gongju/pa-zhu.mjs yu-zhu $2 $3 zhu-gong/pa/$1.json ${4:+--zhi $4} > zhu-gong/pa/$1.txt 2>&1
node zhu-gong/kan.mjs zhu-gong/pa/$1.json - 4

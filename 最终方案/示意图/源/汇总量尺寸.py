#!/usr/bin/env python3
# 读 jobs/ms-*.out（现在的取景）和 jobs/ms2-*.out（杯口上方那一段让到标题块下面）汇总成表。
# 用法：python3 最终方案/示意图/源/汇总量尺寸.py [--json 输出文件]
import json, glob, os, sys, re

here = os.path.dirname(os.path.abspath(__file__))
rows = []
for f in sorted(glob.glob(os.path.join(here, 'jobs', 'ms-*.out')) + glob.glob(os.path.join(here, 'jobs', 'ms2-*.out'))):   # 不读 msa-*（推荐稿那批，字段不一样，由 汇总推荐稿量尺寸.py 读）
    name = os.path.basename(f)[:-4]
    try:
        d = json.load(open(f))
    except Exception as e:
        print('读不了', name, e, file=sys.stderr); continue
    if d.get('logs'):
        print('页面报错', name, d['logs'][:2], file=sys.stderr)
    for o in d.get('out', []):
        if isinstance(o, dict) and isinstance(o.get('ev'), str) and o['ev'].startswith('{"tag"'):
            r = json.loads(o['ev']); r['job'] = name
            r['lift'] = name.startswith('ms2-'); r['vp'] = name.split('-', 1)[1]
            if ('hitRightCol' if r['wide'] else 'hitTitle') not in r:
                print('旧量法的结果，跳过', name, file=sys.stderr); break
            rows.append(r)

def box(b):
    return '—' if not b else '%d×%d @x%d–%d y%d–%d' % (b[2]-b[0], b[3]-b[1], b[0], b[2], b[1], b[3])

GL = ['rocks', 'collins', 'balloon', 'coupe', 'martini', 'flute']
ZH = {'rocks': '古典杯', 'collins': '高球杯', 'balloon': '葡萄酒杯', 'coupe': '碟形杯', 'martini': '马天尼杯', 'flute': '香槟杯'}
BZ = {'gin': '金酒', 'espresso': '摩卡壶', 'tequila': '龙舌兰'}
order = ['p360x640', 'p375x667', 'p390x664', 'p390x844', 'p430x932', 't768x1024', 'l844x390', 'd1024x768', 'd1280x720', 'd1440x900', 'd1920x1080']

def pick(vp, lift, glass=None, bot=None, tag=None):
    return [r for r in rows if r['vp'] == vp and r['lift'] == lift and (glass is None or r['glass'] == glass)
            and (bot is None or r['bot'] == bot) and (tag is None or r['tag'] == tag)]

out = []
P = out.append
for vp in order:
    for lift in (False, True):
        rs = pick(vp, lift)
        if not rs: continue
        wide = rs[0]['wide']
        P('\n## %s%s（%d×%d，%s，%d 条）' % (vp, '　让位后' if lift else '', rs[0]['W'], rs[0]['H'], '宽屏排法' if wide else '窄屏排法', len(rs)))
        if not wide:
            P('| 杯 | 杯口线 | 杯底线 | 杯高 | 杯壁左–右 | 杯宽占屏 | 左栏到杯壁 | 杯壁到工具栏 | 工具栏顶−杯口线 |')
            P('|---|---|---|---|---|---|---|---|---|')
            for g in GL:
                r = (pick(vp, lift, g, 'gin', 'idle') or [None])[0]
                if not r: continue
                P('| %s | %d | %d | %d | %d–%d | %d%% | %d | %d | %d |' % (ZH[g], r['rim'], r['base'], r['base']-r['rim'], r['L'], r['R'],
                    round(100*(r['R']-r['L'])/r['W']), r['gapLeftRail'], r['roomRight']-64, r['toolsBelowRim']))
            P('')
            P('| 杯 | 瓶 | 状态 | 瓶身最左 | 瓶身最上 | 压标题块 | 压工具栏 | 压左栏 |')
            P('|---|---|---|---|---|---|---|---|')
            for g in GL:
                for b in ('gin', 'tequila', 'espresso'):
                    for t in ('idle', 'pour'):
                        r = (pick(vp, lift, g, b, t) or [None])[0]
                        if not r: continue
                        if not (r['hitTitle'] or r['hitTools'] or r['hitLeftRail']): continue
                        P('| %s | %s | %s | %d | %d | %s | %s | %s |' % (ZH[g], BZ[b], '待命' if t == 'idle' else '倒酒', r['botL'], r['botTop'],
                            box(r['hitTitle']), box(r['hitTools']), box(r['hitLeftRail'])))
            n = len([r for r in rs if r['hitTitle'] or r['hitTools'] or r['hitLeftRail']])
            P('（%d 条里有 %d 条压到；没列出来的都不压）' % (len(rs), n))
        else:
            P('| 杯 | 杯口线 | 杯底线 | 杯高 | 杯壁左–右 | 左栏到杯壁 | 杯壁到右栏 | 右栏顶−杯口线 |')
            P('|---|---|---|---|---|---|---|---|')
            for g in GL:
                r = (pick(vp, lift, g, 'gin', 'idle') or [None])[0]
                if not r: continue
                P('| %s | %d | %d | %d | %d–%d | %d | %d | %d |' % (ZH[g], r['rim'], r['base'], r['base']-r['rim'], r['L'], r['R'],
                    r['gapLeftCol'], r['gapRightCol'], r['colBelowRim']))
            P('')
            P('| 杯 | 瓶 | 状态 | 瓶身最左 | 瓶身最上 | 压右栏 | 压左栏 |')
            P('|---|---|---|---|---|---|---|')
            for g in GL:
                for b in ('gin', 'tequila', 'espresso'):
                    for t in ('idle', 'pour'):
                        r = (pick(vp, lift, g, b, t) or [None])[0]
                        if not r: continue
                        if not (r['hitRightCol'] or r['hitLeftCol']): continue
                        P('| %s | %s | %s | %d | %d | %s | %s |' % (ZH[g], BZ[b], '待命' if t == 'idle' else '倒酒', r['botL'], r['botTop'],
                            box(r['hitRightCol']), box(r['hitLeftCol'])))
            n = len([r for r in rs if r['hitRightCol'] or r['hitLeftCol']])
            P('（%d 条里有 %d 条压到；没列出来的都不压）' % (len(rs), n))

print('\n'.join(out))
if '--json' in sys.argv:
    json.dump(rows, open(sys.argv[sys.argv.index('--json')+1], 'w'), ensure_ascii=False)

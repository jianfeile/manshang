import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
# yc 的 style.css 一个字不动，末尾加两节：换语言的开关（中文页也有）、法文英文的样式（中文页碰不到）
import io
Y = (_CAO + '/gong3/yu/')
s = io.open((_BAO + '/bot/dev/out/yc/css/style.css'), encoding='utf8').read().rstrip('\n')

YU = r'''

/* ---- 换语言 ---- 宽的地方三个短字并排；窄的地方一个小圆圈写着现在这种，上面盖一个看不见的系统选单 */
.yu{position:relative;flex:none}.yu a{color:var(--mute);text-decoration:none;font-size:14px;line-height:44px}.yu a[aria-current]{color:var(--ink)}.yu select{display:none}
.yu3{display:flex;flex-wrap:wrap;gap:0 20px}.yu3 a{color:var(--ink);padding:6px 0;text-decoration:underline;text-decoration-color:var(--line);text-decoration-thickness:1px;text-underline-offset:5px}.yu3 a[aria-current]{color:var(--mute);text-decoration:none}
@media(min-width:760px){.yu{display:flex;margin-right:-7px}.yu a{padding:0 7px}@media(hover:hover){.yu a:hover{color:var(--acc)}}}
@media(max-width:759px){.yu{width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 1px #b9b9b4;text-align:center}.yu a{display:none}.yu a[aria-current]{display:block;font-size:11.5px;line-height:26px}.yu select{display:block;position:absolute;left:-9px;top:-9px;width:44px;height:44px;opacity:0;font-size:16px;cursor:pointer}.yu:has(select:focus-visible){box-shadow:0 0 0 2px var(--acc)}}
/* 手机页头多了一个圆圈：--hg 是几样东西之间的空，照屏幕宽算，放得下就还是原来的 20 */
@media(max-width:559px){#hero header{--hg:clamp(5px,calc((100vw - 304px)/6),20px);gap:0 var(--hg)}#hero nav,#hero .end{gap:var(--hg)}}
@media(max-width:399px){#hero header{--hg:clamp(5px,calc((100vw - 292px)/6),20px);padding-left:max(18px,env(safe-area-inset-left,0px));padding-right:max(18px,env(safe-area-inset-right,0px))}}
@media(max-width:349px){#hero header{--hg:clamp(4px,calc((100vw - 282px)/6),20px);font-size:14px}}

/* ---- 法文、英文 ---- 下面每一条前头都是 & ，中文页碰不到 */
&{
  --disp:"Instrument Serif",Georgia,"Times New Roman",serif;--en:"Instrument Serif",Georgia,"Times New Roman",serif;--hand:"Caveat",cursive;
  --body:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",sans-serif;
}
/* 网站名字还是“满上”两个字，用系统自带的宋体 */
& .logo{--disp:"Source Han Serif SC","Noto Serif CJK SC","Songti SC","STSong","SimSun",serif}
& body{line-height:1.55}& .main{letter-spacing:0}

/* 页头：宽屏写全，窄屏写短 */
& .xl{display:none}& .snd{display:inline-flex;align-items:center;justify-content:center}& .snd span{display:none}& .snd i{margin:0}
@media(min-width:1100px){& .xl{display:inline}& .xs{display:none}}
@media(min-width:760px) and (max-width:1099px){& #hero nav{gap:clamp(18px,3.4vw,40px)}}
@media(max-width:559px){
  & .snd i{font-size:0;line-height:0}& .snd i::before{content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='%2350504d' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5zM15.4 9.4c1.5 1.5 1.5 3.7 0 5.2M18 7c2.9 2.8 2.9 7.2 0 10'/%3E%3C/svg%3E");display:block;width:22px;height:22px}
  & .snd i.x::before{content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='%2350504d' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 9.5v5h3.2L12 18.6V5.4L7.2 9.5zM15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8'/%3E%3C/svg%3E")}
  & #hero .snd{min-width:44px;margin:0 -11px}
}

/* 首页。这个标题字体比宋体显小，都放大一点 */
& .en{font-size:25px}& h1{font-size:40px;line-height:1.08;letter-spacing:0}& #iEn{font-size:23px}& #iLine{line-height:1.5}& #iFacts{line-height:1.5;margin-top:6px}& #info .sub{font-size:15px}
@media(max-height:620px) and (max-aspect-ratio:6/5){& h1{font-size:33px}}
@media(min-width:560px) and (min-aspect-ratio:6/5){& h1{font-size:clamp(34px,3.7vw,58px)}& #iLine{line-height:1.6}& #hTitle{font-size:clamp(36px,4vw,60px);line-height:1.1}& #iGo{font-size:16px}& #info .act{gap:0 24px}& #iAll{font-size:14px}}
@media(max-height:480px) and (min-aspect-ratio:6/5){& h1{font-size:29px}& #iEn{font-size:19px}& #info .act{gap:0 16px}}

/* 酒单 */
& #lTitle{font-size:clamp(25px,7.6vw,40px);line-height:1.1;gap:0 .6em}@media(min-width:620px){& #lTitle{font-size:clamp(46px,5.6vw,72px)}}
& .find input{text-overflow:ellipsis}& #mBio{line-height:1.6}& #mBio b{font-size:23px;line-height:1.3}& #grid h3{font-size:18px;line-height:1.2}
& :is(#bTap,#cTap){white-space:normal;flex-wrap:wrap;gap:0 14px}& :is(#bTap,#cTap) button{font:400 15px/1.3 var(--body)}
& footer{line-height:1.6}

/* 点开一格 */
& #kInfo h2{font-size:38px;line-height:1.08}& #kLine{line-height:1.5}& #kRec{white-space:normal;line-height:1.25}
@media(min-width:560px) and (min-aspect-ratio:6/5){& #kInfo h2{font-size:clamp(34px,4vw,58px)}}
@media(min-width:560px) and (min-aspect-ratio:6/5) and (max-height:440px){& #kInfo h2{font-size:30px}}
& #pk.long :is(#kAka,#kBy),& #kMine{line-height:1.5}& #pk.long #kLine{font-size:22px;line-height:1.36}& #pk.long #kFacts{line-height:1.5}
& #kMore h3{font-size:26px;line-height:1.2}& #kMore p{line-height:1.62}& #kMore .fine{line-height:1.7}& #kMore .fine a{padding:6px 0}
& .sip dt,& .ways dt,& .keys{font-size:19px;line-height:1.4}& .sip,& .ways dd,& .made li{line-height:1.6}& .made li::before{top:-1px}& .where{font-size:21px;line-height:1.4}& .uses b,& .trap b,& .left label{font-size:19px;line-height:1.3}
& .sip{grid-template-columns:6em minmax(0,1fr);column-gap:10px}& .sip.in{grid-template-columns:8em minmax(0,1fr)}
& .nums li{grid-template-columns:5em 5em minmax(0,1fr)}& .vs div{grid-template-columns:4em minmax(0,1fr) 6.4em}& .numt{line-height:1.5!important}
& .jump button{font-size:15px}& .uses span{max-width:8.5em}& .ladder b q{font-size:19px}& #kMore section .sub{line-height:1.5;text-underline-offset:5px}& #kNote{line-height:1.5}& #kNote b{font-size:20px;line-height:1.3}& #kCap{line-height:1.4}
& #yang{line-height:1.6}& #yang button{font-size:20px}
@media(max-width:559px){& #pk.long .act{gap:4px 10px}& #pk.long .act .main{font-size:15px}& #pk.long .act .sub{font-size:14px}}
@media(min-width:560px) and (min-aspect-ratio:6/5){& #pk.long h2{font-size:clamp(35px,3.8vw,56px)}}

/* 吧台 */
& #bName{font-size:min(21px,calc((100vw - 144px)/(var(--n,8)*.37)))}& output{font-size:46px}& #panel h2{font-size:36px;line-height:1.1}& #sHint{line-height:1.5}& #note{line-height:1}
& #fStat b{font-size:27px;line-height:1.15}& #result h2{font-size:38px;line-height:1.1}
& :is(#auto,#skip,#fDone,#fUndo){white-space:normal;line-height:1.4;text-underline-offset:4px}
@media not all and (min-width:560px) and (min-aspect-ratio:6/5){& #fStat b{font-size:clamp(23px,6.2vw,27px)}& #note{font-size:26px}}
@media(min-width:560px) and (min-aspect-ratio:6/5){& #panel h2{font-size:clamp(36px,4.7vw,68px);line-height:1.08}& #sHint{line-height:1.6}& #panel .btns{flex-wrap:wrap;gap:4px 24px}& #result h2{font-size:clamp(38px,4vw,58px)}& #fStat b{font-size:clamp(29px,2.9vw,40px)}}
@media(max-height:480px) and (min-width:560px) and (min-aspect-ratio:6/5){& #panel h2{font-size:32px}& #fStat b{font-size:23px;line-height:1.1}& #sHint{line-height:1.45}& #panel .btns{gap:2px 18px}}
/* 手机：左上那块高一截（脚本里同样多留了 34），步骤名能写两行 */
&[data-lay=p]:not([data-low]) :is(#sTop,#fStat){height:126px}@media(min-width:600px){&[data-lay=p] :is(#sTop,#fStat){height:92px}}
&[data-lay=p] #fStat b{font-size:20px;line-height:22px}&[data-lay=p] #fStat p{line-height:17px;margin-top:4px}
&[data-lay=p] #panel h2{white-space:normal;text-wrap:balance;font-size:min(23px,calc((min(300px,50vw - 32px))/(var(--n,8) + .2)*1.16));line-height:1.06;padding-bottom:1px}
&[data-lay=p] #sHint{font-size:13px;line-height:16.5px;margin-top:3px}&[data-lay=p][data-low] #panel h2{font-size:min(19px,calc((min(300px,50vw - 32px))/(var(--n,8) + .2)*1.16))}&[data-lay=p][data-low] #sHint{font-size:12px;line-height:15px}&[data-lay=p][data-low] #fStat b{font-size:17px;line-height:19px}
&[data-lay=p] .tools button{font-size:13.5px;line-height:1.15;overflow-wrap:anywhere}
&[data-lay=p] #shelf button{font-size:clamp(10.5px,calc((100vw - var(--xr,300px) - 8px)/(var(--w,8)*.585)),13px);line-height:15px;overflow-wrap:break-word}
@media(min-width:600px){&[data-lay=p] #shelf button{font-size:clamp(12px,calc((100vw - var(--xr,300px) - 8px)/(var(--w,8)*.56)),14px)}}
&[data-lay=p] :is(#hold,#fHold){white-space:normal;line-height:1.15;text-wrap:balance;font-size:clamp(14px,4.05vw,16px)}&[data-lay=p] #fAll{font-size:clamp(11.5px,3.5vw,13px)}&[data-lay=p] #fCat button{padding:0 6px}
&[data-lay=p] :is(#fDone,#fUndo,#auto,#skip){font-size:14px}&[data-lay=p] #fRead small{line-height:14px}
/* 电脑：格子宽一点、高一点 */
&[data-lay=d] #shelf{grid-template-columns:repeat(auto-fill,minmax(74px,1fr))}&[data-lay=d] #shelf button{height:130px;font-size:clamp(11px,calc(74px/(var(--w,8)*.56)),13px);line-height:15px;overflow-wrap:break-word}
&[data-lay=d] #fStat b{font-size:min(33px,var(--cl)/10);line-height:1.12}&[data-lay=d] #fStat p{line-height:21px}
&[data-lay=d] #panel h2{font-size:min(clamp(38px,var(--cl)*.145,48px),calc(var(--cl)/(var(--n,7) + .2)*1.16));line-height:1.06}&[data-lay=d] #sHint{line-height:1.5}
&[data-lay=d] #panel .btns{flex-wrap:wrap;gap:4px 22px}&[data-lay=d] #hold{padding:0 28px}&[data-lay=d] :is(#fTip,#sTip){right:0;font-size:12px;line-height:14px}
@media(max-height:660px){&[data-lay=d] #fStat b{font-size:min(25px,var(--cl)/10)}}

/* 全部原料那一层：名字长，格子高一点 */
& .all{grid-template-columns:98px minmax(0,1fr)}& .all [role=tab]{padding-left:16px;font-size:14px;line-height:17px}& .all [role=option]{height:142px;font-size:clamp(11px,calc((100vw - 130px)/3/(var(--w,8)*.56)),13px);line-height:15px;overflow-wrap:break-word}& .all [role=option]>span{padding:0 2px}
/* 成绩 */
& #result .big b{flex:none}& .bars div{grid-template-columns:7.3em minmax(20px,1fr) var(--bw,7.4em);line-height:1.25;padding:5px 0}& #result .btns{flex-wrap:wrap;gap:6px 22px}& #result .btns .main{white-space:normal;line-height:1.25;padding-top:6px;padding-bottom:6px}
/* 弹层 */
& #dBody h2{font-size:40px;line-height:1.08}& #dBody h2+.en{margin-top:-12px}& #dBody h3{font-size:23px;line-height:1.25}& #dBody td{line-height:1.45}& #dBody td:last-child{white-space:normal;text-wrap:balance}& #dBody ol{line-height:1.5}& .fine{line-height:1.6}& #dlg.full h2{font-size:23px;line-height:55px}
@media(max-height:400px){& #dBody h2{font-size:31px}& #dBody h2+.en{margin-top:-8px}}
'''
s += YU.replace('& ', ':root:not(:lang(zh)) ').replace('&[', ':root:not(:lang(zh))[').replace('&{', ':root:not(:lang(zh)){').replace('每一条前头都是 :root:not(:lang(zh)) ，', '每一条前头都带 :root:not(:lang(zh))，')
io.open(Y + 'src/css/style.css', 'w', encoding='utf8').write(s)
print('ok', len(s))

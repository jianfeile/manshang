# -*- coding: utf-8 -*-
"""gai.py 跑完以后再跑：外文页里还没译的长介绍收着，点一下才摊开。python3 gai-hou.py"""
import os
Y=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=f'{Y}/src/hong/hong.js'; s=open(p,encoding='utf-8').read()
for a,b in ((r"""${T('这款的详细介绍暂时只有中文。')}</p><div class="zw" lang="zh-CN">""",r"""${T('这款的详细介绍暂时只有中文。')}</p><details class="zwd"><summary>${T('展开看中文¦点一下才摊开下面那篇中文')}</summary><div class="zw" lang="zh-CN">"""),
            (r""".join('　')}</p>` : ''}</div>`; };""",r""".join('　')}</p>` : ''}</div></details>`; };""")):
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
p=f'{Y}/src/hong/hong.css'; s=open(p,encoding='utf-8').read(); s=s.rstrip('\n')+"\n:root:not(:lang(zh)) .zwd{margin-top:14px}:root:not(:lang(zh)) .zwd summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-size:15px;color:var(--wine);text-decoration:underline;text-underline-offset:4px;list-style:none}:root:not(:lang(zh)) .zwd summary::-webkit-details-marker{display:none}\n"; open(p,'w',encoding='utf-8').write(s); print('收着：好了')

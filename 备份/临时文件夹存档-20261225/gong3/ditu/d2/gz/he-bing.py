import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/ditu/d2/gz'))
import bu,re
S=bu.S; D=S+'/gong3/ditu/'
for n in ['d1','d3']:
    t=open(D+n+'/he.mjs').read(); t2=bu.patch(t,'he.mjs'); open(D+'d2/he-'+n+'.mjs','w').write(t2); print(n,'he.mjs 能打上')
    t=open(D+n+'/hong.js').read(); bu.patch(t,'hong.js'); print(n,'hong.js 能打上')

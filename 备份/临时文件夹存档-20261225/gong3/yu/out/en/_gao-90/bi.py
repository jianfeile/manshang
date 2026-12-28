import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../../..'))
import json,sys
Y=(_CAO + '/gong3/yu/')
b,a,z=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
s=json.load(open(Y+'zi/'+b+'.json')); o=json.load(open(Y+'out/en/'+b+'.json'))
for i,k in enumerate(list(s)[a:z]):
    v=s[k]; zh=v if isinstance(v,str) else v['zh']
    print(k, '['+str(v.get('fen'))+']' if isinstance(v,dict) and 'fen' in v else ''); print('  中',zh); print('  英',o[k],'('+str(len(o[k]))+')')

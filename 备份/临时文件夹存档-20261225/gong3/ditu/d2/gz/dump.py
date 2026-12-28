import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../../..'))
"""把 EU_PDO.gpkg 里的面拆成自己好用的一份：pdo.bin（int32 分米坐标）+ pdo.idx.json（哪一圈从哪儿到哪儿）"""
import sqlite3,struct,json,array,sys,math
S=_CAO
sys.path.insert(0,S+'/gong3/ditu/d2/gz')
from laea import inv
c=sqlite3.connect('file:'+S+'/xia/pdo/EU_PDO.gpkg?mode=ro&immutable=1',uri=True)
out=open(S+'/gong3/ditu/d2/gz/pdo.bin','wb'); idx={}; off=0; tot=0
def rings(b):
    assert b[:2]==b'GP'; fl=b[3]; env=[0,32,48,48,64][(fl>>1)&7]; p=8+env; polys=[]
    def geom(p):
        nonlocal polys
        bo='<' if b[p]==1 else '>'; t=struct.unpack_from(bo+'I',b,p+1)[0]; p+=5
        if t%1000==6:
            n=struct.unpack_from(bo+'I',b,p)[0]; p+=4
            for _ in range(n): p=geom(p)
            return p
        assert t%1000==3,t
        n=struct.unpack_from(bo+'I',b,p)[0]; p+=4; R=[]
        for _ in range(n):
            m=struct.unpack_from(bo+'I',b,p)[0]; p+=4
            a=array.array('d'); a.frombytes(b[p:p+16*m]); p+=16*m; R.append(a)
        polys.append(R); return p
    geom(p); return polys
dup=0
for oid,pid,g in c.execute('select OBJECTID,PDOid,Shape from EU_PDO order by PDOid'):
    P=rings(g); L=[]
    for R in P:
        rr=[]
        for a in R:
            n=len(a)//2; v=array.array('i',[round(t*10) for t in a]); out.write(v.tobytes()); rr.append([off,n]); off+=n; tot+=n
        L.append(rr)
    if pid in idx: dup+=1; print('重了',pid)
    idx[pid]=L
out.close(); json.dump(idx,open(S+'/gong3/ditu/d2/gz/pdo.idx.json','w'),separators=(',',':'))
print(len(idx),'块',tot,'个点',sum(len(p) for p in idx.values()),'个面',sum(len(r) for p in idx.values() for r in p),'个圈','重的',dup)

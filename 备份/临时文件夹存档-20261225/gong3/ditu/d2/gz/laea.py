"""EPSG:3035（GRS80，兰勃特等积方位，中心 52N 10E，假东 4321000 假北 3210000）来回换算"""
import math
A=6378137.0; F=1/298.257222101; E2=2*F-F*F; E=math.sqrt(E2); FE=4321000.0; FN=3210000.0; LA0=math.radians(52); LO0=math.radians(10)
def _q(s): return (1-E2)*(s/(1-E2*s*s)-(1/(2*E))*math.log((1-E*s)/(1+E*s)))
QP=_q(1.0); B0=math.asin(_q(math.sin(LA0))/QP); RQ=A*math.sqrt(QP/2); D=A*(math.cos(LA0)/math.sqrt(1-E2*math.sin(LA0)**2))/(RQ*math.cos(B0)); SB0,CB0=math.sin(B0),math.cos(B0)
C2=E2/3+31*E2**2/180+517*E2**3/5040; C4=23*E2**2/360+251*E2**3/3780; C6=761*E2**3/45360
def inv(x,y):
    """东、北（米）-> 经、纬（度）"""
    X=x-FE; Y=y-FN; rho=math.hypot(X/D,D*Y)
    if rho<1e-9: return 10.0,52.0
    c=2*math.asin(rho/(2*RQ)); sc,cc=math.sin(c),math.cos(c)
    b=math.asin(cc*SB0+D*Y*sc*CB0/rho); la=b+C2*math.sin(2*b)+C4*math.sin(4*b)+C6*math.sin(6*b)
    lo=LO0+math.atan2(X*sc,D*rho*CB0*cc-D*D*Y*SB0*sc)
    return math.degrees(lo),math.degrees(la)
def fwd(lo,la):
    """经、纬（度）-> 东、北（米）"""
    b=math.asin(_q(math.sin(math.radians(la)))/QP); l=math.radians(lo)-LO0; sb,cb=math.sin(b),math.cos(b)
    B=RQ*math.sqrt(2/(1+SB0*sb+CB0*cb*math.cos(l)))
    return FE+B*D*cb*math.sin(l),FN+(B/D)*(CB0*sb-SB0*cb*math.cos(l))
if __name__=='__main__':
    # EPSG 说明书里的例子：50N 5E -> E 3962799.45 N 2999718.85
    print('EPSG 例子 50N 5E ->',fwd(5,50),'应该是 3962799.45 2999718.85')
    m=0
    for lo in range(-31,36,3):
        for la in range(27,71,3):
            a,b=inv(*fwd(lo,la)); m=max(m,abs(a-lo),abs(b-la))
    print('来回一趟最大差（度）',m)

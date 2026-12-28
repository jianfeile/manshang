import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
for k in ('GATO NEGRO','PEY LA TOUR','ALTESINO','TRIVENTO','CAMPO VIEJO','ARDANZA','ALBERDI','RIOJA ALTA','BOUCHARD AINE','BOUCHARD A','FREMIERS','EPENOTS','DONA PAULA','LOS CARDOS','OCULUS','NOTA BENE','PERIQUITA','LUIS PATO','GRAO VASCO','SAN PEDRO','LEYDA','ALAMOS','ELSA BIANCHI','PASCUAL TOSO','SALENTEIN','PORTILLO','KILLKA','GARZON','BABICH','STONELEIGH','WHITEHAVEN','CASTELLO DI AMA'):
    print('==',k)
    for r in R:
        if k in r['n']: print('   ',show(r),r['sub'],f"L{r['i']}")

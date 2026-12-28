import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
from s37 import rng,diff
from huan import HUAN
import re
BDX=re.compile(r'^(PAUILLAC|MARGAUX|ST JULIEN|ST ESTEPHE|PESSAC|POMEROL|ST EMILION|HAUT MEDOC|MEDOC|MOULIS|LISTRAC|BORDEAUX|COTES DE BORDEAUX|FRONSAC|CADILLAC|CHATEAU (LAFITE|LATOUR|MARGAUX|MOUTON|HAUT BRION|CHEVAL BLANC|AUSONE|PETRUS|L.EGLISE|PICHON|PETIT VILLAGE|OLIVIER|COS|LEOVILLE|LYNCH|PALMER|PONTET|DUCRU|MONTROSE|FIGEAC|PAVIE|ANGELUS|LA MISSION|TALBOT|GRUAUD|BEYCHEVELLE|CALON|BRANAIRE|GISCOURS|LASCOMBES|CLERC|DUHART|HAUT BAGES|GRAND PUY|KIRWAN|CANTENAC|SMITH|CARBONNIEUX|TROPLONG|CLOS|CANON|GAZIN|CLINET|LAFLEUR|TROTANOY|L.EVANGILE|LA CONSEILLANTE|SOCIANDO|PHELAN|MALARTIC|FIEUZAL)|PETRUS|PAVILLON ROUGE|CARRUADES)')
def bdx(i): return ids[i]['reg'].startswith('fr-bdx') or bool(re.search('bord|medoc|pauillac|margaux|julien|estephe|pessac|graves|emilion|pomerol|fronsac|castillon|cadillac|moulis',ids[i]['reg']))
if __name__=='__main__':
    print(sorted({ids[i]['reg'] for i in M if rows(i) and rows(i)[0]['c']=='FRANCE'}))

import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
wk=r"BLANC|BLANCO|BIANCO|WHITE|CHARDONNAY|SAUVIGNON BL|RIESLING|GRIGIO|PINOT GRIS|GEWURZ|MOSCATO|MUSCAT|VIOGNIER|SEMILLON|SAUTERNES|BARSAC|ICE ?WINE|MEURSAULT|CHABLIS|PULIGNY|CHARLEMAGNE|MONTRACHET|CONDRIEU|\bROSE\b|ROSATO|ROSADO|SPARKLING|BRUT|PROSECCO|CAVA\b|ORANGE|AMBER|SAKE|VERMOUTH|SHERRY|\bPORT\b|MARSANNE|CHENIN|SANCERRE|MUFFATO|VIN SANTO|PASSITO|ALBARINO|SOAVE|VERDEJO|LATE HARVEST|DESSERT|AILE|LAFAURIE|D'YQUEM|SUDUIRAUT|PORTLANDIA|FORTIFIED|SWEET|GRUNER|VERMENTINO|ALIGOTE"
print('== red class with white-ish words')
for r in sorted((r for r in red if re.search(wk,r['n'])),key=lambda r:r['n']): print('  ',show(r),'|',r['k'],'|甜',r['sw'])
rk=r"ROUGE|ROSSO|TINTO|\bRED\b|CABERNET|MERLOT|SYRAH|SHIRAZ|PINOT NOIR|MALBEC|SANGIOVESE|NEBBIOLO|TEMPRANILLO|GRENACHE|GARNACHA|ZINFANDEL|CARMENERE|LAMBRUSCO|RECIOTO|BANYULS|MAURY|POMEROL|PAUILLAC|MARGAUX|ST EMILION|ST JULIEN|ST ESTEPHE|BAROLO|BRUNELLO|CHIANTI|AMARONE|HAUT MEDOC|MOULIS|GAMAY|VALPOLICELLA"
wine=[r for r in R if not r['red'] and re.search(rk,r['n']) and re.search('Wine|Sake|Cider|Dessert|Product',r['k'])]
print('== not red class but red-ish words',len(wine))
c=collections.Counter(r['k'] for r in wine); print(c.most_common(60))
skip=re.compile(r'Rose|Sparkling|Champagne|Prosecco')
for r in sorted((r for r in wine if not skip.search(r['k'])),key=lambda r:(r['k'],r['n'])): print('  ',show(r),'|',r['k'])

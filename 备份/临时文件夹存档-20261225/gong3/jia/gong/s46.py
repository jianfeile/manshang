import os as _o; _H = _o.path.dirname(_o.path.abspath(__file__)); _BAO = _o.path.normpath(_o.path.join(_H, '../../../../..')); _CAO = _o.path.normpath(_o.path.join(_H, '../../..'))
import sys; sys.path.insert(0,(_CAO + '/gong3/jia/gong'))
from core import *
import re
T2=[
('castillo-de-madax-jumilla','LAS HERMANAS',None,14.99),('lagrange-saint-julien','POMEROL - CHATEAU LAGRANGE',2022,80),('lagrange-saint-julien','ST JULIEN - CHATEAU LAGRANGE',2022,130),
('faiveley-bourgogne','MERCUREY.*FRAMBOISIERE',2023,93.99),('faiveley-bourgogne','BOURGOGNE PINOT NOIR - LOUIS LATOUR',2023,39.99),
('rousseau-clos-saint-jacques','CLOS SAINT JACQUES - LOUIS JADOT',None,329.99),('clos-des-lambrays','TAUPENOT.*LAMBRAYS|LAMBRAYS.*TAUPENOT',2022,2000),('vogue-musigny','CHAMBOLLE MUSIGNY.*VOGUE',2023,525),
('bichot-clos-de-vougeot','CLOS (DE )?VOUGEOT.*JADOT',2018,329.99),('bichot-clos-de-vougeot','CLOS (DE )?VOUGEOT.*FAIVELEY',2020,555),('bichot-clos-de-vougeot','CLOS (DE )?VOUGEOT.*DROUHIN',2022,635),
('bichot-hautes-cotes-de-nuits','BICHOT SECRET DE FAMILLE',None,44.97),('bichot-hautes-cotes-de-nuits','FIXIN - ALBERT BICHOT',2020,68.99),
('faiveley-clos-des-cortons','CORTON.*BOUCHARD',2020,287.99),('courcel-pommard-rugiens','POMMARD 1ER LES RUGIENS - DOMAINE FAIVELEY',2023,265.99),('courcel-pommard-rugiens','POMMARD 1ER LES RUGIENS - DOMAINE FAIVELEY',2020,215.99),
('faiveley-mercurey-framboisiere','MERCUREY.*CLOS DU ROY',None,94.99),('chapoutier-le-pavillon','MEYSONNIERS',2019,29.99),('chave-hermitage','CHAVE.*MON C',None,33.99),
('paul-mas','MALBEC - PAUL MAS',None,16.99),('paul-mas','GRENACHE.*PAUL MAS|PAUL MAS.*GRENACHE',None,15.99),
('luce','LUCENTE',2021,44.99),('luce','BRUNELLO DI MONTALCINO - LUCE',2018,199.99),('villa-antinori-rosso','TIGNANELLO',2022,189.99),('ruffino-chianti','DUCALE',2022,27.99),
('casanova','CERRETALTO',None,780),('casanova','BRUNELLO DI MONTALCINO - CASANOVA DI NERI$',2013,115.99),('ornellaia','SERRE NUOVE',2022,79.99),
('terrunyo-cabernet','MARQUES DE CASA CONCHA',None,27.99),('terrunyo-cabernet','^SENA',2021,234.99),('trapiche-iscay','MALBEC - TRAPICHE RESERVE',None,12.99),
('terrazas','TERRAZAS.*GRAND',None,65.99),('zuccardi','ZUCCARDI.*CONCRETO|CONCRETO',None,59.99),('delas','COTE.ROTIE.*DELAS|DELAS.*MAUGIRON',None,105.99),('ogier','OGIER LA SERINE',None,78.99),
('boisset','POMMARD.*BOISSET',None,135.99),('boisset','VOUGEOT.*BOISSET',None,470.99),('tyrrells',"TYRRELL",None,19.99),('conundrum','CAYMUS NAPA$',2022,111.99),
('rodney',"ALEXANDER",2018,105.99),('glaetzer','EYE OF RA|GLAETZER',None,600),('kim','PINOT NOIR - OYSTER BAY',None,24.99),('porca','BARCA VELHA',None,550),('terrunyo','TERRUNYO',2021,56.99),
('screaming','THE FLIGHT',None,2550),('bv','CABERNET SAUVIGNON - BEAULIEU NAPA',2021,50.99),('beringer','FOUNDERS',None,19.49),('drouhin-oregon','BOURGOGNE.*DROUHIN',2022,39.99),
('louis-latour-corton-grancey','CORTON.*BOUCHARD',2020,287.99),('louis-latour-corton-grancey','CORTON.*GRANCEY',2020,269.99),('stoneleigh','AROHA BAY',None,19.99),('spier','SEAWARD',None,23.99),('wirra','FARMERS HEART',None,26.99),
('vik','^SENA',2021,234.99),('vinedo-chadwick','^SENA',2019,204.99),('vinedo-chadwick','RED BLEND - VIK',None,249.99),('montes-alpha-m','PURPLE ANGEL',2020,104.99),('montes-alpha-m','PURPLE ANGEL',2021,109.99),('montes-alpha-m','FOLLY',2017,89.99),
('renato','RATTI.*ROCCHE',2020,145.99),('renato','RATTI.*CONCA',2018,139.99),('mission-hill','OCULUS',2019,225.99),('stina','VRANAC - PLANTAZE',None,14.99),
('fuligni','(RISERVA|RESERVA) - FULIGNI',2019,289.99),('fuligni','(RISERVA|RESERVA) - FULIGNI',2012,275.99),('caymus','CAYMUS.*SPECIAL SELECTION',None,249.99),('j-lohr','HILLTOP',None,52.99),('meiomi','CABERNET SAUVIGNON - MEIOMI',None,30.99),('meiomi','MEIOMI BRIGHT',None,30.49),
]
for h,rx,v,p in T2:
    S=[r for r in R if re.search(rx,r['b']) and (v is None or r['v']==v)]
    ok=[r for r in S if abs(r['p']-p)<.005]
    print(('ok ' if ok else 'XX '),h,rx,v,p,'=>',[show(r) for r in (ok or S)][:5] or [show(r) for r in R if re.search(rx,r['b'])][:5])

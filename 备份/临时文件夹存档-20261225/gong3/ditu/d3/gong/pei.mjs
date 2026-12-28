/* 每个产区走哪条路。没写在这儿的：美国、澳大利亚看 dui.mjs；别的就是“原来编的”，按 ADM 里的省界和真岸线裁 */
/* 正好就是一个（或几个）行政区，用整个行政区不会误导人的：名字 = 行政区，法规、行规也是按它划的 */
export const NE1 = {
  'jp-yamanashi': ['JPN', 'Yamanashi'], 'jp-nagano': ['JPN', 'Nagano'], 'jp-hokkaido': ['JPN', 'Hokkaidō'], 'jp-yamagata': ['JPN', 'Yamagata'], 'jp-niigata': ['JPN', 'Niigata'], 'jp-osaka': ['JPN', 'Ōsaka'],
  'uy-canelones': ['URY', 'Canelones'], 'uy-montevideo': ['URY', 'Montevideo'], 'uy-maldonado': ['URY', 'Maldonado'], 'uy-colonia': ['URY', 'Colonia'], 'uy-sanjose': ['URY', 'San José'], 'uy-rivera': ['URY', 'Rivera'],
  'nz-northland': ['NZL', 'Northland'], 'nz-auckland': ['NZL', 'Auckland'], 'nz-gisborne': ['NZL', 'Gisborne District'], 'nz-hawkesbay': ['NZL', "Hawke's Bay"], 'nz-nelson': ['NZL', 'Nelson City', 'Tasman District'], 'nz-marlborough': ['NZL', 'Marlborough District'],
  'ge-kakheti': ['GEO', 'Kakheti'], 'ge-imereti': ['GEO', 'Imereti'],
  'ch-valais': ['CHE', 'Valais'], 'ch-vaud': ['CHE', 'Vaud'], 'ch-geneve': ['CHE', 'Genève'], 'ch-ticino': ['CHE', 'Ticino'], 'ch-deutsch-schaffhausen': ['CHE', 'Schaffhausen'], 'ch-deutsch-zurich': ['CHE', 'Zürich'], 'ch-deutsch-thurgau': ['CHE', 'Thurgau'], 'ch-deutsch-aargau': ['CHE', 'Aargau'],
  'am-vayots': ['ARM', 'Vayots Dzor'], 'am-aragatsotn': ['ARM', 'Aragatsotn'],
  'gb-kent': ['GBR', 'Kent', 'Medway'], 'gb-sussex': ['GBR', 'East Sussex', 'West Sussex', 'Brighton and Hove'],
  'cl-coquimbo': ['CHL', 'Coquimbo'], 'cl-aconcagua-r': ['CHL', 'Valparaíso'], 'cl-central': ['CHL', 'Región Metropolitana de Santiago', "Libertador General Bernardo O'Higgins", 'Maule'], 'cl-maipo': ['CHL', 'Región Metropolitana de Santiago'], 'cl-rapel': ['CHL', "Libertador General Bernardo O'Higgins"],
  'za-westerncape': ['ZAF', 'Western Cape'], 'id-bali': ['IDN', 'Bali'], 'cn-beijing': ['CHN', 'Beijing'], 'cn-tianjin': ['CHN', 'Tianjin'] };
/* 整个就是一座岛的：直接用岸线里的那一圈 */
export const ISLE = { 'nz-waiheke': 'Waiheke Island', 'tr-marmara-bozcaada': 'Bozcaada' };
/* 编的形状不许出哪几个省。没写的不许出国 */
export const ADM = {
  'cn-helan': ['CHN', 'Ningxia'], 'cn-xinjiang': ['CHN', 'Xinjiang'], 'cn-gansu': ['CHN', 'Gansu'], 'cn-shanxi': ['CHN', 'Shanxi'], 'cn-shaanxi': ['CHN', 'Shaanxi'], 'cn-wuhai': ['CHN', 'Inner Mongol'], 'cn-kubuqi': ['CHN', 'Inner Mongol'], 'cn-hebei': ['CHN', 'Hebei'], 'cn-beijing': ['CHN', 'Beijing'], 'cn-tianjin': ['CHN', 'Tianjin'], 'cn-shandong': ['CHN', 'Shandong'], 'cn-dongbei': ['CHN', 'Jilin', 'Liaoning', 'Heilongjiang'], 'cn-yunnan': ['CHN', 'Yunnan'], 'cn-sichuan': ['CHN', 'Sichuan'], 'cn-xizang': ['CHN', 'Xizang'], 'cn-guangxi': ['CHN', 'Guangxi'], 'cn-hunan': ['CHN', 'Hunan'], 'cn-huanghe': ['CHN', 'Henan', 'Anhui', 'Jiangsu', 'Shandong'], 'cn-taiwan': ['TWN'],
  'cl-atacama': ['CHL', 'Atacama'], 'cl-sur': ['CHL', 'Ñuble', 'Bío-Bío', 'La Araucanía'], 'cl-austral': ['CHL', 'La Araucanía', 'Los Ríos', 'Los Lagos'], 'cl-cachapoal': ['CHL', "Libertador General Bernardo O'Higgins"], 'cl-colchagua': ['CHL', "Libertador General Bernardo O'Higgins"], 'cl-curico': ['CHL', 'Maule'], 'cl-maule': ['CHL', 'Maule'],
  'ar-mendoza': ['ARG', 'Mendoza'], 'ar-sanjuan': ['ARG', 'San Juan'], 'ar-larioja': ['ARG', 'La Rioja'], 'ar-catamarca': ['ARG', 'Catamarca'], 'ar-tucuman': ['ARG', 'Tucumán'], 'ar-salta': ['ARG', 'Salta'], 'ar-jujuy': ['ARG', 'Jujuy'], 'ar-buenosaires': ['ARG', 'Buenos Aires'], 'ar-patagonia': ['ARG', 'Neuquén', 'Río Negro', 'La Pampa', 'Chubut'], 'ar-neuquen': ['ARG', 'Neuquén'], 'ar-rionegro': ['ARG', 'Río Negro'], 'ar-lapampa': ['ARG', 'La Pampa'], 'ar-chubut': ['ARG', 'Chubut'],
  'za-coastal': ['ZAF', 'Western Cape'], 'za-southcoast': ['ZAF', 'Western Cape'], 'za-breede': ['ZAF', 'Western Cape'], 'za-olifants': ['ZAF', 'Western Cape', 'Northern Cape'], 'za-cederberg': ['ZAF', 'Western Cape'], 'za-kleinkaroo': ['ZAF', 'Western Cape'], 'za-northerncape': ['ZAF', 'Northern Cape'],
  'nz-wairarapa': ['NZL', 'Wellington'], 'nz-northcanterbury': ['NZL', 'Canterbury'], 'nz-waitaki': ['NZL', 'Canterbury', 'Otago'], 'nz-centralotago': ['NZL', 'Otago'],
  'ca-bc': ['CAN', 'British Columbia'], 'ca-on': ['CAN', 'Ontario'], 'ca-qc': ['CAN', 'Québec'],
  'ge-kartli': ['GEO', 'Shida Kartli', 'Kvemo Kartli', 'Mtskheta-Mtianeti', 'Tbilisi'], 'ge-samegrelo': ['GEO', 'Samegrelo-Zemo Svaneti'],
  'md': ['MDA', '!Transnistria', '!Stîngă Nistrului', '!Camenca', '!Grigoriopol', '!Bender'],
  'br-rs': ['BRA', 'Rio Grande do Sul'], 'pe-ica': ['PER', 'Ica'], 'nz-waikato': ['NZL', 'Waikato', 'Bay of Plenty'], 'ge-racha': ['GEO', 'Racha-Lechkhumi-Kvemo Svaneti'], 'am-ararat': ['ARM', 'Ararat', 'Armavir'],
  'br-sc': ['BRA', 'Santa Catarina'], 'br-saofrancisco': ['BRA', 'Pernambuco', 'Bahia'], 'br-suldeminas': ['BRA', 'Minas Gerais'],
  'mx-bc': ['MEX', 'Baja California'], 'mx-coahuila': ['MEX', 'Coahuila'], 'mx-queretaro': ['MEX', 'Querétaro'], 'mx-chihuahua': ['MEX', 'Chihuahua'],
  'ch-trois-lacs': ['CHE', 'Neuchâtel', 'Fribourg', 'Bern', 'Vaud', 'Jura'], 'ch-deutsch-graubunden': ['CHE', 'Graubünden'], 'gb-essex': ['GBR', 'Essex', 'Southend-on-Sea', 'Thurrock'],
  'ua-odesa': ['UKR', 'Odessa'], 'ua-mykolaiv': ['UKR', 'Mykolayiv', 'Kherson'], 'ua-zakarpattia': ['UKR', 'Transcarpathia'], 'ru-kuban': ['RUS', 'Krasnodar', 'Adygey'], 'ru-don': ['RUS', 'Rostov', 'Volgograd'], 'ru-dagestan': ['RUS', 'Dagestan'], 'rs-toplica': ['SRB', 'Toplicki'], 'pe': ['PER'],
  'au-gippsland': ['AUS', 'Victoria'], 'us-centralvalley': ['USA', 'California'] };
/* 国家代号 */
export const A3 = { cn: 'CHN', cl: 'CHL', ar: 'ARG', za: 'ZAF', nz: 'NZL', ca: 'CAN', ge: 'GEO', md: 'MDA', jp: 'JPN', br: 'BRA', mx: 'MEX', uy: 'URY', us: 'USA', au: 'AUS', ch: 'CHE', tr: 'TUR', mk: 'MKD', rs: 'SRB', me: 'MNE', ua: 'UKR', al: 'ALB', ru: 'RUS', am: 'ARM', gb: 'GBR', bo: 'BOL', dz: 'DZA', ba: 'BIH', az: 'AZE', in: 'IND', th: 'THA', tn: 'TUN', pe: 'PER', vn: 'VNM', id: 'IDN', eg: 'EGY', et: 'ETH', lb: 'LBN', ma: 'MAR' };
/* 美国的州、县：里头（资料里）有哪些 AVA 就合哪些。own = 归它管的下级；st = 州代号；r = 缝多宽以内填上（公里） */
export const US = {
  'us-ca': { st: 'CA', ne: 'California', r: 7, d: 1.5 }, 'us-or': { st: 'OR', ne: 'Oregon', r: 7, d: 1.5 }, 'us-wa': { st: 'WA', ne: 'Washington', r: 9, d: 1.5 }, 'us-ny': { st: 'NY', ne: 'New York', r: 8, d: 1.5 }, 'us-va': { st: 'VA', ne: 'Virginia', r: 8, d: 1.5 }, 'us-tx': { st: 'TX', ne: 'Texas', r: 9, d: 1.5 }, 'us-id': { st: 'ID', ne: 'Idaho', r: 8, d: 1.5 }, 'us-az': { st: 'AZ', ne: 'Arizona', r: 8, d: 1.2 }, 'us-co': { st: 'CO', ne: 'Colorado', r: 8, d: .8 }, 'us-mi': { st: 'MI', ne: 'Michigan', r: 8, d: 1 }, 'us-mo': { st: 'MO', ne: 'Missouri', r: 8, d: 1.2 },
  'us-sonoma': { ava: ['Northern Sonoma', 'Pine Mountain-Cloverdale Peak', 'Chalk Hill', 'Fountaingrove District'], r: 2.2, d: .35 }, 'us-lake': { ava: ['Clear Lake', 'Big Valley District-Lake County', 'Kelsey Bench-Lake County', 'High Valley', 'Guenoc Valley', 'Benmore Valley', 'Long Valley-Lake County', 'Upper Lake Valley'], r: 2.5, d: .35 }, 'us-santabarbara': { ava: ['Alisos Canyon', 'Los Olivos District'], r: 2.5, d: .35 } };
/* 澳大利亚资料里没有的几级 */
export const AU = { 'au-sa': { ne: 'South Australia', r: 16, d: 1.6 }, 'au-vic': { ne: 'Victoria', r: 26, d: 1.6 }, 'au-nsw': { ne: 'New South Wales', r: 16, d: 1.6 }, 'au-wa': { ne: 'Western Australia', r: 22, d: 1.6 }, 'au-qld': { ne: 'Queensland', r: 14, d: 1.6 }, 'au-limestone': { ne: 'South Australia', r: 34, d: 1.2 } };

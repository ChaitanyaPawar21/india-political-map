// Columns: id | name | type | capital | capital lat,lon | formed | languages | area km2 | males 2011 | females 2011 | literacy T/M/F | LS | RS | Assembly | soil | crops | minerals | industries | note
// Population: Census of India 2011. Literacy: Census 2011 final (Economic Survey table 8.5 + census). Seats: ECI / Parliament.
const rows = `
AP|Andhra Pradesh|State|Amaravati|16.51,80.52|1 Nov 1956 (present borders: 2 Jun 2014)|Telugu|162968|24830513|24746590|67.35/74.77/59.96|25|11|175|Red; alluvial in the Krishna and Godavari deltas; black|Rice, chillies, tobacco, groundnut, cotton|Barytes, mica, bauxite, limestone, natural gas|Steel, pharmaceuticals, ports, fisheries|Amaravati became the sole legal capital in April 2026 under the AP Reorganisation (Amendment) Act, 2026. 2011 figures are recalculated for the state after Telangana was formed.
AR|Arunachal Pradesh|State|Itanagar|27.08,93.61|20 Feb 1987|English|83743|713912|669815|65.38/72.55/57.70|2|1|60|Mountain and forest soil|Rice, maize, millets, kiwi, large cardamom|Coal, dolomite, graphite|Hydropower, handloom, forest products|Lowest population density of any state.
AS|Assam|State|Dispur|26.14,91.79|26 Jan 1950|Assamese, Bodo (Bengali in the Barak Valley)|78438|15939443|15266133|72.19/77.85/66.27|14|7|126|Alluvial; laterite on the hills|Tea, rice, jute|Petroleum, natural gas, coal, limestone|Tea, oil refining, silk|Largest tea producer. Home of India's oldest oil field, Digboi.
BR|Bihar|State|Patna|25.61,85.14|26 Jan 1950 (separate province from 1912)|Hindi, Urdu|94163|54278157|49821295|61.80/71.20/51.50|40|16|243|Alluvial|Rice, wheat, maize, litchi, jute|Pyrites, limestone, mica|Sugar, silk (Bhagalpur), oil refining (Barauni)|Highest population density of any state (2011).
CG|Chhattisgarh|State|Raipur|21.25,81.63|1 Nov 2000|Hindi, Chhattisgarhi|135192|12832895|12712303|70.28/80.27/60.24|11|5|90|Red and yellow; laterite|Rice, maize, pulses|Coal, iron ore, bauxite, tin ore, dolomite|Iron and steel (Bhilai), aluminium (Korba), cement, power|Formed from Madhya Pradesh. Nava Raipur is the planned administrative city.
GA|Goa|State|Panaji|15.49,73.83|30 May 1987|Konkani|3702|739140|719405|88.70/92.65/84.66|2|1|40|Laterite; coastal alluvial|Rice, cashew, coconut|Iron ore, manganese, bauxite|Tourism, pharmaceuticals, fishing|Smallest state by area. Freed from Portuguese rule in 1961.
GJ|Gujarat|State|Gandhinagar|23.22,72.65|1 May 1960|Gujarati, Hindi|196024|31491260|28948432|78.03/85.75/69.68|26|11|182|Black; alluvial; desert in Kutch|Cotton, groundnut, castor, tobacco, cumin|Petroleum, natural gas, lignite, bauxite, limestone|Textiles, petrochemicals, dairy, diamond cutting, salt|Formed when Bombay State was divided.
HR|Haryana|State|Chandigarh|30.74,76.79|1 Nov 1966|Hindi|44212|13494734|11856728|75.55/84.06/65.94|10|5|90|Alluvial|Wheat, rice, mustard, sugarcane, cotton|Very few (slate, limestone)|Automobiles (Gurugram, Manesar), textiles (Panipat), IT|Shares its capital with Punjab.
HP|Himachal Pradesh|State|Shimla; Dharamshala (winter)|31.10,77.17|25 Jan 1971|Hindi|55673|3481873|3382729|82.80/89.53/75.93|4|3|68|Mountain and forest soil|Apples, wheat, maize, potatoes|Limestone, rock salt, gypsum|Hydropower, tourism, pharmaceuticals (Baddi), cement|
JH|Jharkhand|State|Ranchi|23.34,85.31|15 Nov 2000|Hindi|79714|16930315|16057819|66.41/76.84/55.42|14|6|81|Red; laterite|Rice, maize, pulses, vegetables|Coal, iron ore, copper, mica, uranium, bauxite|Iron and steel (Jamshedpur, Bokaro), heavy engineering, coal mining|Formed from Bihar.
KA|Karnataka|State|Bengaluru|12.97,77.59|1 Nov 1956|Kannada|191791|30966657|30128640|75.36/82.47/68.08|28|12|224|Red; black in the north; laterite on the coast|Coffee, ragi, maize, tur, sugarcane, sunflower|Iron ore, manganese, gold, limestone|IT, aerospace, silk, steel (Vijayanagar)|Largest coffee producer. Called Mysore State until 1973.
KL|Keralam|State|Thiruvananthapuram|8.52,76.94|1 Nov 1956|Malayalam, English|38863|16027412|17378649|94.00/96.11/92.07|20|9|140|Laterite; coastal alluvial|Rubber, coconut, tea, coffee, pepper, cardamom|Monazite, ilmenite, clay|Coir, cashew, rubber products, tourism, IT, shipbuilding (Kochi)|Officially renamed from Kerala on 25 August 2026. Highest literacy rate and highest sex ratio of any state (2011).
MP|Madhya Pradesh|State|Bhopal|23.26,77.41|1 Nov 1956|Hindi|308245|37612306|35014503|69.32/78.73/59.24|29|11|230|Black; alluvial; red and yellow|Wheat, soyabean, gram, mustard|Manganese, copper, coal, diamond, limestone|Cement, textiles, electricity, automobiles (Pithampur)|Second largest state by area.
MH|Maharashtra|State|Mumbai; Nagpur (winter)|19.02,72.85|1 May 1960|Marathi|307713|58243056|54131277|82.34/88.38/75.87|48|19|288|Black (regur); laterite on the coast|Sugarcane, cotton, soyabean, tur, jowar, onion|Coal, manganese, bauxite, iron ore|Textiles, automobiles, petrochemicals, sugar, films, finance|Second most populous state (2011).
MN|Manipur|State|Imphal|24.82,93.94|21 Jan 1972|Manipuri (Meiteilon)|22327|1438586|1417208|76.94/83.58/70.26|2|1|60|Red and yellow; alluvial in the Imphal valley|Rice, pineapple, oranges|Limestone, chromite|Handloom, handicrafts, bamboo|Population includes census estimates for three sub-divisions of Senapati district.
ML|Meghalaya|State|Shillong|25.57,91.88|21 Jan 1972|English (Khasi and Garo also used officially)|22429|1491832|1475057|74.43/75.95/72.89|2|1|60|Red and laterite|Rice, potato, areca nut, turmeric|Coal, limestone, uranium|Cement, tourism, handicrafts|Formed from Assam.
MZ|Mizoram|State|Aizawl|23.73,92.72|20 Feb 1987|Mizo, English|21081|555339|541867|91.33/93.35/89.27|1|1|40|Red and laterite|Rice, ginger, passion fruit|Very few (clay, sandstone)|Bamboo, handloom, food processing|
NL|Nagaland|State|Kohima|25.67,94.11|1 Dec 1963|English|16579|1024649|953853|79.55/82.75/76.11|1|1|60|Red; laterite; forest soil|Rice, maize, millets|Coal, limestone, petroleum|Handloom, bamboo, food processing|
OD|Odisha|State|Bhubaneswar|20.27,85.84|1 Apr 1936 (as a province)|Odia|155707|21212136|20762082|72.87/81.59/64.01|21|10|147|Red; laterite; coastal alluvial|Rice, pulses, jute|Iron ore, bauxite, coal, manganese, chromite|Steel (Rourkela), aluminium, ports, power|Leads India in iron ore, bauxite and coal.
PB|Punjab|State|Chandigarh|30.74,76.79|26 Jan 1950 (present borders: 1 Nov 1966)|Punjabi|50362|14639465|13103873|75.84/80.44/70.73|13|7|117|Alluvial|Wheat, rice, cotton, maize|Very few|Hosiery and bicycles (Ludhiana), sports goods (Jalandhar), food processing|Shares its capital with Haryana. A centre of the Green Revolution.
RJ|Rajasthan|State|Jaipur|26.91,75.79|30 Mar 1949 (present borders: 1 Nov 1956)|Hindi|342239|35550997|32997440|66.11/79.19/52.12|25|10|200|Desert (arid); alluvial in the east|Bajra, mustard, gram, wheat, groundnut|Copper, zinc, lead, marble, gypsum, petroleum, limestone|Cement, textiles, marble, gems, tourism, solar power|Largest state by area.
SK|Sikkim|State|Gangtok|27.33,88.61|16 May 1975|English, Nepali, Sikkimese, Lepcha|7096|323070|287507|81.42/86.55/75.61|1|1|32|Mountain soil|Large cardamom, ginger, maize|Copper, dolomite|Organic farming, pharmaceuticals, tourism, hydropower|Least populous state. India's first fully organic state.
TN|Tamil Nadu|State|Chennai|13.08,80.27|26 Jan 1950 (present borders: 1 Nov 1956)|Tamil|130058|36137975|36009055|80.09/86.77/73.44|39|18|234|Red; black; alluvial in the Cauveri delta|Rice, sugarcane, groundnut, tea, banana|Lignite, magnesite, limestone, graphite|Automobiles, cotton textiles, leather, electronics, steel (Salem)|Called Madras State until 1969.
TG|Telangana|State|Hyderabad|17.39,78.48|2 Jun 2014|Telugu, Urdu|112077|17611633|17392041|66.54/75.04/57.99|17|7|119|Red; black|Rice, cotton, maize, turmeric|Coal, limestone, uranium|IT, pharmaceuticals, cement, power (Ramagundam)|Formed from Andhra Pradesh. 2011 figures are recalculated for the present state.
TR|Tripura|State|Agartala|23.83,91.28|21 Jan 1972|Bengali, Kokborok, English|10486|1874376|1799541|87.22/91.53/82.73|2|1|60|Red and laterite; alluvial|Rice, rubber, pineapple, tea|Natural gas|Rubber, bamboo, handloom, gas-based power|Second largest producer of natural rubber.
UP|Uttar Pradesh|State|Lucknow|26.85,80.95|26 Jan 1950|Hindi, Urdu|240928|104480510|95331831|67.68/77.28/57.18|80|31|403|Alluvial|Sugarcane, wheat, rice, potato, mustard|Very few (coal at Singrauli, silica sand, limestone)|Sugar, leather (Kanpur), electronics (Noida), carpets, glass|Most populous state, with the most Lok Sabha seats.
UK|Uttarakhand|State|Dehradun; Gairsain (summer)|30.32,78.03|9 Nov 2000|Hindi, Sanskrit|53483|5137773|4948519|78.82/87.40/70.01|5|3|70|Mountain and forest soil; alluvial in the south|Rice, wheat, sugarcane, litchi|Limestone, magnesite, soapstone|Hydropower, tourism, pharmaceuticals (Haridwar)|Formed from Uttar Pradesh. Called Uttaranchal until 2007.
WB|West Bengal|State|Kolkata|22.57,88.36|26 Jan 1950|Bengali, English (Nepali in the hills)|88752|46809027|44467088|76.26/81.69/70.54|42|16|294|Alluvial; laterite in the west|Rice, jute, tea, potato|Coal, china clay|Jute, tea, steel (Durgapur), leather|Produces about four-fifths of India's jute.
AN|Andaman and Nicobar Islands|UT|Sri Vijaya Puram (Port Blair)|11.62,92.73|1 Nov 1956|Hindi, English|8249|202871|177710|86.63/90.27/82.43|1|0|0|Forest soil; coastal alluvial|Coconut, areca nut, rice|Very few|Tourism, fishing, coconut products|Port Blair was renamed Sri Vijaya Puram in 2024.
CH|Chandigarh|UT|Chandigarh|30.74,76.79|1 Nov 1966|English|114|580663|474787|86.05/89.99/81.19|1|0|0|Alluvial|Very little farming|None|Services, IT|Capital of both Punjab and Haryana.
DD|Dadra and Nagar Haveli and Daman and Diu|UT|Daman|20.41,72.84|26 Jan 2020 (two UTs merged)|Gujarati, Hindi, English|603|344061|242895|~80.9//|2|0|0|Coastal alluvial; laterite|Rice, ragi, coconut|None|Plastics, textiles, chemicals, fishing|Literacy is worked out from the two former UTs: Dadra and Nagar Haveli 76.24%, Daman and Diu 87.10%.
DL|Delhi|UT|New Delhi|28.61,77.21|1 Nov 1956 (National Capital Territory: 1 Feb 1992)|Hindi, English (Punjabi and Urdu also used officially)|1483|8987326|7800615|86.21/90.94/80.76|7|3|70|Alluvial|Wheat, vegetables|Very few|Services, electronics, clothing, IT|National capital. Highest population density in India. Has its own elected assembly.
JK|Jammu and Kashmir|UT|Srinagar (summer); Jammu (winter)|34.08,74.80|31 Oct 2019|Kashmiri, Dogri, Urdu, Hindi, English|55538|6483906|5783107|~67.0//|5|4|90|Mountain and forest soil; alluvial|Apples, saffron, rice, maize, walnuts|Limestone, gypsum, sapphire|Handicrafts, carpets, tourism, horticulture|Literacy for the former state including Ladakh was 67.16%; the figure here is worked out for the present UT. Density uses only the area covered by the census.
LA|Ladakh|UT|Leh|34.15,77.58|31 Oct 2019|English, Hindi, Urdu, Bhoti, Purgi|166698|156756|117533|~74.2//|1|0|0|Mountain soil|Barley, apricots, wheat|Borax, limestone|Tourism, pashmina, solar power|Literacy is worked out from Leh (77.20%) and Kargil (71.34%) districts. Density uses only the area covered by the census. Five new districts were approved in April 2026.
LD|Lakshadweep|UT|Kavaratti|10.57,72.64|1 Nov 1956|Malayalam, English|32|33123|31350|91.85/95.56/87.95|1|0|0|Coral sand|Coconut|None|Fishing, coir, tourism|Smallest UT. All its islands are coral.
PY|Puducherry|UT|Puducherry|11.93,79.83|1 Jul 1963|Tamil, English (Malayalam in Mahe, Telugu in Yanam)|479|612511|635442|85.85/91.26/80.67|1|1|30|Alluvial; red|Rice, sugarcane, coconut|None|Textiles, tourism, chemicals|Made of four separate areas: Puducherry, Karaikal, Mahe and Yanam. Has its own elected assembly.
`;
// Area used for the 2011 census density where part of the territory could not be covered.
const CENSUS_AREA = { JK: 42241, LA: 59146 };
const CODE_LABEL = { DD: 'DNHDD' };
export const DISTRICT_NOTE = {
  AP: 'Andhra Pradesh has had 28 districts since 31 December 2025; Polavaram and Markapuram are not drawn yet.',
  LA: 'Five more districts were approved in April 2026: Sham, Nubra, Changthang, Zanskar and Drass. They are not drawn yet.',
  DL: "Delhi's districts were reorganised into 13 in December 2025. This map shows the earlier boundaries.",
  RJ: 'Shows the 41 districts in force since December 2024. Borders of districts that were merged back are approximate.',
  GJ: 'Gujarat also formed Vav-Tharad district in 2025; it is not drawn yet.',
  JK: 'Mirpur and Muzaffarabad are in the area under Pakistani occupation.',
};
export const states = rows.trim().split('\n').map(l => {
  const [id, name, type, capital, ll, formed, lang, area, m, f, lit, ls, rs, as, soil, crops, minerals, industries, note] = l.split('|');
  const pop = +m + +f, [T, M, F] = lit.replace('~', '').split('/').map(v => v ? +v : null);
  return { id, name, code: CODE_LABEL[id] || id, type, capital, ll: ll.split(',').map(Number), formed, lang, area: +area, pop, m: +m, f: +f, density: Math.round(pop / (CENSUS_AREA[id] || +area)), sexRatio: Math.round(f / m * 1000),
    lit: T, litM: M, litF: F, litApprox: lit[0] === '~', ls: +ls, rs: +rs, as: +as, soil, crops, minerals, industries, note, dnote: DISTRICT_NOTE[id] || '', alias: { KL: 'Kerala', AN: 'Port Blair' }[id] || '' };
});

// val = share of national production in %, null when only the order or the names are established.
const ES = 'Economic Survey 2023-24, table 1.18 (2023-24 crop year)';
const MM = 'Ministry of Mines, National Mineral Scenario (2023-24)';
export const producers = [
  ['rice', 'Rice', 'Crop', [['TG', 12.17], ['UP', 11.50], ['WB', 11.06]], ES, 'Many textbooks still name West Bengal as the largest producer. The top three are very close and change from year to year.'],
  ['wheat', 'Wheat', 'Crop', [['UP', 31.38], ['MP', 18.84], ['PB', 15.75]], ES],
  ['maize', 'Maize', 'Crop', [['KA', 15.39], ['BR', 12.93], ['MP', 12.14]], ES],
  ['millets', 'Millets and coarse cereals', 'Crop', [['RJ', 14.66], ['KA', 13.90], ['MP', 10.02]], ES, 'This group in the official table also includes maize and barley.'],
  ['pulses', 'Pulses', 'Crop', [['MP', 25.23], ['MH', 16.33], ['RJ', 14.83]], ES],
  ['sugarcane', 'Sugarcane', 'Crop', [['UP', 46.45], ['MH', 25.33], ['KA', 9.45]], ES],
  ['cotton', 'Cotton', 'Crop', [['GJ', 27.86], ['MH', 24.74], ['TG', 15.62]], ES],
  ['jute', 'Jute and mesta', 'Crop', [['WB', 80.97], ['BR', 10.15], ['AS', 7.05]], ES],
  ['groundnut', 'Groundnut', 'Crop', [['GJ', 45.12], ['RJ', 19.59], ['MP', 9.63]], ES],
  ['mustard', 'Mustard', 'Crop', [['RJ', 45.40], ['UP', 14.24], ['MP', 13.28]], ES],
  ['soyabean', 'Soyabean', 'Crop', [['MP', 41.92], ['MH', 40.09], ['RJ', 8.96]], ES],
  ['tea', 'Tea', 'Crop', [['AS', null], ['WB', null], ['TN', null]], 'Order as taught from Tea Board of India data; shares not shown'],
  ['coffee', 'Coffee', 'Crop', [['KA', null], ['KL', null], ['TN', null]], 'Order from Coffee Board of India estimates, 2024-25', 'These three states grow about 96% of India\'s coffee.'],
  ['rubber', 'Natural rubber', 'Crop', [['KL', null], ['TR', null]], 'Order as taught from Rubber Board data; shares not shown'],
  ['iron', 'Iron ore', 'Mineral', [['OD', 54], ['KA', 16], ['CG', 15]], MM, 'Karnataka and Chhattisgarh are nearly equal, and other official tables put Chhattisgarh second.'],
  ['coal', 'Coal', 'Mineral', [['OD', 24.0], ['CG', 20.8], ['JH', 19.2]], 'Ministry of Coal (2023-24)', 'Chhattisgarh and Jharkhand are close and can swap places.'],
  ['manganese', 'Manganese', 'Mineral', [['MP', 30], ['MH', 30], ['OD', 19]], MM, 'Madhya Pradesh and Maharashtra are almost equal.'],
  ['bauxite', 'Bauxite', 'Mineral', [['OD', 74]], MM, 'Jharkhand, Gujarat, Chhattisgarh and Maharashtra produce smaller amounts.'],
  ['copper', 'Copper ore', 'Mineral', [['MP', 67], ['RJ', 33]], MM],
].map(([id, name, group, list, src, note = '']) => ({ id, name, group, list, src, note }));

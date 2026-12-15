// Layers: id, name, group, icon path (16x16)
export const layers = [
  ['harappa', 'Early humans and Harappans', 'History', 'M2 2h12v12H2zM5.500 5.500v5h5v-5z'],
  ['ancient', 'Buddhism, empires and ports', 'History', 'M1.500 14h13v-1.600h-1.200A5.400 5.400 0 0 0 8.800 6V2H7.200v4a5.400 5.400 0 0 0-4.500 6.400H1.500z'],
  ['medieval', 'Medieval kingdoms and battles', 'History', 'M2 14V3h2.500v2h2.200V3h2.600v2h2.200V3H14v11H9.800v-3.500a1.800 1.800 0 0 0-3.600 0V14z'],
  ['revolt', '1857 and other revolts', 'History', 'M3 1.500l5 5 5-5L14.500 3l-5 5 5 5-1.500 1.500-5-5-5 5L1.500 13l5-5-5-5z'],
  ['reform', 'Reformers and the press', 'History', 'M1.500 3c2.500-.6 4.500-.3 6 .8v10c-1.500-1-3.500-1.300-6-.8zM14.500 3c-2.500-.6-4.500-.3-6 .8v10c1.500-1 3.500-1.300 6-.8z'],
  ['congress', 'Congress sessions', 'History', 'M4 14.5V2h9l-2.2 3L13 8H6v6.5z'],
  ['satyagraha', 'Freedom movement', 'History', 'M8 1l2 4.6 5 .5-3.8 3.3 1.1 4.9L8 11.8l-4.3 2.5 1.1-4.9L1 6.1l5-.5z'],
  ['dam', 'Dams', 'Water and power', 'M1.5 13.5h13L11 3H5z'],
  ['thermal', 'Thermal power plants', 'Water and power', 'M9.5 1L3 9h4l-1 6 7-8.5H8.6z'],
  ['nuclear', 'Nuclear power plants', 'Water and power', 'M8 1a7 7 0 1 0 0 14A7 7 0 1 0 8 1zm0 2.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 1 1 0-9.2zM8 6a2 2 0 1 0 0 4 2 2 0 1 0 0-4z'],
  ['iron', 'Iron ore mines', 'Minerals', 'M8 2l6.5 11.5h-13z'],
  ['coal', 'Coal mines', 'Minerals', 'M3 3h10v10H3z'],
  ['oil', 'Oil fields', 'Minerals', 'M8 1c3 4.4 4.7 6.700 4.700 9a4.700 4.700 0 0 1-9.400 0C3.300 7.700 5 5.400 8 1z'],
  ['cotton', 'Cotton textile centres', 'Industry', 'M4 2h8v2h-1.500v8H12v2H4v-2h1.500V4H4z'],
  ['steel', 'Iron and steel plants', 'Industry', 'M2 2h12v3H9.700v6H14v3H2v-3h4.300V5H2z'],
  ['it', 'Software technology parks', 'Industry', 'M1.500 3h13v8h-5v1.500h2V14h-7v-1.500h2V11h-5z'],
  ['port', 'Major sea ports', 'Transport', 'M8 1a2 2 0 0 0-1 3.700V6H5v1.500h2v5C5 12.200 3.600 11 3.200 9.300l-1.500.4C2.400 12.600 5 14.800 8 14.800s5.600-2.200 6.300-5.100l-1.500-.4C12.400 11 11 12.200 9 12.500v-5h2V6H9V4.700A2 2 0 0 0 8 1z'],
  ['airport', 'International airports', 'Transport', 'M8 1c.8 0 1.200.8 1.200 2v3l5.300 3.200v1.500L9.200 9v3l1.800 1.300v1.200l-3-.8-3 .8v-1.200L6.800 12V9l-5.300 1.700V9.200L6.800 6V3c0-1.200.4-2 1.200-2z'],
  ['city', 'ICSE map cities', 'Cities', 'M8 3a5 5 0 1 0 0 10A5 5 0 1 0 8 3z'],
].map(([id, name, group, icon]) => ({ id, name, group, icon }));

// layer | name | state (PK, BD, NP = now outside India) | lat,lon | boards | fact | off = offshore, or the class (9, 10) for history
// boards: C = on the CBSE 2026-27 map list, c = fits a CBSE Class 9 or 10 history topic but not on the map list, I = ICSE 2027 syllabus, S = State Board common core
const rows = `
congress|Bombay session (Mumbai), 1885|MH|18.96,72.81|IS|First session of the Indian National Congress. W.C. Bonnerjee presided; A.O. Hume is named as the founder.|10
congress|Calcutta session (Kolkata), 1886|WB|22.57,88.35|IS|Second session of the Congress. Dadabhai Naoroji presided.|10
congress|Surat session, 1907|GJ|21.19,72.82|IS|The Congress split between Early Nationalists (Moderates) and Assertive Nationalists.|10
satyagraha|Swadeshi Movement, Kolkata|WB|22.56,88.36|IS|1905. Boycott of British goods in protest against the Partition of Bengal.|10
satyagraha|Dhaka, 1906|BD|23.81,90.41|IS|The All India Muslim League was founded here in December 1906.|10
satyagraha|Champaran|BR|26.65,84.92|CS|1917. Movement of indigo cultivators against the oppressive plantation system.|10
satyagraha|Ahmedabad|GJ|23.02,72.57|CS|1918. Satyagraha of the cotton mill workers.|10
satyagraha|Kheda|GJ|22.75,72.68|CS|1918. Peasants hit by crop failure and plague asked for relief from land revenue.|10
dam|Salal|JK|33.14,74.81|CS|On the River Chenab.
dam|Bhakra Nangal|HP|31.41,76.43|CIS|On the River Satluj. Supplies irrigation and hydel power to the north-west.
dam|Tehri|UK|30.38,78.48|CS|On the River Bhagirathi. India's tallest dam.
dam|Rana Pratap Sagar|RJ|24.92,75.58|CS|On the River Chambal.
dam|Sardar Sarovar|GJ|21.83,73.75|CS|On the River Narmada. Serves Gujarat, Maharashtra, Madhya Pradesh and Rajasthan.
dam|Hirakud|OD|21.52,83.87|CIS|On the River Mahanadi. Among the longest dams in the world.
dam|Nagarjuna Sagar|TG|16.58,79.31|CS|On the River Krishna, on the border of Telangana and Andhra Pradesh.
dam|Tungabhadra|KA|15.27,76.33|CS|On the River Tungabhadra, a tributary of the Krishna.
thermal|Namrup|AS|27.18,95.33|CS|Gas-based thermal power station in Upper Assam.
thermal|Singrauli|MP|24.11,82.65|CS|Coal-based power region on the border of Madhya Pradesh and Uttar Pradesh. The NTPC Singrauli plant itself is at Shaktinagar in Uttar Pradesh.
thermal|Ramagundam|TG|18.76,79.46|CS|Coal-based super thermal power station near the Singareni coalfield.
nuclear|Narora|UP|28.16,78.41|CS|On the bank of the Ganga.
nuclear|Kakrapara|GJ|21.24,73.35|CS|Near Surat, on the River Tapi.
nuclear|Tarapur|MH|19.83,72.66|CS|India's first commercial nuclear power station (1969).
nuclear|Kalpakkam|TN|12.56,80.17|CS|On the coast south of Chennai.
iron|Mayurbhanj|OD|22.07,86.10|CS|High-grade hematite from the Badampahar mines, in the Odisha-Jharkhand belt.
iron|Durg|CG|20.58,81.08|CS|Durg-Bastar-Chandrapur belt. The Dalli-Rajhara mines marked here supply Bhilai.
iron|Bailadila|CG|18.63,81.23|CS|Very high-grade hematite, exported to Japan and South Korea through Visakhapatnam.
iron|Bellary (Ballari)|KA|15.05,76.60|CS|Ballari-Chitradurga-Chikkamagaluru-Tumakuru belt.
iron|Kudremukh|KA|13.22,75.25|CS|In the Western Ghats. It was a large export mine; mining ended in 2005.
iron|Singhbhum|JH|22.16,85.50|IS|Hematite mines around Noamundi and Gua.
coal|Raniganj|WB|23.62,87.13|CS|India's oldest coalfield, in the Damodar valley.
coal|Bokaro coalfield|JH|23.78,85.80|CS|Gondwana coalfield in the Damodar valley.
coal|Talcher|OD|20.95,85.22|CS|Gondwana coalfield in the Mahanadi valley.
coal|Neyveli|TN|11.60,79.48|CS|Lignite (brown coal), used mainly to generate electricity.
coal|Jharia|JH|23.74,86.41|IS|India's main source of coking coal.
oil|Digboi|AS|27.39,95.62|CIS|The oldest oil field in India.
oil|Naharkatia|AS|27.29,95.34|CS|Oil field in Upper Assam, south-west of Digboi.
oil|Mumbai High|MH|19.42,71.33|CIS|India's largest offshore oil field, in the Arabian Sea.|off
oil|Bassien (Bassein)|MH|19.10,72.10|CS|Offshore field rich in natural gas, between Mumbai High and the coast.|off
oil|Kalol|GJ|23.25,72.50|CS|Oil field north of Ahmedabad.
oil|Ankaleshwar (Ankleshwar)|GJ|21.63,73.00|CS|One of the most important oil fields of Gujarat.
cotton|Mumbai (cotton textiles)|MH|19.02,72.86|CS|Early centre of the modern cotton mill industry; the first successful mill opened in 1854.
cotton|Indore|MP|22.72,75.86|CS|Textile centre near the cotton-growing black soil region.
cotton|Surat|GJ|21.17,72.83|CS|Major centre for cotton and synthetic textiles.
cotton|Kanpur|UP|26.45,80.33|CS|Textile and leather centre of the Ganga plain.
cotton|Coimbatore|TN|11.02,76.96|CS|Leading textile centre of Tamil Nadu.
steel|Durgapur|WB|23.55,87.25|CS|Public sector plant near the Raniganj coalfield.
steel|Bokaro steel plant|JH|23.67,86.11|CS|Public sector plant set up with Soviet help.
steel|Jamshedpur|JH|22.80,86.20|CIS|Tata Steel. The oldest of India's large integrated steel plants.
steel|Bhilai|CG|21.19,81.39|CS|Public sector plant set up with Soviet help; ore comes from Dalli-Rajhara.
steel|Vijayanagar|KA|15.18,76.66|CS|At Toranagallu, close to the Ballari iron ore mines.
steel|Salem|TN|11.65,78.03|CS|Known for stainless steel.
steel|Rourkela|OD|22.22,84.86|IS|Public sector plant set up with German help.
steel|Visakhapatnam steel plant|AP|17.63,83.17|IS|India's first shore-based integrated steel plant.
it|Noida|UP|28.57,77.34|CS|Software and electronics centre next to Delhi.
it|Gandhinagar|GJ|23.22,72.65|CS|Software centre in the capital of Gujarat.
it|Mumbai (software park)|MH|19.13,72.90|CS|Software and financial services centre.
it|Pune|MH|18.52,73.86|CS|Software and automobile centre.
it|Hyderabad|TG|17.44,78.38|CS|Software centre, around HITEC City.
it|Bengaluru|KA|12.97,77.59|CS|Known as the electronics capital of India.
it|Chennai|TN|13.00,80.24|CS|Software and electronics centre of Tamil Nadu.
it|Thiruvananthapuram|KL|8.55,76.88|CS|Home of Technopark, one of India's first technology parks.
port|Kandla (Deendayal Port)|GJ|23.03,70.22|CS|Tidal port in Kutch, the first port developed after Independence, to make up for the loss of Karachi.
port|Mumbai port|MH|18.95,72.85|CS|The biggest natural harbour port of India.
port|Marmagao|GA|15.41,73.80|CS|Known for iron ore exports.
port|New Mangalore|KA|12.93,74.81|CS|Built to export iron ore from Kudremukh.
port|Kochi port|KL|9.96,76.27|CS|Natural harbour at the entrance of a lagoon.
port|Tuticorin (Thoothukudi)|TN|8.77,78.17|CS|In the far south; trades with Sri Lanka and the Maldives. Officially V.O. Chidambaranar Port.
port|Chennai port|TN|13.10,80.29|CS|One of the oldest artificial ports of India.
port|Visakhapatnam port|AP|17.69,83.28|CS|Deepest landlocked and well-protected port.
port|Paradip|OD|20.27,86.67|CS|Specialises in the export of iron ore.
port|Haldia|WB|22.03,88.08|CS|Built as a subsidiary port to relieve pressure on Kolkata port.
airport|Amritsar (Raja Sansi)|PB|31.71,74.80|CS|Sri Guru Ram Dass Jee International Airport.
airport|Delhi airport|DL|28.56,77.10|CS|Indira Gandhi International Airport.
airport|Mumbai airport|MH|19.09,72.87|CS|Chhatrapati Shivaji Maharaj International Airport.
airport|Chennai airport (Meenambakkam)|TN|12.99,80.17|CS|Chennai International Airport at Meenambakkam.
airport|Kolkata airport|WB|22.65,88.45|CS|Netaji Subhash Chandra Bose International Airport.
airport|Hyderabad airport|TG|17.24,78.43|CS|Rajiv Gandhi International Airport.
city|Delhi|DL|28.65,77.22|IS|National capital, on the Yamuna.
city|Mumbai|MH|19.06,72.87|IS|Capital of Maharashtra and India's financial centre.
city|Kolkata|WB|22.55,88.36|IS|Capital of West Bengal, on the Hooghly.
city|Chennai (city)|TN|13.07,80.25|IS|Capital of Tamil Nadu, on the Coromandel coast.
city|Hyderabad (city)|TG|17.39,78.48|IS|Capital of Telangana, on the Musi.
city|Bengaluru (city)|KA|12.97,77.60|IS|Capital of Karnataka, on the Deccan plateau.
city|Kochi|KL|9.95,76.28|IS|Port city of Keralam, on the Malabar coast.
city|Allahabad (Prayagraj)|UP|25.44,81.85|IS|Where the Ganga and Yamuna meet. Renamed Prayagraj in 2018.
harappa|Bhimbetka|MP|22.94,77.61|cS|Rock shelters with prehistoric paintings, used by hunter-gatherers for many thousands of years.|9
harappa|Burzahom|JK|34.17,74.87|cS|Neolithic village in the Kashmir valley, known for its pit dwellings.|9
harappa|Harappa|PK|30.63,72.87|cIS|First Harappan city to be excavated, in 1921. It gave the civilisation its name.|9
harappa|Mohenjo-daro|PK|27.33,68.14|cIS|Harappan city known for the Great Bath, granary, bearded man and dancing girl.|9
harappa|Dholavira|GJ|23.89,70.21|cIS|Harappan city in Kutch, known for its large water reservoirs.|9
harappa|Lothal|GJ|22.52,72.25|cIS|Harappan trading town with a brick dockyard.|9
harappa|Kalibangan|RJ|29.47,74.13|cIS|Harappan site with a ploughed field and fire altars.|9
harappa|Rakhigarhi|HR|29.29,76.11|cIS|One of the largest Harappan sites.|9
harappa|Ropar (Rupnagar)|PB|30.97,76.53|cS|Harappan site on the Satluj, excavated after Independence.|9
ancient|Lumbini|NP|27.47,83.28|IS|Birthplace of Gautama Buddha.|9
ancient|Bodh Gaya|BR|24.70,84.99|cIS|Where the Buddha attained enlightenment.|9
ancient|Sarnath|UP|25.38,83.02|cIS|Where the Buddha gave his first sermon. The Lion Capital of Ashoka was found here.|9
ancient|Kushinagar|UP|26.74,83.89|IS|Where the Buddha died (Mahaparinirvana).|9
ancient|Vaishali|BR|25.99,85.13|cIS|Centre of the Vajji republic. Mahavira is traditionally said to have been born nearby.|9
ancient|Pavapuri|BR|25.09,85.54|IS|Where Mahavira is believed to have attained nirvana.|9
ancient|Pataliputra (Patna)|BR|25.60,85.19|cIS|Capital of the Mauryan Empire, described by Megasthenes in the Indika.|9
ancient|Sanchi|MP|23.48,77.74|cIS|Great Stupa, first built under Ashoka.|9
ancient|Dhauli (Kalinga War)|OD|20.19,85.84|cIS|Ashokan rock edicts near the site linked with the Kalinga War, about 261 BCE, after which Ashoka turned to Dhamma.|9
ancient|Nalanda|BR|25.14,85.44|cIS|Great centre of learning that grew under the Guptas.|9
ancient|Allahabad Pillar|UP|25.43,81.87|IS|Carries Harishena's inscription praising Samudragupta.|9
ancient|Deogarh|UP|24.53,78.24|IS|Dashavatara temple of the Gupta age.|9
ancient|Ajanta|MH|20.55,75.70|cIS|Rock-cut Buddhist caves with famous wall paintings.|9
ancient|Madurai|TN|9.93,78.12|cIS|Pandya capital, linked by tradition with the Tamil Sangams.|9
ancient|Puhar (Kaveripattinam)|TN|11.14,79.85|cIS|Chola port of the Sangam age.|9
ancient|Muziris (Pattanam)|KL|10.16,76.21|cIS|Port on the Malabar coast that traded pepper with Rome. Pattanam is the most likely site.|9
ancient|Arikamedu|PY|11.89,79.82|cS|Ancient port where Roman pottery has been found.|9
ancient|Bharuch (Bharukachchha)|GJ|21.70,72.97|cS|Major ancient port on the Narmada, called Barygaza by the Greeks.|9
medieval|Thanjavur|TN|10.78,79.13|cIS|Chola capital. Rajaraja I built the Brihadishwara Temple here, completed about 1010.|9
medieval|Gangaikonda Cholapuram|TN|11.21,79.45|cIS|Capital built by Rajendra Chola I after his expedition to the Ganga.|9
medieval|Tarain (Taraori)|HR|29.80,76.93|cS|Battles of 1191 and 1192 between Prithviraj Chauhan and Muhammad Ghori.|9
medieval|Qutub Minar, Delhi|DL|28.52,77.19|cIS|Begun by Qutbuddin Aibak, founder of the Delhi Sultanate (1206).|9
medieval|Daulatabad (Devagiri)|MH|19.94,75.21|cIS|Muhammad bin Tughlaq moved his capital here from Delhi in 1327.|9
medieval|Warangal|TG|17.95,79.61|cIS|Fort and capital of the Kakatiyas, attacked in Alauddin Khalji's Deccan expeditions.|9
medieval|Hampi (Vijayanagara)|KA|15.33,76.46|cS|Capital of the Vijayanagara Empire, founded in 1336.|9
medieval|Talikota|KA|16.47,76.31|cS|Battle of 1565, in which the Deccan Sultanates defeated Vijayanagara.|9
medieval|Panipat|HR|29.39,76.97|cIS|Three battles: 1526 (Babur defeated Ibrahim Lodi), 1556 (Akbar's forces defeated Hemu) and 1761 (Ahmad Shah Abdali defeated the Marathas).|9
medieval|Khanwa|RJ|27.03,77.53|cIS|1527. Babur defeated Rana Sanga of Mewar.|9
medieval|Ghaghra, 1529|BR|25.76,84.62|IS|Babur defeated the Afghans near the meeting of the Ghaghra and the Ganga. The exact site is approximate.|9
medieval|Fatehpur Sikri|UP|27.09,77.66|cIS|Capital built by Akbar, with his house of worship, the Ibadat Khana.|9
medieval|Agra|UP|27.18,78.04|cIS|Mughal capital. Shah Jahan built the Taj Mahal here.|9
medieval|Red Fort, Delhi|DL|28.66,77.24|cIS|Built by Shah Jahan, who also built the nearby Jama Masjid.|9
medieval|Chittorgarh|RJ|24.89,74.65|cIS|Great fort of Mewar, besieged by Alauddin Khalji (1303) and Akbar (1567-68).|9
medieval|Haldighati|RJ|24.89,73.70|cIS|1576. Maharana Pratap of Mewar fought the army of Akbar.|9
medieval|Ajmer Sharif|RJ|26.46,74.63|IS|Shrine of the Sufi saint Khwaja Moinuddin Chishti.|9
medieval|Varanasi|UP|25.32,83.01|cIS|Associated with the Bhakti saints Kabir and Ravidas.|9
medieval|Pandharpur|MH|17.68,75.33|cS|Centre of the Varkari Bhakti tradition of Maharashtra.|9
medieval|Bijapur (Vijayapura)|KA|16.83,75.74|cIS|Capital of the Adil Shahi sultans, known for the Gol Gumbaz.|9
medieval|Raigad|MH|18.23,73.44|cS|Hill fort where Shivaji was crowned in 1674.|9
medieval|Saraighat|AS|26.17,91.67|cS|1671. Lachit Borphukan and the Ahoms defeated the Mughals on the Brahmaputra.|9
revolt|Barrackpore, 1857|WB|22.76,88.37|IS|Mangal Pandey attacked his officers on 29 March 1857.|10
revolt|Meerut, 1857|UP|28.98,77.71|IS|The revolt broke out here on 10 May 1857.|10
revolt|Delhi, 1857|DL|28.65,77.23|IS|The sepoys proclaimed Bahadur Shah Zafar their leader.|10
revolt|Kanpur, 1857|UP|26.47,80.35|IS|Led by Nana Saheb, with Tantia Tope.|10
revolt|Lucknow, 1857|UP|26.86,80.93|IS|Led by Begum Hazrat Mahal of Awadh.|10
revolt|Jhansi, 1857|UP|25.46,78.58|IS|Led by Rani Lakshmibai, whose state was annexed under the Doctrine of Lapse.|10
revolt|Gwalior, 1858|MP|26.22,78.18|IS|Rani Lakshmibai died fighting here in June 1858.|10
revolt|Bareilly, 1857|UP|28.36,79.42|IS|Led by Khan Bahadur Khan.|10
revolt|Jagdishpur, 1857|BR|25.47,84.42|IS|Led by Kunwar Singh, near Arrah in Bihar.|10
revolt|Allahabad, 1858|UP|25.45,81.84|IS|Lord Canning read out Queen Victoria's Proclamation on 1 November 1858, ending Company rule.|10
revolt|Bastar rebellion, 1910|CG|19.07,82.02|S|Forest communities rose against colonial forest laws. From the Class 9 NCERT book used before 2026-27.|9
reform|Brahmo Samaj, Kolkata|WB|22.59,88.36|cIS|Founded in 1828 by Raja Rammohan Roy, who campaigned against sati.|10
reform|Bengal Gazette, Kolkata|WB|22.56,88.35|cS|Weekly begun in 1780 by James Augustus Hickey, the first newspaper printed in India.|10
reform|Satyashodhak Samaj, Pune|MH|18.51,73.85|cIS|Founded in 1873 by Jyotiba Phule, author of Gulamgiri.|10
reform|Kesari, Pune|MH|18.52,73.85|cIS|Marathi newspaper of Bal Gangadhar Tilak, begun in 1881.|10
reform|Arya Samaj, Mumbai|MH|18.95,72.82|IS|Founded in 1875 by Swami Dayananda Saraswati.|10
reform|Belur Math|WB|22.63,88.35|IS|Headquarters of the Ramakrishna Mission, which Swami Vivekananda founded in 1897.|10
reform|First printing press, Goa|GA|15.50,73.91|cS|Brought by Portuguese missionaries in the mid-sixteenth century.|10
reform|Deoband|UP|29.69,77.68|cS|Seminary founded in 1867. It published many fatwas in print.|10
congress|Lucknow session, 1916|UP|26.85,80.94|IS|The two wings of the Congress reunited, and the Congress and Muslim League signed the Lucknow Pact.|10
congress|Calcutta session (Kolkata), 1920|WB|22.57,88.36|CS|Special session of September 1920. Approved Gandhiji's plan for a Non-Cooperation Movement.|10
congress|Nagpur session, 1920|MH|21.15,79.09|CS|December 1920. Adopted the Non-Cooperation programme.|10
congress|Madras session (Chennai), 1927|TN|13.08,80.27|CS|Decided to boycott the Simon Commission and declared complete independence as the goal.|10
congress|Lahore session, 1929|PK|31.55,74.34|cIS|December 1929. Under Jawaharlal Nehru, the Congress declared Purna Swaraj as its goal.|10
satyagraha|Khilafat Committee, Mumbai|MH|18.96,72.83|cIS|Formed in Bombay in March 1919 to defend the Khalifa of the Ottoman Empire.|10
satyagraha|Jallianwala Bagh, Amritsar|PB|31.62,74.88|CIS|13 April 1919. General Dyer's troops fired on a peaceful gathering.|10
satyagraha|Awadh peasant movement|UP|25.90,81.95|cS|Led by Baba Ramchandra against talukdars and landlords. The Oudh Kisan Sabha was set up in 1920.|10
satyagraha|Gudem Hills|AP|17.87,82.20|cS|Early 1920s. Alluri Sitarama Raju led a guerrilla struggle against forest laws.|10
satyagraha|Assam tea gardens|AS|26.75,94.20|cS|During Non-Cooperation, plantation workers defied the Inland Emigration Act of 1859 and left for home. The marker shows the tea region.|10
satyagraha|Chauri Chaura|UP|26.65,83.58|cIS|February 1922. A crowd set fire to a police station, and Gandhiji called off Non-Cooperation.|10
satyagraha|Bardoli|GJ|21.12,73.11|cS|1928. Vallabhbhai Patel led peasants against higher land revenue.|10
satyagraha|Sabarmati Ashram|GJ|23.06,72.58|cIS|The salt march to Dandi set out from here on 12 March 1930.|10
satyagraha|Dandi|GJ|20.89,72.80|CIS|6 April 1930. Gandhiji broke the salt law after marching from Sabarmati Ashram, starting Civil Disobedience.|10
satyagraha|Peshawar|PK|34.01,71.57|cS|April 1930. Crowds protested against the arrest of Abdul Ghaffar Khan, and many were killed.|10
satyagraha|Sholapur (Solapur)|MH|17.66,75.91|cS|1930. Industrial workers attacked symbols of British rule after Gandhiji's arrest.|10
satyagraha|Dharasana|GJ|20.69,72.90|S|May 1930. Peaceful volunteers were beaten at the salt works.|10
satyagraha|Vedaranyam|TN|10.37,79.85|S|1930. C. Rajagopalachari led a salt march on the Tamil coast.|10
satyagraha|Poona Pact, Yerawada|MH|18.56,73.88|cS|September 1932. Agreement between Gandhiji and Dr B.R. Ambedkar on reserved seats for the Depressed Classes.|10
satyagraha|Wardha, 1942|MH|20.74,78.60|cS|The Congress Working Committee passed the Quit India resolution here on 14 July 1942.|10
satyagraha|Quit India, Mumbai|MH|18.96,72.80|cIS|8 August 1942. Gandhiji gave the call "Do or Die" at Gowalia Tank Maidan.|10
satyagraha|Tamluk|WB|22.30,87.92|cS|1942. Matangini Hazra was shot leading a Quit India march; a parallel government was set up.|10
satyagraha|Gohpur|AS|26.88,93.60|cS|September 1942. Kanaklata Barua was shot while leading a march to raise the flag.|10
satyagraha|Ballia|UP|25.76,84.15|S|August 1942. Chittu Pandey led a short-lived parallel government.|10
satyagraha|Satara|MH|17.68,74.00|S|A parallel government (Prati Sarkar) ran here from 1943.|10
satyagraha|INA at Port Blair, 1943|AN|11.67,92.75|IS|Subhas Chandra Bose raised the national flag here in December 1943.|10
satyagraha|INA at Moirang, 1944|MN|24.50,93.77|IS|The Indian National Army raised its flag here on 14 April 1944.|10
satyagraha|Kohima, 1944|NL|25.66,94.10|IS|The advance of the INA and Japanese forces was turned back here.|10
satyagraha|Shimla talks, 1946|HP|31.10,77.17|IS|The Cabinet Mission held talks with the Congress and the Muslim League.|10
satyagraha|Independence, New Delhi|DL|28.61,77.21|IS|India became independent on 15 August 1947 under the Indian Independence Act.|10
`;
export const places = rows.trim().split('\n').map((l, i) => {
  const [layer, name, st, ll, boards, fact, off] = l.split('|');
  return { i, layer, name, st, ll: ll.split(',').map(Number), boards, fact, off: off === 'off', cls: +off || 0 };
});
// Towns on the way of the 1930 march; joined by straight lines, so the route is approximate.
export const dandiMarch = [[23.06, 72.58], [22.75, 72.68], [22.69, 72.86], [22.56, 72.95], [21.97, 72.80], [21.70, 72.99], [21.17, 72.83], [20.95, 72.93], [20.89, 72.80]];
export const neighbours = [['PAKISTAN', 29.3, 69.2], ['CHINA', 33.2, 86], ['NEPAL', 28.3, 83.9], ['BHUTAN', 27.45, 90.45], ['BANGLADESH', 21.2, 90.9], ['MYANMAR', 21.8, 95.6], ['SRI LANKA', 7.6, 80.75], ['AFGHANISTAN', 35.0, 69.0]];

export const STATE_BY_NAME = {
  'ARUNACHAL PRADESH': 'AR', ASSAM: 'AS', CHANDIGARH: 'CH', CHHATTISGARH: 'CG', DELHI: 'DL', GOA: 'GA', HARYANA: 'HR', 'HIMACHAL PRADESH': 'HP',
  JHARKHAND: 'JH', KARNATAKA: 'KA', MANIPUR: 'MN', MEGHALAYA: 'ML', MIZORAM: 'MZ', NAGALAND: 'NL', PUNJAB: 'PB', RAJASTHAN: 'RJ', SIKKIM: 'SK',
  TRIPURA: 'TR', UTTARAKHAND: 'UK', TELANGANA: 'TG', 'ANDAMAN & NICOBAR': 'AN', BIHAR: 'BR', GUJARAT: 'GJ', KERALA: 'KL', LAKSHADWEEP: 'LD',
  'MADHYA PRADESH': 'MP', ODISHA: 'OD', 'TAMIL NADU': 'TN', 'UTTAR PRADESH': 'UP', 'WEST BENGAL': 'WB', 'ANDHRA PRADESH': 'AP', PUDUCHERRY: 'PY',
  MAHARASHTRA: 'MH', 'DAMAN & DIU': 'DD', 'DADRA & NAGAR HAVELI': 'DD', LADAKH: 'LA', 'JAMMU & KASHMIR': 'JK',
};
export const STATE_BY_CODE = {
  1: 'JK', 2: 'HP', 3: 'PB', 4: 'CH', 5: 'UK', 6: 'HR', 7: 'DL', 8: 'RJ', 9: 'UP', 10: 'BR', 11: 'SK', 12: 'AR', 13: 'NL', 14: 'MN', 15: 'MZ', 16: 'TR',
  17: 'ML', 18: 'AS', 19: 'WB', 20: 'JH', 21: 'OD', 22: 'CG', 23: 'MP', 24: 'GJ', 26: 'DD', 27: 'MH', 28: 'AP', 29: 'KA', 30: 'GA', 31: 'LD', 32: 'KL',
  33: 'TN', 34: 'PY', 35: 'AN', 36: 'TG', 37: 'LA',
};
// Repairs for names damaged in the source file, keyed by its objectid (or by the raw name).
export const DISTRICT_FIX = {
  26: 'Yanam', 4: 'Annamayya', 15: 'NTR', 7: 'Dr. B.R. Ambedkar Konaseema', 27: 'YSR Kadapa', 30: 'South Andaman', 28: 'Nicobar',
  31: 'Anjaw', 32: 'Changlang', 33: 'Dibang Valley', 38: 'Lower Dibang Valley', 39: 'Papum Pare', 41: 'Tirap', 50: 'Pakke-Kessang',
  63: 'Darrang', 78: 'Sivasagar', 80: 'Morigaon', 81: 'Kamrup Metropolitan', 85: 'Kamrup', 92: 'South Salmara-Mankachar', 67: 'Sribhumi (Karimganj)',
  104: 'Jehanabad', 132: 'Kabirdham', 137: 'Dantewada', 143: 'Kanker', 182: 'Ahmedabad', 186: 'Banaskantha', 190: 'Chhota Udaipur', 192: 'Dang', 199: 'Kutch', 201: 'Mehsana', 206: 'Panchmahal', 210: 'Sabarkantha',
  238: 'Bilaspur', 246: 'Kangra', 247: 'Hamirpur', 249: 'Lahaul and Spiti', 252: 'Punch', 254: 'Baramulla', 257: 'Budgam', 258: 'Bandipora', 263: 'Rajouri', 265: 'Reasi', 266: 'Shopian', 296: 'Seraikela Kharsawan',
  297: 'Bagalkote', 298: 'Bengaluru Rural', 299: 'Belagavi', 301: 'Chikkamagaluru', 302: 'Ballari', 303: 'Chamarajanagara', 307: 'Raichur', 308: 'Chikkaballapura', 309: 'Davanagere', 310: 'Dharwad', 315: 'Bengaluru Urban', 317: 'Kolar', 319: 'Mysuru', 325: 'Yadgir', 326: 'Bengaluru South (Ramanagara)', 912: 'Tumakuru', 926: 'Bidar',
  519: 'Ahilyanagar (Ahmednagar)', 591: 'Siaha', 571: 'East Garo Hills', 573: 'East Khasi Hills', 574: 'North Garo Hills', 575: 'Ri Bhoi', 576: 'South Garo Hills', 577: 'South West Garo Hills', 578: 'West Garo Hills', 580: 'South West Khasi Hills',
  619: 'Sahibzada Ajit Singh Nagar', 635: 'Malerkotla', 629: 'Shaheed Bhagat Singh Nagar', 641: 'Banswara', 649: 'Chittorgarh', 653: 'Dholpur', 657: 'Sri Ganganagar', 658: 'Gangapur City', 661: 'Jaipur Rural', 663: 'Jalore', 667: 'Jodhpur Rural', 674: 'Neem Ka Thana',
  703: 'Kanniyakumari', 736: 'Jangaon', 737: 'Jayashankar Bhupalpally', 742: 'Kumuram Bheem Asifabad', 747: 'Medchal-Malkajgiri', 761: 'Wanaparthy',
  773: 'Bageshwar', 774: 'Champawat', 776: 'Haridwar', 777: 'Nainital', 778: 'Pauri Garhwal', 779: 'Rudraprayag', 780: 'Tehri Garhwal', 783: 'Pithoragarh', 784: 'Uttarkashi', 862: 'Dehradun',
  785: 'Murshidabad', 786: 'South 24 Parganas', 787: 'Purulia', 788: 'Paschim Medinipur', 789: 'Paschim Bardhaman', 790: 'North 24 Parganas', 793: 'Cooch Behar', 795: 'Jalpaiguri', 796: 'Hooghly', 798: 'Bankura', 799: 'Alipurduar', 800: 'Uttar Dinajpur', 801: 'Purba Medinipur', 802: 'Purba Bardhaman', 804: 'Malda', 805: 'Kalimpong', 806: 'Howrah', 807: 'Darjeeling', 808: 'Dakshin Dinajpur', 809: 'Birbhum', 810: 'Purba Medinipur', 1211: 'Kolkata',
  817: 'Kendujhar (Keonjhar)', 818: 'Angul', 820: 'Balasore', 837: 'Nuapada', 838: 'Jajpur', 842: 'Rayagada', 1144: 'Barabanki', 1176: 'Lakhimpur Kheri', 1181: 'Maharajganj', 1200: 'Siddharthnagar',
};
// Rajasthan cancelled nine districts in December 2024; each is shown inside the district most of it returned to.
// ponytail: whole-district merge; Kekri, Neem Ka Thana, Gangapur City and Anupgarh were really split between two parents.
export const MERGE = {
  'RJ:Dudu': 'Jaipur', 'RJ:Jaipur Rural': 'Jaipur', 'RJ:Kekri': 'Ajmer', 'RJ:Shahpura': 'Bhilwara', 'RJ:Neem Ka Thana': 'Sikar', 'RJ:Neem-Ka-Thana': 'Sikar',
  'RJ:Gangapur City': 'Sawai Madhopur', 'RJ:Jodhpur Rural': 'Jodhpur', 'RJ:Anoopgarh': 'Sri Ganganagar', 'RJ:Sanchore': 'Jalore', 'DL:Nazul': 'New Delhi', 'GJ:Island': 'Jamnagar',
};

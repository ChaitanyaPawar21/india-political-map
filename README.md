# India Political Map for Class 10

An interactive political map of India for CBSE, ICSE and State Board students. Open `india-political-map.html` in any browser. It works offline.

- 28 states and 8 union territories, with districts, capitals, census figures, seats, soil, crops, minerals and industries
- 183 places: the full CBSE 2026-27 map list, the political items on the ICSE 2027 list, and Class 9 and 10 history events
- Colour the map by any statistic or by leading producers, compare two states, or sort the full table
- A start screen for students: go through the states, or one history or geography topic, with Next and Previous
- Four quizzes (find the state, name the capital, map pointing, identify the place) with hints and a round for past mistakes

## Change the data

Edit the files in `src/`, then run:

    node build.mjs

It needs only Node.js. It checks the totals (Census 2011 population, 543 Lok Sabha seats and others) and that every place falls in its state, then writes `india-political-map.html`.

`build/geo.json` holds the simplified borders. To rebuild it, download `INDIA_STATES.geojson` and `INDIA_DISTRICTS.geojson` from the source below and run:

    node build/geo.mjs INDIA_STATES.geojson INDIA_DISTRICTS.geojson

## Before relying on it

- People figures are from Census 2011, the latest completed census.
- Formation dates, languages, soils, male and female literacy and the short place and history notes have not been checked one by one against a source.
- The outline has not been compared directly with the Survey of India map. It is for study only.
- Some new districts are named in notes but not drawn.
- Physical features are not included.

## Credits

Boundary data: [INDIAN-SHAPEFILES](https://github.com/datta07/INDIAN-SHAPEFILES) by datta07, MIT licence (see `THIRD_PARTY_LICENSES.txt`), simplified and corrected.

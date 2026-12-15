# Interactive Political Map of India (Class 10): Design

Date: 15 December 2026. Status: awaiting approval.

Items marked **[my call]** were not discussed with the owner; they are proposals to check.

## Why

Class 10 students on CBSE, ICSE and State Boards need to learn India's political map and the places and facts tied to it. Today that is spread over an atlas, a syllabus PDF and coaching sites. This puts it on one page they can explore and test themselves on, with the board map question as the main target.

## Goals

- Every item on the CBSE 2026-27 map list, and every non-physical item on the ICSE 2027 list, is on the map.
- Every number shows its year and source.
- India's external boundary matches the Survey of India's political map.
- Works offline from one file, on phones and laptops.

## Not included

- Physical features: mountains, rivers, plains, passes, gulfs, winds. This leaves out a large part of the ICSE map list, and the page says so when the ICSE filter is on.
- Exact syllabus lists for individual state boards. "State Board" is a common core.
- Logins, shared scores, teacher view, street-level zoom.

## It has failed if

- a border, capital or figure is wrong, or an estimate is presented as official;
- it only works well on a laptop;
- a student cannot tell which items belong to their board.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **A. One self-contained file (chosen by the owner)** | Offline, easy to share, full control of borders. Scores stay on one device. |
| B. Website on a ready-made street map | Street-level zoom, but needs internet and many base maps do not show India's official borders. |
| C. App with accounts | Teacher view and leaderboards, but much more to build, host and maintain. |

## What the student sees

```
+----------------------------------------------------------------+
| India Map   [Search place...]   Board: All CBSE ICSE State     |
|             [Explore] [Compare] [Quiz]                         |
+-------------+-----------------------------------+--------------+
| COLOUR BY   |                                   | MAHARASHTRA  |
| ( ) States  |                                   | Mumbai       |
| ( ) Density |                                   | Area     ... |
| ( ) Literacy|          map of India             | Population   |
|             |       zoom / drag / tap           | Literacy ... |
| PLACES      |                                   | Seats    ... |
| [x] Capitals|                                   | Crops    ... |
| [ ] Dams    |                                   | Places here  |
| [ ] Ports   |                                   | Source, year |
+-------------+-----------------------------------+--------------+
```

On a phone the map fills the screen; layers and the state card are panels that slide up from the bottom.

### Explore

- 28 states and 8 UTs in distinct colours, with names and capitals. Lakshadweep and Andaman & Nicobar are in their true positions. Small UTs get a larger tap target.
- Clicking a state zooms in, shows its districts (name on hover or tap) and opens its card. "Back to India" or Esc returns.
- Search finds states, capitals, districts and places.
- Neighbouring countries appear as text labels only. **[my call]**

### State card

- Capital(s), formation date, area, number of districts, official language(s).
- Population, density, literacy (total, male, female), sex ratio, each with its rank.
- Lok Sabha, Rajya Sabha and Assembly seats.
- Main soil, crops, minerals and industries.
- The map-list places inside that state.

### Colour by

Area, population, density, literacy, sex ratio, Lok Sabha seats, and leading producers of each major crop and mineral. The legend names the unit, year and source.

### Places

Each place has a type, its state, one line on why it matters, and its board tags.

- **History:** Calcutta 1920, Nagpur 1920, Madras 1927; Kheda, Champaran, Ahmedabad; Jallianwala Bagh; Dandi March.
- **Dams:** Salal, Bhakra Nangal, Tehri, Rana Pratap Sagar, Sardar Sarovar, Hirakud, Nagarjuna Sagar, Tungabhadra. The river is named in the text, not drawn.
- **Iron ore:** Mayurbhanj, Durg, Bailadila, Bellary, Kudremukh; Singhbhum (ICSE).
- **Coal:** Raniganj, Bokaro, Talcher, Neyveli; Jharia (ICSE).
- **Oil:** Digboi, Naharkatia, Mumbai High, Bassien, Kalol, Ankaleshwar.
- **Power:** thermal at Namrup, Singrauli, Ramagundam; nuclear at Narora, Kakrapara, Tarapur, Kalpakkam.
- **Industry:** cotton at Mumbai, Indore, Surat, Kanpur, Coimbatore; steel at Durgapur, Bokaro, Jamshedpur, Bhilai, Vijayanagar, Salem, plus Rourkela and Visakhapatnam (ICSE).
- **Software parks:** Noida, Gandhinagar, Mumbai, Pune, Hyderabad, Bengaluru, Chennai, Thiruvananthapuram.
- **Ports:** Kandla, Mumbai, Marmagao, New Mangalore, Kochi, Tuticorin, Chennai, Visakhapatnam, Paradip, Haldia.
- **Airports:** Amritsar, Delhi, Mumbai, Chennai, Kolkata, Hyderabad.
- **ICSE cities:** Delhi, Mumbai, Kolkata, Chennai, Hyderabad, Bengaluru, Kochi, Allahabad.

Renamed places show both names, e.g. "Prayagraj (Allahabad)", "Ballari (Bellary)".

**State Board common core [my call]:** states, UTs, capitals, all the places above, and the crop and mineral producers.

### Compare

Two states side by side on every statistic, with the higher value marked.

### Quiz

1. **Find the state:** a name is given, click it.
2. **Name the capital:** a state is highlighted, choose from four.
3. **Map pointing:** names are hidden, a place is given, tap its location. Scored by distance, then the right spot is shown.
4. **Identify:** a marker is shown, choose its name from four. **[my call]** Boards ask both "locate" and "identify".

Quizzes follow the board filter. Ten questions a round; missed items come up more often. Best scores and missed items are saved on the device.

## Data rules

- **Population, literacy, sex ratio:** Census 2011, the latest official state-wise census. Census 2027 enumeration is still to come, so no projection is shown as a census figure.
- **States changed since 2011:** Telangana and Andhra Pradesh, Jammu & Kashmir and Ladakh, and Dadra & Nagar Haveli and Daman & Diu use 2011 counts recalculated for today's boundaries, and say so.
- **Seats:** Election Commission, Parliament and state assembly sources.
- **Crops and minerals:** latest government statistics. Where these differ from the NCERT textbook, show the current leader and note the textbook answer. **[my call]**
- **Districts:** names and counts checked against the government's Local Government Directory. A new district with no published boundary is listed on the card, not drawn from guesswork.
- A figure with no reliable source is left out and shown as "not available".

## Borders

Source: `datta07/INDIAN-SHAPEFILES` (MIT licence, credited on the page). It has 37 state shapes; merging Dadra & Nagar Haveli with Daman & Diu gives today's 36. The outline is compared with the Survey of India political map before release. Shapes are simplified together so neighbours do not develop gaps.

The district file from the same source (820 shapes, 78 MB) covers every state but needs cleaning before use:

- 28 shapes have no name and must be identified or removed.
- Many names are damaged (e.g. "K>NGRA", "Bengal#ru", "B|RBH@M"), so names come from the Local Government Directory, not this file.
- It shows Ladakh with 2 districts; five more were approved in April 2026.
- It still has Rajasthan districts that were later abolished (e.g. Dudu, Kekri, Sanchore); these are merged back after checking the official list.
- It has not been shrunk yet, so the 5 MB target is unproven. If it cannot be met cleanly, districts get coarser outlines before states do.

## Checks before it is called done

- 28 states + 8 UTs; every state has a card, capital and districts.
- State figures add up to the national totals: 543 Lok Sabha seats, 233 elected Rajya Sabha seats, and the Census 2011 population.
- Every place falls inside its stated state (offshore oil fields excepted).
- Every item on both official lists is present and tagged, or named as left out.
- Opened offline and used at phone and laptop sizes; works by keyboard, and colour is never the only signal.

## Left to the builder

Visual style, drawing method, file structure, and how far boundaries are simplified. Target: under about 5 MB, smooth on a mid-range phone.

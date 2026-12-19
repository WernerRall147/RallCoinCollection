// Public captions for reviewed web copies only, never private inventory records.
const photographs = [
  {
    id: "jubilee",
    back: "jubilee-regalia",
    title: "Silver Jubilee Crown",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Equestrian portrait and coronation regalia",
    note: "The date 1977 sits beneath the horse’s hooves. This crown has a face value of 25 pence, although no denomination appears on either face. Turn it over to find the eagle-shaped vessel used to hold the coronation oil and the spoon beneath it.",
    credit: "The Royal Mint, 1977"
  },
  {
    id: "five-shillings",
    title: "Five Shillings · 1965",
    kind: "Coin",
    country: "Zambia",
    motif: "National arms and eagle",
    note: "Zambia marked the first anniversary of independence with this issue. The eagle spreads its wings above the shield, while the words FIVE SHILLINGS follow the lower rim."
  },
  {
    id: "ten-lei",
    title: "10 Lei",
    kind: "Banknote",
    country: "Romania",
    motif: "Nicolae Grigorescu, brush and flowers",
    note: "A brush separates a cluster of blossoms from the portrait of painter Nicolae Grigorescu. This detail shows the fine dots and lines that give the petals and portrait their shading.",
    credit: "Detail · National Bank of Romania"
  },
  {
    id: "helvetia",
    back: "helvetia-wreath",
    title: "2 Francs · 1968",
    kind: "Coin",
    country: "Switzerland",
    motif: "Standing Helvetia and wreath",
    note: "A ring of stars surrounds Helvetia, who holds a spear and rests a hand on a shield. Turn the image to find the date between two branches tied with a ribbon."
  },
  {
    id: "mint-set",
    back: "mint-set-reverses",
    views: ["Portraits", "Reverses"],
    title: "The 1987 Mint Set",
    kind: "Mint set",
    country: "United Kingdom",
    motif: "Seven coins in their presentation folder",
    note: "Seven denominations sit in the original circular arrangement. Compare the repeated royal profile with the different designs on the reverses. The oak at the centre is on the one pound coin.",
    credit: "The Royal Mint, 1987"
  },
  {
    id: "twenty-cents",
    title: "20 Euro Cents",
    kind: "Coin",
    country: "Euro area",
    motif: "Map of Europe and indented rim",
    note: "The shallow notches around the edge distinguish the twenty-cent piece from the round ten- and fifty-cent coins. This is the common European face, shared across issuing countries.",
    credit: "Common side © European Union"
  },
  {
    id: "five-cents",
    title: "5 Cents · 1975",
    kind: "Coin",
    country: "Swaziland",
    motif: "Arum lily and scalloped edge",
    note: "Twelve curves form the rim of this coin from present-day Eswatini. The stem of the arum lily separates the large numeral on the left from the date running up the right."
  },
  {
    id: "procession",
    title: "Chingay Procession",
    kind: "Banknote",
    country: "Singapore",
    motif: "Ship Series · Two dollars",
    note: "The ships that give this series its name appear on the fronts. This detail from the back of the two-dollar note catches the Chingay performers in motion beneath the dragon.",
    credit: "Detail · Board of Commissioners of Currency, Singapore"
  },
  {
    id: "queen-mother",
    back: "queen-mother-portrait",
    views: ["Reverse", "Obverse"],
    title: "Queen Mother Crown",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Birthday portrait, bows and lions",
    note: "The bows and lions on this 25 pence crown play on the Queen Mother’s family name, Bowes-Lyon. The date 4 August 1980 marks her eightieth birthday. The obverse shows Elizabeth II in profile.",
    credit: "The Royal Mint, 1980"
  },
  {
    id: "mark",
    back: "mark-eagle",
    views: ["Value", "Eagle"],
    title: "1 Deutsche Mark · 1967",
    kind: "Coin",
    country: "Germany",
    motif: "Oak sprigs and the federal eagle",
    note: "Two small oak sprigs frame the numeral above the date 1967. Compare their fine leaves with the repeated lines of the eagle’s wings on the other face."
  },
  {
    id: "one-leu",
    back: "one-leu-tower",
    views: ["Flowers", "Towers"],
    title: "1 Leu",
    kind: "Banknote",
    country: "Romania",
    motif: "Blue flowers and church towers",
    note: "These details come from separate scans of the one-leu design. Compare the soft blue petals beside the portrait with the precise lines of the church towers.",
    credit: "Details · National Bank of Romania"
  },
  {
    id: "fifty-cents",
    title: "50 Euro Cents",
    kind: "Coin",
    country: "Euro area",
    motif: "Large numeral and parallel lines",
    note: "The large 50 takes up most of the right half. Follow the lines through the map to the stars at either end. The issuing country is not identified on this common face.",
    credit: "Common side © European Union"
  },
  {
    id: "two-kopiyky",
    back: "two-kopiyky-arms",
    views: ["Value", "Trident"],
    title: "2 Kopiyky",
    kind: "Coin",
    country: "Ukraine",
    motif: "Trident and wreath",
    note: "A narrow border of leaves and berries curves around the denomination. The trident on the other face sits inside a shield below the country’s name."
  },
  {
    id: "sheqalim",
    title: "100 Sheqalim",
    kind: "Banknote",
    country: "Israel",
    motif: "Ze’ev Jabotinsky and the Shuni inn",
    note: "The portrait of Ze’ev Jabotinsky appears beside the old Shuni inn near Binyamina. Notice how the dark frame of his glasses stands out against the pale stonework.",
    credit: "© Bank of Israel · Reduced, one-sided view",
    reduced: true
  },
  {
    id: "helvetia-lance",
    back: "helvetia-date",
    title: "2 Francs · 1991",
    kind: "Coin",
    country: "Switzerland",
    motif: "Helvetia with the Swiss shield",
    note: "Compare this design with the 1968 two-franc plate. The name HELVETIA sits just below the figure’s feet, while the value and year occupy the centre of the wreath."
  },
  {
    id: "fifty-bani",
    back: "fifty-bani-arms",
    views: ["Value", "Arms"],
    title: "50 Bani",
    kind: "Coin",
    country: "Romania",
    motif: "Framed lettering and coat of arms",
    note: "A pair of horizontal lines sets the word BANI apart from the numerals. On the other view the lettering follows the curve of the rim around the national arms."
  },
  {
    id: "chersonesus",
    title: "1 Hryvnia · 1994",
    kind: "Banknote",
    country: "Ukraine",
    motif: "Ruins of Chersonesus Tauricus",
    note: "The reverse of this early hryvnia design shows the remains of Chersonesus Tauricus. The date appears at lower left, beside the curling frame around the denomination.",
    credit: "Detail · National Bank of Ukraine"
  },
  {
    id: "twenty-rappen",
    back: "twenty-rappen-head",
    views: ["Value", "Portrait"],
    title: "20 Rappen",
    kind: "Coin",
    country: "Switzerland",
    motif: "Wreath and Liberty head",
    note: "The wreath almost fills the field, leaving just enough space for the value. The portrait view carries the date below the neck rather than beside the denomination."
  },
  {
    id: "ten-cents",
    title: "10 Euro Cents",
    kind: "Coin",
    country: "Euro area",
    motif: "Map and stars",
    note: "The slender 1 leaves more space for the map than the numerals on the twenty-cent piece. The common face identifies the denomination rather than a single country.",
    credit: "Common side © European Union"
  },
  {
    id: "five-kopiyok",
    title: "5 Kopiyok",
    kind: "Coin",
    country: "Ukraine",
    motif: "Leaves and clusters of berries",
    note: "The large 5 is set above the denomination in Cyrillic. Small clusters of berries break up the line of foliage around it."
  },
  {
    id: "ten-rappen",
    back: "ten-rappen-head",
    views: ["Value", "Portrait"],
    title: "10 Rappen",
    kind: "Coin",
    country: "Switzerland",
    motif: "Tied branches and profile",
    note: "Look for the small knot joining the two branches directly beneath the 10. Compare the spacing of the leaves with the twenty-rappen plate."
  },
  {
    id: "ten-bani",
    title: "10 Bani",
    kind: "Coin",
    country: "Romania",
    motif: "Tall numerals and a plain field",
    note: "The long, narrow 10 leaves an expanse of plain metal on either side. A single horizontal rule separates the numerals from the short line of text."
  },
  {
    id: "royal-wedding",
    title: "Royal Wedding Crown · 1981",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Charles and Diana in profile",
    note: "The paired profiles face one another beneath the legend. The date 1981 sits at the bottom. This is a separate commemorative from the Jubilee and Queen Mother crowns.",
    credit: "The Royal Mint, 1981"
  },
  {
    id: "one-pound",
    title: "1 Pound · Floral Diadem",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Floral stem inside the royal diadem",
    note: "The plant rises inside the royal diadem, with ONE POUND along the lower edge. The scan’s glare obscures the year; this view does not establish which issue it is.",
    credit: "The Royal Mint · year unconfirmed"
  },
  {
    id: "twenty-pence",
    title: "20 Pence · 1989",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Crowned Tudor rose and seven-sided rim",
    note: "The rose and crown fill the face of the twenty-pence coin. The date 1989 appears on the opposite portrait view.",
    credit: "The Royal Mint, 1989"
  },
  {
    id: "ten-pence",
    title: "10 Pence · 2000",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Crowned lion and TEN PENCE",
    note: "A crowned lion occupies the centre of this round coin. The date 2000 is visible on the companion portrait view.",
    credit: "The Royal Mint, 2000"
  },
  {
    id: "two-pence",
    title: "2 New Pence · 1971",
    kind: "Coin",
    country: "United Kingdom",
    motif: "Three feathers, coronet and motto",
    note: "Three ostrich feathers pass through the coronet, with ICH DIEN below. The companion portrait shows 1971, the first year of decimal coinage.",
    credit: "The Royal Mint, 1971"
  },
  {
    id: "five-francs",
    title: "5 Francs · 2000",
    kind: "Coin",
    country: "Switzerland",
    motif: "Shield, branches and a large 5",
    note: "This face of the five-franc coin places the shield between two branches. The date 2000 follows the curve of the rim; the other face shows a herdsman."
  },
  {
    id: "five-rappen",
    title: "5 Rappen",
    kind: "Coin",
    country: "Switzerland",
    motif: "A small numeral inside a grapevine wreath",
    note: "Three bunches of grapes decorate the branches around the numeral. The date is not clear enough to assign a year."
  },
  {
    id: "half-franc",
    title: "½ Franc · 1971",
    kind: "Coin",
    country: "Switzerland",
    motif: "Standing Helvetia and Swiss shield",
    note: "The small denomination accompanies Helvetia’s spear and the Swiss shield. The date 1971 is on the opposite face."
  },
  {
    id: "fifty-kopiyok",
    title: "50 Kopiyok",
    kind: "Coin",
    country: "Ukraine",
    motif: "Large denomination and berry border",
    note: "The 50 sits above the Cyrillic denomination inside a ring of leaves and berries. The year is not clear enough to state confidently."
  },
  {
    id: "marco-polo",
    title: "1,000 Lire · Marco Polo",
    kind: "Banknote",
    country: "Italy",
    motif: "Marco Polo portrait and engraved frame",
    note: "The portrait of Marco Polo is framed by the fine lines of an old Italian 1,000-lire note. The reverse in the collection shows the Doge’s Palace in Venice.",
    credit: "Detail · Banca d’Italia"
  },
  {
    id: "montessori",
    title: "1,000 Lire · Montessori",
    kind: "Banknote",
    country: "Italy",
    motif: "Maria Montessori portrait",
    note: "Maria Montessori looks out from a separate 1,000-lire design. This portrait is different from the Marco Polo issue in the collection.",
    credit: "Detail · Banca d’Italia"
  },
  {
    id: "bellini",
    title: "5,000 Lire · Bellini",
    kind: "Banknote",
    country: "Italy",
    motif: "Vincenzo Bellini and a theatre",
    note: "The composer’s portrait sits beside an architectural vignette. The other side of the note shows a scene from his opera Norma.",
    credit: "Detail · Banca d’Italia"
  },
  {
    id: "volta",
    title: "10,000 Lire · Volta",
    kind: "Banknote",
    country: "Italy",
    motif: "Alessandro Volta portrait",
    note: "The portrait of Alessandro Volta appears on this Italian note. The other face shows the Tempio Voltiano in Como; the exact series remains open.",
    credit: "Detail · Banca d’Italia"
  },
  {
    id: "hryvnia-1995",
    title: "1 Hryvnia · 1995",
    kind: "Banknote",
    country: "Ukraine",
    motif: "Volodymyr the Great and the royal crown",
    note: "This portrait belongs to the later 1995 printing. The earlier 1994 note is also shown in the gallery; the reverse of both designs shows the ruins of Chersonesus Tauricus.",
    credit: "Detail · National Bank of Ukraine"
  },
  {
    id: "maimonides",
    title: "1,000 Sheqalim · 1983",
    kind: "Banknote",
    country: "Israel",
    motif: "Maimonides and the manuscript",
    note: "Maimonides appears beside a passage from his Mishneh Torah. This is the old sheqalim series, not the 100-sheqalim note elsewhere in the gallery.",
    credit: "© Bank of Israel · Reduced, one-sided view",
    reduced: true
  }
];

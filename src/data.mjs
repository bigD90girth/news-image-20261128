// News content for Saturday 28 November 2026.
// Researched 29 Nov 2026 from multiple news sources; every item is an event
// of 28 Nov 2026 (or first reported that day, noted where it matters).
// Hero cross-checked against CNN, USA Today, AP and The Times.

export const PAPER = "THE EVENING GLOBE";
export const DATE_LINE = "SATURDAY 28 NOVEMBER 2026";
export const EDITION_LINE = "EVENING EDITION  |  ONE DAY'S WORLD NEWS  |  48 PAGES IN ONE PICTURE";

export const HERO = {
  kicker: "THE DAY'S LEADING STORY  —  CALIFORNIA",
  headline: "LOS ANGELES SHAKEN BY ITS BIGGEST QUAKE SINCE 2014",
  deck: "A magnitude 5.0 earthquake struck 3.7 miles off Manhattan Beach at 09:30 PT, the strongest to hit Los Angeles since 2014. Glass shattered at LAX, a Delta jet aborted its landing and 40 aftershocks followed.",
  facts: "M5.0  |  09:30 PT  |  3.7 MILES OFF MANHATTAN BEACH  |  40+ AFTERSHOCKS  |  NO SERIOUS INJURIES",
};

export const NUMBERS = [
  { big: "M5.0", label: "quake off LA, biggest since 2014" },
  { big: "$13.1bn", label: "US online Black Friday sales record" },
  { big: "162", label: "Russian drones launched at Ukraine" },
  { big: "45-0", label: "Ohio State shut out Michigan" },
  { big: "4-0", label: "Brentford stun United away" },
  { big: "34", label: "dead in Ecuador's El Nino floods" },
];

// 12 vignettes: scene key, short headline, one-line fact fragment.
export const VIGNETTES = [
  { scene: "flood", headline: "PIURA FLOODS", fact: "143mm IN 24 HRS" },
  { scene: "tanker", headline: "TANKER MINES", fact: "IRAN CLAIMS TWO HIT" },
  { scene: "ballot", headline: "TAIWAN VOTES", fact: "DPP DOUBLES SEATS" },
  { scene: "parliament", headline: "VICTORIA SWINGS", fact: "LABOR OUT, 12 YRS" },
  { scene: "drone", headline: "DRONES OVER KYIV", fact: "141 OF 162 DOWNED" },
  { scene: "balloon", headline: "MACY'S PARADE", fact: "100TH, TWO DAYS LATE" },
  { scene: "f1", headline: "RUSSELL ON POLE", fact: "QATAR GP, 1:21.695" },
  { scene: "tennis", headline: "SPAIN IN FINAL", fact: "DAVIS CUP, 2-0" },
  { scene: "football", headline: "BRENTFORD 4-0", fact: "UNITED 19TH, 1 IN 12" },
  { scene: "rocket", headline: "SPACEX SCRUBS", fact: "LAUNCH PUT TO SUNDAY" },
  { scene: "storm", headline: "ARGOS SOAKS CORFU", fact: "273mm OF RAIN" },
  { scene: "strike", headline: "MYANMAR STRIKE", fact: "WEDDING HIT, 21 DEAD" },
];

// 6 column stories: tag, headline, 1-2 line deck (decks kept under 52 chars).
export const STORIES = [
  {
    tag: "ISRAEL",
    headline: "NETANYAHU OFFERS RIVAL FIRST TURN AS PM",
    deck: "Netanyahu offers Eisenkot the first turn as PM.",
  },
  {
    tag: "AFGHANISTAN",
    headline: "SCHOOL BLAST KILLS 10 CHILDREN",
    deck: "Blast beside a Kunar school kills 10, wounds 110.",
  },
  {
    tag: "MARKETS",
    headline: "BLACK FRIDAY: $13.1BN ONLINE",
    deck: "Online sales hit $13.1bn, up 11.1%; S and P +1.6%.",
  },
  {
    tag: "CRYPTO",
    headline: "TRUMP-BACKED WLFI CRASHES 50%",
    deck: "WLFI falls to $0.016, down 95% from its peak.",
  },
  {
    tag: "SAUDI ARABIA",
    headline: "RIYADH INTERCEPTS HOUTHI MISSILE",
    deck: "Saudi downs a Houthi missile aimed at Riyadh.",
  },
  {
    tag: "COLLEGE FOOTBALL",
    headline: "OHIO STATE 45, MICHIGAN 0",
    deck: "Biggest margin since 1897; Michigan finishes 6-6.",
  },
];

// 18 briefs: bold lead + one short sentence (each fits 2 lines).
export const BRIEFS = [
  { lead: "GAZA", text: "Eight dead, two of them MSF clinic guards; the toll nears 74,790." },
  { lead: "FRANCE", text: "S and P keeps France at A+ but cuts the outlook to negative; Q3 GDP fell 0.2%." },
  { lead: "TARIFFS", text: "China protests a US plan for tariffs on 14 economies, up to 20% on Chinese goods." },
  { lead: "SPAIN", text: "PP ahead in final trackers; a coalition may bring in the far right." },
  { lead: "USC", text: "Beat UCLA 45-10 in the Rose Bowl; five turnovers end the Bruins' unbeaten run." },
  { lead: "GERMANY", text: "BSW splits at its Dresden congress as 30 members walk out over the AfD." },
  { lead: "INDIA", text: "DMK backs a plan to expand the Lok Sabha by half, to about 830 seats." },
  { lead: "PERU", text: "Air force helicopter crashes on a rescue mission, killing eight of nine aboard." },
  { lead: "CANARIES", text: "Eight dead found on a migrant boat carrying about 100 people off El Hierro." },
  { lead: "KENYA", text: "Cult leader Mackenzie guilty of 123 more Shakahola deaths; he already serves 200 years." },
  { lead: "FLORIDA", text: "St Johns River hits a record flood crest of 8.98ft at Sanford; 2,400 homes damaged." },
  { lead: "KUALA LUMPUR", text: "Flash floods hit Sentul and Setapak; a river breach floods 252 homes in North Sumatra." },
  { lead: "PENTAGON", text: "Denies an Air Force cloud hack after reports Cloud One was breached a month ago." },
  { lead: "MEXICO", text: "UN rapporteur Albanese arrives after Costa Rica bars her entry." },
  { lead: "SPACE", text: "Swift observatory burns up after 22 years; FCC clears a million-satellite plan." },
];

// World-map markers: [number, lon, lat, label]
export const MARKERS = [
  [1, -118, 34, "LOS ANGELES"],
  [2, 97, 19, "MOE BYE"],
  [3, 71, 35, "KUNAR"],
  [4, 121, 24, "TAIWAN"],
  [5, 145, -37, "VICTORIA"],
  [6, 57, 26, "HORMUZ"],
  [7, 31, 50, "KYIV"],
  [8, -80, -5, "PIURA"],
  [9, 34, 31, "GAZA"],
  [10, -4, 40, "MADRID"],
];

// News content for Saturday 28 November 2026.
// Deep research, 29-30 Nov 2026, across wires and national press; every
// item is an event of 28 Nov 2026 or first reported that day. Items that
// happened earlier are only used where the reporting itself was 28 Nov.
// Hero cross-checked against CNN, USA Today, AP and KTLA/USGS figures.

export const PAPER = "THE EVENING GLOBE";
export const DATE_LINE = "SATURDAY 28 NOVEMBER 2026";
export const EDITION_LINE = "EVENING EDITION  |  ONE DAY'S WORLD NEWS  |  43 STORIES IN ONE PICTURE";

export const HERO = {
  kicker: "THE DAY'S LEADING STORY  —  CALIFORNIA",
  headline: "LOS ANGELES SHAKEN BY ITS BIGGEST QUAKE SINCE 2014",
  deck: "A magnitude 5.0 quake struck off Manhattan Beach at 09:30 PT, the strongest near LA since 2014. Glass fell at LAX; 90 aftershocks followed.",
  facts: "M5.0  |  09:30 PT  |  3.7 MI OFF MANHATTAN BEACH  |  90+ AFTERSHOCKS  |  NO MAJOR DAMAGE",
};

export const NUMBERS = [
  { big: "M5.0", label: "quake off LA" },
  { big: "$13.1bn", label: "Black Friday sales" },
  { big: "162", label: "drones at Ukraine" },
  { big: "35", label: "hurt in Tirana" },
  { big: "173", label: "Yunlin margin" },
  { big: "10", label: "dead in Kunar" },
];

// 12 vignettes: scene key, short headline, one-line fact fragment.
export const VIGNETTES = [
  { scene: "drone", headline: "DRONES OVER KYIV", fact: "162 LAUNCHED, 10 KILLED" },
  { scene: "ballot", headline: "TAIWAN VOTES", fact: "KMT 11, DPP 10 SEATS" },
  { scene: "parliament", headline: "VICTORIA SWINGS", fact: "COALITION 49+ OF 88" },
  { scene: "balloon", headline: "MACY'S PARADE", fact: "100TH, TWO DAYS LATE" },
  { scene: "f1", headline: "RUSSELL ON POLE", fact: "QATAR GP, 1:21.695" },
  { scene: "tennis", headline: "SPAIN IN FINAL", fact: "DAVIS CUP, 2-0" },
  { scene: "football", headline: "PALMEIRAS WIN", fact: "LIBERTADORES, 1-0" },
  { scene: "protest", headline: "TIRANA ERUPTS", fact: "35 HURT, MINISTRY TORCHED" },
  { scene: "oilrig", headline: "FALKLANDS DRILLING ON", fact: "ITLOS 18-3, 1.7BN BARRELS" },
  { scene: "crypto", headline: "WLFI CRASHES", fact: "DOWN 50%, $0.016 LOW" },
  { scene: "skater", headline: "MALININ WINS NHK", fact: "305.31 AFTER RECORD SHORT" },
  { scene: "strike", headline: "KUNAR SCHOOL BLAST", fact: "10 DEAD, 110 INJURED" },
];

// 6 column stories: tag, headline, deck carrying NEW facts (not the headline
// restated). Decks fit two lines at scale 2 in 317 px (about 52 chars).
export const STORIES = [
  {
    tag: "BRITAIN",
    headline: "DWP CONFIRMS CYBERATTACK",
    deck: "Portals down over 48 hours; payments still paid.",
  },
  {
    tag: "HONDURAS",
    headline: "BUS PLUNGES INTO RAVINE",
    deck: "Nine dead, 28 hurt on the CA-5 to La Esperanza.",
  },
  {
    tag: "INDIA",
    headline: "LOK SABHA TO GROW BY HALF",
    deck: "DMK backs a plan to expand the house to 830 seats.",
  },
  {
    tag: "SPAIN",
    headline: "ELECTION EVE: PP AHEAD",
    deck: "PP ahead in final polls; 100,700 agents on duty.",
  },
  {
    tag: "RUGBY",
    headline: "ALL BLACKS BEAT ENGLAND",
    deck: "New Zealand 26, England 8; Mo'unga kicks 16 points.",
  },
  {
    tag: "TECH",
    headline: "OPENAI COUNTERSUES APPLE",
    deck: "Apple accused of stealing AI-device trade secrets.",
  },
];

// 24 briefs: bold lead + one short sentence (each fits 2 lines at scale 1).
export const BRIEFS = [
  { lead: "LEBANON", text: "French plan would delay a full UNIFIL pullout by six months." },
  { lead: "WEST BANK", text: "Settlers and troops attack near al-Mughayyir; four hurt." },
  { lead: "GAZA", text: "Death toll nears 74,790; UN warns 1.4m face food insecurity." },
  { lead: "MSF", text: "Two clinic guards killed in a Gaza strike; services halt Sunday." },
  { lead: "PALESTINE", text: "Eight nations urge elections in the first quarter of 2027." },
  { lead: "YEMEN", text: "Armed boarders leave a Gulf of Aden cargo ship; crew safe." },
  { lead: "IRAQ", text: "Baghdad shuts crossings with Iran and Syria under US pressure." },
  { lead: "UKRAINE", text: "Kyiv claims a first laser kill; Sweden's Saab wins a radar order." },
  { lead: "LIBYA", text: "Meloni and Zelenskyy clash over a Kyiv strike off Benghazi." },
  { lead: "POLAND", text: "Palantir signs a military AI deal, reported Saturday." },
  { lead: "TURKEY", text: "Minibus carrying 10 girls found stuck in mud; all in good health." },
  { lead: "JAPAN", text: "Two bodies found in Miyagi woods; man held over a missing girl." },
  { lead: "LONDON", text: "Girl, 16, killed in east London; man, 48, arrested at Stansted." },
  { lead: "CHINA", text: "Budget down jackets under 500 yuan sell fast in the cold snap." },
  { lead: "INDIA-US", text: "Trade deal nears its final stage; tariffs still stuck." },
  { lead: "KENYA", text: "Ruto opens a Sh230m market; bandit raids up 36% with 94 dead." },
  { lead: "PERU", text: "Crash toll confirmed: eight dead, one survivor." },
  { lead: "MEXICO", text: "UN rapporteur Albanese lands after Costa Rica bars her entry." },
  { lead: "NFL", text: "Steelers beat Broncos 27-5 in Friday's late game." },
  { lead: "CYBER", text: "Todoist and 1Password disclose breaches; vaults unaffected." },
  { lead: "KATE", text: "Previews of 'Heal': the princess on cancer and Three Peaks." },
  { lead: "HERA", text: "Hera images show DART left a stadium-wide crater on Dimorphos." },
  { lead: "HOLODOMOR", text: "Zelenskyy marks Holodomor Day; orders Kerch Bridge plans." },
  { lead: "GERMANY", text: "BSW congress rejects a sharper break from the AfD; 30 walk out." },
];

// World-map markers: [number, lon, lat, label, labelDx, labelDy]
// labelDx/labelDy stagger the crowded European cluster.
export const MARKERS = [
  [1, -118, 34, "LOS ANGELES", 13, -3],
  [2, 31, 50, "KYIV", 13, 8],
  [3, 121, 24, "TAIWAN", -48, -3],
  [4, 145, -37, "VICTORIA", -60, -3],
  [5, 20, 41, "TIRANA", 13, 8],
  [6, 71, 35, "KUNAR", 13, -3],
  [7, -4, 40, "MADRID", -49, -3],
  [8, -56, -35, "MONTEVIDEO", 13, -3],
  [9, 34, 31, "GAZA", 13, 8],
  [10, 0, 51, "LONDON", 13, -16],
];

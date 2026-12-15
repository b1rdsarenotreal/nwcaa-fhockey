// Starting league: the NWCAA's founding schools with field hockey, in the
// 2030 season after women's athletic departments formed their own
// association. Schools, colors and conferences are the commissioner's founding
// list (the NWCAA Dynasty hub's js/directory.js, Dec. 2026); realign in the
// offseason, or before the first match from each team page.
//
// Ratings: ATT (attack), MID (midfield) and DEF (defense and goalkeeping),
// 40-99, stored internally as off / pit / def. Schools that were in AAU Field
// Hockey keep its ratings (each program's 2025 season, on the scale where
// champion Northwestern is 92). The others come from their 2025 seasons
// (school sites and the 2025 NCAA tournament bracket): Big East champion
// Liberty (17-3, No. 6, lost to Syracuse in a shootout) 81, UConn (beat Wake
// Forest, lost 1-0 to Harvard in the quarterfinals) 80, Boston College (No. 8
// preseason, faded) 72, Louisville (8-10, ACC quarterfinals) 70, James
// Madison (12-8, beat No. 8 Michigan) 70, Old Dominion (8-10, Big East
// semifinals) 66, Delaware (MPSF champion, losing record) 62, Northeastern
// (9-9, CAA semifinals) 62, Wagner (NEC regular-season champion in 2024) 58,
// Long Island 55, Villanova (5-13) 55, Colgate (4-13) 50. Minnesota Duluth has
// no varsity field hockey in real life (the owner's call puts it in every
// sport): a new program at 42, with the job open and no field yet.

import { DEFAULT_LOGOS } from './logo-import.js?v=20261214234811';
import { foundingChanges, playsHere } from './founding.js?v=20261214234811';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261214234811';

export const START_YEAR = 2030;

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR]
// OVR is split into three ratings a few points apart (see seedTeams).
const T = [
  ["Stanford", "Pac-10", "STAN", "Cardinal", "#8C1515", "#FFFFFF", 70],
  ["California", "Pac-10", "CAL", "Golden Bears", "#003262", "#FDB515", 71],
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 68],
  ["Michigan", "Big Ten", "MICH", "Wolverines", "#00274C", "#FFCB05", 75],
  ["Iowa", "Big Ten", "IOWA", "Hawkeyes", "#000000", "#FFCD00", 80],
  ["Northwestern", "Big Ten", "NU", "Wildcats", "#4E2A84", "#FFFFFF", 92],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 67],
  ["Maryland", "ACC", "MD", "Terrapins", "#E03A3E", "#FFD520", 76],
  ["Louisville", "ACC", "LOU", "Cardinals", "#AD0000", "#000000", 70],
  ["North Carolina", "ACC", "UNC", "Tar Heels", "#7BAFD4", "#13294B", 91],
  ["Duke", "ACC", "DUKE", "Blue Devils", "#00539B", "#FFFFFF", 81],
  ["Virginia", "ACC", "UVA", "Cavaliers", "#232D4B", "#F84C1E", 86],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 72],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 80],
  ["Villanova", "Big East", "NOVA", "Wildcats", "#00205B", "#13B5EA", 55],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 88],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 87],
  ["Northeastern", "Northeast Conference", "NEU", "Huskies", "#C8102E", "#000000", 62],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 50],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 62],
  ["James Madison", "Conference-USA", "JMU", "Dukes", "#450084", "#CBB677", 70],
  ["Old Dominion", "Conference-USA", "ODU", "Monarchs", "#003057", "#7C878E", 66],
  ["Liberty", "Conference-USA", "LIB", "Flames", "#002D62", "#C41230", 81],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 42],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 55],
  ["Wagner", "Northeast Conference", "WAG", "Seahawks", "#00483A", "#B9BBBD", 58],
];

// Home fields: [field, city]. Every one can be edited on the team page.
export const SITES = {
  "Stanford": ["Varsity Field Hockey Stadium", "Stanford, Calif."],
  "California": ["Maxwell Family Field", "Berkeley, Calif."],
  "Ohio State": ["Buckeye Varsity Field", "Columbus, Ohio"],
  "Michigan": ["Phyllis Ocker Field", "Ann Arbor, Mich."],
  "Iowa": ["Dr. Christine H. B. Grant Field", "Iowa City, Iowa"],
  "Northwestern": ["Lakeside Field", "Evanston, Ill."],
  "Penn State": ["Penn State Field Hockey Complex", "University Park, Pa."],
  "Maryland": ["Maryland Field Hockey & Lacrosse Complex", "College Park, Md."],
  "Louisville": ["Trager Stadium", "Louisville, Ky."],
  "North Carolina": ["Karen Shelton Stadium", "Chapel Hill, N.C."],
  "Duke": ["Jack Katz Stadium", "Durham, N.C."],
  "Virginia": ["University Hall Turf Field", "Charlottesville, Va."],
  "Boston College": ["", "Chestnut Hill, Mass."],
  "UConn": ["Sherman Family Sports Complex", "Storrs, Conn."],
  "Villanova": ["", "Villanova, Pa."],
  "Princeton": ["Bedford Field", "Princeton, N.J."],
  "Harvard": ["Berylson Family Field Hockey Field", "Cambridge, Mass."],
  "Northeastern": ["Dedham Field", "Boston, Mass."],
  "Colgate": ["Tyler's Field", "Hamilton, N.Y."],
  "Delaware": ["Rullo Stadium", "Newark, Del."],
  "James Madison": ["JMU Field Hockey Complex", "Harrisonburg, Va."],
  "Old Dominion": ["L.R. Hill Sports Complex", "Norfolk, Va."],
  "Liberty": ["Liberty Field Hockey Field", "Lynchburg, Va."],
  "Minnesota Duluth": ["", "Duluth, Minn."],
  "Long Island": ["", "Long Island, New York"],
  "Wagner": ["Wagner Field Hockey Complex", "Staten Island, New York"],
};

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i" };

// Head coaches: each program's head coach for the 2025 season (AAU Field
// Hockey's list, and for the other schools their athletics sites, Dec. 2026).
// Not found, so the job starts open (hire on the Coaches page):
// Minnesota Duluth. By 2030 some will have moved on; rename
// anyone on the Coaches page.
export const COACHES = {
  "Stanford": "Roz Ellis",
  "California": "Tara Danielson",
  "Ohio State": "Jarred Martin",
  "Michigan": "Kristi Gannon Fisher",
  "Iowa": "Lisa Cellucci",
  "Northwestern": "Tracey Fuchs",
  "Penn State": "Hannah Prince",
  "Maryland": "Missy Meharg",
  "Louisville": "Justine Sowry",
  "North Carolina": "Erin Matson",
  "Duke": "Pam Bustin",
  "Virginia": "Ole Keusgen",
  "Boston College": "Kelly Doton",
  "UConn": "Paul Caddy",
  "Villanova": "Joanie Milhous",
  "Princeton": "Carla Tagliente",
  "Harvard": "Tjerk van Herwaarden",
  "Northeastern": "Pam Spuehler",
  "Colgate": "April Cornell-DeAngelis",
  "Delaware": "Tara Zollinger",
  "James Madison": "Christy Morgan",
  "Old Dominion": "Andrew Griffiths",
  "Liberty": "Nikki Parsley-Blocker",
  "Long Island": "Mike Pallister",
  "Wagner": "Aubrey Mytych",
};

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city }) {
  const known = SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home field from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR → ATT / MID / DEF: each team leans a little one way (a high-scoring
// attack, a possession team, a stingy back line and goalkeeper), keeping the
// same OVR.
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 5) - 2;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.3 * b) / 0.3);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// One league: every NWCAA sport is a women's sport. `side` stays 'women' so
// the code matches the AAU apps.
export const SIDES = {
  women: { label: "Women's", name: 'NWCAA Field Hockey' },
  men: { label: "Women's", name: 'NWCAA Field Hockey' },
};
export const sideOf = () => 'women';

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

// The starting teams: T, with the commissioner's founding-list changes from
// NWCAA Dynasty on top (js/founding.js): schools moved, restyled, added
// (at NEW_SCHOOL_RATING) or taken out (no conference, or not playing this
// sport).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr] of T) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach: COACHES[school] || '', color, altColor, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.city && !SITES[school]) t.city = x.city;
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}

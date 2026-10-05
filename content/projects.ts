// Portfolio. Images are Unsplash placeholders — replace with the client's own project photography.

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: Category;
  client: string;
  capacity: string;
  summary: string;
  body: string[];
  images: string[];
  disciplines: string[]; // expertise slugs
};

export const categories = ["Stadiums", "Arenas", "Convention & Civic", "Masterplans", "Sport & Leisure"] as const;
export type Category = (typeof categories)[number];

const img = (slug: string) => [1, 2, 3].map((n) => `/images/projects/${slug}-${n}.jpg`);

export const projects: Project[] = [
  {
    slug: "northshore-sports-park",
    title: "Northshore Sports Park",
    location: "Harbour City",
    year: "2025",
    category: "Stadiums",
    client: "Harbour City Development Authority",
    capacity: "50,000 seats",
    summary: "A retractable-roof stadium, indoor arena and 12 hectares of public parkland on a reclaimed waterfront.",
    body: [
      "Northshore was conceived as a neighbourhood, not a single venue. The stadium, a 10,000-seat indoor arena and community sports halls are knitted together by a continuous public park that stays open on non-event days.",
      "The stadium's retractable roof lets the bowl host football, rugby and concerts in any weather, while a sculpted, perforated façade filters sea breezes into the concourses and reduces the need for mechanical cooling.",
      "On event days the park becomes a festival ground, with wide promenades designed to move 50,000 people from the waterfront station to their seats in under 20 minutes.",
    ],
    images: img("northshore-sports-park"),
    disciplines: ["architecture", "landscape", "urban-planning", "event-overlay"],
  },
  {
    slug: "eastgate-stadium",
    title: "Eastgate Stadium",
    location: "Riverside",
    year: "2023",
    category: "Stadiums",
    client: "Eastgate Football Club",
    capacity: "62,000 seats",
    summary: "A home for one of the country's oldest football clubs, built around the loudest single-tier stand in the league.",
    body: [
      "The club asked for a stadium that would feel like home from the first match. Our answer was a 17,000-seat single-tier south stand, raked steeply so every supporter is close to the pitch and the noise is focused onto the field.",
      "A retractable natural-grass pitch slides away to reveal a synthetic surface below, allowing the venue to host concerts and other sports without damaging the playing field.",
      "Food halls, a microbrewery and a club museum keep the stadium busy seven days a week.",
    ],
    images: img("eastgate-stadium"),
    disciplines: ["architecture", "interior-design", "brand-wayfinding"],
  },
  {
    slug: "summit-convention-centre",
    title: "Summit Convention Centre",
    location: "Highlands",
    year: "2024",
    category: "Convention & Civic",
    client: "Highlands City Council",
    capacity: "100,000 m² of event space",
    summary: "A sweeping, mountain-inspired roof covers one of the largest flexible exhibition halls in the region.",
    body: [
      "The roof of Summit rises and falls like the ridgeline behind it, covering a column-free exhibition hall that can be divided into as many as eight independent venues.",
      "A glazed public galleria runs the length of the building, connecting the city centre to a new riverside park and giving delegates daylight and views between sessions.",
      "The building targets net-zero operational carbon through rooftop solar, ground-source heating and a mass-timber structure in the meeting room wing.",
    ],
    images: img("summit-convention-centre"),
    disciplines: ["architecture", "interior-design", "advisory"],
  },
  {
    slug: "lumen-dome",
    title: "The Lumen Dome",
    location: "Bay District",
    year: "2026",
    category: "Arenas",
    client: "Bay District Entertainment Group",
    capacity: "17,500 guests",
    summary: "An immersive venue wrapped in a programmable light skin — part concert hall, part landmark.",
    body: [
      "The Lumen Dome's exterior is covered in more than a million individually controlled LEDs, turning the building into a canvas visible across the city skyline.",
      "Inside, a wraparound high-resolution display and beam-forming audio system surround every seat, creating shows that couldn't exist anywhere else.",
      "The venue's compact bowl places the furthest seat less than 50 metres from the stage, keeping performances intimate despite the scale.",
    ],
    images: img("lumen-dome"),
    disciplines: ["architecture", "audiovisual", "digital-experience"],
  },
  {
    slug: "harbour-arena",
    title: "Harbour Arena",
    location: "Port Ellis",
    year: "2022",
    category: "Arenas",
    client: "Port Ellis Waterfront Trust",
    capacity: "18,000 guests",
    summary: "A waterfront arena designed for touring concerts, basketball and ice hockey in a single compact bowl.",
    body: [
      "Harbour Arena converts from a basketball court to an ice rink to a full-scale concert in under 12 hours, thanks to an automated seating system and a rigging grid that supports the heaviest touring productions.",
      "The building's public lobby faces the harbour, with a terrace that hosts free community events and outdoor screenings throughout the summer.",
    ],
    images: img("harbour-arena"),
    disciplines: ["architecture", "event-overlay", "audiovisual"],
  },
  {
    slug: "riverside-ballpark",
    title: "Riverside Ballpark",
    location: "Millbrook",
    year: "2021",
    category: "Stadiums",
    client: "Millbrook Baseball Club",
    capacity: "38,000 seats",
    summary: "A neighbourhood ballpark that opens onto the river and the city grid around it.",
    body: [
      "Riverside Ballpark is designed to feel part of the city rather than separate from it. Open corners frame views of the river and skyline, and a public riverwalk runs behind the outfield.",
      "Varied seating zones — from family lawns to standing-room bars — give fans many ways to experience a game.",
    ],
    images: img("riverside-ballpark"),
    disciplines: ["architecture", "landscape", "brand-wayfinding"],
  },
  {
    slug: "central-quarter",
    title: "Central Quarter",
    location: "Westbridge",
    year: "2027",
    category: "Masterplans",
    client: "Westbridge Urban Regeneration Company",
    capacity: "24 hectares",
    summary: "A mixed-use district of homes, offices and public squares built around a new civic plaza.",
    body: [
      "Central Quarter transforms a former rail yard into a walkable district with 3,000 homes, 150,000 m² of workspace and a sequence of public squares and gardens.",
      "At its heart is a civic plaza designed to host markets, festivals and live screenings, framed by ground-floor shops and restaurants.",
      "The masterplan is being delivered in phases, with the first squares and homes opening in 2027.",
    ],
    images: img("central-quarter"),
    disciplines: ["urban-planning", "landscape", "advisory"],
  },
  {
    slug: "lakeside-aquatics-centre",
    title: "Lakeside Aquatics Centre",
    location: "Lakeside",
    year: "2024",
    category: "Sport & Leisure",
    client: "Lakeside Regional Council",
    capacity: "2,500 spectators",
    summary: "A competition-standard aquatics centre that doubles as the community's favourite place to swim.",
    body: [
      "A 50-metre competition pool, diving well and learn-to-swim pool sit beneath a timber roof that floods the hall with soft, glare-free daylight.",
      "Temporary spectator seating allows the centre to host national championships, then be cleared for everyday community use.",
    ],
    images: img("lakeside-aquatics-centre"),
    disciplines: ["architecture", "interior-design"],
  },
  {
    slug: "greenfield-tennis-centre",
    title: "Greenfield Tennis Centre",
    location: "Greenfield",
    year: "2023",
    category: "Sport & Leisure",
    client: "Greenfield Tennis Association",
    capacity: "15,000-seat centre court",
    summary: "A tournament campus of 20 courts arranged around a shaded central garden.",
    body: [
      "The campus is organised like a village, with outside courts, practice facilities and food stalls arranged around a shaded central garden that gives fans relief between matches.",
      "Centre court's operable roof can close in eight minutes, keeping play going through rain and extreme heat.",
    ],
    images: img("greenfield-tennis-centre"),
    disciplines: ["architecture", "landscape", "event-overlay"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type Discipline = {
  slug: string;
  name: string;
  summary: string;
  body: string[];
  services: string[];
  image: string;
};

const image = (slug: string) => `/images/expertise/${slug}.jpg`;

export const disciplines: Discipline[] = [
  {
    slug: "architecture",
    name: "Architecture",
    summary: "Venues and buildings designed around the experience of the people inside them.",
    body: [
      "Our architects design stadiums, arenas, convention centres and civic buildings across every stage, from feasibility to opening day.",
      "We start with how people will arrive, gather and celebrate, and build outward from there.",
    ],
    services: ["Feasibility studies", "Concept & schematic design", "Design development", "Construction documentation", "Site supervision"],
    image: image("architecture"),
  },
  {
    slug: "interior-design",
    name: "Interior Design",
    summary: "Hospitality, premium and public interiors that make every visit memorable.",
    body: [
      "From premium suites and members' clubs to concourses and locker rooms, our interior designers create spaces that reflect each client's identity.",
    ],
    services: ["Premium & hospitality", "Food & beverage", "Workplace", "Locker rooms & team facilities", "FF&E"],
    image: image("interior-design"),
  },
  {
    slug: "urban-planning",
    name: "Urban Planning",
    summary: "Masterplans that turn venues into catalysts for thriving neighbourhoods.",
    body: [
      "We plan districts where venues, homes, workplaces and public space support each other — so the area is busy every day, not just on event days.",
    ],
    services: ["Masterplanning", "Transport & crowd movement", "Planning applications", "Regeneration strategy"],
    image: image("urban-planning"),
  },
  {
    slug: "landscape",
    name: "Landscape",
    summary: "Parks, plazas and promenades that welcome crowds and communities alike.",
    body: [
      "Our landscape architects design public spaces that can handle 50,000 fans on match day and still feel like a neighbourhood park the morning after.",
    ],
    services: ["Public realm", "Parks & plazas", "Planting & ecology", "Shade & microclimate"],
    image: image("landscape"),
  },
  {
    slug: "brand-wayfinding",
    name: "Brand & Wayfinding",
    summary: "Identity, signage and storytelling that help people find their way and feel at home.",
    body: [
      "We create venue identities and wayfinding systems that guide visitors intuitively and celebrate the history of the clubs and communities they serve.",
    ],
    services: ["Venue identity", "Signage & wayfinding", "Environmental graphics", "Heritage & storytelling"],
    image: image("brand-wayfinding"),
  },
  {
    slug: "event-overlay",
    name: "Event Overlay",
    summary: "Temporary infrastructure that transforms cities for major events.",
    body: [
      "We plan and design the temporary seating, structures and operations that let cities host championships, festivals and global events.",
    ],
    services: ["Temporary venues", "Operational planning", "Spectator services", "Broadcast & media facilities"],
    image: image("event-overlay"),
  },
  {
    slug: "audiovisual",
    name: "Audiovisual",
    summary: "Sound, screens and lighting designed as part of the architecture.",
    body: [
      "Our AV specialists design display, audio and lighting systems alongside the building itself, so the technology feels integrated rather than added on.",
    ],
    services: ["Acoustic design", "Display systems", "Show & sports lighting", "Broadcast infrastructure"],
    image: image("audiovisual"),
  },
  {
    slug: "digital-experience",
    name: "Digital Experience",
    summary: "Connected venues that extend the experience before, during and after the event.",
    body: [
      "We design digital products and installations — from immersive exhibits to venue apps — that make visiting smoother and more memorable.",
    ],
    services: ["Immersive installations", "Venue apps", "Data & analytics strategy", "Digital twins"],
    image: image("digital-experience"),
  },
  {
    slug: "advisory",
    name: "Advisory",
    summary: "Strategic advice for owners, cities and investors from the earliest stages.",
    body: [
      "Our advisory team helps clients define the right project before design begins — testing sites, business cases and operating models.",
    ],
    services: ["Site selection", "Business case support", "Bid & host city advice", "Operational reviews"],
    image: image("advisory"),
  },
];

export const getDiscipline = (slug: string) => disciplines.find((d) => d.slug === slug);

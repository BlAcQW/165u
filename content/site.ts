// Site-wide copy. Edit this file (plus projects.ts, insights.ts, expertise.ts) to adapt the site for the client.

export const brand = {
  name: "165Us",
  descriptor: "Holdings",
  legalName: "165Us Holdings",
  tagline: "165Us Holdings designs venues, districts and experiences that bring people together.",
  email: "hello@165usholdings.example",
  careersEmail: "careers@165usholdings.example",
  phone: "+44 20 0000 0000",
};

export const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Insights", href: "/insights" },
  { label: "Impact", href: "/impact" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export const home = {
  hero: {
    eyebrow: "Architecture · Venues · Experience",
    title: ["We shape places", "where crowds become", "communities."],
    video: "/video/hero.mp4",
    poster: "/images/home/hero-poster.jpg",
    film: { label: "Watch the film", duration: "13 sec", src: "/video/film.mp4" },
  },
  intro: {
    label: "Who we are",
    statement:
      "For over two decades, 165Us Holdings has designed stadiums, arenas, civic spaces and cultural districts across five continents — places built around the energy of people sharing a moment together.",
  },
  featured: ["northshore-sports-park", "eastgate-stadium", "summit-convention-centre"],
  spotlight: {
    project: "lumen-dome",
    video: "/video/spotlight.mp4",
    text: "An immersive venue wrapped in a programmable light skin — part concert hall, part landmark, visible across the city skyline.",
  },
  features: [
    {
      eyebrow: "Impact",
      title: "Designing for a lower-carbon future",
      text: "From material choices to operational energy, every project is measured against clear climate targets.",
      image: "/images/home/sustainability.jpg",
      link: { label: "Our approach", href: "/impact" },
    },
    {
      eyebrow: "Careers",
      title: "Do the best work of your career",
      text: "Join a studio of architects, designers and technologists working on projects millions of people will experience.",
      image: "/images/home/careers.jpg",
      link: { label: "Open roles", href: "/careers" },
    },
  ],
};

export const about = {
  hero: {
    eyebrow: "Our story",
    title: "Designing for the moments people share",
    text: "165Us Holdings began with a simple idea: that the places where people gather deserve the same care as any museum or concert hall.",
    video: "/video/studio.mp4",
    image: "/images/pages/about.jpg",
  },
  story: [
    "We started in 2004 as a team of six in a converted warehouse, designing a 12,000-seat stadium for a local football club. That project taught us that great venues are built from the fan's point of view — how it feels to arrive, to find your seat, to hear the crowd rise around you.",
    "Today we are more than 600 architects, designers, planners and technologists working from four studios. We have designed venues for every major sport, convention centres, arenas and entire city districts — but our focus hasn't changed.",
    "We design the places where people love to be together, and we design them to stay loved for generations.",
  ],
  stats: [
    { value: "20+", label: "Years in practice" },
    { value: "600", label: "People" },
    { value: "250+", label: "Venues completed" },
    { value: "4", label: "Studios worldwide" },
  ],
  timeline: [
    { year: "2004", text: "Studio founded with a commission for a 12,000-seat community stadium." },
    { year: "2009", text: "First international project and the opening of our second studio." },
    { year: "2014", text: "Launch of our event overlay practice for major championships." },
    { year: "2019", text: "Pledge to design every new project to net-zero operational carbon." },
    { year: "2023", text: "Digital Experience team formed to design connected venues." },
    { year: "2026", text: "Studio grows to 600 people across four continents." },
  ],
  values: [
    { title: "People first", text: "We design from the visitor's point of view — every journey, every seat, every moment." },
    { title: "Built to last", text: "Our buildings are designed to adapt over decades, not to be replaced." },
    { title: "Open by default", text: "Venues should give back to their neighbourhoods every day of the year." },
  ],
  studioImages: ["/images/about/studio-1.jpg", "/images/about/studio-2.jpg"],
  // Each string in `bio` is one paragraph.
  leader: {
    name: "Steven L Clark",
    role: "CEO, Executive Leadership",
    image: "/images/clark.jpeg",
    bio: [
      "Steven L. Clark is the Chief Executive Officer of 165Us Holdings, where he leads the company's strategic vision, business development, and commitment to shaping exceptional environments that bring people, communities, and cultures together.",
      "Under his leadership, 165Us Holdings focuses on the planning, design, development, and transformation of stadiums, arenas, civic spaces, and cultural districts. His approach is grounded in the belief that the most successful places are those that go beyond their physical structures to create meaningful experiences, foster human connection, strengthen community identity, and leave a lasting impact.",
      "At the heart of his vision is a simple but enduring principle: to design and develop places where people genuinely love to gather, connect, celebrate, and create lasting memories. These are spaces designed not only to serve the needs of today but also to remain relevant, meaningful, and cherished by future generations.",
      "Through a long-term perspective that brings together thoughtful design, strategic leadership, innovation, and a deep understanding of how people interact with their surroundings, Steven is committed to advancing places that stand the test of time.",
      "His vision for 165Us Holdings extends beyond creating buildings and destinations. It is about shaping enduring community assets, elevating the public experience, and establishing places that become an integral part of the social, cultural, and civic fabric of the communities they serve.",
    ],
  },
};

export const offices = [
  { city: "London", address: "10 Example Street, London EC1A 1AA", phone: "+44 20 0000 0000", image: "/images/offices/london.jpg" },
  { city: "New York", address: "200 Sample Avenue, New York, NY 10001", phone: "+1 212 000 0000", image: "/images/offices/new-york.jpg" },
  { city: "Singapore", address: "1 Placeholder Road, Singapore 018989", phone: "+65 6000 0000", image: "/images/offices/singapore.jpg" },
  { city: "Sydney", address: "50 Demo Street, Sydney NSW 2000", phone: "+61 2 0000 0000", image: "/images/offices/sydney.jpg" },
];

export const impact = {
  hero: {
    eyebrow: "Impact",
    title: "Designing for a lower-carbon future",
    text: "Venues are some of the largest buildings in any city. We have a responsibility to make them some of the most sustainable.",
    video: "/video/impact.mp4",
    image: "/images/pages/impact.jpg",
  },
  stats: [
    { value: "100%", label: "of new projects designed to net-zero operational carbon" },
    { value: "40%", label: "average reduction in embodied carbon since 2019" },
    { value: "1.2M m²", label: "of public space created in the last decade" },
  ],
  sections: [
    {
      id: "sustainability",
      eyebrow: "Sustainability",
      title: "Every project measured against clear climate targets",
      text: "We set carbon, water and biodiversity targets at the start of every project and track them through design and construction. Mass timber, recycled steel and low-carbon concrete are now standard parts of our toolkit.",
      image: "/images/impact/materials.jpg",
    },
    {
      id: "community",
      eyebrow: "Community",
      title: "Venues that give back every day",
      text: "We design public parks, community pitches and health facilities into our venues, and we work with local groups from the first day of design. Our studios also support design education programmes in each of our cities.",
      image: "/images/impact/community.jpg",
    },
  ],
  reports: [
    { year: "2025", title: "Annual Impact Report" },
    { year: "2024", title: "Carbon Reduction Roadmap" },
    { year: "2023", title: "Community Benefits Review" },
  ],
};

export const careers = {
  hero: {
    eyebrow: "Careers",
    title: "Do the best work of your career",
    text: "Join a studio of architects, designers and technologists working on projects millions of people will experience.",
    image: "/images/pages/careers.jpg",
  },
  perks: [
    { title: "Meaningful work", text: "Design landmark venues used by millions of people every year." },
    { title: "Grow with us", text: "Mentoring, a learning budget and clear routes to leadership." },
    { title: "Flexible working", text: "Hybrid working and flexible hours in every studio." },
    { title: "Global mobility", text: "Opportunities to work across our four studios." },
  ],
  roles: [
    { title: "Senior Architect — Sports & Entertainment", location: "London", type: "Full-time", text: "Lead design teams on major stadium and arena projects from concept through to delivery." },
    { title: "Urban Designer", location: "Singapore", type: "Full-time", text: "Develop masterplans for mixed-use districts across Asia-Pacific." },
    { title: "Interior Designer — Hospitality", location: "New York", type: "Full-time", text: "Design premium suites, clubs and food & beverage spaces for North American venues." },
    { title: "AV Systems Designer", location: "Sydney", type: "Full-time", text: "Design integrated display, audio and lighting systems for arenas and stadiums." },
    { title: "Architecture Intern", location: "Any studio", type: "6 months", text: "Join a project team and gain hands-on experience across all stages of design." },
  ],
};

export const contact = {
  hero: {
    eyebrow: "Contact",
    title: "Let's talk about your project",
    text: "Tell us a little about what you're planning and the right person from our team will be in touch.",
    image: "/images/pages/contact.jpg",
  },
};

export const legal: Record<string, { title: string; updated: string; body: { heading: string; text: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    updated: "2026-01-01",
    body: [
      { heading: "Who we are", text: "This website is operated by 165Us Holdings. This page is a placeholder — replace it with the client's privacy policy before launch." },
      { heading: "What we collect", text: "If you contact us through this website, we collect the details you provide, such as your name, email address and message." },
      { heading: "How we use it", text: "We use your details only to respond to your enquiry. We do not sell your personal data." },
      { heading: "Your rights", text: `You can ask us to access, correct or delete your data at any time by emailing ${brand.email}.` },
    ],
  },
  terms: {
    title: "Terms of Use",
    updated: "2026-01-01",
    body: [
      { heading: "Using this website", text: "This page is a placeholder — replace it with the client's terms of use before launch." },
      { heading: "Content", text: "All text, images and video on this site are owned by or licensed to 165Us Holdings and may not be reused without permission." },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "2026-01-01",
    body: [
      { heading: "Cookies we use", text: "This website does not currently set any tracking or advertising cookies. This page is a placeholder — update it if analytics are added." },
    ],
  },
};

export const footer = {
  columns: [
    { title: "Work", links: [{ label: "Projects", href: "/projects" }, { label: "Expertise", href: "/expertise" }, { label: "Insights", href: "/insights" }] },
    { title: "Studio", links: [{ label: "About", href: "/about" }, { label: "Leadership", href: "/about#leadership" }, { label: "Studios", href: "/about#studios" }, { label: "Careers", href: "/careers" }] },
    { title: "Impact", links: [{ label: "Sustainability", href: "/impact#sustainability" }, { label: "Community", href: "/impact#community" }, { label: "Reports", href: "/impact#reports" }] },
    { title: "Follow", links: [{ label: "WhatsApp", href: "https://wa.me/14172885305" }, { label: "Telegram", href: "https://t.me/+14172885305" }] },
  ],
  legal: [
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
    { label: "Cookies", href: "/legal/cookies" },
  ],
};

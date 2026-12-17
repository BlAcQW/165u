// Site-wide copy. Edit this file (plus projects.ts, insights.ts, expertise.ts) to adapt the site for the client.

export const brand = {
  name: "165Us",
  descriptor: "Holdings",
  legalName: "165Us Holdings",
  tagline: "165Us Holdings designs venues, districts and experiences that bring people together.",
  email: "office@165UsHoldings.com",
  careersEmail: "office@165UsHoldings.com",
  phone: "+1 (417) 288-5305",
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
    "We began our journey in 2004 with a team of just six people, working from a converted warehouse with an ambitious vision and a shared belief in the power of great design. Our first major project was the design of a 12,000-seat stadium for a local football club. It was a defining opportunity that would shape not only our approach to design but also the philosophy that continues to guide our work today.",
    "From the very beginning, we understood that exceptional venues are about far more than architecture, engineering, or the scale of a structure. They are about people. They are about understanding the experience of every individual who walks through the doors — from the anticipation of arriving and the excitement of entering, to finding their seat, sharing the atmosphere, and feeling the collective energy of thousands of people coming together. We learned that the true measure of a successful venue is not simply how it looks, but how it makes people feel.",
    "That original project established a principle that remains central to everything we do: great places are designed from the human experience outward. Every detail matters. Every connection matters. And every space should have a purpose that extends beyond its physical boundaries.",
    "Today, what began as a small team of six has grown into an international multidisciplinary practice of more than 600 architects, designers, planners, and technologists, working collaboratively across four studios. Our growth reflects decades of experience, evolving expertise, creative ambition, and an ongoing commitment to delivering places that make a meaningful difference to the communities they serve.",
    "Our portfolio has expanded across an extraordinary range of projects and environments. We have designed venues for every major sporting discipline, world-class stadiums, multipurpose arenas, convention and exhibition centres, entertainment destinations, civic environments, and entire urban and cultural districts. Each project brings its own opportunities and challenges, requiring a considered understanding of its context, its community, its commercial objectives, and the people who will ultimately experience it.",
    "As our capabilities and global reach have grown, our original philosophy has remained unchanged. We continue to believe that the most successful places are those that create a genuine sense of belonging. They are places that bring generations together, encourage shared experiences, celebrate collective identity, and become an enduring part of the lives of the people who use them.",
    "We approach every project with a long-term perspective, looking beyond the immediate requirements of design and construction to consider how a place will evolve, adapt, and continue to serve its community over time. We believe in creating environments that are distinctive yet welcoming, ambitious yet purposeful, and innovative while remaining connected to the people and places around them.",
    "Our work is driven by the understanding that buildings may define a skyline, but experiences define a place. A stadium becomes more than a sporting venue when it holds generations of memories. An arena becomes more than an entertainment destination when it brings people together through moments they will never forget. A civic space becomes more than a public environment when it gives a community somewhere to connect, celebrate, and feel represented.",
    "This is the thinking that continues to inspire our work and shape our future.",
    "We design the places where people love to be together — places that create lasting experiences, strengthen communities, inspire connection, and remain loved for generations.",
    "Because ultimately, our ambition is not simply to design buildings or create destinations. It is to shape places that matter, places that bring people together, and places that stand the test of time.",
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
  { city: "London", address: "London EC1A 1AA", image: "/images/offices/london.jpg" },
  { city: "New York", address: "New York, New York 10001", image: "/images/offices/new-york.jpg" },
  { city: "Singapore", address: "Singapore 178882", image: "/images/offices/singapore.jpg" },
  { city: "Sydney", address: "Sydney NSW 2000", image: "/images/offices/sydney.jpg" },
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

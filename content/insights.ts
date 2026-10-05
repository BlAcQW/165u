export type Insight = {
  slug: string;
  type: "News" | "Perspective";
  date: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  body: string[];
  project?: string; // related project slug
};

export const insights: Insight[] = [
  {
    slug: "waterfront-arena-district",
    type: "News",
    date: "2026-09-18",
    title: "165Us Holdings selected to design a new waterfront arena district",
    excerpt: "Our team will lead the masterplan and architecture for a 20-hectare entertainment district on the eastern harbour.",
    author: "165Us Newsroom",
    image: "/images/insights/waterfront-arena-district.jpg",
    body: [
      "165Us Holdings has been selected to lead the design of a new entertainment district on the eastern harbour, following an international competition.",
      "The project will include a 16,000-seat arena, a live music venue, hotels and a continuous public waterfront promenade linking the district to the city centre.",
      "Our proposal puts the public realm first: the arena sits within a sequence of squares and gardens that will be active every day of the year, not just on event nights.",
      "Design work begins this autumn, with construction expected to start in 2028.",
    ],
    project: "northshore-sports-park",
  },
  {
    slug: "venues-open-365-days",
    type: "Perspective",
    date: "2026-09-04",
    title: "Why the next great venues will be open 365 days a year",
    excerpt: "A stadium that sits empty for 300 days a year is a missed opportunity. Here's how we design venues that work every day.",
    author: "Studio Principal",
    image: "/images/insights/venues-open-365-days.jpg",
    body: [
      "Most large venues host fewer than 60 events a year. For the remaining days they are fenced-off, silent, and disconnected from the neighbourhoods around them.",
      "We believe that is a missed opportunity — for owners, who need new revenue, and for cities, which need public space.",
      "The answer starts with the ground floor. When concourses open onto public squares, when restaurants and gyms face the street, and when the pitch can host community events, a venue becomes part of daily life.",
      "Every project we design now starts with a simple question: what happens here on a Tuesday afternoon?",
    ],
  },
  {
    slug: "community-stadium-construction",
    type: "News",
    date: "2026-08-21",
    title: "Construction begins on a 40,000-seat community stadium",
    excerpt: "Ground has broken on a new stadium designed around local clubs, schools and year-round public use.",
    author: "165Us Newsroom",
    image: "/images/insights/community-stadium-construction.jpg",
    body: [
      "Construction has started on a new 40,000-seat stadium that will be home to the city's professional club, as well as local schools and amateur leagues.",
      "The design includes community pitches, a public running track around the stadium roof and a health clinic within the main stand.",
      "The stadium is expected to open for the 2029 season.",
    ],
    project: "eastgate-stadium",
  },
  {
    slug: "designing-for-heat",
    type: "Perspective",
    date: "2026-08-02",
    title: "Designing for heat: lessons from outdoor events in warming cities",
    excerpt: "Rising temperatures are changing how — and when — people gather outdoors. Design has to respond.",
    author: "Sustainability Lead",
    image: "/images/insights/designing-for-heat.jpg",
    body: [
      "Extreme heat is now the single biggest climate risk for outdoor events. Matches are rescheduled, festivals cancelled and fans put at risk.",
      "Shade is the simplest and most effective tool we have. Canopies, trees and orientation can lower felt temperatures by more than ten degrees.",
      "Beyond shade, we're designing for air movement, cool materials, free water access and spaces where people can recover — treating comfort as a safety issue, not a luxury.",
    ],
    project: "greenfield-tennis-centre",
  },
  {
    slug: "convention-centre-design-award",
    type: "News",
    date: "2026-07-15",
    title: "Summit Convention Centre wins regional design award",
    excerpt: "The jury praised the building's public galleria and its low-carbon timber structure.",
    author: "165Us Newsroom",
    image: "/images/insights/convention-centre-design-award.jpg",
    body: [
      "Summit Convention Centre has been named Civic Building of the Year at the regional architecture awards.",
      "The jury highlighted the building's glazed public galleria, which has quickly become a popular shortcut and meeting place for residents, and its mass-timber meeting room wing.",
    ],
    project: "summit-convention-centre",
  },
  {
    slug: "future-of-fan-experience",
    type: "Perspective",
    date: "2026-06-28",
    title: "The future of fan experience is physical and digital",
    excerpt: "Fans now expect venues to be as connected as their phones. The best experiences blend both.",
    author: "Digital Experience Director",
    image: "/images/insights/future-of-fan-experience.jpg",
    body: [
      "Fans arrive with a phone in their hand and expect the venue to keep up — from ticketing and wayfinding to replays and ordering food from their seats.",
      "But the most memorable moments are still physical: the roar of the crowd, the light show, the feeling of being there.",
      "We design digital layers that amplify those moments rather than compete with them — building screens, lighting and audio into the architecture from day one.",
    ],
    project: "lumen-dome",
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

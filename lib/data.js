export { site, navLinks } from './site';

// Unsplash photo IDs live here so every image on the site can be swapped in one place.
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  heroA: u('1519167758481-83f550bb49b3', 900),
  heroB: u('1511795409834-ef04bbd61622', 900),
  heroC: u('1492684223066-81342ee5ff30', 900),
  about: u('1519225421980-715cb0215aed', 1200),
  aboutB: u('1527529482837-4698179dc6ce', 1000),
  planning: u('1469371670807-013ccf25f16a', 1200),
  corporate: u('1505236858219-8359eb29e329', 1200),
  party: u('1530103862676-de8c9debad1d', 1200),
  wedding: u('1519741497674-611481863552', 1200),
  celebration: u('1464366400600-7168b8af9bc3', 1200),
  management: u('1511578314322-379afb476865', 1200),
  cta: u('1528605248644-14dd04022da1', 1800),
  pageHero: {
    about: u('1511795409834-ef04bbd61622', 900),
    services: u('1519167758481-83f550bb49b3', 900),
    gallery: u('1492684223066-81342ee5ff30', 900),
    contact: u('1469371670807-013ccf25f16a', 900),
  },
};

export const services = [
  {
    slug: 'event-planning',
    title: 'Event planning',
    iconName: 'calendar',
    image: "/services/1.webp",
    summary: 'A single planner shaping your concept, budget, venue, vendors and timeline into one calm plan.',
    features: ['Concept and theme design', 'Budget and timeline planning', 'Venue sourcing and site visits', 'Vendor selection and contracts'],
  },
  {
    slug: 'corporate-events',
    title: 'Corporate events',
    iconName: 'briefcase',
    image: "/services/2.webp",
    summary: 'Conferences, product launches, galas and team retreats that run on time and reflect your brand.',
    features: ['Conferences and seminars', 'Product launches and openings', 'Awards dinners and galas', 'Team-building and client appreciation'],
  },
  {
    slug: 'private-parties',
    title: 'Private parties',
    iconName: 'gift',
    image: "/services/3.webp",
    summary: 'Milestone birthdays, anniversaries, engagement parties and dinners with a personal touch.',
    features: ['Birthdays and milestone parties', 'Anniversaries and engagements', 'Baby and bridal showers', 'Intimate dinners and cocktail evenings'],
  },
  {
    slug: 'weddings',
    title: 'Weddings',
    iconName: 'heart',
    image: "/services/4.webp",
    summary: 'Full planning or day-of coordination so you can be present for every moment of your wedding.',
    features: ['Full planning and design', 'Partial planning and day-of coordination', 'Ceremony and reception layouts', 'Rehearsal dinners and welcome events'],
  },
  {
    slug: 'celebrations',
    title: 'Celebrations',
    iconName: 'star',
    image: "/services/5.webp",
    summary: 'Graduations, holiday gatherings, cultural festivities and community occasions worth marking well.',
    features: ['Graduations and reunions', 'Holiday and seasonal gatherings', 'Cultural and religious celebrations', 'Fundraisers and community events'],
  },
  {
    slug: 'event-management',
    title: 'Event management',
    iconName: 'settings',
    image: "/services/6.webp",
    summary: 'On-site leadership: schedules, suppliers, guests and surprises handled while you enjoy the event.',
    features: ['On-site team and run-of-show', 'Vendor and supplier coordination', 'Guest list, RSVP and check-in', 'Setup, teardown and post-event wrap-up'],
  },
];

export const reasons = [
  { title: 'One point of contact', text: 'You work directly with a dedicated planner who knows your event inside out, so nothing gets lost between vendors.' },
  { title: 'Tailored, never templated', text: 'Every plan starts from your guests, your story and your budget, not from a package we already sold someone else.' },
  { title: 'Vendors we trust', text: 'Caterers, florists, venues and musicians we have worked with and would hire for our own events.' },
  { title: 'Clear budgets', text: 'Itemised estimates and honest advice about where money matters and where it does not.' },
  { title: 'Calm on the day', text: 'Detailed run-of-show and a backup for what can go wrong, so surprises stay the good kind.' },
  { title: 'Chicago knowledge', text: 'Local insight on venues, permits, seasons and logistics across the city and surrounding suburbs.' },
];

export const process = [
  { title: 'Conversation', text: 'We learn what you are celebrating, who is coming and how you want it to feel.' },
  { title: 'Proposal', text: 'You receive a concept, budget and timeline to react to and refine with us.' },
  { title: 'Planning', text: 'We book, coordinate and confirm every detail, keeping you updated at each milestone.' },
  { title: 'The event', text: 'Our team manages the day on site so you can host, celebrate and enjoy it.' },
];

export const galleryItems = [
  { id: 1, cat: 'Weddings', caption: 'Elegant wedding celebration', src: '/gallery/1.webp', tall: true },
  { id: 2, cat: 'Corporate', caption: 'Refined corporate event', src: '/gallery/2.webp' },
  { id: 3, cat: 'Parties', caption: 'Memorable private party', src: '/gallery/3.webp' },
  { id: 4, cat: 'Celebrations', caption: 'An evening to remember', src: '/gallery/4.webp', tall: true },
];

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
    image: img.planning,
    summary: 'A single planner shaping your concept, budget, venue, vendors and timeline into one calm plan.',
    features: ['Concept and theme design', 'Budget and timeline planning', 'Venue sourcing and site visits', 'Vendor selection and contracts'],
  },
  {
    slug: 'corporate-events',
    title: 'Corporate events',
    iconName: 'briefcase',
    image: img.corporate,
    summary: 'Conferences, product launches, galas and team retreats that run on time and reflect your brand.',
    features: ['Conferences and seminars', 'Product launches and openings', 'Awards dinners and galas', 'Team-building and client appreciation'],
  },
  {
    slug: 'private-parties',
    title: 'Private parties',
    iconName: 'gift',
    image: img.party,
    summary: 'Milestone birthdays, anniversaries, engagement parties and dinners with a personal touch.',
    features: ['Birthdays and milestone parties', 'Anniversaries and engagements', 'Baby and bridal showers', 'Intimate dinners and cocktail evenings'],
  },
  {
    slug: 'weddings',
    title: 'Weddings',
    iconName: 'heart',
    image: img.wedding,
    summary: 'Full planning or day-of coordination so you can be present for every moment of your wedding.',
    features: ['Full planning and design', 'Partial planning and day-of coordination', 'Ceremony and reception layouts', 'Rehearsal dinners and welcome events'],
  },
  {
    slug: 'celebrations',
    title: 'Celebrations',
    iconName: 'star',
    image: img.celebration,
    summary: 'Graduations, holiday gatherings, cultural festivities and community occasions worth marking well.',
    features: ['Graduations and reunions', 'Holiday and seasonal gatherings', 'Cultural and religious celebrations', 'Fundraisers and community events'],
  },
  {
    slug: 'event-management',
    title: 'Event management',
    iconName: 'settings',
    image: img.management,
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
  { id: 1, cat: 'Weddings', caption: 'Ceremony beneath a floral arch', src: u('1519225421980-715cb0215aed', 1000), tall: true },
  { id: 2, cat: 'Corporate', caption: 'Keynote conference setup', src: u('1505236858219-8359eb29e329', 1000) },
  { id: 3, cat: 'Parties', caption: 'Confetti and dancing', src: u('1492684223066-81342ee5ff30', 1000) },
  { id: 4, cat: 'Weddings', caption: 'Couple portrait at golden hour', src: u('1519741497674-611481863552', 1000), tall: true },
  { id: 5, cat: 'Celebrations', caption: 'Long-table celebration dinner', src: u('1469371670807-013ccf25f16a', 1000) },
  { id: 6, cat: 'Corporate', caption: 'Audience at a company summit', src: u('1540575467063-178a50c2df87', 1000) },
  { id: 7, cat: 'Weddings', caption: 'Reception styled in soft light', src: u('1519167758481-83f550bb49b3', 1000) },
  { id: 8, cat: 'Parties', caption: 'Balloons and party styling', src: u('1530103862676-de8c9debad1d', 1000), tall: true },
  { id: 9, cat: 'Celebrations', caption: 'A toast with friends and family', src: u('1528605248644-14dd04022da1', 1000) },
  { id: 10, cat: 'Corporate', caption: 'Stage lighting for a launch', src: u('1511578314322-379afb476865', 1000) },
  { id: 11, cat: 'Parties', caption: 'Live music night', src: u('1514525253161-7a46d19cd819', 1000) },
  { id: 12, cat: 'Celebrations', caption: 'Festive evening gathering', src: u('1464366400600-7168b8af9bc3', 1000), tall: true },
  { id: 13, cat: 'Weddings', caption: 'Elegant chair and table layout', src: u('1511795409834-ef04bbd61622', 1000) },
  { id: 14, cat: 'Celebrations', caption: 'Dinner party for a special evening', src: u('1527529482837-4698179dc6ce', 1000) },
];

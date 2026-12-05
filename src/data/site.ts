/**
 * EVERYTHING EDITABLE LIVES HERE.
 * Links, contact info, giving setup, photos and events.
 * Change a value here and it updates everywhere on the site.
 */

export const site = {
  name: 'The Remnant Collective',
  url: 'https://theremnantcollective.org',
  tagline: 'Faith. Healing. Leadership. Abundance.',
  description:
    'The Remnant Collective is a sisterhood of Christian women who gather to heal, lead, and build what God has called them to build — at Sip & Selah, in Housefires, and in our free online community.',
  email: 'stephanie@theremnantleadership.com',
  location: 'San Antonio, Florida',
  // PLACEHOLDER — confirm the legal name and EIN once 501(c)(3) status is final.
  legal: 'The Remnant Collective is a 501(c)(3) nonprofit ministry. Gifts are tax-deductible to the extent allowed by law.',
};

export const links = {
  skool: 'https://www.skool.com/theremnantleader',
  skoolMembers: 435, // update now and then — shown in a few places
  eventbrite: 'https://www.eventbrite.com/', // TODO: replace with her Eventbrite organizer page
  instagram: 'https://www.instagram.com/theremnantleader',
  facebook: 'https://www.facebook.com/theremnantleader',
  youtube: 'https://www.youtube.com/@theremnantleader',
  tiktok: 'https://www.tiktok.com/@theremnantleader',
  remnantLeadership: 'https://www.theremnantleadership.com',
  book: 'https://a.co/d/0gRenARr',
  podcastSpotify: 'https://open.spotify.com/show/6Mml2Bn5qRTfhSeuvPv4hN',
  podcastApple: 'https://podcasts.apple.com/us/podcast/the-leaders-inner-revival/id1865020977',
  raid: 'https://weareraid.org/',
};

/**
 * GIVING — PLACEHOLDER until the Givebutter campaign exists.
 * Create a campaign at givebutter.com, then paste its link below.
 * The give buttons add ?amount=50&frequency=monthly to it automatically.
 */
export const giving = {
  provider: 'Givebutter',
  campaignUrl: 'https://givebutter.com/theremnantcollective', // PLACEHOLDER
  amounts: [25, 50, 100, 250],
  defaultAmount: 50,
  impact: [
    { amount: 25, text: "covers a woman's seat, coffee and journal at Sip & Selah" },
    { amount: 75, text: 'sends a Housefire host kit — Bibles, journals and supplies' },
    { amount: 250, text: 'sponsors a Called to Build scholarship for a woman ready to launch' },
  ],
};

/**
 * PHOTOS — drop files into /public/photos/ with these exact names.
 * Until a file exists, the site shows a tasteful labeled placeholder.
 * Set the value to '' to keep the placeholder.
 */
export const photos: Record<string, { src: string; alt: string }> = {
  heroMain: { src: '', alt: 'Women of The Remnant Collective praying together' },
  heroSmall: { src: '', alt: 'Coffee and conversation at Sip & Selah' },
  stephanie: { src: '', alt: 'Stephanie Roberts, founder of The Remnant Collective' },
  kimberly: { src: '', alt: 'Kimberly Rodriguez, founder of RAID' },
  sipSelah1: { src: '', alt: 'Stephanie Roberts teaching at Sip & Selah' },
  sipSelah2: { src: '', alt: 'Networking at Sip & Selah' },
  // Placeholder until real Housefire photos exist: the Bonfire flyer.
  housefire1: { src: '', alt: 'Flyer: The Remnant Collective presents Housefires Bonfire, January 1, 2027 at 5:30 PM, 10832 Curley Rd, San Antonio. Register on Eventbrite.' },
  calledToBuild1: { src: '', alt: 'Kimberly Rodriguez sharing her story at Sip & Selah' },
  gathering1: { src: '', alt: 'A Remnant Collective gathering' },
  gathering2: { src: '', alt: 'Sisters laughing together' },
  gathering3: { src: '', alt: 'Hands raised in worship' },
};

export type EventItem = {
  date: string; // YYYY-MM-DD, or '' for recurring
  recurring?: string; // e.g. 'Tuesdays'
  series: 'Sip & Selah' | 'Housefire' | 'Called to Build' | 'Online';
  title: string;
  time: string;
  place: string;
  cta: { label: string; href: string };
};

/**
 * EVENTS — SAMPLE DATA. Replace with the real calendar.
 * Past dates hide themselves automatically.
 */
export const events: EventItem[] = [
  {
    date: '2027-01-16',
    series: 'Sip & Selah',
    title: 'New Year, Holy Pause',
    time: 'Saturday · 10:00 AM',
    place: 'New River Church',
    cta: { label: 'Reserve a seat', href: links.eventbrite },
  },
  {
    // REAL EVENT (from the Housefires flyer). Swap href for the event's Eventbrite page.
    date: '2027-01-01',
    series: 'Housefire',
    title: 'Housefires Bonfire',
    time: 'Friday · 5:30 PM',
    place: '10832 Curley Rd, San Antonio',
    cta: { label: 'Register', href: links.eventbrite },
  },
  {
    date: '',
    recurring: 'Tuesdays',
    series: 'Online',
    title: 'Live Bible Study',
    time: 'Tuesdays · 8:00 PM ET',
    place: 'Inside the Skool community',
    cta: { label: 'Join free', href: links.skool },
  },
  {
    date: '2027-06-12',
    series: 'Called to Build',
    title: 'Called to Build: Summer Series Kickoff',
    time: 'Saturday · 9:00 AM',
    place: 'Location announced soon',
    cta: { label: 'Get notified', href: '/gatherings/called-to-build#notify' },
  },
];

export function upcoming(list: EventItem[] = events, series?: EventItem['series']) {
  const today = new Date().toISOString().slice(0, 10);
  return list
    .filter((e) => !series || e.series === series)
    .filter((e) => !e.date || e.date >= today)
    .sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
}

// Official event details. Every page, and the meta tags in index.html (filled
// in at build time, see vite.config.js), read from here: update this file when
// anything changes.
// Last confirmed with organizers: October 23, 2026.
export const EVENT = {
  name: 'Robotics & Intelligent Systems Expo',
  edition: 'RISE 3',
  year: '2026',
  day: 'December 4',
  isoDate: '2026-12-04',
  date: 'Friday, December 4, 2026',
  venue: 'Stewart Center',
  floor: 'Floor 2',
  startTime: '9:00 AM',
  endTime: '2:00 PM',
  address: '128 Memorial Mall Dr, West Lafayette, IN 47907',
  university: 'Purdue University',
  city: 'West Lafayette, IN',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Stewart+Center+Purdue+University',
  organizer: 'Autonomous Robotics Club of Purdue',
  // The sponsorship PDFs also list purduerise@gmail.com. Confirm which inbox
  // organizers want public before changing this.
  email: 'autonomy@purdue.edu',
  contactEmails: ['autonomy@purdue.edu', 'batrag@purdue.edu'],
  rsvpUrl: 'https://forms.gle/RNCzsqntsZCsPzRG9',
  rsvpQr: '/images/rsvpqr.jpeg',
  logoSlots: [
    { name: 'ICON — Institute for Control, Optimization and Networks', src: '/images/icon.jpeg' },
    { name: 'RISE', src: '/images/rise-logo.jpeg' },
    { name: 'Autonomous Robotics Club', src: '/images/arc.jpeg' },
  ],
  instagram: {
    handle: '@purdue.rise',
    url: 'https://www.instagram.com/purdue.rise/',
  },
};

export const NAV_LINKS = [
  { name: 'Schedule', path: '/schedule' },
  { name: 'Expo', path: '/expo' },
  { name: 'Workshops', path: '/workshops' },
  { name: 'Sponsors', path: '/sponsors' },
  { name: 'Meet the team', path: '/team' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

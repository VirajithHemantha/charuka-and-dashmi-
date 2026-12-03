// Single source of truth for all wedding details.
// Change values here and they update across the invitation and the /admin page.

export const WEDDING = {
  groomName: 'Charuka',
  brideName: 'Dashmi',

  groomParents: {
    father: 'Mr. N. Wijerathne Perera',
    mother: 'Mrs. S. D. Nilanthi',
  },
  brideParents: {
    father: 'Mr. P. Padmathilaka',
    mother: 'Mrs. U. L. A. Ganga Priyadarshani',
  },

  // ISO date-time of the Poruwa ceremony (used by the countdown).
  ceremonyDateTime: '2027-01-20T09:45:00+05:30',
  dateLong: 'Wednesday, 20th of January 2027',
  dateShort: '20 . 01 . 2027',
  dateParts: { weekday: 'Wednesday', day: '20', month: 'January', year: '2027' },

  schedule: [
    { time: '9.00 AM', title: 'Guest Arrival' },
    { time: '9.45 AM', title: 'Poruwa Ceremony' },
    { time: '3.30 PM', title: 'Going Away' },
  ],

  venue: {
    hall: 'Magnolia Hall',
    hotel: 'Sawingir Hills Hotel',
    address: 'Thalagala, Gonapola',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Sawingir Hills Hotel, Thalagala, Gonapola'),
  },

  rsvpContacts: [
    { name: 'Dashmi', phone: '0764649501' },
    { name: 'Charuka', phone: '0768924922' },
  ],
} as const;

export const COUPLE_NAMES = `${WEDDING.groomName} & ${WEDDING.brideName}`;

/** Converts a Sri Lankan local number (07XXXXXXXX) to international format for tel:/wa.me links. */
export const toInternational = (phone: string) => phone.replace(/^0/, '94');

/** Reads the guest display name from the URL (/:guestName or legacy ?prefix=&name=). */
export const resolveGuestName = (
  guestParam: string | undefined,
  searchParams: URLSearchParams,
): string | null => {
  if (guestParam) {
    const cleaned = guestParam.trim();
    return cleaned || null;
  }
  const prefix = searchParams.get('prefix');
  const name = searchParams.get('name');
  return prefix && name ? `${prefix} ${name}` : null;
};

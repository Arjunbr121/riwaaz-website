/**
 * All invitation content lives here.
 *
 * Two name orders are supported, picked from the link:
 *   Format 1 (default):  yoursite.com/            → Dr. Ishani & Jigar
 *   Format 2:            yoursite.com/?format=2   → Jigar & Dr. Ishani
 */

const people = {
  bride: { title: 'Dr.', name: 'Ishani' },
  groom: { title: '', name: 'Jigar' },
}

const FORMATS = {
  1: ['bride', 'groom'],
  2: ['groom', 'bride'],
}

const readFormat = () => {
  if (typeof window === 'undefined') return 1
  const value = new URLSearchParams(window.location.search).get('format')
  return value === '2' ? 2 : 1
}

export const format = readFormat()

/** The couple in display order for the current format. */
export const couple = FORMATS[format].map((key) => people[key])

export const fullName = (person) => [person.title, person.name].filter(Boolean).join(' ')
export const coupleName = couple.map(fullName).join(' & ')
export const monogram = couple.map((p) => p.name[0])

export const wedding = {
  photo: {
    src: '/images/couple.jpg',
    srcMobile: '/images/couple-mobile.jpg',
    alt: 'Ishani and Jigar sitting back to back on a sunlit path, smiling at each other',
    // CSS object-position: which part of the photo stays in view.
    position: '50% 50%',
    positionDesktop: '50% 72%',
  },

  music: {
    // Loops quietly in the background; guests can turn it off.
    src: '/audio/background.mp3',
  },

  intro: {
    // Printed on the lavender envelope and the card inside it.
    blessing: 'Together with the blessings of our families',
    subtitle: 'A Celebration of Love',
    cta: 'Open Your Invitation',
    soundNote: 'Best enjoyed with sound on',
  },

  hero: {
    eyebrow: 'Together with their families',
    line: 'are getting married',
    scrollCue: 'Scroll for a little surprise',
  },

  scratch: {
    eyebrow: 'One thing still hidden',
    eyebrowAfter: 'The big day',
    heading: 'Save the Date',
    text: 'Scratch the card to reveal when we say yes, forever.',
    textAfter: 'Here is the day we say yes, forever.',
    fallback: "Can't scratch? Reveal it for me",
  },

  date: {
    // Used for the calendar file: all-day event from start to end (inclusive).
    startIso: '2027-03-13',
    // The countdown runs to this moment (India time). Change it once the exact time is known.
    countdownTo: '2027-03-13T00:00:00+05:30',
    endIso: '2027-03-14',
    weekdays: 'Saturday & Sunday',
    days: ['13', '14'],
    month: 'March',
    year: '2027',
    label: '13 & 14 March 2027',
  },

  location: {
    city: 'Udaipur',
    region: 'Rajasthan',
  },

  // Remembers on this device that the card was scratched, so returning guests
  // go straight to the date and countdown. Change the key for a new couple.
  storageKey: 'riwaaz:ishani-jigar:date-revealed',

  countdown: {
    eyebrow: 'Counting down to forever',
    done: 'The celebrations have begun',
  },

  postReveal: {
    message: "We can't wait to celebrate with you in Udaipur.",
    note: 'Formal invitation to follow',
  },
}

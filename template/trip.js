// Everything the page says about the trip, except the notes (notes.js) and the map (tools/area.js).
// Replace every placeholder value. tools/check.js finds the ones that are left.
window.TRIP = {
  name: 'SAMPLE Trip Name',          // large title
  short: 'SAMPLE 2030',              // top bar, about 16 characters at most
  dates: 'May 19 to 21',             // no year; the page adds it
  photo: '',                         // front photo in img/, used on computers. '' for none
  photoAlt: '',
  photoFocus: '50% 50%',             // which part of the front photo to keep when it is cropped
  caveat: 'Itinerary is subject to change.',
  bible: 'NABRE',                    // Bible Gateway's code for the translation the links open
  // Notes at each stop. Use theme: null for a trip without them.
  // {place} becomes the stop's name from notes.js.
  theme: {
    button: 'See SAMPLE in {place}',
    heading: 'SAMPLE in {place}',
    hint: 'Tap a blue button to see what SAMPLE did there.',
    did: 'What happened here',
    came: 'How they got here',
    key: 'Tap a blue link to read the passage. Gray labels mark what historians piece together or what tradition holds. Dates are approximate.'
  },
  // date: year-month-day. places: keys from tools/area.js. notes: keys from notes.js.
  // steps: the brochure's text, one sentence per line. meals: any of B, L, D.
  // Optional: notes, readings (passages the brochure lists), photo and alt, overnight, mass, meals.
  days: [
    { date: '2030-05-19', title: 'SAMPLE Arrival', short: 'SAMPLE one-line summary',
      places: ['first'], overnight: 'SAMPLE', meals: 'D',
      steps: ['SAMPLE sentence from the brochure.', 'SAMPLE next sentence.'] },
    { date: '2030-05-20', title: 'SAMPLE Second stop', short: 'SAMPLE one-line summary',
      notes: ['second'], readings: ['Psalm 122:1-9'],
      places: ['second'], overnight: 'SAMPLE', mass: 'SAMPLE', meals: 'BD',
      steps: ['SAMPLE sentence from the brochure.'] },
    { date: '2030-05-21', title: 'SAMPLE Return', short: 'SAMPLE one-line summary',
      places: ['first'], meals: 'B',
      steps: ['SAMPLE sentence from the brochure.'] }
  ]
};

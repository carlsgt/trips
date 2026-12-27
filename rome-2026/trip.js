// Everything the page says about the trip, except the notes (notes.js), the overview map (tools/area.js)
// and the Rome street maps (city.js).
window.TRIP = {
  name: 'Acton Pilgrimage to Rome',
  short: 'Acton Rome 2026',
  dates: 'October 18 to 25',
  photo: '',
  photoAlt: '',
  photoFocus: '50% 50%',
  caveat: 'From the draft schedule dated October 1, 2026.',
  bible: 'NABRE',
  theme: {
    button: 'Read about {place}',
    heading: '{place}',
    hint: 'Tap a blue button to read about the saint honored there.',
    did: 'The story',
    came: 'Why here',
    key: 'Tap a blue link to read the source. Gray labels mark what historians piece together or what tradition holds. Dates are approximate.'
  },
  // steps: 'time|what happens'. dress: the suggested dress for the day.
  days: [
    { date: '2026-10-18', title: 'Arrival and welcome', short: 'Mass at Sant\'Onofrio on the Janiculum, then a welcome dinner.',
      places: ['rome'], notes: ['onofrio'], meals: 'D', overnight: 'Hotel Atlante Star, Rome', mass: 'Sant\'Onofrio, 5:00 PM', dress: 'Business or business casual',
      steps: ['As scheduled|Airport pickup, hotel check-in, free time until 4:30 PM.', '4:40 PM|Van transfer to Sant\'Onofrio Church', '5:00 PM|Welcome Mass at Sant\'Onofrio', '6:00 PM|Walk to Melia for reception and dinner', '6:15 PM|Welcome reception and dinner at Melia', '8:45 PM|Van transfer to the Hotel Atlante Star'] },
    { date: '2026-10-19', title: 'St. Paul, San Clemente, and the Sistine Chapel', short: 'Mass at St. Paul\'s Outside the Walls, San Clemente, and the Vatican Museums.',
      places: ['rome'], notes: ['paul', 'clement'], meals: 'BLD', overnight: 'Hotel Atlante Star, Rome', mass: 'St. Paul\'s Outside the Walls, 10:00 AM', dress: 'Business casual',
      steps: ['7:00-8:15 AM|Breakfast at hotel', '8:30 AM|Van transfer to Basilica of St. Paul\'s Outside the Walls', '9:00 AM|Tour of the Basilica of St. Paul\'s Outside the Walls', '10:00 AM|Mass at the Basilica of St. Paul\'s Outside the Walls', '11:15 AM|Van transfer to Contrario Restaurant', '11:45 AM|Group photo with Colosseum as a backdrop (weather permitting)', '12:00 PM|Lunch at Restaurant Contrario', '1:45 PM|Walk to Basilica of San Clemente', '2:00 PM|Tour of Basilica of San Clemente', '3:00 PM|Van back to Atlante Star Hotel', '4:25 PM|Walk to Vatican Museums from Atlante Star', '5:00 PM|Private tour of Vatican Museums and Sistine Chapel', '7:00 PM|Light dinner at Isola della Pizza (Pope Leo\'s favorite pizza)', '8:30 PM|Ice cream at Old Bridge Gelateria (optional)', '9:00 PM|Walk to hotel'] },
    { date: '2026-10-20', title: 'Assisi', short: 'The tombs of St. Francis, St. Carlo Acutis, and St. Clare.',
      places: ['rome', 'assisi'], notes: ['francis', 'carlo', 'clare'], meals: 'BL', overnight: 'Hotel Atlante Star, Rome', mass: 'Cappella Frate Leone, Basilica of St. Francis, 10:00 AM', dress: 'Business casual',
      steps: ['6:30 AM|Early breakfast at hotel', '7:00 AM|Depart on vans for Assisi', '9:30 AM|Brief stop at Santa Maria degli Angeli (St. Francis\' Portiuncula)', '10:00 AM|Mass at Cappella Frate Leone (Basilica of St. Francis)', '10:45 AM|Tour of Basilica of San Francesco', '11:30 AM|Walk to Santa Maria Maggiore Church in Assisi', '11:40 AM|Tour of Santa Maria Maggiore (tomb of St. Carlo Acutis)', '12:10 PM|Walk to Basilica of Santa Chiara (5 minutes)', '12:20 PM|Tour of Basilica of Santa Chiara (St. Clare)', '12:50 PM|Walk to vans', '1:00 PM|Van transfer to Ulivo\'s Restaurant', '2:00 PM|Lunch at Ulivo\'s Restaurant (outside Assisi)', '4:00 PM|Depart on vans back to Rome', '7:00 PM|Arrive at hotel; evening on your own'] },
    { date: '2026-10-21', title: 'Papal audience and the Lateran', short: 'General Audience with Pope Leo XIV, St. John Lateran, and Trajan\'s Market.',
      places: ['rome'], notes: ['lateran'], meals: 'BLD', overnight: 'Hotel Atlante Star, Rome', mass: 'St. John Lateran, 4:00 PM', dress: 'Business (for the morning) or business casual',
      steps: ['7:00-8:15 AM|Breakfast at hotel', '8:45 AM|Walk to St. Peter\'s Square', '9:00 AM|Proceed through security at St. Peter\'s Square', '9:30 | 10:00 AM|General Audience with Pope Leo XIV', '11:45 AM|Walk to restaurant Nuvolari', '12:00 PM|Lunch at Nuvolari', '1:30 PM|Walk to hotel to visit room quickly and board vans', '1:45 PM|Van transfer to St. John Lateran Basilica', '2:30 PM|Tour of St. John Lateran Basilica with visits to Baptistery, Scala Santa', '4:00 PM|Mass at St. John Lateran Basilica', '4:45 PM|Van transfer to San Clemente for walking tour', '5:15 PM|Walking tour: Trajan\'s Market', '6:45 PM|Walk to restaurant Tamerici', '7:00 PM|Dinner at Tamerici', '9:00 PM|Van transfer to Atlante Star Hotel'] },
    { date: '2026-10-22', title: 'St. Peter\'s', short: 'Mass at the Altar of the Tomb, the Scavi, and the Swiss Guard Barracks.',
      places: ['rome'], notes: ['peter'], meals: 'BL', overnight: 'Hotel Atlante Star, Rome', mass: 'St. Peter\'s Basilica, Altar of the Tomb, 7:15 AM', dress: 'Business casual',
      steps: ['6:45 AM|Walk to St. Peter\'s Basilica', '7:15 AM|Mass at St. Peter\'s Basilica (Altar of the Tomb)', '8:15 AM|Light breakfast at Savelli Cafeteria', '9:30 AM|Scavi tours (Group 1 at 9:30; Group 2 at 9:45)', '11:00 AM|Tour of St. Peter\'s Basilica', '12:15 PM|Walk to Taverna Angelica (near Atlante Star hotel)', '12:30 PM|Lunch at Taverna Angelica', '2:00 PM|Free time?', '4:10 PM|Walk to Swiss Guard Barracks from Atlante Star hotel', '4:30 PM|Tour of Swiss Guard Barracks and aperitivo on departure', '6:00 PM|Evening on your own'] },
    { date: '2026-10-23', title: 'St. Mary Major and the North American College', short: 'Mass at St. Mary Major, lunch at the Ambassador\'s residence, and Acton\'s Rome office.',
      places: ['rome'], notes: ['mary'], meals: 'BLD', overnight: 'Hotel Atlante Star, Rome', mass: 'Santa Maria Maggiore, 9:00 AM', dress: 'Business for visit to Ambassador\'s residence',
      steps: ['7:00-7:45 AM|Breakfast at hotel', '8:00 AM|Van transfer to Santa Maria Maggiore Basilica', '9:00 AM|Mass at Santa Maria Maggiore', '9:45 AM|Tour of Santa Maria Maggiore', '11:00 AM|Van transfer to residence of Ambassador Burch and security check', '12:00 PM|Lunch at residence of Ambassador Burch', '1:45 PM|Van transfer to North American College', '2:00 PM|Visit to North American College and photos on the roof', '3:00 PM|Van transfer to the Hotel Atlante Star', '3:30 PM|Free time in the afternoon', '6:15 PM|Van transfer to Acton\'s Rome office', '6:30 PM|Visit to Acton\'s Rome office', '6:50 PM|Walk to Violante\'s Restaurant (Palazzo Taverna Orsini)', '7:00 PM|Elegant dinner at Violante\'s', '9:15 PM|Van transfer (or walk) back to hotel'] },
    { date: '2026-10-24', title: 'Castel Gandolfo', short: 'The papal palace, the Borgo Laudato Si\' gardens, and the final dinner.',
      places: ['rome', 'castel'], notes: ['villanova'], meals: 'BLD', overnight: 'Hotel Atlante Star, Rome', mass: 'St. Thomas of Villanova, 5:00 PM', dress: 'Business casual',
      steps: ['7:00-8:45 AM|Breakfast at hotel', '9:00 AM|Van transfer to Castel Gandolfo', '10:15 AM|Arrival in Castel Gandolfo', '10:30 AM|Tour of Papal Palace in Castel Gandolfo', '12:30 PM|Visit Borgo Laudato Si\' Gardens', '1:30 PM|Walk to Bucci Restaurant', '1:45 PM|Lunch at Bucci', '3:00 PM|Free time in Castel Gandolfo', '5:00 PM|Mass at St. Thomas of Villanova Church in Castel Gandolfo', '6:15 PM|Final dinner at Pagnanelli Restaurant', '8:30 PM|Van transfer back to Hotel Atlante Star', '9:15 PM|Arrive back at Hotel Atlante Star'] },
    { date: '2026-10-25', title: 'Departure', short: 'Clocks fall back one hour overnight. Airport transfers as scheduled.',
      places: ['rome', 'airport'], meals: 'B', dress: 'Travel casual',
      steps: ['All morning|Hotel checkout. Note: Italy falls back 1 hour overnight.', 'All morning|Breakfast at convenient time (7:00 AM to 11:00 AM)', 'All morning|Airport transfers as scheduled'] }
  ]
};

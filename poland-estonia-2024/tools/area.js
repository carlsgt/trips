// The trip's geography. After changing it, run make-map.js.
// For Estonia: move north to about 60.2 and east to about 28.5, then add its places and routes.
module.exports = {
  west: 17.2, east: 22.6, north: 52.75, south: 48.85,
  detail: '10m',
  places: {
    warsaw: { name: 'Warsaw', at: [21.011, 52.230], label: 'above' },
    niepokalanow: { name: 'Niepokalanow', at: [20.421, 52.204], label: 'left' },
    czestochowa: { name: 'Czestochowa', at: [19.117, 50.800], label: 'left' },
    wadowice: { name: 'Wadowice', at: [19.500, 49.883], label: 'below-left' },
    oswiecim: { name: 'Oswiecim', at: [19.221, 50.038], label: 'left' },
    wieliczka: { name: 'Wieliczka', at: [20.064, 49.979], label: 'right' },
    krakow: { name: 'Krakow', at: [19.937, 50.061], label: 'above' },
    zakopane: { name: 'Zakopane', at: [19.950, 49.300], label: 'below' }
  },
  routes: [
    { day: 3, kind: 'land', stops: ['warsaw', 'niepokalanow'] },
    { day: 3, kind: 'land', stops: ['niepokalanow', 'czestochowa'] },
    { day: 4, kind: 'land', stops: ['czestochowa', 'wadowice'] },
    { day: 4, kind: 'land', stops: ['wadowice', 'oswiecim'] },
    { day: 5, kind: 'land', stops: ['oswiecim', 'wieliczka'] },
    { day: 5, kind: 'land', stops: ['wieliczka', 'krakow'] },
    { day: 8, kind: 'land', stops: ['krakow', 'zakopane'] },
    { day: 8, kind: 'land', stops: ['zakopane', 'krakow'] }
  ]
};

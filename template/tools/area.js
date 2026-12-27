// The trip's geography. After changing it, run make-map.js.
module.exports = {
  // Edges of the trip area in degrees (west and south are negative). Leave room around the outer stops for labels.
  west: 9.5, east: 15.0, north: 44.6, south: 40.6,
  // '10m' for a small region or small islands, '50m' for an area wider than about 25 degrees
  detail: '10m',
  // at: [longitude, latitude]. label: where the name sits, one of
  // right, left, above, below, above-right, above-left, below-right, below-left
  places: {
    first: { name: 'SAMPLE one', at: [12.50, 41.90], label: 'right' },
    second: { name: 'SAMPLE two', at: [12.61, 43.07], label: 'above' }
  },
  // One entry per leg, by day number. kind: land, sea or air.
  // stops: place names from above, with [longitude, latitude] points between them to steer around land.
  routes: [
    { day: 2, kind: 'land', stops: ['first', 'second'] },
    { day: 3, kind: 'land', stops: ['second', [12.1, 42.5], 'first'] }
  ]
};

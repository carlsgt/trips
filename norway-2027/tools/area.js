// The trip's geography. After changing it, run make-map.js.
module.exports = {
  // Edges of the trip area in degrees (west and south are negative). Leave room around the outer stops for labels.
  west: 6.6, east: 14.4, north: 64.35, south: 59.35,
  // '10m' for a small region or small islands, '50m' for an area wider than about 25 degrees
  detail: '10m',
  // at: [longitude, latitude]. label: where the name sits, one of
  // right, left, above, below, above-right, above-left, below-right, below-left
  places: {
    vaernes: { name: 'Værnes', at: [10.924, 63.458], label: 'right' },
    stiklestad: { name: 'Stiklestad', at: [11.559, 63.796], label: 'above-right' },
    munkeby: { name: 'Munkeby', at: [11.386, 63.730], label: 'below-right' },
    tautra: { name: 'Tautra', at: [10.606, 63.575], label: 'above-left' },
    oslo: { name: 'Oslo', at: [10.739, 59.913], label: 'right' },
    mesnali: { name: 'Mesnali', at: [10.699, 61.103], label: 'below-right' },
    lillehammer: { name: 'Lillehammer', at: [10.467, 61.117], label: 'left' },
    tretten: { name: 'Tretten', at: [10.306, 61.318], label: 'right' },
    ringebu: { name: 'Ringebu', at: [10.173, 61.509], label: 'right' },
    hundorp: { name: 'Hundorp', at: [9.941, 61.555], label: 'left' },
    sel: { name: 'Sel', at: [9.421, 61.850], label: 'left' },
    fokstugu: { name: 'Fokstugu', at: [9.266, 62.119], label: 'left' },
    hjerkinn: { name: 'Hjerkinn', at: [9.547, 62.223], label: 'right' },
    skaun: { name: 'Skaun', at: [10.051, 63.251], label: 'left' },
    trondheim: { name: 'Trondheim', at: [10.393, 63.430], label: 'left' }
  },
  // One entry per leg, by day number. kind: land, sea or air.
  // stops: place names from above, with [longitude, latitude] points between them to steer around land.
  routes: [
    { day: 1, kind: 'land', stops: ['vaernes', [11.29, 63.75], 'stiklestad'] },
    { day: 2, kind: 'land', stops: ['stiklestad', 'munkeby', [11.05, 63.62], 'tautra'] },
    { day: 3, kind: 'land', stops: ['tautra', [10.85, 63.56], 'vaernes'] },
    { day: 3, kind: 'air', stops: ['vaernes', 'oslo'] },
    { day: 5, kind: 'land', stops: ['oslo', [11.10, 60.35], [11.07, 60.79], 'mesnali', 'lillehammer'] },
    { day: 6, kind: 'land', stops: ['lillehammer', 'tretten', 'ringebu', 'hundorp'] },
    { day: 7, kind: 'land', stops: ['hundorp', 'sel', [9.13, 62.075], 'fokstugu', 'hjerkinn'] },
    { day: 8, kind: 'land', stops: ['hjerkinn', [9.69, 62.594], [10.0, 62.95], 'skaun', 'trondheim'] },
    { day: 10, kind: 'land', stops: ['trondheim', 'vaernes'] }
  ]
};

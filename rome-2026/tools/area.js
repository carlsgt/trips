// The overview map: Rome, Assisi, Castel Gandolfo and the airport. After changing it, run make-map.js.
// The detailed Rome street maps are separate: see city.js and img/rome-day*.webp.
module.exports = {
  west: 11.35, east: 13.85, north: 43.45, south: 41.3,
  detail: '10m',
  places: {
    rome: { name: 'Rome', at: [12.4619, 41.9049], label: 'above-left' },
    assisi: { name: 'Assisi', at: [12.6054, 43.0750], label: 'above' },
    castel: { name: 'Castel Gandolfo', at: [12.6503, 41.7469], label: 'below' },
    airport: { name: 'Airport', at: [12.2508, 41.7951], label: 'left' }
  },
  routes: [
    { day: 3, kind: 'land', stops: ['rome', [12.62, 42.25], [12.45, 42.6], 'assisi'] },
    { day: 7, kind: 'land', stops: ['rome', 'castel'] },
    { day: 8, kind: 'land', stops: ['rome', 'airport'] }
  ]
};

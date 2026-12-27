// Draws map.js (coastlines, borders, places and route lines) from tools/area.js.
// Setup, in a folder outside the site: npm i world-atlas topojson-client d3-geo
// Run from that folder: NODE_PATH=node_modules node <site>/tools/make-map.js
// Coastlines and borders: Natural Earth, public domain.
const fs = require('fs');
const path = require('path');
const { feature, mesh } = require('topojson-client');
const { geoIdentity, geoPath } = require('d3-geo');
const area = require('./area.js');
const topo = require(`world-atlas/countries-${area.detail}.json`);

const WIDTH = 1000; // the trip area is drawn 1000 units wide
const rad = Math.PI / 180, scale = WIDTH / ((area.east - area.west) * rad);
const mercator = lat => Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * rad / 2));
const projection = ([lon, lat]) => [(lon - area.west) * rad * scale, (mercator(area.north) - mercator(lat)) * scale];
const height = Math.round(projection([0, area.south])[1]);
// Land is drawn past the edges, so wide and tall screens never show a cut-off coast
const side = Math.max(1000, Math.round((3.3 * height - WIDTH) / 2)), above = Math.max(1000, Math.round(1.6 * WIDTH - height));

// Works on a flat map, because d3's globe clipping can fill the whole sea when an outline is tiny.
// Each outline is kept in one piece where it crosses the 180 degree line, on the side nearest the trip.
const middle = (area.west + area.east) / 2;
const flat = line => {
  let last = line[0][0];
  const lons = line.map(([lon]) => (last = lon + 360 * Math.round((last - lon) / 360)));
  const shift = 360 * Math.round((middle - (Math.min(...lons) + Math.max(...lons)) / 2) / 360);
  return line.map(([, lat], i) => projection([lons[i] + shift, lat]));
};
const flatten = g => ({ type: g.type, coordinates: g.type === 'MultiPolygon' ? g.coordinates.map(p => p.map(flat)) : g.coordinates.map(flat) });
const draw = geoPath(geoIdentity().clipExtent([[-side, -above], [WIDTH + side, height + above]]));
const round = d => (d || '').replace(/-?\d+\.\d+/g, n => String(+(+n).toFixed(1)));
const land = topo.objects.countries.geometries.map(c => round(draw(flatten(feature(topo, c).geometry)))).join('');
const borders = round(draw(flatten(mesh(topo, topo.objects.countries, (a, b) => a !== b))));

const SPOTS = {
  right: [18, 9, 'start'], left: [-18, 9, 'end'], above: [0, -22, 'middle'], below: [0, 44, 'middle'],
  'above-right': [14, -14, 'start'], 'above-left': [-14, -14, 'end'], 'below-right': [14, 36, 'start'], 'below-left': [-14, 36, 'end']
};
const at = p => {
  if (!Array.isArray(p) && !area.places[p]) throw new Error(`Route uses a place that is not listed: ${p}`);
  return projection(Array.isArray(p) ? p : area.places[p].at);
};
const places = Object.fromEntries(Object.entries(area.places).map(([key, p]) => {
  if (!SPOTS[p.label]) throw new Error(`Unknown label position for ${key}: ${p.label}`);
  const [x, y] = at(key).map(v => +v.toFixed(1)), [dx, dy, anchor] = SPOTS[p.label];
  if (x < 0 || x > WIDTH || y < 0 || y > height) console.error(`Outside the trip area: ${key}`);
  // Phone labels are the widest, about 22 units a letter
  const wide = p.name.length * 22, start = x + dx - { start: 0, middle: wide / 2, end: wide }[anchor];
  if (start < 0 || start + wide > WIDTH) console.error(`Label may be cut off on phones: ${p.name}. Try another label position, or widen the area.`);
  return [key, { x, y, name: p.name, dx, dy, anchor }];
}));

// Two stops get a gentle arc; more get a smooth curve through every point
const curve = points => {
  if (points.length === 2) {
    const [[x1, y1], [x2, y2]] = points;
    return `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * 0.12} ${(y1 + y2) / 2 - (x2 - x1) * 0.12} ${x2} ${y2}`;
  }
  return points.slice(1).reduce((d, p, i) => {
    const a = points[i - 1] || points[i], b = points[i], c = points[i + 2] || p;
    return `${d}C${b[0] + (p[0] - a[0]) / 6} ${b[1] + (p[1] - a[1]) / 6} ${p[0] - (c[0] - b[0]) / 6} ${p[1] - (c[1] - b[1]) / 6} ${p[0]} ${p[1]}`;
  }, `M${points[0][0]} ${points[0][1]}`);
};
const routes = area.routes.map(r => ({ day: r.day, kind: r.kind, d: round(curve(r.stops.map(at))) }));

const out = path.join(__dirname, '..', 'map.js');
fs.writeFileSync(out, `// Made by tools/make-map.js. Coastlines: Natural Earth (public domain), Mercator projection.\nwindow.TRIP_MAP = ${JSON.stringify({ view: `0 0 ${WIDTH} ${height}`, land, borders, places, routes })};\n`);
console.log(`map.js: ${Math.round(fs.statSync(out).size / 1024)} KB, ${WIDTH} by ${height}`);

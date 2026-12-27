// Finds mistakes in a trip's files. Run: node tools/check.js
const fs = require('fs');
const path = require('path');
const site = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(site, f), 'utf8');
global.window = {};
['map.js', 'trip.js', 'notes.js'].forEach(f => new Function('window', read(f))(window));
const { TRIP, TRIP_MAP, NOTES = {}, NOTES_NONE = {} } = window;
const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };
const photo = f => need(fs.existsSync(path.join(site, 'img', f)), `Photo is missing: img/${f}`);

['index.html', 'trip.js', 'notes.js', 'tools/area.js'].forEach(f => need(!/['"> ]SAMPLE/.test(read(f)), `SAMPLE text left in ${f}`));
if (TRIP.photo) { photo(TRIP.photo); need(TRIP.photoAlt, 'The front photo has no description'); }
TRIP.days.forEach((d, i) => {
  const day = `Day ${i + 1}`, date = new Date(`${d.date}T12:00:00Z`);
  need(/^\d{4}-\d\d-\d\d$/.test(d.date) && !isNaN(date), `${day}: date must look like 2030-05-19`);
  if (i) need(date - new Date(`${TRIP.days[i - 1].date}T12:00:00Z`) === 864e5, `${day}: does not follow the day before`);
  need(d.places.length, `${day}: no place on the map`);
  d.places.forEach(k => need(TRIP_MAP.places[k], `${day}: place not on the map: ${k}`));
  (d.notes || []).forEach(k => need(NOTES[k], `${day}: no note for: ${k}`));
  if (d.photo) { photo(d.photo); need(d.alt, `${day}: photo has no description`); }
});
Object.keys(NOTES).forEach(k => {
  need(/^\w+$/.test(k), `Note names may use letters and digits only: ${k}`);
  need(TRIP.days.some(d => (d.notes || []).includes(k)), `Note is never used: ${k}`);
  ['did', 'came', 'know'].forEach(part => (NOTES[k][part] || []).forEach(([text, source]) => need(source, `${k}: no source for "${text}"`)));
});
Object.keys(NOTES_NONE).forEach(n => need(TRIP.days[n - 1], `NOTES_NONE names a day that does not exist: ${n}`));
TRIP_MAP.routes.forEach(r => need(TRIP.days[r.day - 1], `Route on a day that does not exist: ${r.day}`));
['index.html', 'trip.js', 'notes.js'].forEach(f => need(!read(f).includes('\u2014'), `Em dash in ${f}`));

// Weekdays are worked out from the dates. Compare them with the brochure's.
TRIP.days.forEach((d, i) => console.log(`Day ${i + 1}  ${new Date(`${d.date}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}  ${d.title}  meals: ${d.meals || 'none'}`));
console.log(problems.length ? `\n${problems.join('\n')}` : '\nNo problems found.');
process.exitCode = problems.length ? 1 : 0;

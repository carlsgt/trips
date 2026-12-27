{
const $ = id => document.getElementById(id);
const trip = window.TRIP, days = trip.days, theme = trip.theme, geo = window.TRIP_MAP, routes = geo.routes;
const CITY = window.CITY;
const NOTES = window.NOTES || {}, NOTES_NONE = window.NOTES_NONE || {};
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const MEALS = { B: 'Breakfast', L: 'Lunch', D: 'Dinner' };
const meals = d => [...(d.meals || '')].map(m => MEALS[m]).join(', ');
const stops = d => (theme && d.notes) || [];
const hasReadings = d => stops(d).length > 0 || !!d.readings;
const inPlace = (text, k) => text.replace('{place}', NOTES[k].name);

/* Words and front photo from trip.js */
$('t-short').textContent = trip.short;
$('t-days').textContent = trip.dates;
$('t-name').textContent = trip.name;
$('t-dates').textContent = `${trip.dates}, ${days[0].date.slice(0, 4)}`;
$('t-hint').textContent = `Swipe through the days.${theme ? ` ${theme.hint}` : ''}`;
$('t-fine').textContent = `${trip.caveat} Route lines are illustrative.`;
if (trip.photo) {
  $('t-photo').src = `img/${trip.photo}`;
  $('t-photo').alt = trip.photoAlt;
  $('t-photo').style.setProperty('--focus', trip.photoFocus || '50% 50%');
  $('t-photo').hidden = false;
}

// Dates are written 2030-05-19. Noon keeps every time zone on the same day.
const say = (d, opts) => new Date(`${d.date}T12:00:00`).toLocaleDateString('en-US', opts);
// During the trip, today's day on the traveler's own phone clock; otherwise -1
const now = new Date();
const iso = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const today = days.findIndex(d => d.date === iso);
const when = i => `${i === today ? 'Today, day' : 'Day'} ${i + 1}, ${say(days[i], { weekday: 'long', month: 'long', day: 'numeric' })}`;

/* Maps: every map shows the whole trip area */
// Places reached before day i
const seen = (k, i) => days.slice(0, i).some(d => d.places.includes(k));
const pin = (key, scale = 1, state = '') => {
  const { x, y, name, dx, dy, anchor } = geo.places[key];
  return `<g class="pin ${state}" data-place="${key}" transform="translate(${x} ${y}) scale(${scale})"><circle r="9"/><text x="${dx}" y="${dy}" text-anchor="${anchor}">${name}</text></g>`;
};
const line = r => `<path class="route ${r.kind === 'land' ? 'land-r' : r.kind}" data-day="${r.day}" d="${r.d}"/>`;
/* Street maps. A day with a 'view' in city.js shows its Rome map; the other days show the overview. */
const city = i => { const c = CITY.days[i + 1]; return c && c.view ? c : null; };
const viewOf = i => (city(i) ? city(i).view.join(' ') : geo.view);
const SIDES = { right: [32, 11, 'start'], left: [-32, 11, 'end'], above: [0, -36, 'middle'], below: [0, 62, 'middle'], 'above-right': [22, -26, 'start'], 'above-left': [-22, -26, 'end'], 'below-right': [22, 52, 'start'], 'below-left': [-22, 52, 'end'] };
// Stops are numbered in the day's order. H is the hotel.
const number = (ks, k) => (k === 'hotel' ? 'H' : ks.filter(x => x !== 'hotel').indexOf(k) + 1);
const cityArt = i => {
  const c = city(i), k = c.view[2] / 1000, [x, y, w, h] = c.image;
  const lines = CITY.routes.filter(r => r.day <= i + 1).map(r => (r.day === i + 1 ? `<path class="halo" d="${r.d}"/>` : '') + `<path class="route ${r.day === i + 1 ? 'now' : 'past'} ${r.kind}" data-day="${r.day}" d="${r.d}"/>`);
  const before = [...new Set(Object.keys(CITY.days).filter(d => d <= i).flatMap(d => CITY.days[d].stops))].filter(s => CITY.places[s].xy && !c.stops.includes(s));
  const dot = s => `<g class="pin been" transform="translate(${CITY.places[s].xy.join(' ')}) scale(${k})"><circle r="9"/></g>`;
  const spot = s => {
    const [dx, dy, anchor] = SIDES[c.labels[s]] || [];
    return `<g class="pin stop${s === 'hotel' ? ' hotel' : ''}" data-stop="${s}" transform="translate(${CITY.places[s].xy.join(' ')}) scale(${k})"><circle r="21"/><text class="n" y="9" text-anchor="middle">${number(c.stops, s)}</text>${anchor ? `<text class="l" x="${dx}" y="${dy}" text-anchor="${anchor}">${(CITY.places[s].short || CITY.places[s].name).split('\n').map((t, n) => `<tspan x="${dx}" dy="${n ? '1em' : 0}">${t}</tspan>`).join('')}</text>` : ''}</g>`;
  };
  return `<g class="city" style="--k:${k}px"><image data-src="img/${c.file}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>${lines.join('')}${before.map(dot).join('')}${[...c.stops].reverse().map(spot).join('')}</g>`;
};
// The street pictures are large, so each one loads only when its day is near
const load = el => el.querySelectorAll('image[data-src]').forEach(m => { m.setAttribute('href', m.dataset.src); m.removeAttribute('data-src'); });
$('map').innerHTML = `<defs><path id="land" d="${geo.land}"/><path id="borders" d="${geo.borders}"/></defs>
  <g id="region"><use href="#land" class="land"/><use href="#borders" class="borders"/>
  ${routes.map(line).join('')}${Object.keys(geo.places).map(k => pin(k)).join('')}</g><g id="streets"></g>`;

// A day's picture: its photo, or the whole trip area with the route up to that day
const art = (d, i) => {
  if (d.photo) return `<span class="pic"><img class="art" src="img/${d.photo}" alt="${d.alt}"></span>`;
  if (city(i)) return `<span class="pic streets"><svg class="art" viewBox="${viewOf(i)}" aria-hidden="true">${cityArt(i)}</svg></span>`;
  const lines = routes.filter(r => r.day <= i + 1).map(r => `<path class="route ${r.day === i + 1 ? 'now' : 'past'} ${r.kind}" d="${r.d}"/>`);
  const pins = Object.keys(geo.places).map(k => (d.places.includes(k) ? pin(k, 1.5, 'now') : pin(k, 1, seen(k, i) ? 'been' : '')));
  return `<span class="pic"><svg class="art" viewBox="${geo.view}" aria-hidden="true"><use href="#land" class="land"/><use href="#borders" class="borders"/>${lines.join('')}${pins.join('')}</svg></span>`;
};

const mapIcon = '<svg class="book" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.500 7-12.500a7 7 0 1 0-14 0C5 14.500 12 22 12 22z"/><circle cx="12" cy="9.500" r="2.500"/></svg>';
const arrow = '<svg class="go" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';
const book = '<svg class="book" viewBox="0 0 28 24" aria-hidden="true"><path d="M14 5C11 2.500 6.500 2 2 2.500V20c4.500-.5 9 0 12 2.500 3-2.500 7.500-3 12-2.500V2.500C21.500 2 17 2.500 14 5zM14 5v17.500M20 7v8M17.200 9.800h5.600"/></svg>';
const noteButtons = d => stops(d).length ? `<span class="note-btns">${stops(d).map(k => `<button type="button" data-note="${k}">${book}<span>${inPlace(theme.button, k)}</span>${arrow}</button>`).join('')}</span>` : '';

/* Timeline rail and cards */
$('rail').innerHTML = days.map((d, i) => `<button type="button" data-i="${i}"${i === today ? ' class="today"' : ''} aria-label="${when(i)}: ${d.title}"><b>${i + 1}</b>${i === today ? 'Today' : say(d, { month: 'short', day: 'numeric' })}</button>`).join('');
$('deck').innerHTML = days.map((d, i) => `<div class="card" data-i="${i}">${art(d, i)}<span class="txt"><span class="when">${when(i)}</span><span class="name">${d.title}</span><span class="short">${d.short}</span><span class="acts">${noteButtons(d)}<button type="button" class="open"><span>Read day ${i + 1}</span>${arrow}</button></span></span></div>`).join('');
document.querySelectorAll('.paddles').forEach(p => { p.innerHTML = `<button type="button" data-step="-1" aria-label="Previous day">${arrow.replace('go', 'go back')}</button><p id="where" aria-live="polite"></p><button type="button" id="read"></button><button type="button" data-step="1" aria-label="Next day">${arrow}</button>`; });
const paddles = [...document.querySelectorAll('[data-step]')];
document.documentElement.classList.toggle('on-trip', today >= 0);
const deck = $('deck'), rail = $('rail'), cards = [...deck.children], beads = [...rail.children];
let cur = -1;

const mark = i => {
  if (i === cur) return;
  cur = i;
  cards.forEach((c, n) => c.classList.toggle('on', n === i));
  beads.forEach((b, n) => {
    b.classList.toggle('done', n < i);
    n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
  });
  const b = beads[i];
  rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  $('read').textContent = hasReadings(days[i]) ? 'Agenda and readings' : 'Agenda';
  $('where').innerHTML = `<b>Day ${i + 1}</b>${days[i].title}`;
  paddles.forEach(p => { p.disabled = !days[i + +p.dataset.step]; });
  $('map').setAttribute('viewBox', viewOf(i));
  $('region').style.display = city(i) ? 'none' : '';
  $('streets').innerHTML = city(i) ? cityArt(i) : '';
  $('map').classList.toggle('streets', !!city(i));
  load($('map'));
  cards.slice(Math.max(0, i - 1), i + 2).forEach(c => { if (c.querySelector('.pic').offsetParent) load(c); });
  $('gbtn').hidden = !CITY.days[i + 1];
  $('t-credit').hidden = !city(i);
  document.querySelectorAll('#region .route').forEach(r => {
    const n = +r.dataset.day, now = n === i + 1;
    r.classList.toggle('past', n < i + 1);
    r.classList.toggle('now', now);
    if (now && !calm.matches && !r.classList.contains('air')) {
      const len = r.getTotalLength();
      r.animate([{ strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 }], { duration: 900, easing: 'ease-out' });
    }
  });
  document.querySelectorAll('#region .pin').forEach(p => {
    const now = days[i].places.includes(p.dataset.place);
    p.classList.toggle('now', now);
    p.classList.toggle('been', !now && seen(p.dataset.place, i));
  });
};
const go = (i, smooth = true) => {
  i = Math.max(0, Math.min(days.length - 1, i));
  const c = cards[i];
  deck.scrollTo({ left: c.offsetLeft - (deck.clientWidth - c.offsetWidth) / 2, behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
};
const nearest = () => {
  const mid = deck.scrollLeft + deck.clientWidth / 2;
  let best = 0, gap = Infinity;
  cards.forEach((c, i) => { const g = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (g < gap) { gap = g; best = i; } });
  return best;
};
deck.addEventListener('scroll', () => requestAnimationFrame(() => mark(nearest())), { passive: true });
addEventListener('resize', () => go(cur, false));
$('read').onclick = () => { location.hash = `day-${cur + 1}`; };
// Swiping the map also changes the day
let mx = 0, my = 0;
$('map').addEventListener('touchstart', e => { mx = e.touches[0].clientX; my = e.touches[0].clientY; }, { passive: true });
$('map').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - mx, dy = e.changedTouches[0].clientY - my;
  if (e.touches.length === 0 && Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
}, { passive: true });
rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
paddles.forEach(p => { p.onclick = () => go(cur + +p.dataset.step); });
deck.addEventListener('keydown', e => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (step) { e.preventDefault(); go(cur + step); }
});
deck.addEventListener('click', e => {
  const p = e.target.closest('[data-note]'), c = e.target.closest('.card');
  if (p) location.hash = `note-${p.dataset.note}`;
  else if (c) location.hash = `day-${+c.dataset.i + 1}`;
});

/* The opened day. The address (#day-4) drives it, so a day can be linked and Back closes it. */
const dlg = $('day');
let shown = -1;
let tab = 'agenda';
// Phones show the agenda and the readings as two tabs; computers show the agenda with note buttons
const showTab = t => {
  tab = t;
  const has = hasReadings(days[shown]);
  $('day-body').dataset.tab = has ? t : 'agenda';
  $('day-body').querySelectorAll('[data-tab-to]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tabTo === (has ? t : 'agenda')));
};
const setHash = h => { try { history.replaceState(null, '', h); } catch { location.hash = h; } };
// 'time|what happens'
const step = s => { const n = s.lastIndexOf('|'); return `<li><time>${s.slice(0, n).replace(/-/g, '\u2013')}</time><span>${s.slice(n + 1)}</span></li>`; };
const fill = i => {
  const d = days[i];
  shown = i;
  $('day-art').innerHTML = art(d, i);
  const facts = [['Mass', d.mass], ['Meals', meals(d)], ['Overnight', d.overnight], ['Suggested dress', d.dress]].filter(f => f[1]);
  $('day-body').innerHTML = `<div class="when">${when(i)}</div><h2 id="day-t">${d.title}</h2>${CITY.days[i + 1] ? `<button type="button" class="mapbtn" data-map="${i + 1}">${mapIcon}<span>Google map and directions</span>${arrow}</button>` : ''}${noteButtons(d)}
    ${hasReadings(d) ? '<div class="tabs"><button type="button" data-tab-to="agenda">Agenda</button><button type="button" data-tab-to="readings">Readings</button></div>' : ''}
    <div class="agenda"><ol class="steps">${d.steps.map(step).join('')}</ol>
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${NOTES_NONE[i + 1] ? `<p class="none">${NOTES_NONE[i + 1]}</p>` : ''}<p class="fine">${trip.caveat}</p></div>
    ${hasReadings(d) ? `<div class="readings${stops(d).length ? '' : ' only'}">${d.readings ? `<div class="listed"><h3>In the trip brochure</h3>${d.readings.map(source).join('')}</div>` : ''}${stops(d).map(k => `<h2>${inPlace(theme.heading, k)}</h2>${noteText(k)}`).join('')}</div>` : ''}`;
  load($('day-art'));
  showTab(tab);
  $('day-scroll').scrollTop = 0;
  $('d-prev').disabled = i === 0;
  $('d-next').disabled = i === days.length - 1;
};
const open = i => {
  const fresh = !dlg.open;
  if (fresh) tab = 'agenda';
  if (!fresh && shown === i) return;
  go(i, false);
  fill(i);
  if (!fresh) return;
  const from = cards[i].getBoundingClientRect();
  dlg.showModal();
  document.documentElement.style.overflow = 'hidden';
  if (calm.matches) return;
  const to = dlg.getBoundingClientRect();
  const x = from.left + from.width / 2 - to.left - to.width / 2, y = from.top + from.height / 2 - to.top - to.height / 2;
  dlg.animate([{ transform: `translate(${x}px,${y}px) scale(${from.width / to.width},${from.height / to.height})`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
};
const turn = step => {
  const i = shown + step;
  if (i < 0 || i >= days.length) return;
  setHash(`#day-${i + 1}`);
  open(i);
  if (!calm.matches) $('day-scroll').animate([{ transform: `translateX(${step * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' });
};

/* Google's own map of a day's stops, with links that open each one in a phone's map app */
const gdlg = $('gmap');
let mapFrom = '#itinerary';
// Google's embed address for the area that holds the day's stops. It cannot show the stops themselves.
const embed = c => {
  const ps = c.stops.map(k => CITY.places[k]), lat = ps.map(p => p.at[0]), lon = ps.map(p => p.at[1]);
  const mid = a => (Math.min(...a) + Math.max(...a)) / 2, span = a => Math.max(...a) - Math.min(...a);
  const high = Math.max(span(lat) * 111000, span(lon) * 83000, 500) * 1.5 / 0.23;
  return `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d${high.toFixed(1)}!2d${mid(lon).toFixed(5)}!3d${mid(lat).toFixed(5)}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus`;
};
// Opens Google Maps with every stop of the day, in order
const routeLink = c => {
  const q = c.stops.map(k => encodeURIComponent(CITY.places[k].q)), mid = q.slice(1, -1);
  return `https://www.google.com/maps/dir/?api=1&origin=${q[0]}&destination=${q[q.length - 1]}${mid.length ? `&waypoints=${mid.join('%7C')}` : ''}&travelmode=${c.mode}`;
};
const openMap = i => {
  const c = CITY.days[i + 1], enc = encodeURIComponent;
  $('gmap-body').innerHTML = `<h2 id="gmap-t">Day ${i + 1} map</h2><p class="sub">${days[i].title}</p>
    <a class="mapbtn" target="_blank" rel="noopener" href="${routeLink(c)}">${mapIcon}<span>See all stops in Google Maps</span>${arrow}</a>
    <iframe title="Google map of day ${i + 1}" src="${embed(c)}" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
    <p class="sub">The route in Google Maps is Google's suggestion, not the group's exact path.</p>
    <h3>Open one stop</h3><ul>${c.stops.map(k => { const p = CITY.places[k]; return `<li><b class="num${k === 'hotel' ? ' hotel' : ''}">${number(c.stops, k)}</b><span class="where">${p.name}<small>${p.q}</small></span><span class="apps"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${enc(p.q)}">Google Maps</a><a target="_blank" rel="noopener" href="https://maps.apple.com/?q=${enc(p.name)}&ll=${p.at.join(',')}">Apple Maps</a></span></li>`; }).join('')}</ul>${c.off ? `<p class="none">${c.off}</p>` : ''}`;
  mapFrom = dlg.open ? `#day-${shown + 1}` : '#itinerary';
  if (!gdlg.open) gdlg.showModal();
  $('gmap-scroll').scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
};
gdlg.addEventListener('close', () => {
  $('gmap-body').innerHTML = '';
  if (!dlg.open) document.documentElement.style.overflow = '';
  if (/^#map-/.test(location.hash)) setHash(mapFrom);
});
$('g-close').onclick = () => gdlg.close();
gdlg.addEventListener('click', e => { if (e.target === gdlg) gdlg.close(); });
$('gbtn').innerHTML = `${mapIcon}<span>Google map</span>${arrow}`;
$('gbtn').setAttribute('aria-label', 'Google map');
$('gbtn').onclick = () => { location.hash = `map-${cur + 1}`; };

/* The note for a stop. Opens over the card or the opened day; every line shows its source. */
const ndlg = $('note');
// A source is a Scripture reference, 'Words to show|https://link' for any other text, or a label such as 'Historians' or 'Tradition'
const source = s => s.includes('|') || /\d/.test(s)
  ? `<a class="src" target="_blank" rel="noopener" href="${s.includes('|') ? s.split('|')[1] : `https://www.biblegateway.com/passage/?search=${encodeURIComponent(s)}&version=${trip.bible}`}">Read ${s.split('|')[0].replace('-', '–')}${arrow}</a>`
  : `<span class="src ${s.toLowerCase()}">${s === 'Historians' ? 'Historians piece together' : s}</span>`;
const block = (title, rows) => rows ? `<h3>${title}</h3><ul>${rows.map(([t, s]) => `<li>${t} ${source(s)}</li>`).join('')}</ul>` : '';
const noteText = k => {
  const p = NOTES[k];
  return `${p.ancient ? `<p class="ancient">Ancient name: ${p.ancient}</p>` : ''}
    ${p.period ? `<p class="trip">${p.period}</p>` : ''}
    ${block(theme.did, p.did)}${block(theme.came, p.came)}${block('Good to know', p.know)}
    <p class="key">${theme.key}</p>`;
};
const openNote = k => {
  $('note-body').innerHTML = `<h2 id="note-t">${inPlace(theme.heading, k)}</h2>${noteText(k)}`;
  if (!ndlg.open) ndlg.showModal();
  $('note-scroll').scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  if (!calm.matches) ndlg.animate([{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'ease-out' });
};
ndlg.addEventListener('close', () => {
  if (!dlg.open) document.documentElement.style.overflow = '';
  if (/^#note-/.test(location.hash)) setHash(dlg.open ? `#day-${shown + 1}` : '#itinerary');
});
$('n-close').onclick = () => ndlg.close();
ndlg.addEventListener('click', e => { if (e.target === ndlg) ndlg.close(); });
$('day-body').addEventListener('click', e => {
  const t = e.target.closest('[data-tab-to]');
  if (t) { showTab(t.dataset.tabTo); return; }
  const g = e.target.closest('[data-map]');
  if (g) { location.hash = `map-${g.dataset.map}`; return; }
  const p = e.target.closest('[data-note]'); if (p) location.hash = `note-${p.dataset.note}`; });
const route = () => {
  const k = (location.hash.match(/^#note-(\w+)$/) || [])[1];
  if (k && theme && Object.hasOwn(NOTES, k)) return openNote(k);
  if (ndlg.open) ndlg.close();
  const g = (location.hash.match(/^#map-(\d+)$/) || [])[1];
  if (g && CITY.days[g]) return openMap(g - 1);
  if (gdlg.open) gdlg.close();
  const m = location.hash.match(/^#day-(\d+)$/), i = m ? m[1] - 1 : -1;
  if (days[i]) open(i);
  else if (dlg.open) dlg.close();
};
dlg.addEventListener('close', () => {
  document.documentElement.style.overflow = '';
  if (/^#day-/.test(location.hash)) setHash('#itinerary');
  cards[shown].querySelector('.open').focus({ preventScroll: true });
});
$('d-close').onclick = () => dlg.close();
$('d-prev').onclick = () => turn(-1);
$('d-next').onclick = () => turn(1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
let sx = 0, sy = 0;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
dlg.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) turn(dx < 0 ? 1 : -1);
}, { passive: true });
addEventListener('hashchange', route);
const start = Math.max(0, today);
mark(start);
go(start, false);
route();
}

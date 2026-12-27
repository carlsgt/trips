{
const $ = id => document.getElementById(id);
const trip = window.TRIP, days = trip.days, theme = trip.theme, geo = window.TRIP_MAP, routes = geo.routes;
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
$('map').setAttribute('viewBox', geo.view);
$('map').innerHTML = `<defs><path id="land" d="${geo.land}"/><path id="borders" d="${geo.borders}"/></defs>
  <use href="#land" class="land"/><use href="#borders" class="borders"/>
  ${routes.map(line).join('')}${Object.keys(geo.places).map(k => pin(k)).join('')}`;

// A day's picture: its photo, or the whole trip area with the route up to that day
const art = (d, i) => {
  if (d.photo) return `<span class="pic"><img class="art" src="img/${d.photo}" alt="${d.alt}"></span>`;
  const lines = routes.filter(r => r.day <= i + 1).map(r => `<path class="route ${r.day === i + 1 ? 'now' : 'past'} ${r.kind}" d="${r.d}"/>`);
  const pins = Object.keys(geo.places).map(k => (d.places.includes(k) ? pin(k, 1.5, 'now') : pin(k, 1, seen(k, i) ? 'been' : '')));
  return `<span class="pic"><svg class="art" viewBox="${geo.view}" aria-hidden="true"><use href="#land" class="land"/><use href="#borders" class="borders"/>${lines.join('')}${pins.join('')}</svg></span>`;
};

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
  document.querySelectorAll('#map .route').forEach(r => {
    const n = +r.dataset.day, now = n === i + 1;
    r.classList.toggle('past', n < i + 1);
    r.classList.toggle('now', now);
    if (now && !calm.matches && !r.classList.contains('air')) {
      const len = r.getTotalLength();
      r.animate([{ strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 }], { duration: 900, easing: 'ease-out' });
    }
  });
  document.querySelectorAll('#map .pin').forEach(p => {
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
const fill = i => {
  const d = days[i];
  shown = i;
  $('day-art').innerHTML = art(d, i);
  const facts = [['Mass', d.mass], ['Meals', meals(d)], ['Overnight', d.overnight]].filter(f => f[1]);
  $('day-body').innerHTML = `<div class="when">${when(i)}</div><h2 id="day-t">${d.title}</h2>${noteButtons(d)}
    ${hasReadings(d) ? '<div class="tabs"><button type="button" data-tab-to="agenda">Agenda</button><button type="button" data-tab-to="readings">Readings</button></div>' : ''}
    <div class="agenda"><ol class="steps">${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}${NOTES_NONE[i + 1] ? `<p class="none">${NOTES_NONE[i + 1]}</p>` : ''}<p class="fine">${trip.caveat}</p></div>
    ${hasReadings(d) ? `<div class="readings${stops(d).length ? '' : ' only'}">${d.readings ? `<div class="listed"><h3>In the trip brochure</h3>${d.readings.map(source).join('')}</div>` : ''}${stops(d).map(k => `<h2>${inPlace(theme.heading, k)}</h2>${noteText(k)}`).join('')}</div>` : ''}`;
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
  const p = e.target.closest('[data-note]'); if (p) location.hash = `note-${p.dataset.note}`; });
const route = () => {
  const k = (location.hash.match(/^#note-(\w+)$/) || [])[1];
  if (k && theme && Object.hasOwn(NOTES, k)) return openNote(k);
  if (ndlg.open) ndlg.close();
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

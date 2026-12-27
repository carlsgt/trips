# Trip daily guide

A plain web page with no build step.

| File | What it holds |
| --- | --- |
| `trip.js` | Trip name, dates, wording, and the itinerary by day |
| `notes.js` | The sourced notes for each stop |
| `tools/area.js` | Trip area, places, and route lines |
| `index.html` | Browser title and link-preview description (first lines only) |
| `img/` | Photos |

After any change:

1. If `tools/area.js` changed, run `tools/make-map.js` (setup is at the top of that file). It writes `map.js`.
2. Run `node tools/check.js` and fix what it lists.
3. Run `sh stamp.sh`, so phones never mix a new page with older saved files.

Coastlines are from Natural Earth (public domain). The Inter font is under the license in `fonts/LICENSE`.

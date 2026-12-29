#!/bin/sh
# Run before every commit that changes a .css or .js file.
# Tags each file link in the .html files with the file's own fingerprint, so a phone
# never mixes a new page with an older saved script or stylesheet.
cd "$(dirname "$0")" || exit 1
for f in style.css map.js city.js trip.js notes.js app.js; do
  v=$(git hash-object "$f" | cut -c1-8)
  sed -i.bak -E "s#\"$f(\?v=[0-9a-f]+)?\"#\"$f?v=$v\"#" index.html restaurants.html
done
rm -f index.html.bak restaurants.html.bak

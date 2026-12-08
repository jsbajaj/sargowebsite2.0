// Precomputes the land dots for the globe (lat/lon pairs) so the browser does no map work at runtime.
// Run: node scripts/build-globe-dots.mjs  → writes src/data/globe-dots.json
import { writeFileSync } from 'fs';
import { createRequire } from 'module';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const land110 = require('world-atlas/land-110m.json');
const land = feature(land110, land110.objects.land);

const step = 1.6, out = [];
for (let lat = -82; lat <= 84; lat += step) {
  const ring = Math.max(1, Math.round((360 / step) * Math.cos(lat * Math.PI / 180)));
  for (let i = 0; i < ring; i++) {
    const lon = -180 + (i / ring) * 360;
    if (geoContains(land, [lon, lat])) out.push(+lat.toFixed(2), +lon.toFixed(2));
  }
}
writeFileSync(new URL('../src/data/globe-dots.json', import.meta.url), JSON.stringify(out));
console.log(`${out.length / 2} land dots written`);

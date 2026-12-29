'use strict';
const assert=require('node:assert/strict'),{measure,rgbAt,regions,html,presets}=require('./render.cjs'),p=require('./parameters.json'),a=require('../image-views/arches.json');
assert.equal(measure([1,0,-1],[240,150,60]),180);
assert.equal(measure(presets.Average,[240,150,60]),150);
assert.deepEqual(regions.edge.points.map(x=>rgbAt(a,x)),[[233,175,133],[233,137,76]]);
assert.deepEqual(regions.rock.points.map(x=>rgbAt(a,x)),[[139,64,65],[73,45,65]]);
for(const [k,want] of Object.entries({Red:[0,66],Blue:[57,0]})) assert.deepEqual(Object.values(regions).map(r=>Math.abs(measure(presets[k],rgbAt(a,r.points[0]))-measure(presets[k],rgbAt(a,r.points[1])))),want);
for(const q of Object.values(p))assert.ok(html(q,a).includes('<script>'));
console.log('PASS: dot products, actual source pixels, measurement differences, offline rendering');

'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),r=require('./render.cjs'),a=require('./arches.json');
const p=r.unpack(a),get=(x,y)=>p[y*a.width+x];
assert.equal(p.length,96*54);
assert.deepEqual(get(50,23),[233,137,76]);
assert.deepEqual(get(55,24),[73,45,65]);
assert.deepEqual(get(49,17),[233,175,133]);
assert.deepEqual(r.transform(get(50,23)),[76,61,46]);
assert.deepEqual(r.transform(get(49,17)),[133,106,80]);
for(const name of ['inspector','comparison','filter','opening']){
 const q=require('./'+name+'.json'),v=r.build(q,a);
 assert.ok(v.svg.includes('data-image="original"'));
 if(name==='filter'||name==='opening')assert.ok(v.svg.includes('data-image="filtered"'));
 assert.equal(v.width,600);
 assert.ok(!r.html(q,a).includes('<script src='));
}
console.log('PASS: exact source samples, filtered samples, four layout variants, offline HTML');

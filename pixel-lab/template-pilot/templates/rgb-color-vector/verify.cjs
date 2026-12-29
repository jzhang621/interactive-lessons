'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'),{svg,html,normalize}=require('./render.cjs');
const p=JSON.parse(fs.readFileSync(__dirname+'/parameters.json'));
for(const [rgb,h] of [[[255,140,0],'#ff8c00'],[[128,128,128],'#808080'],[[35,172,214],'#23acd6'],[[0,0,0],'#000000'],[[255,255,255],'#ffffff']]){
  const s=svg({...p,rgb});
  assert.ok(s.match(new RegExp('id="swatch"[^>]*fill="'+h+'"')));
  rgb.forEach((v,i)=>assert.ok(s.match(new RegExp('data-number="'+i+'"[^>]*>'+v+'</text>'))));
  assert.ok(s.includes('M386 56 H376 V217 H386'));
  assert.ok(s.includes('Gray'));
}
for(const invalid of [[256,0,0],[-1,0,0],[20.4,0,0],[0,1],['35',1,2]])assert.throws(()=>normalize({rgb:invalid}));
assert.equal(normalize({presets:[]}).presets.length,0);
assert.ok(!html({...p,editable:false}).includes('id="picker"'));
assert.ok(html({...p,presets:[{label:'<test>',rgb:[0,0,0]}]}).includes('&lt;test&gt;'));
assert.ok(!html({...p}).includes('<script src='));
console.log('PASS: five colors, vector entries, bracket geometry, gray preset, parameter validation, static mode, escaping, no external scripts');

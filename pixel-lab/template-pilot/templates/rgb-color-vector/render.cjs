'use strict';
// Pixel Lab RGB template. Dependency-free Node.js; the generated HTML is standalone.
const fs = require('node:fs');
const path = require('node:path');
const defaults = {
  rgb: [255,140,0],
  presets: [
    {label:'Black',rgb:[0,0,0]},{label:'Gray',rgb:[128,128,128]},
    {label:'White',rgb:[255,255,255]},{label:'Orange',rgb:[255,140,0]},
    {label:'Sepia',rgb:[255,204,153]},{label:'Teal',rgb:[0,178,178]}
  ],
  editable:true
};
const W=600,H=344;
function validateRGB(rgb) {
  if(!Array.isArray(rgb)||rgb.length!==3||rgb.some(v=>!Number.isInteger(v)||v<0||v>255))
    throw new Error('rgb must contain exactly three integers from 0 to 255');
  return rgb.slice();
}
function normalize(p={}) {
  const rgb=validateRGB(p.rgb??defaults.rgb);
  const presets=p.presets??defaults.presets;
  if(!Array.isArray(presets)||presets.length>6)throw new Error('presets must be an array of 0–6 entries');
  const checked=presets.map(x=>{
    if(!x||typeof x.label!=='string'||!x.label.trim()||x.label.length>16)throw new Error('preset labels must have 1–16 characters');
    return {label:x.label,rgb:validateRGB(x.rgb)};
  });
  if(p.editable!==undefined&&typeof p.editable!=='boolean')throw new Error('editable must be boolean');
  return {rgb,presets:checked,editable:p.editable??true};
}
const hex=rgb=>'#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join('');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function geometry(n){
  const spacing=89, start=W/2-(n-1)*spacing/2;
  return {swatch:{x:87,y:27,w:218,h:218},entries:[{x:421,y:82},{x:421,y:136},{x:421,y:190}],presets:Array.from({length:n},(_,i)=>({x:start+i*spacing,y:281}))};
}
function svg(params={},interactive=false){
  const p=normalize(params), g=geometry(p.presets.length), c=hex(p.rgb);
  const channel=['R','G','B'], tint=['#bc4e46','#427f52','#426eb4'];
  const rows=g.entries.map((e,i)=>`<text x="352" y="${e.y}" font-family="Arial,sans-serif" font-size="17" fill="${tint[i]}" text-anchor="middle" dominant-baseline="central">${channel[i]}</text><text data-number="${i}" x="${e.x}" y="${e.y}" text-anchor="middle" dominant-baseline="central" font-size="34" ${interactive?'visibility="hidden"':''}>${p.rgb[i]}</text>`).join('');
  const presets=g.presets.map((e,i)=>{
    const q=p.presets[i], active=hex(q.rgb)===c;
    return `<g data-preset="${i}"><rect data-selection="${i}" x="${e.x-30}" y="${e.y-20}" width="60" height="44" rx="8" fill="none" stroke="#25231f" stroke-width="1.6" ${active?'':'visibility="hidden"'}/><rect x="${e.x-25}" y="${e.y-15}" width="50" height="34" rx="5" fill="${hex(q.rgb)}" stroke="#aca99f" stroke-width="0.8"/><text x="${e.x}" y="${e.y+39}" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" fill="#5d5b53">${esc(q.label)}</text></g>`;
  }).join('');
  const edit=interactive?`<g pointer-events="none" transform="translate(282 222)"><circle r="13" fill="#faf9f4" stroke="#555248"/><path d="M-5 5 L-4 1 L4 -7 L7 -4 L-1 4 Z M2 -5 L5 -2" fill="none" stroke="#25231f" stroke-width="1.2" stroke-linejoin="round"/></g>`:'';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title"><title id="title">RGB color ${p.rgb.join(', ')} as a column vector</title><rect x="1" y="1" width="598" height="342" rx="15" fill="#faf9f4" stroke="#e1ded4"/><g font-family="Georgia,Times New Roman,serif" fill="#25231f"><rect id="swatch" x="${g.swatch.x}" y="${g.swatch.y}" width="${g.swatch.w}" height="${g.swatch.h}" rx="12" fill="${c}" stroke="#918e83" stroke-width="1"/>${edit}<path d="M386 56 H376 V217 H386 M456 56 H466 V217 H456" fill="none" stroke="#25231f" stroke-width="2.2"/>${rows}${presets}</g></svg>`;
}
function html(params={}) {
  const p=normalize(params),g=geometry(p.presets.length);
  const json=JSON.stringify(p).replace(/</g,'\\u003c');
  const style=(x,y,w,h)=>`left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%`;
  const controls = p.editable ? `<input class="picker" id="picker" type="color" value="${hex(p.rgb)}" aria-label="Choose any RGB color" style="${style(87,27,218,218)}">`+g.entries.map((e,i)=>`<input class="channel" data-entry="${i}" type="number" inputmode="numeric" min="0" max="255" step="1" value="${p.rgb[i]}" aria-label="${['Red','Green','Blue'][i]}" style="${style(e.x-35,e.y-20,70,40)}">`).join('')+g.presets.map((e,i)=>`<button class="preset" data-choice="${i}" aria-label="${esc(p.presets[i].label)}" aria-pressed="${hex(p.presets[i].rgb)===hex(p.rgb)}" style="${style(e.x-35,e.y-22,70,67)}"></button>`).join(''):'';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RGB color vector</title><style>*{box-sizing:border-box}body{margin:0;padding:12px;background:transparent;display:flex;justify-content:center;align-items:flex-start}.template{container-type:inline-size;position:relative;width:100%;max-width:600px;aspect-ratio:600/344;color:#25231f}.template svg{display:block;width:100%;height:auto}.template input,.template button{position:absolute;margin:0}.picker,.preset{opacity:0;cursor:pointer;border:0;padding:0}.picker:focus-visible,.preset:focus-visible{opacity:1;background:transparent;outline:2px solid #426eb4;outline-offset:2px}.picker:focus-visible::-webkit-color-swatch{background:transparent!important}.channel{padding:0;border:1px solid transparent;border-radius:4px;background:transparent;color:#25231f;text-align:center;font-family:Georgia,'Times New Roman',serif;font-size:5.67cqw;line-height:1;appearance:textfield}.channel::-webkit-inner-spin-button,.channel::-webkit-outer-spin-button{appearance:none;margin:0}.channel:hover,.channel:focus-visible{border-color:#a5a096;outline:none}.channel:focus-visible{background:#ffffff80}.preset:focus-visible{border-radius:7px}.sr{position:absolute;clip:rect(0,0,0,0);clip-path:inset(50%);width:1px;height:1px;overflow:hidden}</style></head><body><main class="template" aria-label="RGB color vector">${svg(p,p.editable)}${controls}<output class="sr" id="state" aria-live="polite">${p.rgb.join(', ')}</output></main><script>(()=>{const p=${json};if(!p.editable)return;const root=document.querySelector('.template'),picker=root.querySelector('#picker'),entries=[...root.querySelectorAll('[data-entry]')],choices=[...root.querySelectorAll('[data-choice]')];let rgb=p.rgb.slice();const toHex=v=>'#'+v.map(x=>x.toString(16).padStart(2,'0')).join('');const clamp=v=>Math.max(0,Math.min(255,Math.round(Number(v))));function set(next,editIndex=-1){rgb=next.map(clamp);const h=toHex(rgb);picker.value=h;root.querySelector('#swatch').setAttribute('fill',h);root.querySelector('#title').textContent='RGB color '+rgb.join(', ')+' as a column vector';root.querySelector('#state').textContent=rgb.join(', ');entries.forEach((el,i)=>{if(i!==editIndex||String(rgb[i])!==el.value)el.value=rgb[i]});choices.forEach((el,i)=>{const on=toHex(p.presets[i].rgb)===h;el.setAttribute('aria-pressed',String(on));root.querySelector('[data-selection="'+i+'"]').setAttribute('visibility',on?'visible':'hidden')})}picker.addEventListener('input',()=>set([1,3,5].map(i=>parseInt(picker.value.slice(i,i+2),16))));entries.forEach((el,i)=>{el.addEventListener('input',()=>{if(el.value===''||!Number.isFinite(Number(el.value)))return;const next=rgb.slice();next[i]=Number(el.value);set(next,i)});el.addEventListener('blur',()=>{el.value=rgb[i]})});choices.forEach((el,i)=>el.addEventListener('click',()=>set(p.presets[i].rgb)));set(rgb)})();</script></body></html>`;
}
module.exports={normalize,svg,html,defaults};
if(require.main===module){
  try {
    const args=process.argv.slice(2);
    const mode=args.shift();
    if(!['svg','html'].includes(mode)||!args[0]||!args[1])throw Error('Usage: node render.cjs svg|html input.json output.svg|output.html');
    const p=JSON.parse(fs.readFileSync(args[0],'utf8'));
    fs.writeFileSync(args[1],mode==='svg'?svg(p):html(p),'utf8');
  } catch(e){console.error(e.message);process.exitCode=1}
}

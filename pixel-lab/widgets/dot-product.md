# Widget: dot product

Shows a measurement vector, an input color, the three channel products and their sum.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Rebuild.** If you can't display this code, build the closest interactive version you can, with the same layout, labels, colors and numbers. Leave out the "Build check" line.
3. **Text.** If you can't show anything interactive, show the products and sum: 1 × 240 + 0 × 150 + (-1) × 60 = 180.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-weights` | Starting weights for red, green and blue | Three numbers from -1 to 1, separated by commas |
| `data-rgb` | Starting color | Three whole numbers from 0 to 255, separated by commas |

## Code

```html
<style>
#px{--r:var(--text-tint-red,#b3473e);--g:var(--text-tint-green,#3a7d55);--b:var(--text-tint-blue,#41689e);max-width:600px;margin:auto;padding:32px 16px;border:1px solid var(--border-strong,#ccc);border-radius:12px;background:var(--surface-2,#fff);color:var(--text-primary,#222);font:16px/1.4 system-ui,sans-serif;text-align:center}
#px .row{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center;margin:0 0 52px}
#px button{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--border-strong,#bbb);border-radius:8px;background:transparent;color:inherit;cursor:pointer}
#px button[aria-pressed=true]{outline:2px solid #5078ae}
#px .vec{position:relative;display:flex;gap:8px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}
#px .vec::before,#px .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}
#px .vec::before{left:0;border-right:0}
#px .vec::after{right:0;border-left:0}
#px .col{flex-direction:column;gap:2px}
#px .w{display:grid;gap:2px;font-size:13px}
#px .w input{width:60px;padding:4px;font:inherit;font-size:18px;text-align:center;border:1px solid var(--border-strong,#bbb);border-radius:6px;background:transparent;color:inherit}
#px .pick{position:relative;width:72px;height:72px;border-radius:12px;cursor:pointer}
#px .pick input{display:block;width:72px;height:72px;margin:0;padding:0;border:0;border-radius:12px;background:none;cursor:pointer;appearance:none;-webkit-appearance:none;overflow:hidden}
#px .pick input::-webkit-color-swatch-wrapper{padding:0}
#px .pick input::-webkit-color-swatch{border:1px solid rgba(0,0,0,.25);border-radius:12px}
#px .pick input::-moz-color-swatch{border:1px solid rgba(0,0,0,.25);border-radius:12px}
#px .pick svg{position:absolute;right:-8px;bottom:-8px;width:26px;height:26px;padding:5px;box-sizing:border-box;border:1px solid #bbb;border-radius:50%;background:#fff;color:#222;pointer-events:none}
#px .pick:hover,#px .pick:focus-within{outline:2px solid #5078ae;outline-offset:3px}
#px .sum{font-size:34px;font-weight:500;min-width:70px;font-variant-numeric:tabular-nums}
#px .terms{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center}
#px .term{padding:10px 4px;border-radius:8px;font-size:14px;font-variant-numeric:tabular-nums}
#px .term b{display:block;font-size:22px;font-weight:500}
#px-msg{font-size:13px;color:var(--text-danger,#a32d2d)}
#px-msg:not(:empty){margin:-34px 0 16px}
#px small{display:block;margin-top:32px;font-size:12px;color:var(--text-secondary,#666)}
</style>
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">
<div class="row" id="px-presets"></div>
<div class="row">
<div class="vec">
<label class="w" style="color:var(--r)">R<input id="px-w0" aria-label="Red weight" aria-describedby="px-msg"></label>
<label class="w" style="color:var(--g)">G<input id="px-w1" aria-label="Green weight" aria-describedby="px-msg"></label>
<label class="w" style="color:var(--b)">B<input id="px-w2" aria-label="Blue weight" aria-describedby="px-msg"></label>
</div>
<div style="display:flex;gap:18px;align-items:center"><label class="pick" title="Change color"><input type="color" id="px-color" aria-label="Change input color"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"></path></svg></label><div class="vec col"><span id="px-c0" style="color:var(--r)"></span><span id="px-c1" style="color:var(--g)"></span><span id="px-c2" style="color:var(--b)"></span></div></div>
<span style="font-size:22px">=</span><span class="sum" id="px-sum" aria-live="polite" aria-atomic="true"></span>
</div>
<div id="px-msg" aria-live="polite"></div>
<div class="terms">
<div class="term" style="background:var(--bg-tint-red,#f8ecea)"><span id="px-t0" style="color:var(--r)"></span><b id="px-p0"></b></div><span>+</span>
<div class="term" style="background:var(--bg-tint-green,#e9f3ed)"><span id="px-t1" style="color:var(--g)"></span><b id="px-p1"></b></div><span>+</span>
<div class="term" style="background:var(--bg-tint-blue,#eaf0f7)"><span id="px-t2" style="color:var(--b)"></span><b id="px-p2"></b></div>
</div>
<small id="px-check"></small>
</div>
<script>
(function px(){
const $=k=>document.getElementById('px-'+k),root=document.getElementById('px');
const hash=s=>{let h=7;for(const c of s.replace(/\s+/g,''))h=(h*31+c.codePointAt(0))%1679616;return h.toString(36).padStart(4,'0')};
const css=[...document.querySelectorAll('style')].map(s=>s.textContent).find(s=>s.includes('#px .term'))||'';
$('check').textContent='';
const check='Build check: code '+hash(px.toString())+' / style '+hash(css)+' / layout '+hash(root.innerHTML);
const nums=s=>s.split(',').map(Number),fmt=n=>Math.abs(n-1/3)<1e-9?'\u2153':String(Math.round(n*100)/100).replace('-','\u2212');
const presets={'Red':[1,0,0],'Green':[0,1,0],'Blue':[0,0,1],'Average':[1/3,1/3,1/3],'Red \u2212 blue':[1,0,-1]};
let w=nums(root.dataset.weights),c=nums(root.dataset.rgb);
const bad=[0,0,0];
function draw(){
let sum=0;
for(let i=0;i<3;i++){const p=w[i]*c[i];sum+=p;$('c'+i).textContent=c[i];$('p'+i).textContent=fmt(p);$('t'+i).textContent=fmt(w[i])+' \u00d7 '+c[i]}
$('sum').textContent=fmt(sum);
$('msg').textContent=bad.some(Boolean)?'Each weight needs a number from \u22121 to 1.':'';
for(const b of $('presets').children)b.setAttribute('aria-pressed',presets[b.textContent].every((v,i)=>v===w[i]));
}
function setWeights(v){w=[...v];w.forEach((x,i)=>{$('w'+i).value=fmt(x);bad[i]=0});draw()}
for(const name in presets){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>setWeights(presets[name]);$('presets').append(b)}
[0,1,2].forEach(i=>$('w'+i).oninput=e=>{const t=e.target.value.trim().replace('\u2212','-'),v=t==='\u2153'?1/3:Number(t);bad[i]=t===''||!(Math.abs(v)<=1);if(!bad[i])w[i]=v;draw()});
$('color').value='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
$('color').oninput=e=>{c=[1,3,5].map(k=>parseInt(e.target.value.slice(k,k+2),16));draw()};
setWeights(w);
$('check').textContent=check;
})();
</script>
```

End of widget file.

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
#px{max-width:600px;margin:auto;padding:16px;border:1px solid var(--border-strong,#ccc);border-radius:12px;background:var(--surface-2,#fff);color:var(--text-primary,#222);font:16px/1.4 system-ui,sans-serif;text-align:center}
#px .row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;margin:14px 0}
#px button{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--border-strong,#bbb);border-radius:8px;background:transparent;color:inherit;cursor:pointer}
#px button[aria-pressed=true]{outline:2px solid #5078ae}
#px .vec{display:flex;gap:8px;padding:8px 12px;border:solid currentColor;border-width:0 2px;border-radius:6px;font-size:20px}
#px .col{flex-direction:column;gap:2px}
#px .vec input{width:64px;padding:4px;font:inherit;font-size:18px;text-align:center;border:1px solid var(--border-strong,#bbb);border-radius:6px;background:transparent;color:inherit}
#px input[type=color]{width:60px;height:60px;padding:0;border:0;background:none;cursor:pointer}
#px .term{flex:1 1 120px;padding:10px 4px;border-top:4px solid;border-radius:4px}
#px b{display:block;font-size:22px;color:var(--text-primary,#222)}
#px .term span{color:var(--text-primary,#222)}
#px .sum{font-size:32px}
#px small{font-size:12px}
</style>
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">
<div class="row" id="px-presets"></div>
<div class="row">
<div class="vec"><input id="px-w0" aria-label="Red weight"><input id="px-w1" aria-label="Green weight"><input id="px-w2" aria-label="Blue weight"></div>
<span>·</span>
<input type="color" id="px-color" aria-label="Input color">
<div class="vec col"><span id="px-c0"></span><span id="px-c1"></span><span id="px-c2"></span></div>
<span>=</span>
<span class="sum" id="px-sum" aria-live="polite"></span>
</div>
<div id="px-msg" aria-live="polite"></div>
<div class="row">
<div class="term" style="border-color:#be5148"><span>Red</span><b id="px-p0"></b><span id="px-t0"></span></div>
<div class="term" style="border-color:#489064"><span>Green</span><b id="px-p1"></b><span id="px-t1"></span></div>
<div class="term" style="border-color:#5078ae"><span>Blue</span><b id="px-p2"></b><span id="px-t2"></span></div>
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
const nums=s=>s.split(',').map(Number),fmt=n=>String(Math.round(n*100)/100).replace('-','\u2212');
const presets={'Red':[1,0,0],'Green':[0,1,0],'Blue':[0,0,1],'Average':[1/3,1/3,1/3],'Red \u2212 Blue':[1,0,-1]};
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
[0,1,2].forEach(i=>$('w'+i).oninput=e=>{const t=e.target.value.trim().replace('\u2212','-'),v=Number(t);bad[i]=t===''||!(Math.abs(v)<=1);if(!bad[i])w[i]=v;draw()});
$('color').value='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
$('color').oninput=e=>{c=[1,3,5].map(k=>parseInt(e.target.value.slice(k,k+2),16));draw()};
setWeights(w);
$('check').textContent=check;
})();
</script>
```

End of widget file.

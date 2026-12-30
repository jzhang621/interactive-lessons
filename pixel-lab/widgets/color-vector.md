# Widget: color vector

Shows a color beside its RGB column vector. The learner can edit the numbers, click the swatch to pick a color, or choose a preset.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/color-vector.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the color and its vector, for example orange [255, 140, 0].

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="pc" data-rgb="255,140,0">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-rgb` | Starting color | Three whole numbers from 0 to 255, separated by commas |

## Code

```html
<style>
#pc{--r:var(--text-tint-red,#b3473e);--g:var(--text-tint-green,#3a7d55);--b:var(--text-tint-blue,#41689e);max-width:600px;margin:auto;padding:32px 16px;border:1px solid var(--border-strong,#ccc);border-radius:12px;background:var(--surface-2,#fff);color:var(--text-primary,#222);font:16px/1.4 system-ui,sans-serif;text-align:center}
#pc .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}
#pc button{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--border-strong,#bbb);border-radius:8px;background:transparent;color:inherit;cursor:pointer}
#pc button[aria-pressed=true]{outline:2px solid #5078ae}
#pc button{display:flex;gap:7px;align-items:center;padding:6px 10px}
#pc button i{width:14px;height:14px;border:1px solid #888;border-radius:4px}
#pc .vec{position:relative;display:grid;gap:10px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}
#pc .vec::before,#pc .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}
#pc .vec::before{left:0;border-right:0}
#pc .vec::after{right:0;border-left:0}
#pc label{position:relative;display:block}
#pc .vec span{position:absolute;left:-36px;top:7px;font-size:15px}
#pc .vec input{display:block;width:72px;padding:4px;box-sizing:border-box;font:inherit;text-align:center;border:1px solid var(--border-strong,#bbb);border-radius:6px;background:transparent;color:inherit}
#pc .vec input[aria-invalid=true]{border-color:var(--text-danger,#a32d2d)}
#pc .pick{width:144px;height:144px;border-radius:12px}
#pc .pick input{display:block;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:12px;background:none;cursor:pointer;appearance:none;overflow:hidden}
#pc .pick input::-webkit-color-swatch-wrapper{padding:0}
#pc .pick input::-webkit-color-swatch{border:1px solid rgba(128,128,128,.6);border-radius:12px}
#pc .pick input::-moz-color-swatch{border:1px solid rgba(128,128,128,.6);border-radius:12px}
#pc .pick svg{position:absolute;right:-8px;bottom:-8px;width:30px;height:30px;padding:6px;box-sizing:border-box;border:1px solid #bbb;border-radius:50%;background:#fff;color:#222;pointer-events:none}
#pc .pick:hover,#pc .pick:focus-within{outline:2px solid #5078ae;outline-offset:3px}
#pc-msg{min-height:18px;margin-top:20px;font-size:13px;color:var(--text-danger,#a32d2d)}
</style>
<div id="pc" data-rgb="255,140,0">
<div class="row" id="pc-presets"></div>
<div class="row" style="gap:68px;margin-top:48px">
<label class="pick" title="Change color"><input type="color" id="pc-color" aria-label="Change color"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z"></path></svg></label>
<div class="vec">
<label style="color:var(--r)"><span>R</span><input id="pc-c0" inputmode="numeric" aria-label="Red" aria-describedby="pc-msg"></label>
<label style="color:var(--g)"><span>G</span><input id="pc-c1" inputmode="numeric" aria-label="Green" aria-describedby="pc-msg"></label>
<label style="color:var(--b)"><span>B</span><input id="pc-c2" inputmode="numeric" aria-label="Blue" aria-describedby="pc-msg"></label>
</div>
</div>
<div id="pc-msg" aria-live="polite"></div>
</div>
<script>
(function pc(){
const $=k=>document.getElementById('pc-'+k),root=document.getElementById('pc');
const presets={Black:[0,0,0],Gray:[128,128,128],White:[255,255,255],Orange:[255,140,0],Sepia:[255,204,153],Teal:[0,178,178]};
let c=root.dataset.rgb.split(',').map(Number);
const bad=[0,0,0];
function draw(){
$('color').value='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
bad.forEach((b,i)=>$('c'+i).setAttribute('aria-invalid',!!b));
$('msg').textContent=bad.some(Boolean)?'Each value needs a whole number from 0 to 255.':'';
for(const b of $('presets').children)b.setAttribute('aria-pressed',presets[b.textContent].every((v,i)=>v===c[i]&&!bad[i]));
}
function setColor(v){c=[...v];c.forEach((x,i)=>{$('c'+i).value=x;bad[i]=0});draw()}
for(const name in presets){const b=document.createElement('button'),i=document.createElement('i');b.type='button';i.style.background='rgb('+presets[name]+')';b.append(i,name);b.onclick=()=>setColor(presets[name]);$('presets').append(b)}
[0,1,2].forEach(i=>$('c'+i).oninput=e=>{const t=e.target.value.trim();bad[i]=!/^\d+$/.test(t)||+t>255;if(!bad[i])c[i]=+t;draw()});
$('color').oninput=e=>setColor([1,3,5].map(k=>parseInt(e.target.value.slice(k,k+2),16)));
setColor(c);
})();
</script>
```

End of widget file.

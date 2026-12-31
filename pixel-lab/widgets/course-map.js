(()=>{
const LESSONS=[
{t:'Represent an image',s:'Vectors and transformations',u:["What we're building",'Colors as vectors','Images as grids of vectors','Filters as transformations']},
{t:'Choose what to capture',s:'Measurement vectors and dot products',u:['Measuring a color','Measuring an image'],lab:'Design your own measurement vector'},
{t:'Give measurements color',s:'Color profiles and scalar multiplication',u:['From measurements to colors','Representing a color scale'],lab:'Build your own filter'},
{t:'Combine color effects',s:'Matrices and matrix-vector multiplication',u:['Combining filters','Adding colors','Expanding our palette','Representing our filter as a matrix','Reading the rows'],lab:'Build your own matrix filter'}
];
const LOGO=['#E8AE78','#DB9747','#AED2D8','#B8A283','#F1C27C','#6AA9BD','#DB9747','#6FA9BC','#357C9C'];
const FLASK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8M10 3v6L5 19a1.5 1.5 0 0 0 1.4 2h11.2A1.5 1.5 0 0 0 19 19L14 9V3M7.5 15h9"/></svg>';
const CSS=`.pixel-map{color-scheme:light dark;--line:light-dark(#e4e4e0,#484848);--paper:light-dark(white,#222);--ink:light-dark(#1c1c1a,#efefe9);--mut:light-dark(#696965,#b6b6b0);--soft:light-dark(#f4f4f3,#333);--teal:light-dark(#0d9488,#2bb5a7);--tint:light-dark(#dff3f1,#123f3b);--tint-ink:light-dark(#0b5f58,#8fe0d6);font:14px/1.35 system-ui;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:20px;max-width:720px;margin:auto;text-align:left}
:where(.dark,[data-theme="dark"],[data-color-scheme="dark"]) .pixel-map{color-scheme:dark}
:where(.light,[data-theme="light"],[data-color-scheme="light"]) .pixel-map{color-scheme:light}
.pixel-map,.pixel-map *{box-sizing:border-box}
.pixel-map p{margin:0}
.pixel-map .sub{font-size:13px;color:var(--mut)}
.pixel-map .top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:24px}
.pixel-map .logo{display:grid;grid-template-columns:repeat(3,16px);gap:2px}
.pixel-map .logo i{height:16px;border-radius:2px}
.pixel-map .les{border-top:1px solid var(--line);padding:24px 0}
.pixel-map .les:last-child{padding-bottom:0}
.pixel-map.solo .les{border:0;padding:0}
.pixel-map .hd{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.pixel-map .num{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;font-size:22px;font-weight:500;background:var(--soft);flex:none}
.pixel-map .num.done{color:var(--teal)}
.pixel-map .num.on{background:#0d8076;color:white}
.pixel-map .row{padding:9px 10px;margin:0 -10px;border-radius:8px;color:var(--mut)}
.pixel-map .row.on,.pixel-map .lab.on{background:var(--tint);color:var(--tint-ink)}
.pixel-map .row.on{font-weight:500}
.pixel-map .lab{border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:8px}
.pixel-map .lab.on{border-color:var(--teal)}
.pixel-map .lab.on .sub{color:inherit}
.pixel-map .kick{display:flex;align-items:center;gap:8px}
.pixel-map .lab p+p{margin-top:6px}`;
function draw(root){
root.dataset.ready='1';
const [cl,cu]=String(root.dataset.current||'1.1').split('.').map(Number);
const finished=root.dataset.finished==='true',solo=root.dataset.view==='lesson';
root.classList.toggle('solo',solo);
const cls=(l,n)=>!finished&&l===cl&&n===cu?' on" aria-current="step':'';
const lesson=(L,l)=>{
const units=L.u.map((u,k)=>`<div class="row${cls(l,k+1)}">${l}.${k+1} ${u}</div>`).join('');
const lab=L.lab?`<div class="lab${cls(l,L.u.length+1)}"><p class="sub kick">${FLASK}PUT IT INTO PRACTICE</p><p style="font-weight:500">${L.lab}</p></div>`:'';
return `<section class="les"><div class="hd"><span class="num ${l<cl||(l===cl&&finished)?'done':l===cl?'on':''}">${l}</span><div><p style="font-size:22px;font-weight:500">${L.t}</p><p class="sub">${L.s}</p></div></div>${units}${lab}</section>`};
root.innerHTML=(solo?'':`<div class="top"><div><p style="font-size:32px;font-weight:500">Pixel Lab</p><p class="sub">Use linear algebra to build a basic image editor.</p></div><div class="logo" aria-hidden="true">${LOGO.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div>`)+LESSONS.map((L,l)=>solo&&l+1!==cl?'':lesson(L,l+1)).join('');
}
if(!document.getElementById('pixel-map-css')){const s=document.createElement('style');s.id='pixel-map-css';s.textContent=CSS;document.head.appendChild(s)}
document.querySelectorAll('.pixel-map:not([data-ready])').forEach(draw);
})();

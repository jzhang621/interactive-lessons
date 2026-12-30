(()=>{
const LESSONS=[
{t:'Represent an image',s:'Vectors and transformations',u:["What we're building",'Colors as vectors','Images as grids of vectors','Filters as transformations']},
{t:'Choose what to capture',s:'Measurement vectors and dot products',u:['Measuring a color','Measuring an image'],lab:['Design your own measurement vector','Choose which image details stand out.']},
{t:'Give measurements color',s:'Color profiles and scalar multiplication',u:['From measurements to colors','Representing a color scale'],lab:['Build your own filter','Design a filter using two vectors.']},
{t:'Combine color effects',s:'Matrices and matrix-vector multiplication',u:['Combining filters','Adding colors','Expanding our palette','Representing our filter as a matrix','Reading the rows'],lab:['Build your own matrix filter','Design more expressive filters by editing a matrix.']}
];
const LOGO=['#E8AE78','#DB9747','#AED2D8','#B8A283','#F1C27C','#6AA9BD','#DB9747','#6FA9BC','#357C9C'];
const FLASK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8M10 3v6L5 19a1.5 1.5 0 0 0 1.4 2h11.2A1.5 1.5 0 0 0 19 19L14 9V3M7.5 15h9"/></svg>';
const CSS=`.pixel-map{color-scheme:light dark;--line:light-dark(#e4e4e0,#484848);--paper:light-dark(white,#222);--ink:light-dark(#1c1c1a,#efefe9);--mut:light-dark(#696965,#b6b6b0);--soft:light-dark(#f4f4f3,#333);--teal:light-dark(#0d9488,#2bb5a7);font:14px/1.35 system-ui;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:20px 16px;max-width:720px;margin:auto;text-align:left}
.pixel-map,.pixel-map *{box-sizing:border-box}
.pixel-map p{margin:0}
.pixel-map .sub{font-size:13px;color:var(--mut)}
.pixel-map .top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:24px}
.pixel-map .logo{display:grid;grid-template-columns:repeat(3,16px);gap:2px}
.pixel-map .logo i{height:16px;border-radius:2px}
.pixel-map .les{border-top:1px solid var(--line);padding:24px 0}
.pixel-map .les:last-child{padding-bottom:0}
.pixel-map.solo .les{border:0;padding:0}
.pixel-map .hd{display:flex;gap:12px;align-items:center;margin-bottom:8px}
.pixel-map .num{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;font-size:22px;font-weight:600;background:var(--soft);flex:none}
.pixel-map .num.done{color:var(--teal)}
.pixel-map .num.on{background:#0d8076;color:white}
.pixel-map .unit{display:grid;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;min-height:38px;position:relative}
.pixel-map .unit:before{content:"";position:absolute;left:25px;top:0;bottom:0;width:2px;background:var(--line)}
.pixel-map .dot{width:8px;height:8px;border-radius:50%;background:#9a9aab;margin-left:22px;position:relative}
.pixel-map .done .dot,.pixel-map .on .dot{background:var(--teal)}
.pixel-map .on .dot{outline:5px solid #0d948833}
.pixel-map .row,.pixel-map .lab{font:inherit;color:var(--mut);background:none;border:0;text-align:left;width:100%;min-height:36px;padding:8px;border-radius:4px;display:block}
.pixel-map button{cursor:pointer}
.pixel-map button:hover,.pixel-map .on .row{background:var(--soft)}
.pixel-map .on .row{color:var(--ink);font-weight:600}
.pixel-map .here{font-size:13px;color:light-dark(#176c36,#7fd39a);margin-left:12px}
.pixel-map .lab{color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:12px;margin:8px 0 0 28px;width:calc(100% - 28px)}
.pixel-map .lab.on{border:2px solid var(--teal)}
.pixel-map .lab.on .kick,.pixel-map .lab.done .kick{color:var(--teal)}
.pixel-map .kick{display:flex;align-items:center;gap:8px}
.pixel-map .kick .here{margin-left:auto}
.pixel-map .lab p+p{margin-top:8px}`;
function draw(root){
root.dataset.ready='1';
const [cl,cu]=String(root.dataset.current||'0.1').split('.').map(Number);
const finished=root.dataset.finished==='true',solo=root.dataset.view==='lesson',ask=typeof window.sendPrompt==='function';
root.classList.toggle('solo',solo);
const here='<span class="here">You are here</span>';
const state=(l,n)=>l<cl||(l===cl&&(n<cu||(finished&&n===cu)))?'done':l===cl&&n===cu?'on':'';
const lesson=(L,l)=>{
const tag=ask&&l===cl?'button':'div',go=n=>ask&&l===cl?` type="button" data-go="${l}.${n}"`:'';
const units=L.u.map((u,k)=>{const s=state(l,k+1);return `<div class="unit ${s}"${s==='on'?' aria-current="step"':''}><span class="dot"></span><${tag} class="row"${go(k+1)}${s==='done'?` aria-label="${l}.${k+1} ${u}, done"`:''}>${l}.${k+1} ${u}</${tag}>${s==='on'?here:''}</div>`}).join('');
const n=L.u.length+1,s=state(l,n);
const lab=L.lab?`<${tag} class="lab ${s}"${go(n)}${s==='on'?' aria-current="step"':''}><p class="sub kick">${FLASK}PUT IT INTO PRACTICE${s==='on'?here:s==='done'?'<span class="here">Done</span>':''}</p><p style="font-weight:600">${L.lab[0]}</p><p class="sub">${L.lab[1]}</p></${tag}>`:'';
return `<section class="les"><div class="hd"><span class="num ${l<cl?'done':l===cl?'on':''}">${l}</span><div><p style="font-size:22px;font-weight:600">${L.t}</p><p class="sub">${L.s}</p></div></div>${units}${lab}</section>`};
root.innerHTML=(solo?'':`<div class="top"><div><p style="font-size:32px;font-weight:600">Pixel Lab</p><p class="sub">Build an image editor with linear algebra.</p></div><div class="logo" aria-hidden="true">${LOGO.map(c=>`<i style="background:${c}"></i>`).join('')}</div></div>`)+LESSONS.map((L,l)=>solo&&l!==cl?'':lesson(L,l)).join('');
root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>window.sendPrompt('Take me to '+b.dataset.go));
}
if(!document.getElementById('pixel-map-css')){const s=document.createElement('style');s.id='pixel-map-css';s.textContent=CSS;document.head.appendChild(s)}
document.querySelectorAll('.pixel-map:not([data-ready])').forEach(draw);
})();

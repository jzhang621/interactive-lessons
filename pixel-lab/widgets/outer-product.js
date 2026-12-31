(()=>{
const root=document.getElementById('op'),style=document.createElement('style');
style.textContent="#op{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:16px 16px 28px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#op .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}\n#op button,#op select{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--pl-control-border);border-radius:8px;background:var(--pl-surface);color:inherit;cursor:pointer}\n#op button[aria-pressed=true]{outline:2px solid #5078ae}\n#op .cap{font-size:13px;color:var(--pl-muted)}\n#op .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:42px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}\n#op .vec::before,#op .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#op .vec::before{left:0;border-right:0}\n#op .vec::after{right:0;border-left:0}\n#op .sw{box-sizing:border-box;width:56px;height:56px;border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#op .op{font-size:22px}\n#op .ends{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:var(--pl-muted)}\n#op .mat{width:auto;grid-template-columns:repeat(3,minmax(2em,1fr));gap:4px;font-size:16px;padding:6px 10px}\n#op .vec{font-size:16px}\n#op .mat span{padding:5px;border-radius:4px}\n#op .active{background:light-dark(#dcf3ed,#144d46)}\n#op .math{margin:22px auto;gap:12px}\n#op .line{display:flex;width:auto;gap:12px}\n#op .result{border-top:1px solid var(--pl-border);padding-top:18px;margin-top:18px}\n#op .group{display:grid;gap:8px;justify-items:center}\n@media(max-width:440px){#op{padding:16px 8px}#op .math{gap:6px}#op .mat{padding:5px 6px;gap:1px;font-size:14px}#op .vec:not(.mat){padding:5px 8px;width:auto;font-size:14px}#op .mat span{padding:3px}#op .sw{height:32px;width:32px}}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #op{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #op{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"row\" id=\"op-presets\"></div>\n<div class=\"row math\">\n<div class=\"group\"><div class=\"vec\" id=\"op-c\"></div><div class=\"cap\">Color profile c</div></div>\n<span>×</span><div class=\"group\"><div class=\"vec line\" id=\"op-r\"></div><div class=\"cap\">Measurement rᵀ</div></div>\n<span>=</span><div class=\"group\"><div class=\"vec mat\" id=\"op-a\"></div><div class=\"cap\">Filter A</div></div>\n</div>\n<div id=\"op-note\" class=\"cap\" aria-live=\"polite\"></div>\n<div class=\"result\">Matrix-vector multiplication</div>\n<div class=\"row math\"><div class=\"vec mat\" id=\"op-copy\"></div><div class=\"vec\" id=\"op-x\"></div><span>=</span><div class=\"vec\" id=\"op-y\"></div><div class=\"sw\" id=\"op-swatch\"></div></div>\n<div class=\"cap\" id=\"op-check\"></div>\n";
})();
(function outerProduct(){
const root=document.getElementById('op'),get=id=>document.getElementById('op-'+id);
const c=[1,.6,.2],x=[0,60,195],weights={Red:[1,0,0],Green:[0,1,0],Blue:[0,0,1],Average:[1/3,1/3,1/3]};
function cells(id,values,highlight=false){
 get(id).replaceChildren(...values.map((v,i)=>{
  const span=document.createElement('span');
  span.textContent=({[1/3]:'⅓',[.2/3]:'1/15'})[v]||String(Math.round(v*1000)/1000);
  if(highlight&&v!==0)span.className='active';
  if(values.length===3)span.style.color='var(--'+'rgb'[i]+')';
  return span;
 }));
}
function draw(name){
 const r=weights[name],a=c.flatMap(v=>r.map(k=>k*v));
 const y=c.map((_,i)=>x.reduce((s,v,j)=>s+v*a[3*i+j],0));
 cells('c',c);cells('r',r);cells('a',a,true);cells('copy',a,true);cells('x',x);cells('y',y);
 get('swatch').style.background='rgb('+y.join(',')+')';
 get('note').textContent=name==='Average'?'Each column is one third of the Marigold profile.':'The '+name.toLowerCase()+' channel scales the highlighted column. The other two channels contribute zero.';
 get('check').textContent='The same result by measuring and scaling: '+Math.round(x.reduce((s,v,i)=>s+v*r[i],0))+' × [1, 0.6, 0.2] = ['+y.map(v=>Math.round(v)).join(', ')+']';
 for(const b of get('presets').children)b.setAttribute('aria-pressed',b.textContent===name);
}
for(const name of Object.keys(weights)){
 const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>draw(name);get('presets').append(b);
}
draw(Object.hasOwn(weights,root.dataset.measure)?root.dataset.measure:'Blue');
})();

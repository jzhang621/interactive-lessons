(()=>{
const root=document.getElementById('cs'),style=document.createElement('style');
style.textContent="#cs{--r:var(--text-tint-red,#b3473e);--g:var(--text-tint-green,#3a7d55);--b:var(--text-tint-blue,#41689e);max-width:640px;margin:auto;padding:28px 20px;border:1px solid var(--border-strong,#ccc);border-radius:12px;background:var(--surface-2,#fff);color:var(--text-primary,#222);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#cs .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}\n#cs button,#cs select{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--border-strong,#bbb);border-radius:8px;background:var(--surface-2,#fff);color:inherit;cursor:pointer}\n#cs button[aria-pressed=true]{outline:2px solid #5078ae}\n#cs .cap{font-size:13px;color:var(--text-secondary,#666)}\n#cs .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:42px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}\n#cs .vec::before,#cs .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#cs .vec::before{left:0;border-right:0}\n#cs .vec::after{right:0;border-left:0}\n#cs .sw{box-sizing:border-box;width:56px;height:56px;border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#cs .op{font-size:22px}\n#cs .ends{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:var(--text-secondary,#666)}\n#cs .five{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;justify-items:center}\n#cs .five .sw{width:100%;height:52px;margin-bottom:12px;border-radius:8px}\n#cs .five>div{display:grid;justify-items:center;width:100%}\n#cs .five .vec{width:34px;padding:6px 12px;font-size:16px;gap:0}\n@media(max-width:480px){#cs .five{gap:3px}#cs .five .vec{width:28px;padding:6px 9px;font-size:14px}}\n";
document.head.append(style);
root.innerHTML="<div class=\"five\" id=\"cs-five\"></div>\n";
})();
(function cs(){
const $=k=>document.getElementById('cs-'+k),root=document.getElementById('cs');
const nums=s=>s.split(',').map(t=>t.trim()==='1/3'?1/3:Number(t)),fmt=n=>(Math.abs(n-1/3)<1e-9?'\u2153':String(Math.round(n*100)/100)).replace('-','\u2212');
const show=v=>Math.max(0,Math.min(255,Math.round(v))),rgb=c=>'rgb('+c+')',same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-9);
const cells=c=>c.map((v,i)=>'<span style="color:var(--'+'rgb'[i]+')">'+fmt(v)+'</span>').join('');
const c=nums(root.dataset.profile),shade=n=>c.map(v=>show(v*n));
$('five').innerHTML=[0,64,128,192,255].map(n=>'<div><div class="sw" style="background:'+rgb(shade(n))+'"></div><div class="vec">'+cells(shade(n))+'</div></div>').join('');
})();

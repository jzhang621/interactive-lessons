(()=>{
const root=document.getElementById('rb'),style=document.createElement('style');
style.textContent="#rb{color-scheme:light dark;--sf:light-dark(#fff,#232322);--ink:light-dark(#222,#eeeee9);--mut:light-dark(#666,#babbb7);--ln:light-dark(#ccc,#535350);--card:light-dark(#f4f4f1,#30302e);--hl:light-dark(#e0ebfc,#263d5c);--hb:light-dark(#5078ae,#85b7eb);max-width:640px;margin:auto;padding:24px 16px;box-sizing:border-box;border:1px solid var(--ln);border-radius:12px;background:var(--sf);color:var(--ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#rb .top,#rb .calc{display:flex;align-items:center;justify-content:center;gap:12px}\n#rb .lab{display:grid;grid-auto-rows:44px;gap:4px}\n#rb button{min-width:92px;border:1px solid var(--ln);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px;cursor:pointer}\n#rb button[aria-pressed=true]{background:var(--hl);border-color:var(--hb);box-shadow:inset 0 0 0 2px var(--hb),inset 0 0 0 99px var(--hl);font-weight:600}\n#rb button:focus-visible{outline:3px solid var(--hb);outline-offset:2px}\n#rb .br{position:relative;display:grid;grid-auto-rows:44px;gap:4px;padding:2px 8px;font:20px/1 Georgia,serif;font-variant-numeric:tabular-nums}\n#rb .br::before,#rb .br::after{content:'';position:absolute;top:0;bottom:0;width:6px;border:1.5px solid currentColor}\n#rb .br::before{left:0;border-right:0}\n#rb .br::after{right:0;border-left:0}\n#rb .r{display:grid;grid-template-columns:repeat(3,52px);align-items:center;border-radius:4px}\n#rb .on{background:var(--hl)}\n#rb .c span{display:flex;align-items:center;justify-content:center;width:52px;border-radius:4px}\n#rb .cap{font-size:13px;color:var(--mut);margin-bottom:8px}\n#rb .picks{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:20px}\n#rb .picks button{padding:8px 14px}\n#rb .calc{margin-top:24px}\n#rb .calc{gap:8px 10px;flex-wrap:wrap;padding-top:20px;border-top:1px solid var(--ln)}\n#rb .calc .br{font:14px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;grid-auto-rows:20px;gap:0;text-align:center}\n#rb .calc .r{grid-template-columns:repeat(3,26px)}\n#rb .calc .c span{width:30px}\n#rb .terms{font-size:14px;line-height:20px;color:var(--mut);white-space:nowrap;font-variant-numeric:tabular-nums}\n#rb .terms b{color:var(--ink);font-weight:600}\n@media(max-width:560px){#rb{padding:16px 10px}#rb .top{gap:6px}#rb button{min-width:0;padding:0 6px;font-size:12px}#rb .top .br{font-size:15px;padding:2px 4px}#rb .top .r{grid-template-columns:repeat(3,29px)}#rb .top .c span{width:34px}}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #rb{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #rb{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"picks\" id=\"rb-p\"></div>\n<div class=\"top\">\n<div><div class=\"cap\">&nbsp;</div><div class=\"lab\" id=\"rb-b\"></div></div>\n<div><div class=\"cap\">Filter matrix</div><div class=\"br\" id=\"rb-m\"></div></div>\n<div><div class=\"cap\">Input</div><div class=\"br c\" id=\"rb-i\"></div></div>\n<div><div class=\"cap\">&nbsp;</div>=</div>\n<div><div class=\"cap\">Output</div><div class=\"br c\" id=\"rb-o\"></div></div>\n</div>\n<div class=\"calc\" id=\"rb-c\" aria-live=\"polite\"></div>\n";
})();
(function rb(){
const M=[[1,0,0],[.6,0,.4],[0,0,1]],N=['Red out','Green out','Blue out'],$=i=>document.getElementById('rb-'+i);
const P=[['Pale ground',[250,195,170]],['Orange deposits',[255,150,15]],['Blue water',[0,60,195]]];
const spans=a=>a.map(x=>'<span>'+x+'</span>').join('');
let k=1,p=0;
$('p').innerHTML=P.map((x,i)=>'<button type="button" data-i="'+i+'">'+x[0]+'</button>').join('');
$('b').innerHTML=N.map((n,i)=>'<button type="button" data-i="'+i+'">'+n+'</button>').join('');
function draw(){
const v=P[p][1],out=M.map(r=>Math.round(r.reduce((s,w,i)=>s+w*v[i],0)));
$('i').innerHTML=spans(v);
[...$('p').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===p));
[...$('b').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
$('m').innerHTML=M.map((r,i)=>'<div class="r'+(i===k?' on':'')+'">'+spans(r)+'</div>').join('');
$('o').innerHTML=out.map((x,i)=>'<span class="'+(i===k?'on':'')+'">'+x+'</span>').join('');
$('c').innerHTML='<div class="br"><div class="r on">'+spans(M[k])+'</div></div><div class="br c">'+spans(v)+'</div><div class="terms">= '+M[k].map((w,i)=>w+' × '+v[i]).join(' + ')+' = <b>'+out[k]+'</b></div>';
}
$('b').onclick=e=>{const i=e.target.dataset.i;if(i){k=+i;draw()}};
$('p').onclick=e=>{const i=e.target.dataset.i;if(i){p=+i;draw()}};
draw();
})();

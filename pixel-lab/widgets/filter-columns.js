(()=>{
const root=document.getElementById('pack34'),style=document.createElement('style');
style.textContent="#pack34{color-scheme:light dark;--line:light-dark(#deded9,#555);--paper:light-dark(white,#222);--ink:light-dark(#242420,#efefe9);--mut:light-dark(#696965,#b6b6b0);font:14px system-ui;color:var(--ink);text-align:center;container-type:inline-size;max-width:660px;margin:auto}\n#pack34 *{box-sizing:border-box}\n#pack34 button{color:inherit;background:var(--paper);font:inherit;cursor:pointer;border:1px solid var(--line);border-radius:6px;padding:7px 10px}\n#pack34 button[aria-pressed=true]{background:var(--ink);color:var(--paper)}\n#pack34 .controls{display:flex;justify-content:center;gap:5px;margin-bottom:20px}\n#pack34 .plan{display:grid;grid-template-columns:repeat(3,1fr) .64fr .26fr .67fr;align-items:center;justify-items:center;row-gap:7px;width:95%;margin:auto;max-width:565px;font:clamp(16px,3.5cqw,21px) Georgia,serif}\n#pack34 small{font:12px system-ui;color:var(--mut)}\n#pack34 .v,#pack34 .matrix{display:grid;position:relative;gap:2px;padding:4px 7px}\n#pack34 .v:before,#pack34 .v:after,#pack34 .matrix:before,#pack34 .matrix:after{content:\"\";width:5px;position:absolute;inset:0 auto 0 0;border:1.5px solid;border-right:0}\n#pack34 .v:after,#pack34 .matrix:after{left:auto;right:0;transform:rotate(180deg)}\n#pack34 .v span,#pack34 .matrix span{line-height:1.38;min-width:2em;text-align:center;border-radius:4px}\n#pack34 .matrix{grid-column:1/4;grid-template-columns:repeat(3,1fr);width:100%;justify-items:center;padding-inline:0;column-gap:0}\n#pack34 .t0{background:light-dark(#ffebc9,#674317)}\n#pack34 .t1{background:light-dark(#eeeeeb,#454542)}\n#pack34 .t2{background:light-dark(#ddecff,#24456c)}\n#pack34 .term{display:flex;align-items:center;position:relative;width:100%;justify-content:center;gap:4px;flex-direction:column}\n#pack34 .factor{padding:2px 6px;border-radius:4px}\n#pack34 .plus{position:absolute;right:0;transform:translateX(50%)}\n#pack34 .sw{width:27px;height:27px;border-radius:5px;box-shadow:inset 0 0 0 1px #8884;display:inline-block}\n#pack34 .down{font:22px system-ui;color:var(--mut)}\n#pack34 .eq{grid-column:5}\n#pack34 .result{grid-column:6}\n#pack34 .pin{display:flex;align-items:center;gap:6px}\n@container(max-width:460px){#pack34 .plan{width:100%}#pack34 .v{padding:3px 4px}#pack34 button{font-size:12px;padding:7px 5px}#pack34 small{font-size:11px}#pack34 .sw{width:22px;height:22px}}\n";
document.head.append(style);
root.innerHTML="<div class=\"controls\"><button>Pale ground</button><button>Orange deposits</button><button>Blue water</button></div>\n<div class=\"plan\" aria-live=\"polite\"></div>\n";
})();
(()=>{
const root=document.getElementById('pack34'),bs=[...root.querySelectorAll('button')],plan=root.querySelector('.plan');
const P=[[1,.6,0],[0,0,0],[0,.4,1]],samples=[[250,195,170],[255,150,15],[0,60,195]];
const box=(v,i)=>'<span class="t'+i+'">'+v+'</span>',vec=(v,c=-1)=>'<div class="v">'+v.map((n,i)=>box(n,c===3?i:c)).join('')+'</div>',sw=v=>'<i class="sw" style="background:rgb('+v.join(',')+')"></i>';
function draw(k){
const x=samples[k],layers=P.map((p,i)=>p.map(n=>Math.round(n*x[i]))),y=x.map((_,i)=>layers.reduce((s,v)=>s+v[i],0));
bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
plan.innerHTML=['Red','Green','Blue'].map(s=>'<small>'+s+' input</small>').join('')+'<small class="result">Output</small>'+
P.map((p,i)=>'<div class="term"><div><span class="factor t'+i+'">'+x[i]+'</span> ×</div>'+vec(p,i)+(i<2?'<span class="plus">+</span>':'')+'</div>').join('')+
'<span class="eq">=</span>'+vec(y)+layers.map(sw).join('')+'<span class="result">'+sw(y)+'</span>'+
'<span class="down">↓</span>'.repeat(3)+'<div style="grid-column:1/4"><small>Filter matrix</small></div><small>Input</small><small class="result">Output</small>'+
'<div class="matrix">'+[0,1,2].map(i=>P.map((p,j)=>box(p[i],j)).join('')).join('')+'</div>'+vec(x,3)+'<span>=</span>'+vec(y)+'<span style="grid-column:4">'+sw(x)+'</span><span class="result">'+sw(y)+'</span>';
}
bs.forEach((b,i)=>b.onclick=()=>draw(i));draw(0)
})();

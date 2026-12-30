(()=>{
const root=document.getElementById('readfilter'),style=document.createElement('style');
style.textContent="#readfilter{color-scheme:light dark;--ink:light-dark(#282822,#f3f2eb);--soft:light-dark(#6a6a61,#b8b8b0);--line:light-dark(#dfdfda,#53534f);--tint:light-dark(#dcefe5,#214938);--active:light-dark(#20563d,#b9efd5);--surface:light-dark(#fafaf8,#2c2c2b);color:var(--ink);font:14px/1.45 system-ui,sans-serif;max-width:580px;margin:auto;container-type:inline-size}\n#readfilter *{box-sizing:border-box}\n#readfilter .grid{--side:clamp(71px,22cqw,100px);display:grid;grid-template-columns:var(--side) repeat(3,1fr);gap:4px 5px;align-items:center;max-width:380px;margin:0 auto 18px}\n#readfilter .head{grid-column:2/5;text-align:center;color:var(--soft);font-size:12px}\n#readfilter button{font:inherit;font-size:13px;border:1px solid var(--line);border-radius:7px;color:inherit;background:var(--surface);padding:8px 2px;cursor:pointer;min-height:40px}\n#readfilter button[aria-pressed=true]{background:var(--tint);color:var(--active);border-color:var(--active);font-weight:550}\n#readfilter .matrix{grid-area:3/2/6/5;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,48px);padding:3px 7px;position:relative}\n#readfilter .matrix:before,#readfilter .matrix:after{content:\"\";position:absolute;top:0;bottom:0;width:7px;border:1.6px solid currentColor}\n#readfilter .matrix:before{left:0;border-right:none}#readfilter .matrix:after{right:0;border-left:none}\n#readfilter .matrix span{display:grid;place-items:center;font:22px Georgia,serif}\n#readfilter .sel{background:var(--tint);color:var(--active)}\n#readfilter .interpret{max-width:470px;margin:auto;border-top:1px solid var(--line);padding:14px 3px 0}\n#readfilter .which{color:var(--active);font-weight:550;margin-bottom:5px}\n#readfilter .copy{font-size:15px;min-height:3em}\n#readfilter .example{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;color:var(--soft);font-size:13px}\n#readfilter .row{grid-column:1;margin-right:3px}\n@container(max-width:360px){#readfilter button{font-size:12px}#readfilter .grid{column-gap:3px}}\n";
document.head.append(style);
root.innerHTML="<div class=\"grid\">\n<div class=\"head\">Input channels · Pale ground</div>\n<div style=\"grid-column:2\">Red</div>\n<div>Green</div>\n<div>Blue</div>\n<button class=\"row\" style=\"grid-row:3\" aria-label=\"Red output row\">Red out</button>\n<button class=\"row\" style=\"grid-row:4\" aria-label=\"Green output row\">Green out</button>\n<button class=\"row\" style=\"grid-row:5\" aria-label=\"Blue output row\">Blue out</button>\n<div class=\"matrix\" aria-label=\"Filter matrix\"><span>1</span><span>0</span><span>0</span><span>0.6</span><span>0</span><span>0.4</span><span>0</span><span>0</span><span>1</span></div>\n</div>\n<div style=\"text-align:center;margin-bottom:12px;font-variant-numeric:tabular-nums\">[250, 195, 170] → [250, 218, 170]</div>\n<div class=\"interpret\" aria-live=\"polite\"><div class=\"which\"></div><div class=\"copy\"></div><div class=\"example\"></div></div>\n";
})();
(()=>{
const root=document.getElementById('readfilter'),q=s=>root.querySelector(s),buttons=[...root.querySelectorAll('button')],cells=[...root.querySelectorAll('.matrix span')];
const data=[
['Red output','The filter copies the original red value directly. Neither green nor blue affects how much red appears in the output.','1 × 250 = 250 red'],
['Green output','The filter builds green from 60% of the original red and 40% of the original blue. It ignores the original green entirely.','0.6 × 250 + 0.4 × 170 = 218 green'],
['Blue output','The filter copies the original blue value directly. Neither red nor green affects how much blue appears in the output.','1 × 170 = 170 blue']];
function show(i){
const [title,copy,example]=data[i];
buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
cells.forEach((s,j)=>s.classList.toggle('sel',Math.floor(j/3)===i));
q('.which').textContent=title+' · Row '+(i+1);
q('.copy').textContent=copy;q('.example').textContent=example;
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));show(1)
})();

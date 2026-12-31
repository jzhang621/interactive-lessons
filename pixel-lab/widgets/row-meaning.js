(()=>{
const root=document.getElementById('ra'),style=document.createElement('style');
style.textContent="#ra{color-scheme:light dark;--sf:light-dark(#fff,#232322);--ink:light-dark(#222,#eeeee9);--mut:light-dark(#666,#babbb7);--ln:light-dark(#ccc,#535350);--card:light-dark(#f4f4f1,#30302e);--hl:light-dark(#e0ebfc,#263d5c);--hb:light-dark(#5078ae,#85b7eb);max-width:640px;margin:auto;padding:24px 16px;box-sizing:border-box;border:1px solid var(--ln);border-radius:12px;background:var(--sf);color:var(--ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#ra .top{display:flex;align-items:center;justify-content:center;gap:12px}\n#ra .lab{display:grid;grid-auto-rows:44px;gap:4px}\n#ra button{min-width:92px;border:1px solid var(--ln);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px;cursor:pointer}\n#ra button[aria-pressed=true]{background:var(--hl);border-color:var(--hb);box-shadow:inset 0 0 0 2px var(--hb),inset 0 0 0 99px var(--hl);font-weight:600}\n#ra button:focus-visible{outline:3px solid var(--hb);outline-offset:2px}\n#ra .br{position:relative;display:grid;grid-auto-rows:44px;gap:4px;padding:2px 8px;font:20px/1 Georgia,serif;font-variant-numeric:tabular-nums}\n#ra .br::before,#ra .br::after{content:'';position:absolute;top:0;bottom:0;width:6px;border:1.5px solid currentColor}\n#ra .br::before{left:0;border-right:0}\n#ra .br::after{right:0;border-left:0}\n#ra .r{display:grid;grid-template-columns:repeat(3,52px);align-items:center;border-radius:4px}\n#ra .on{background:var(--hl)}\n#ra .cap{font-size:13px;color:var(--mut);margin-bottom:8px}\n#ra .heads{display:grid;grid-template-columns:repeat(3,52px);justify-content:center}\n#ra .copy{max-width:460px;margin:24px auto 0;padding:12px 16px;border-radius:8px;background:var(--card);font-size:15px;line-height:1.5}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #ra{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #ra{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"top\">\n<div><div class=\"cap\">&nbsp;</div><div class=\"lab\" id=\"ra-b\"></div></div>\n<div><div class=\"cap\"><div class=\"heads\"><span>Red</span><span>Green</span><span>Blue</span></div></div><div class=\"br\" id=\"ra-m\"></div></div>\n</div>\n<p class=\"copy\" id=\"ra-t\" aria-live=\"polite\"></p>\n";
})();
(function ra(){
const M=[[1,0,0],[.6,0,.4],[0,0,1]],$=i=>document.getElementById('ra-'+i);
const T=['The filter copies the original red value directly. Neither green nor blue affects how much red appears in the output.','The filter builds green from 60% of the original red and 40% of the original blue. It ignores the original green entirely.','The filter copies the original blue value directly. Neither red nor green affects how much blue appears in the output.'];
let k=1;
$('b').innerHTML=['Red out','Green out','Blue out'].map((n,i)=>'<button type="button" data-i="'+i+'">'+n+'</button>').join('');
function draw(){
[...$('b').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
$('m').innerHTML=M.map((r,i)=>'<div class="r'+(i===k?' on':'')+'">'+r.map(w=>'<span>'+w+'</span>').join('')+'</div>').join('');
$('t').textContent=T[k];
}
$('b').onclick=e=>{const i=e.target.dataset.i;if(i){k=+i;draw()}};
draw();
})();

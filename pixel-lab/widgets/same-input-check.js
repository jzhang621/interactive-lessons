(()=>{
const root=document.getElementById('sic'),style=document.createElement('style');
style.textContent="#sic{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:28px 16px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#sic button{font:inherit;font-size:15px;padding:8px 14px;border:1px solid var(--pl-control-border);border-radius:8px;background:transparent;color:inherit;cursor:pointer}\n#sic button[aria-pressed=true]{outline:2px solid #5078ae}\n#sic .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:36px;padding:6px 12px;font-size:17px;font-variant-numeric:tabular-nums}\n#sic .vec::before,#sic .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#sic .vec::before{left:0;border-right:0}\n#sic .vec::after{right:0;border-left:0}\n#sic .sw{box-sizing:border-box;width:48px;height:48px;border:1px solid rgba(128,128,128,.6);border-radius:10px}\n#sic-feedback{max-width:500px;min-height:42px;margin:20px auto 0;font-size:15px}\n#sic .pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n#sic .pixel{display:grid;gap:16px;justify-items:center;align-content:start}\n#sic .name{font-size:17px;font-weight:500}\n#sic .photo{position:relative}\n#sic canvas{display:block;width:120px;height:120px;border-radius:4px;image-rendering:pixelated}\n#sic .mark{position:absolute;box-sizing:border-box;left:40%;top:40%;width:20%;height:20%;outline:2px solid #fff;box-shadow:0 0 0 3px #222;pointer-events:none}\n#sic .flow{display:flex;gap:10px;align-items:center}\n#sic .end{display:grid;gap:10px;justify-items:center}\n#sic .unknown{display:grid;place-items:center;border:1px dashed var(--pl-muted);color:var(--pl-muted);font-size:20px}\n#sic .choices{display:grid;gap:10px;max-width:500px;margin:32px auto 0}\n#sic .choices button{text-align:left}\n@media(max-width:480px){#sic .pair{gap:8px}#sic .flow{gap:4px}#sic .vec{width:31px;padding:6px 9px;font-size:15px}}\n#sic [hidden]{display:none!important}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #sic{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #sic{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"pair\">\n<div class=\"pixel\"><div class=\"name\">Pixel A</div><div class=\"photo\"><canvas id=\"sic-pa\" width=\"5\" height=\"5\" role=\"img\" aria-label=\"Pixel A and its neighbors\"></canvas><div class=\"mark\"></div></div><div class=\"flow\"><div class=\"end\"><div class=\"sw\" id=\"sic-ia\"></div><div class=\"vec\" id=\"sic-va\" role=\"img\"></div></div><span role=\"img\" aria-label=\"becomes\">→</span><div class=\"end\"><div class=\"sw\" id=\"sic-oa\"></div><div class=\"vec\" id=\"sic-wa\" role=\"img\"></div></div></div></div>\n<div class=\"pixel\"><div class=\"name\">Pixel B</div><div class=\"photo\"><canvas id=\"sic-pb\" width=\"5\" height=\"5\" role=\"img\" aria-label=\"Pixel B and its neighbors, which are different colors from the neighbors of Pixel A\"></canvas><div class=\"mark\"></div></div><div class=\"flow\"><div class=\"end\"><div class=\"sw\" id=\"sic-ib\"></div><div class=\"vec\" id=\"sic-vb\" role=\"img\"></div></div><span role=\"img\" aria-label=\"becomes\">→</span><div class=\"end\"><div class=\"sw\" id=\"sic-ob\"></div><div class=\"vec\" id=\"sic-wb\" role=\"img\"></div></div></div></div>\n</div>\n<div class=\"choices\" id=\"sic-choices\" role=\"group\" aria-label=\"What can we conclude about the filtered color of Pixel B?\">\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"same\">It must have the same output color as A.</button>\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"neighbors\">It may have a different output color because its neighbors are different.</button>\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"unknown\">We can't tell without knowing the filter's formula.</button>\n</div>\n<div id=\"sic-feedback\" aria-live=\"polite\"></div>\n";
})();
(function sic(){
// 5 by 5 patches of the Arches photo centered on (73, 24) and (15, 37)
const PATCHES={a:`ffba83 ffba83 e9894c e9894c e9894c ffba83 ffba83 e9894c e9894c e9894c ffba83 ffba83 e9894c e9894c e9894c ffba83 ffba83 bb5340 bb5340 bb5340 ffba83 ffba83 ffba83 8b4041 8b4041`,b:`382e38 61453c 61453c 492d41 492d41 382e38 61453c 61453c 492d41 492d41 382e38 61453c e9894c e9894c e9894c 382e38 382e38 382e38 e9894c e9894c 382e38 382e38 382e38 e9894c e9894c`};
const INPUT=[233,137,76],OUTPUT=[76,61,46];
const $=k=>document.getElementById('sic-'+k),rgb=c=>'rgb('+c+')';
const FEEDBACK={
same:'Correct. Both pixels supply exactly the same RGB vector to the filter. Their locations and surrounding colors don\u2019t change the result.',
neighbors:'Not correct. Think about the rule from this lesson: what information does it receive when it transforms a single pixel?',
unknown:'Not correct. We don\u2019t need to know the formula to compare the results. Think about what happens when the same rule receives identical inputs.'
};
// Where the chat app supports it, share a checked answer with the tutor and restore it after a reload.
const ID='1.4-same-input';
let touched=false;
function save(shared,mine){try{Promise.resolve(window.openai?.setWidgetState?.({modelContent:{checkId:ID,...shared},privateContent:{checkId:ID,...mine}})).catch(()=>{})}catch{}}
function resume(apply){const go=()=>{const s=window.openai?.widgetState?.privateContent;if(!touched&&s?.checkId===ID){touched=true;apply(s)}};go();window.addEventListener('openai:set_globals',go)}
function color(sw,vec,c,label){
$(sw).classList.toggle('unknown',!c);$(sw).style.background=c?rgb(c):'';$(sw).textContent=c?'':'?';
$(vec).innerHTML=(c||['?','?','?']).map((v,i)=>'<span style="color:var(--'+(c?'rgb'[i]:'pl-muted')+')">'+v+'</span>').join('');
$(vec).setAttribute('aria-label',label+(c?' '+c.join(', '):' not shown yet'));
}
function choose(answer){
if(!Object.hasOwn(FEEDBACK,answer))return;
for(const b of $('choices').children)b.setAttribute('aria-pressed',b.dataset.answer===answer);
color('ob','wb',answer==='same'&&OUTPUT,'Output');
$('feedback').textContent=FEEDBACK[answer];
}
for(const k of ['a','b']){
const g=$('p'+k).getContext('2d');
PATCHES[k].split(' ').forEach((h,i)=>{g.fillStyle='#'+h;g.fillRect(i%5,Math.floor(i/5),1,1)});
color('i'+k,'v'+k,INPUT,'Input');
}
color('oa','wa',OUTPUT,'Output');color('ob','wb',null,'Output');
for(const b of $('choices').children)b.onclick=()=>{touched=true;const answer=b.dataset.answer;choose(answer);save({answer,correct:answer==='same'},{answer})};
resume(s=>choose(s.answer));
})();

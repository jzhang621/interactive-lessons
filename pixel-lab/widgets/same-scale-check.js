(()=>{
const root=document.getElementById('ssc'),style=document.createElement('style');
style.textContent="#ssc{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:28px 16px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#ssc button{font:inherit;font-size:15px;padding:8px 14px;border:1px solid var(--pl-control-border);border-radius:8px;background:transparent;color:inherit;cursor:pointer}\n#ssc button[aria-pressed=true]{outline:2px solid #5078ae}\n#ssc .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:36px;padding:6px 12px;font-size:17px;font-variant-numeric:tabular-nums}\n#ssc .vec::before,#ssc .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#ssc .vec::before{left:0;border-right:0}\n#ssc .vec::after{right:0;border-left:0}\n#ssc .sw{box-sizing:border-box;width:48px;height:48px;border:1px solid rgba(128,128,128,.6);border-radius:10px}\n#ssc-feedback{max-width:500px;min-height:42px;margin:20px auto 0;font-size:15px}\n#ssc .reference{display:flex;gap:14px;align-items:center;justify-content:center}\n#ssc .reference .sw{width:64px;height:64px;border-radius:12px}\n#ssc .options{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:480px;margin:32px auto 0}\n#ssc .options button{display:grid;gap:12px;justify-items:center;padding:16px 4px}\n#ssc [hidden]{display:none!important}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #ssc{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #ssc{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"reference\"><div class=\"sw\" style=\"background:rgb(200,120,40)\"></div><div class=\"vec\" role=\"img\" aria-label=\"Color produced by our filter: 200, 120, 40\"><span style=\"color:var(--r)\">200</span><span style=\"color:var(--g)\">120</span><span style=\"color:var(--b)\">40</span></div></div>\n<div class=\"options\" id=\"ssc-options\" role=\"group\" aria-label=\"Which color could the same filter produce?\">\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"subtract\" aria-label=\"RGB 160, 80, 0\"><span class=\"sw\" style=\"background:rgb(160,80,0)\"></span><span class=\"vec\"><span style=\"color:var(--r)\">160</span><span style=\"color:var(--g)\">80</span><span style=\"color:var(--b)\">0</span></span></button>\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"scale\" aria-label=\"RGB 100, 60, 20\"><span class=\"sw\" style=\"background:rgb(100,60,20)\"></span><span class=\"vec\"><span style=\"color:var(--r)\">100</span><span style=\"color:var(--g)\">60</span><span style=\"color:var(--b)\">20</span></span></button>\n<button type=\"button\" aria-pressed=\"false\" data-answer=\"uneven\" aria-label=\"RGB 100, 60, 40\"><span class=\"sw\" style=\"background:rgb(100,60,40)\"></span><span class=\"vec\"><span style=\"color:var(--r)\">100</span><span style=\"color:var(--g)\">60</span><span style=\"color:var(--b)\">40</span></span></button>\n</div>\n<div id=\"ssc-feedback\" aria-live=\"polite\"></div>\n";
})();
(function ssc(){
const $=k=>document.getElementById('ssc-'+k);
const FEEDBACK={
subtract:'Not correct. Subtracting the same amount from each channel changes their relative proportions. Think about what scalar multiplication does instead.',
scale:'Correct. Every channel is reduced by the same factor, so the relative proportions of red, green, and blue remain unchanged.',
uneven:'Not correct. Red and green have been halved, but blue has not. Can a single scaling factor produce this color?'
};
// Where the chat app supports it, share a checked answer with the tutor and restore it after a reload.
const ID='3.2-same-scale';
let touched=false;
function save(shared,mine){try{Promise.resolve(window.openai?.setWidgetState?.({modelContent:{checkId:ID,...shared},privateContent:{checkId:ID,...mine}})).catch(()=>{})}catch{}}
function resume(apply){const go=()=>{const s=window.openai?.widgetState?.privateContent;if(!touched&&s?.checkId===ID){touched=true;apply(s)}};go();window.addEventListener('openai:set_globals',go)}
function choose(answer){
if(!Object.hasOwn(FEEDBACK,answer))return;
for(const b of $('options').children)b.setAttribute('aria-pressed',b.dataset.answer===answer);
$('feedback').textContent=FEEDBACK[answer];
}
for(const b of $('options').children)b.onclick=()=>{touched=true;const answer=b.dataset.answer;choose(answer);save({answer,correct:answer==='scale'},{answer})};
resume(s=>choose(s.answer));
})();

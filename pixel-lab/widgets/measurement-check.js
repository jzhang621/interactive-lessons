(()=>{
const root=document.getElementById('mvc'),style=document.createElement('style');
style.textContent="#mvc{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:28px 16px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#mvc button{font:inherit;font-size:15px;padding:8px 14px;border:1px solid var(--pl-control-border);border-radius:8px;background:transparent;color:inherit;cursor:pointer}\n#mvc button[aria-pressed=true]{outline:2px solid #5078ae}\n#mvc .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:36px;padding:6px 12px;font-size:17px;font-variant-numeric:tabular-nums}\n#mvc .vec::before,#mvc .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#mvc .vec::before{left:0;border-right:0}\n#mvc .vec::after{right:0;border-left:0}\n#mvc .sw{box-sizing:border-box;width:48px;height:48px;border:1px solid rgba(128,128,128,.6);border-radius:10px}\n#mvc-feedback{max-width:500px;min-height:42px;margin:20px auto 0;font-size:15px}\n#mvc form{margin:0}\n#mvc .row{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center}\n#mvc .vec.w{display:flex;gap:8px;width:auto;padding:8px 14px}\n#mvc .w label{display:grid;gap:2px;font-size:13px}\n#mvc .w input{box-sizing:border-box;width:60px;padding:4px;font:inherit;font-size:18px;text-align:center;border:1px solid var(--pl-control-border);border-radius:6px;background:transparent;color:inherit}\n#mvc .color{display:flex;gap:12px;align-items:center}\n#mvc .sum{min-width:70px;font-size:34px;font-weight:500;font-variant-numeric:tabular-nums}\n#mvc-check{margin-top:28px}\n#mvc [hidden]{display:none!important}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #mvc{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #mvc{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<form id=\"mvc-form\" novalidate>\n<div class=\"row\">\n<div class=\"vec w\" role=\"group\" aria-label=\"Measurement vector\">\n<label style=\"color:var(--r)\">R<input id=\"mvc-w0\" inputmode=\"text\" autocomplete=\"off\" aria-label=\"Red weight\" aria-describedby=\"mvc-feedback\"></label>\n<label style=\"color:var(--g)\">G<input id=\"mvc-w1\" inputmode=\"text\" autocomplete=\"off\" aria-label=\"Green weight\" aria-describedby=\"mvc-feedback\"></label>\n<label style=\"color:var(--b)\">B<input id=\"mvc-w2\" inputmode=\"text\" autocomplete=\"off\" aria-label=\"Blue weight\" aria-describedby=\"mvc-feedback\"></label>\n</div>\n<div class=\"color\"><div class=\"sw\" style=\"background:rgb(240,150,60)\"></div><div class=\"vec\" role=\"img\" aria-label=\"Input color 240, 150, 60\"><span style=\"color:var(--r)\">240</span><span style=\"color:var(--g)\">150</span><span style=\"color:var(--b)\">60</span></div></div>\n<span style=\"font-size:22px\">=</span><span class=\"sum\" id=\"mvc-sum\" aria-live=\"polite\"></span>\n</div>\n<button type=\"submit\" id=\"mvc-check\">Check answer</button>\n</form>\n<div id=\"mvc-feedback\" aria-live=\"polite\"></div>\n";
})();
(function mvc(){
const $=k=>document.getElementById('mvc-'+k),RGB=[240,150,60],keys=[0,1,2];
const near=(a,b)=>Math.abs(a-b)<1e-8,fmt=n=>String(Math.round(n*100)/100).replace('-','\u2212');
const read=i=>{const t=$('w'+i).value.trim().replace('\u2212','-');return t===''?NaN:Number(t)},weights=()=>keys.map(read),valid=w=>w.every(v=>Math.abs(v)<=1);
// Where the chat app supports it, share a checked answer with the tutor and restore it after a reload.
const ID='2.1-measurement-vector';
let touched=false;
function save(shared,mine){try{Promise.resolve(window.openai?.setWidgetState?.({modelContent:{checkId:ID,...shared},privateContent:{checkId:ID,...mine}})).catch(()=>{})}catch{}}
function resume(apply){const go=()=>{const s=window.openai?.widgetState?.privateContent;if(!touched&&s?.checkId===ID){touched=true;apply(s)}};go();window.addEventListener('openai:set_globals',go)}
function draw(){const w=weights();$('sum').textContent=valid(w)?fmt(w.reduce((t,v,i)=>t+v*RGB[i],0)):'\u2014';$('feedback').textContent=''}
function check(){
const w=weights(),correct=near(w[0],1)&&near(w[1],1)&&near(w[2],0);
$('feedback').textContent=!valid(w)?'Not correct. Each weight needs a number from \u22121 to 1.'
:correct?'Correct. The red and green channels each contribute their full intensity, while blue contributes nothing.'
:!near(w[2],0)?'Not correct. Blue still contributes to your measurement. Which weight would make its contribution zero?'
:near(w[0],.5)&&near(w[1],.5)?'Not correct. You have the average of red and green. We want their total rather than their average.'
:'Not correct. Each of the red and green intensities should contribute its full value to the total.';
return correct;
}
keys.forEach(i=>{$('w'+i).value='0';$('w'+i).oninput=()=>{touched=true;draw()}});
$('form').onsubmit=e=>{e.preventDefault();touched=true;const correct=check(),w=weights();if(valid(w))save({weights:w,correct},{weights:w})};
draw();
resume(s=>{if(Array.isArray(s.weights)&&s.weights.length===3&&valid(s.weights)){keys.forEach(i=>$('w'+i).value=String(s.weights[i]));draw();check()}});
})();

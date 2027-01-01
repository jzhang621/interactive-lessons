(()=>{
const root=document.getElementById('rf'),style=document.createElement('style');
style.textContent="#rf{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:16px 16px 28px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#rf .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}\n#rf button,#rf select{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--pl-control-border);border-radius:8px;background:var(--pl-surface);color:inherit;cursor:pointer}\n#rf button[aria-pressed=true]{outline:2px solid #5078ae}\n#rf .cap{font-size:13px;color:var(--pl-muted)}\n#rf .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:42px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}\n#rf .vec::before,#rf .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#rf .vec::before{left:0;border-right:0}\n#rf .vec::after{right:0;border-left:0}\n#rf .sw{box-sizing:border-box;width:56px;height:56px;border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#rf .op{font-size:22px}\n#rf .ends{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:var(--pl-muted)}\n#rf .photo{position:relative}\n#rf .photo canvas{display:block;width:100%;border-radius:3px;image-rendering:pixelated;cursor:crosshair}\n#rf canvas:focus-visible{outline:3px solid #5078ae;outline-offset:3px}\n#rf .name{margin-top:10px;font-size:14px}\n#rf .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px 16px}\n#rf .mark{position:absolute;box-sizing:content-box;width:10px;height:10px;margin:-5px;outline:2px solid #fff;box-shadow:0 0 0 3px #222;pointer-events:none}\n#rf .panels{display:grid;grid-template-columns:172px minmax(0,1fr) 150px;gap:10px;align-items:start;margin-top:40px}\n#rf .panel{display:grid;gap:18px;justify-items:center}\n#rf .title{font-size:15px;font-weight:500}\n#rf .vec input{color:inherit;box-sizing:border-box;width:42px;padding:3px 0;font:inherit;font-size:16px;text-align:center;border:1px solid var(--pl-control-border);border-radius:6px;background:transparent}\n#rf .vec.w{display:flex;gap:6px;width:auto;padding:8px 12px}\n#rf .w label{display:grid;gap:2px;font-size:13px}\n#rf .vec.c{gap:6px;width:60px}\n#rf .c input{width:60px}\n#rf .pick{position:relative;display:block;width:64px;height:64px;border-radius:12px;cursor:pointer}\n#rf .pick input{display:block;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:12px;background:none;cursor:pointer;appearance:none;-webkit-appearance:none;overflow:hidden}\n#rf .pick input::-webkit-color-swatch-wrapper{padding:0}\n#rf .pick input::-webkit-color-swatch{border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#rf .pick input::-moz-color-swatch{border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#rf .pick svg{position:absolute;right:-8px;bottom:-8px;width:26px;height:26px;padding:5px;box-sizing:border-box;border:1px solid #bbb;border-radius:50%;background:#fff;color:#222;pointer-events:none}\n#rf .pick:hover,#rf .pick:focus-within{outline:2px solid #5078ae;outline-offset:3px}\n#rf .trace{align-self:stretch;display:grid;align-content:center;padding:0 10px;border:solid var(--pl-border);border-width:0 1px}\n#rf .flow{display:flex;gap:4px;align-items:center;justify-content:space-between}\n#rf .end{display:grid;gap:10px;justify-items:center}\n#rf .end .sw{width:40px;height:40px;border-radius:9px}\n#rf .end .vec{width:30px;padding:6px 11px;font-size:17px}\n#rf .num{display:grid;gap:4px;width:68px}\n#rf .num b{font-size:20px;font-weight:500;font-variant-numeric:tabular-nums}\n#rf .scale{position:relative;height:16px;box-sizing:border-box;margin-top:28px;border:1px solid rgba(128,128,128,.6);border-radius:6px}\n#rf .tick{position:absolute;top:-5px;box-sizing:border-box;width:8px;height:24px;margin-left:-4px;border:2px solid #fff;border-radius:4px;box-shadow:0 0 0 1.5px #222}\n#rf-note{min-height:36px;margin-top:8px;font-size:13px;line-height:18px;color:var(--pl-muted)}\n#rf-msg:not(:empty){margin-top:16px}\n#rf-msg{font-size:13px;color:var(--pl-danger)}\n@media(max-width:600px){#rf .panels{grid-template-columns:1fr 1fr;gap:32px 4px}#rf .trace{grid-row:2;grid-column:1/-1;padding:32px 0 0;border-width:1px 0 0}#rf .vec.w{gap:4px;padding:8px 10px}#rf .flow{justify-content:center;gap:14px}}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #rf{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #rf{color-scheme:light}\n#rf details{margin:20px auto 0}\n#rf summary{cursor:pointer;font-size:14px}\n#rf .matrix{display:inline-grid;grid-template-columns:repeat(3,1fr);gap:8px 16px;border-inline:2px solid;padding:5px 12px;margin-top:14px;font-variant-numeric:tabular-nums}\n#rf .matrix span{min-width:3em}\n#rf-reset{margin-top:15px}\n#rf .tag{position:absolute;left:14px;top:50%;min-width:18px;transform:translateY(-50%);border-radius:4px;background:#222;color:#fff;font:bold 12px/18px system-ui,sans-serif}\n#rf .samples{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:28px}\n#rf .sample{padding:14px 12px;border:1px solid var(--pl-border);border-radius:12px}\n#rf .sample .flow{justify-content:center;gap:10px;margin:12px 0}\n#rf .goal{font-size:14px}\n#rf .check{margin-top:28px}\n#rf-hint{max-width:500px;margin:14px auto 0;font-size:15px;color:var(--pl-muted)}\n#rf-feedback{max-width:500px;min-height:42px;margin:14px auto 0;font-size:15px}\n#rf.challenge .photo canvas{cursor:default}\n#rf.challenge #rf-reset{margin-top:0}\n#rf.challenge .panels{grid-template-columns:1fr 1fr;margin-top:28px}\n#rf [hidden]{display:none!important}\n";
document.head.append(style);
root.innerHTML="<div class=\"pair\">\n<div><div class=\"photo\"><canvas id=\"rf-in\" width=\"96\" height=\"54\" tabindex=\"0\" role=\"application\"></canvas><div class=\"mark\"></div></div><div class=\"name\">Original</div></div>\n<div><div class=\"photo\"><canvas id=\"rf-out\" width=\"96\" height=\"54\" tabindex=\"0\" role=\"application\"></canvas><div class=\"mark\"></div></div><div class=\"name\">Filtered</div></div>\n</div>\n<div class=\"samples\" id=\"rf-samples\" hidden></div>\n<div class=\"panels\">\n<div class=\"panel\"><div class=\"title\">Measurement vector</div><select id=\"rf-ws\" aria-label=\"Measurement preset\"></select><div class=\"vec w\"><label style=\"color:var(--r)\">R<input id=\"rf-w0\" inputmode=\"decimal\" style=\"color:var(--r)\" aria-label=\"Red measurement weight\" aria-describedby=\"rf-msg\"></label><label style=\"color:var(--g)\">G<input id=\"rf-w1\" inputmode=\"decimal\" style=\"color:var(--g)\" aria-label=\"Green measurement weight\" aria-describedby=\"rf-msg\"></label><label style=\"color:var(--b)\">B<input id=\"rf-w2\" inputmode=\"decimal\" style=\"color:var(--b)\" aria-label=\"Blue measurement weight\" aria-describedby=\"rf-msg\"></label></div></div>\n<div class=\"trace\" id=\"rf-trace\"><div class=\"flow\">\n<div class=\"end\"><div class=\"sw\" id=\"rf-isw\"></div><div class=\"vec\" id=\"rf-iv\"></div></div><span class=\"op\" aria-hidden=\"true\">→</span>\n<div class=\"num\"><b id=\"rf-m\" aria-live=\"polite\"></b><span class=\"cap\">Measure</span></div><span class=\"op\" aria-hidden=\"true\">→</span>\n<div class=\"end\"><div class=\"sw\" id=\"rf-osw\"></div><div class=\"vec\" id=\"rf-ov\"></div></div>\n</div><div class=\"scale\" id=\"rf-scale\"><div class=\"tick\" id=\"rf-tick\"></div></div><div class=\"ends\"><span>0</span><span>255</span></div><div id=\"rf-note\" aria-live=\"polite\"></div></div>\n<div class=\"panel\"><div class=\"title\">Color profile</div><select id=\"rf-cs\" aria-label=\"Color profile preset\"></select><label class=\"pick\" title=\"Change color\"><input type=\"color\" id=\"rf-color\" aria-label=\"Choose the brightest output color\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20l1-5L16 4l4 4L9 19z\"></path></svg></label><div class=\"vec c\"><input id=\"rf-c0\" inputmode=\"decimal\" style=\"color:var(--r)\" aria-label=\"Red color profile entry\" aria-describedby=\"rf-msg\"><input id=\"rf-c1\" inputmode=\"decimal\" style=\"color:var(--g)\" aria-label=\"Green color profile entry\" aria-describedby=\"rf-msg\"><input id=\"rf-c2\" inputmode=\"decimal\" style=\"color:var(--b)\" aria-label=\"Blue color profile entry\" aria-describedby=\"rf-msg\"></div></div>\n</div>\n<div class=\"check\" id=\"rf-goal\" hidden><div class=\"row\"><button type=\"button\" id=\"rf-hint-toggle\" aria-expanded=\"false\" aria-controls=\"rf-hint\">Hint</button><button type=\"button\" id=\"rf-check\">Check answer</button></div><div id=\"rf-hint\" hidden></div><div id=\"rf-feedback\" aria-live=\"polite\"></div></div>\n<button id=\"rf-reset\" type=\"button\">Reset filter</button>\n<details><summary>See the corresponding matrix</summary><div class=\"matrix\" id=\"rf-matrix\"></div><div class=\"cap\" id=\"rf-rank\"></div></details>\n<div id=\"rf-msg\" aria-live=\"polite\"></div>\n";
})();
(function rf(){
const PALETTE=`376937 ff960f 00415f b92d32 f54b0f fac3aa b4c8dc aa6982 052337 146ee6 e1ebf5 00bef5 fff046 3cf0a0 003cc3 00bec8`;
const PHOTO=`l66k6g6l18
l67k5g6l18
l61k9g5l21
l61k9g5l21
l17j10l34k9g5l21
l9j24l23gk10g6l12j11
lj37l4j10l3k7g11l8j15
j54k7g10l4j21
j54k5g5j2g4j26
j52k6g6j32
ojc2oc11ojoj15o11g2o2j2gk6g5j12cjcj2cjcoc2jc2jc6
c25jocjc2jo12g3o4g3k4g2joj6c2jc25
c33oc2oco4g4o5g3k3g3j2o2j2c30
c2ac38g5o6g4k3g3c26ac2ac2ac
aca4c3ac2acacac2ac5ac14g6c8g2k4g3c8ac2acac3ag4c3a2ca2ca2
a6c2a3ca9cac2ac2ac2ac8hg2c11k5g4acaca5c2aca2g4c2a2ca9
a2ca24ca7ca5g3c2ac3ac2k6g4a5ia8g5a7ia6
a2iai2a2ica3icaia2ia2ia6ca2ca3c2a2k3ga7ck5g5acacac2a2ca2ca2g3a4ia3i2aiai2a
c2iai2a2cia3i2aia2iai2a2iacac2acac4g4kgaic2k3gk5g2c5acac2aica2iacig3cai2aiai2aiacia
i7ai3a2i4ai2ai2ai2ac3g3c3ig5i2c2g2k6g5c3i2c6g3i2c3g3iai13
i7ai3ai14ci2cgci2c3ag2c4ag3k4g5c2i2ci3c2ihg4c2icg4ci14
i27ckg3c5k2gc2i2ag3k3g2aici2c2iai2ci2cg2c2i3cg4i8aiai5
i7ai3ai6ai4acicag4a3g2k2ga5hk5g2a16g2a2iag3c2i4ai2a4i2ai2
a2cia6ia2ia8f12k4f4h4k4g3f3h7f4k2g2ha3g3a14ia3
a17f7hf3gh6gkgh2e4k6g2h4f4h6k2gf5k3gf9a9
a6h2f11h4d3f2eb4mfm2b6fk2f2kf2m6b9fgh2f4g3h10fh2a6
f12h3e8b3fm4n12g2n4p2n5m8bmfb5ef2gd3hf16
h3f5h3de3b4m8n5p8l10p11n9m3f2b4ed4h7f5
f6d5b4m7n6p4l8j8lj7l2p8n6m5b9dh2f5h2
h5db6m5n3p10lj18o3j8l3p10n4m5b3d6f5
f4hd3b4m3n4p6j5o2j2oj9o13j9l2p7n5m4b6ed2h3
f3dedb4m3n3p5lp2j14o21j9ljl2p7n4m4b6d2h
h2e2b5m6n2p8lj5o28j8l4p6n4m4b6d3h2
h2d4eb4m8np6l5j3o21j12lp6n7m4b3e3d3h2
dh2d3e2b9m5n3p6j7o10j16lp10n2m3b8d3h2f3
f4h4d5e2b3m3n7p3lpl4j23p7n8m6b4d3h2f6
f7h3de2b4m3n6p17j12p8n5m12b7e3df5
h6d3b4e2b3m8n10p21n3m10b9e2d4e2b6ed2
h2e7b4eb9m12n8p6n9m6b10e4d9eb6e2
e3b10ded4eb3m17n13m9b6ed2eb4dh11d4e2b2
b10d8eb24m17b4d3h4e3b2e3d4h8f2hd2
b2d4b2d9be6d2b3d2eb32e2dh9e2b7h3f8
d3hdb3d3eb3e2d4e2d2ebd4b5d5b14e3b2e6d2hf11b4ef11
f4e2bed2ebd3h6d3b2d4b3ed5b4d3eb5e5d2b10e2d2f9b6ehf6
feb4e3b2edhf5h5d2b2d3b2d4b3edh4e6b5d10b7e4f7h2be3bf4
eb2d6bd3f8hfhd2b2d3b4d2b2e2dh7e7b2h6d4e4b3e3df13e3h
b2d6bedf11d2b3d5eb6d3h6f7e5b2f8d2e2b2e2hf17
d6b2dh2f9d3b2ed7b6d2h4f16ebf8heb3e2df17
d3h3f8h2d3b3d7b7ed2b2dh3f12h4b3f7heb5e6d4h3f5
h4f9d2e2b2e7b4e3b3d3b2d3h6f13ebf8de2b7e8f5
f11hd3b2e6b6d4b3d4b4d2h6f12b2ef6hdede2b3m2b6ef5
f3h6d2b4e5b8d4eb5d5b4eh10f7b3ef7he3b10e4f2
f8e2b2e8b7d3b2e3b4ed5e3d2h7f7b3f10d2e2b6eb4e4
f6e12b9d2b5eb7d2e4d2h7f9b3f10e2b14e`;
const $=k=>document.getElementById('rf-'+k),root=document.getElementById('rf');
const nums=s=>s.split(',').map(t=>t.trim()==='1/3'?1/3:Number(t)),fmt=n=>(Math.abs(n-1/3)<1e-9?'\u2153':String(Math.round(n*100)/100)).replace('-','\u2212');
const show=v=>Math.max(0,Math.min(255,Math.round(v))),rgb=c=>'rgb('+c+')',same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-9);
const cells=c=>c.map((v,i)=>'<span style="color:var(--'+'rgb'[i]+')">'+fmt(v)+'</span>').join('');
const palette=PALETTE.trim().split(/\s+/).map(h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)));
const photo=PHOTO.trim().split(/\s+/).map(r=>[...r.matchAll(/([a-z])(\d*)/g)].flatMap(m=>Array(+m[2]||1).fill(palette[m[1].charCodeAt()-97]||[255,0,255])));
const at=(x,y)=>(photo[y]||[])[x]||[255,0,255],clamp=(v,hi)=>Math.max(0,Math.min(hi,Math.round(v)||0));
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
const paint=(id,f)=>{const g=$(id).getContext('2d');for(let y=0;y<54;y++)for(let x=0;x<96;x++){g.fillStyle=rgb(f(at(x,y)));g.fillRect(x,y,1,1)}};
const dot=(w,c)=>w[0]*c[0]+w[1]*c[1]+w[2]*c[2];
const W={Red:[1,0,0],Green:[0,1,0],Blue:[0,0,1],Average:[1/3,1/3,1/3],'Red \u2212 blue':[1,0,-1]};
const C={Grayscale:[1,1,1],Marigold:[1,.6,.2],Sepia:[1,.8,.6],Lagoon:[.2,.8,.8],Cornflower:[.4,.65,1],Rose:[1,.4,.6]};
let w=nums(root.dataset.weights),c=nums(root.dataset.profile),[x,y]=root.dataset.pixel.split(',').map(Number);
const bad={w:[0,0,0],c:[0,0,0]},read=t=>{t=t.trim().replace('\u2212','-');return t==='\u2153'?1/3:t===''?NaN:Number(t)};
// data-goal turns the filter into a challenge. Two fixed pixels replace the one the learner selects.
const GOALS={'deposits-blue':{id:'3.3-deposits-blue',
samples:[{tag:'A',name:'Mineral deposits',at:[41,40],goal:'Goal: bright blue'},{tag:'B',name:'Water',at:[48,30],goal:'Goal: dark'}],
hint:'Choose a measurement vector that gives pixel A a large measurement and pixel B a small one. Then choose a color profile that turns large measurements into bright shades of blue.',
judge(A,B,a,b){
if(Math.max(...A)>=160&&A[2]>=A[0]+40&&A[2]>=A[1]+30&&Math.max(...B)<=50)return [true,'Correct. You measured the feature you wanted to preserve and expressed it in shades of blue.'];
if(a<160||b>50)return [false,'Not correct. Compare the measurements for A and B. Choose a measurement that is strong in the deposits and weak in the water.'];
return [false,c[2]>c[0]&&c[2]>c[1]&&Math.max(...A)<160?'Not correct. Your measurements create the right contrast, but the deposits are still dim. Change the color profile so that large measurements become a brighter blue.':'Not correct. Your measurements create the right contrast. Change the color profile to give the bright deposits a blue shade.'];
}}};
const goal=Object.hasOwn(GOALS,root.dataset.goal||'')?GOALS[root.dataset.goal]:null;
const filter=p=>{const m=dot(w,p);return c.map(v=>show(v*m))};
function samples(){
for(const s of goal.samples){const p=at(...s.at),out=filter(p);s.m.textContent=fmt(dot(w,p));s.sw.style.background=rgb(out);s.vec.innerHTML=cells(out);s.vec.setAttribute('aria-label','Output '+out.join(', '))}
$('feedback').textContent='';
}
function trace(){
if(goal)return samples();
const p=at(x,y),m=dot(w,p),raw=c.map(v=>v*m),out=raw.map(show);
root.querySelectorAll('.mark').forEach(e=>{e.style.left=(x+.5)/.96+'%';e.style.top=(y+.5)/.54+'%'});
$('isw').style.background=rgb(p);$('iv').innerHTML=cells(p);$('m').textContent=fmt(m);$('osw').style.background=rgb(out);$('ov').innerHTML=cells(out);
$('tick').style.left=show(m)/2.55+'%';
$('note').textContent=raw.some(v=>v<0||v>255)?'Output channels clipped to 0\u2013255.':m<0||m>255?'Measurement is outside the scale range.':'';
$('in').setAttribute('aria-label','Original Yellowstone photo. Click or use arrow keys to choose a pixel, now at '+x+', '+y);$('out').setAttribute('aria-label','Filtered photo. Click or use arrow keys to choose a pixel, now at '+x+', '+y);
}
function draw(){
const entries=c.flatMap(v=>w.map(k=>v*k));
$('matrix').replaceChildren(...entries.map(value=>{
 const cell=document.createElement('span');
 cell.textContent=String(Number(value.toPrecision(4)));
 return cell;
}));
$('rank').textContent=entries.every(v=>v===0)?'Zero matrix · rank 0':'Rank 1 · entries shown to four significant figures';
paint('out',p=>{const m=dot(w,p);return c.map(v=>show(v*m))});
const top=c.map(v=>show(v*255));$('scale').style.background='linear-gradient(to right,#000,'+rgb(top)+')';$('color').value='#'+top.map(v=>v.toString(16).padStart(2,'0')).join('');
$('ws').value=Object.keys(W).find(n=>same(W[n],w))||'Custom';$('cs').value=Object.keys(C).find(n=>same(C[n],c))||'Custom';
$('msg').textContent=bad.w.some(Boolean)?'Each weight needs a number from \u22121 to 1.':bad.c.some(Boolean)?'Each color profile entry needs a number from 0 to 1.':'';
trace();
}
function fill(k,v){v.forEach((n,i)=>{$(k+i).value=fmt(n);bad[k][i]=0})}
function setW(v){w=[...v];fill('w',w);draw()}
function setC(v){c=[...v];fill('c',c);draw()}
for(const [id,opts,set] of [['ws',W,setW],['cs',C,setC]]){for(const n of [...Object.keys(opts),'Custom'])$(id).append(new Option(n,n));$(id).onchange=e=>opts[e.target.value]?set(opts[e.target.value]):draw()}
[0,1,2].forEach(i=>{
$('w'+i).oninput=e=>{const v=read(e.target.value);bad.w[i]=!(Math.abs(v)<=1);if(!bad.w[i])w[i]=v;draw()};
$('c'+i).oninput=e=>{const v=read(e.target.value);bad.c[i]=!(v>=0&&v<=1);if(!bad.c[i])c[i]=v;draw()};
});
$('color').oninput=e=>setC([1,3,5].map(k=>parseInt(e.target.value.slice(k,k+2),16)/255));
function move(a,b){x=clamp(a,95);y=clamp(b,53);trace()}
if(goal){
root.classList.add('challenge');$('trace').hidden=true;$('samples').hidden=$('goal').hidden=false;$('hint').textContent=goal.hint;$('check').before($('reset'));
root.querySelectorAll('.mark').forEach(e=>e.remove());
for(const [id,name] of [['in','Original Yellowstone photo'],['out','Filtered photo']]){const el=$(id);el.removeAttribute('tabindex');el.setAttribute('role','img');el.setAttribute('aria-label',name+' with pixel '+goal.samples.map(s=>s.tag+' in the '+s.name.toLowerCase()).join(' and pixel '));
for(const s of goal.samples){const m=document.createElement('div');m.className='mark';m.style.left=(s.at[0]+.5)/.96+'%';m.style.top=(s.at[1]+.5)/.54+'%';m.innerHTML='<span class="tag">'+s.tag+'</span>';el.parentNode.append(m)}}
for(const s of goal.samples){const p=at(...s.at),card=document.createElement('div');card.className='sample';
card.innerHTML='<div class="title">'+s.tag+' \u00b7 '+s.name+'</div><div class="flow"><div class="end"><div class="sw" style="background:'+rgb(p)+'"></div><div class="vec" role="img" aria-label="Input '+p.join(', ')+'">'+cells(p)+'</div></div><span class="op" aria-hidden="true">\u2192</span><div class="num"><b></b><span class="cap">Measure</span></div><span class="op" aria-hidden="true">\u2192</span><div class="end"><div class="sw"></div><div class="vec" role="img"></div></div></div><div class="goal">'+s.goal+'</div>';
s.m=card.querySelector('b');s.sw=card.querySelectorAll('.sw')[1];s.vec=card.querySelectorAll('.vec')[1];$('samples').append(card)}
}else for(const id of ['in','out']){const el=$(id);
el.onclick=e=>move(Math.floor(e.offsetX/el.clientWidth*96),Math.floor(e.offsetY/el.clientHeight*54));
el.onkeydown=e=>{const d=arrows[e.key];if(d){e.preventDefault();move(x+d[0],y+d[1])}}}
$('reset').onclick=()=>{
 [x,y]=root.dataset.pixel.split(',').map(Number);
 setW(nums(root.dataset.weights));setC(nums(root.dataset.profile));
};
paint('in',p=>p);x=clamp(x,95);y=clamp(y,53);setW(w);setC(c);
if(goal){
// Where the chat app supports it, share a checked answer with the tutor and restore it after a reload.
const ID=goal.id;
let touched=false;
function save(shared,mine){try{Promise.resolve(window.openai?.setWidgetState?.({modelContent:{checkId:ID,...shared},privateContent:{checkId:ID,...mine}})).catch(()=>{})}catch{}}
function resume(apply){const go=()=>{const s=window.openai?.widgetState?.privateContent;if(!touched&&s?.checkId===ID){touched=true;apply(s)}};go();window.addEventListener('openai:set_globals',go)}
const invalid=()=>[...bad.w,...bad.c].some(Boolean);
const check=()=>{const [A,B]=goal.samples.map(s=>filter(at(...s.at))),[a,b]=goal.samples.map(s=>show(dot(w,at(...s.at)))),[correct,text]=goal.judge(A,B,a,b);$('feedback').textContent=invalid()?'Not correct. Enter valid values for the measurement vector and color profile.':text;return {correct,deposits:A,water:B}};
for(const type of ['input','change'])root.addEventListener(type,()=>{touched=true});
$('check').onclick=()=>{touched=true;const result=check();if(!invalid())save({measurementVector:[...w],colorProfile:[...c],...result},{w:[...w],c:[...c]})};
$('hint-toggle').onclick=()=>{const open=$('hint').hidden;$('hint').hidden=!open;$('hint-toggle').setAttribute('aria-expanded',open);$('hint-toggle').textContent=open?'Hide hint':'Hint'};
resume(s=>{const ok=(v,lo)=>Array.isArray(v)&&v.length===3&&v.every(n=>n>=lo&&n<=1);if(ok(s.w,-1)&&ok(s.c,0)){setW(s.w);setC(s.c);check()}});
}
})();

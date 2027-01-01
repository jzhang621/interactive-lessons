(()=>{
const root=document.getElementById('pl'),style=document.createElement('style');
style.textContent="#pl{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:16px 16px 32px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.5 system-ui,sans-serif}\n#pl canvas{display:block;image-rendering:pixelated}\n#pl-photo{width:100%;border-radius:6px}\n#pl .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:36px 0}\n#pl button{font:inherit;font-size:14px;padding:6px 12px;border:1px solid var(--pl-control-border);border-radius:8px;background:transparent;color:inherit;cursor:pointer}\n#pl button[aria-pressed=true]{outline:2px solid #5078ae}\n#pl .vec{position:relative;display:flex;gap:8px;padding:8px 14px;font-variant-numeric:tabular-nums}\n#pl .vec::before,#pl .vec::after{content:'';position:absolute;top:0;bottom:0;width:6px;border:2px solid currentColor}\n#pl .vec::before{left:0;border-right:0}\n#pl .vec::after{right:0;border-left:0}\n#pl .w{display:grid;gap:2px;font-size:13px;text-align:center}\n#pl-msg:empty{display:none}\n#pl-msg{color:var(--pl-danger);font-size:13px}\n#pl .col{flex-direction:column;gap:2px;width:max-content;padding:4px 12px;text-align:center;font-size:15px}\n#pl input{width:64px;padding:4px;font:inherit;font-size:18px;text-align:center;border:1px solid var(--pl-control-border);border-radius:6px;background:transparent;color:inherit}\n#pl .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:44px}\n#pl .card{padding:20px 12px 24px;border:1px solid var(--pl-border);border-radius:12px}\n#pl .head{display:flex;gap:8px;align-items:center;justify-content:center;margin-bottom:22px;font-size:19px;font-weight:500}\n#pl .head i{width:28px;height:28px;border-radius:50%;color:#fff;font:bold 16px/28px system-ui,sans-serif;text-align:center}\n#pl .pair{display:grid;grid-template-columns:1fr auto 1fr;gap:16px 8px;align-items:center;justify-items:center}\n#pl .pair b{font-size:20px;font-weight:500;font-variant-numeric:tabular-nums}\n#pl .side{display:grid;gap:10px;justify-items:center}\n#pl .sw{width:30px;height:30px;box-sizing:border-box;border:1px solid rgba(0,0,0,.25);border-radius:7px;color:#fff;font:bold 14px/28px system-ui,sans-serif;text-align:center;-webkit-text-stroke:3px #222;paint-order:stroke fill}\n#pl .diff{text-align:center;font-size:13px;line-height:1.3;white-space:nowrap;color:var(--pl-muted)}\n#pl .diff b{display:block;font-size:28px;color:var(--pl-ink)}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #pl{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #pl{color-scheme:light}\n#pl .goal{margin-top:18px;text-align:center;font-size:14px}\n#pl .check{margin-top:28px;text-align:center}\n#pl-feedback{max-width:500px;min-height:42px;margin:16px auto 0;font-size:15px;line-height:1.4}\n#pl [hidden]{display:none!important}\n";
document.head.append(style);
root.innerHTML="<canvas id=\"pl-photo\" width=\"576\" height=\"324\" role=\"img\" aria-label=\"Pixel art of a sandstone arch with two small patches marked 1 and 2\"></canvas>\n<div class=\"row\" id=\"pl-presets\"></div>\n<div class=\"row\"><div class=\"vec\">\n<label class=\"w\" style=\"color:var(--r)\">R<input id=\"pl-w0\" aria-label=\"Red weight\" aria-describedby=\"pl-msg\"></label>\n<label class=\"w\" style=\"color:var(--g)\">G<input id=\"pl-w1\" aria-label=\"Green weight\" aria-describedby=\"pl-msg\"></label>\n<label class=\"w\" style=\"color:var(--b)\">B<input id=\"pl-w2\" aria-label=\"Blue weight\" aria-describedby=\"pl-msg\"></label>\n</div></div>\n<div class=\"row\" id=\"pl-msg\" aria-live=\"polite\"></div>\n<div class=\"cards\" id=\"pl-cards\"></div>\n<div class=\"check\" id=\"pl-goal\" hidden><button type=\"button\" id=\"pl-check\">Check answer</button><div id=\"pl-feedback\" aria-live=\"polite\"></div></div>\n";
})();
(function pl(){
const PALETTE=`dda986 e9894c e3ac86 e9af85 eeb285 f4b484 bb5340 492d41 8b4041 ffba83 fff5bf f4bf8e e5ad86 e2b38e d7ab8b d4a588 c39d8b be9b8b ad918c a28f8f 9f8b8d 99878d 948790 7e7b91 f1bb8d 61453c c37d76 241f30 ffbc85 fbc490 f6b685 efb688 c5a490 b6968b ae9690 a78e8c a46a43 92848e 8f6071 8b808e 837c8f 7b7890 79566b 382e38 ffbf88`;
const PHOTO=`P12x17P67
O16N9O71
N12L17N67
L9w8v7w8L29b7L28
v10u6t9u6v27b14v2Kv21
u7t8J2I7J2t7G7u17b6h2g5b5iu20
J9s3I16n12JG4J12h9g7h4J19
s9I3H5r7H5I3s24b12i2h7s19
H12r5G7r5H26Kb12i2h7Ho4H14
H3r9qG15qr9H17b3g2b14gh3n6H12
r3q7G21q7r15Kb3gh5g4b8g2h2r17
q8G6o4k5o4G6q20Kb3ih5g4b8g2h2q17
p3y4p4o6k7o6p22b5g4h4g4bg5ih4p16
l10o4n2k9n2o6p18b9gh10gb3g2h3p16
p4a2o6n4k9n4o6a2p14b9ih10gb3g2h3p16
a8c2n6k9n6c2a17b7gh7ah6g5h3a16
c4m5n6yk9yn6m5c13b3g3ih6c4h5g5ib3gc14
d9F3y4k9y4F3d18b2g4ih3d9h3g2b7gzRd12
e6F5y4l2k7l2y4F5e14b3g4ih3D5e4h3g2b7gh2e12
b2f4E5yl2D4k5l6yE5f14b3high4f12hb10i2hf11
b4KAE5D16S3E19b3h2ih3ME13b10ih2zE10
ig3i3C3S7D7S7C3j16g2h6j14g5h9j10
b9gCS8D3S8C4j16b3g2h2j16b9h5j9
gb3g3h4RS17C2M12j6b4g2h2j16b11h3j9
gh3g3h5CS15C3M12j6b4gih2j16b9g2h3j4M5
h5g2h5C2S13CM4A8M4j5bi2h3j18g11h4j3M5
h12C4S6M10A8M6j2b4h3j6M8j5i4g4h7M4A3
h12C6M14A8M8b4h3j6M13i4g7h4M4A3
h12Q2M7A5MA15M5b4h5j4M3A4M2A4b14h3A6
h5K2h2Kh4M11A10M11b4gh2g2h2M2A14b14h3M6
h5K2h2Kh4A4Q3M25b4gi2g2h2M3A13b12g2h3M6
K3h2K6b10M25b3g6h2QM15b4g4b7h3M5
K10Rzg7h4M13A10b3g6h3M15b3g12h4A2QM
K10R2gbgih2gh4QM5A2M2A9MAM2b3g6h3M6QA4M3Qb3g12i2h2A2M2
K7R2zK4gh3gh5A15Q6Mb2g7h3M5A9b3g15h3A3
KR2K4R3K2zRz2h8MQ18b3h2g6h4A14b3g15h3A3
KR2Kz2KR3K2zRz2h8Q18b4h2g6h4A14b3g15h3A3
R3KR2KR3z2R2zb13AQ11b4h14AM8AM3Qbg5ig11h3A3
R6jR2bR6b8g2ih3Q8b8gh3g4ih5Q12bg4h3g10h4M2
R6bR2bR6b9g2i3K8b2gb5ih3g6ih3Q12bg4h3g10h4Q2
R3bR2bRbR3KR2zb26i2h6g5ih7Q9b2h21Q
RbR2bRb2KRzbR3b8Kb30gi2gh8Q4b4g10igigh7M
RzbRbRb2KRzbRzbRb6K5b4gb26h10Ab3gbg10ig3h6QM
bRK2bRb2RzbRb2zb7K5b2Kb5g4b24h5b4g9ig9ih3M
K4bRb2RKbRKRb4K2b2K5zK2bg12b27g6i3h3b6g2i2h4
Rb2RbRb2Rb2R2b3gbK3bK5zK4g14b30i3h3b6g2ih5
R2bK2BbR2bR2jbR2K3RzK3R3K3zRb3Kg16b28ib6g3h6
R3bzBbR2bR2bR2bK3R3K2R3K3zRbK3g16b14g7b7ib6g3h6
b2R2KBKBKB2KRb3KR9K2zRzK4z2b12g12b12i3h5ig5h9
RK2Bz2BzRBz2Kb2R15K5Rzb13i5g11b13i2h15
KRBz3Bz2Bz2BR2b3zR10zRK2R5b15i5g10b16gh11
RKbRBRBRBR2BKb12zR12g7b13hi4g10b17g6
g2R2B7h5g4b5KR11g8b16i2g15b15g3
bg2bKz2R2hg2h6g10R7g15b17g24b5`;
const $=k=>document.getElementById('pl-'+k),root=document.getElementById('pl');
const letters='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const palette=PALETTE.trim().split(/\s+/).map(h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)));
const photo=PHOTO.trim().split(/\s+/).map(r=>[...r.matchAll(/([a-zA-Z])(\d*)/g)].flatMap(m=>Array(+m[2]||1).fill(palette[letters.indexOf(m[1])]||[255,0,255])));
const at=(x,y)=>(photo[y]||[])[x]||[255,0,255],rgb=c=>'rgb('+c+')';
const fmt=n=>Math.abs(n-1/3)<1e-9?'\u2153':String(Math.round(n*100)/100).replace('-','\u2212');
const patches=[{name:'Outer edge',color:'#27786e',x:48,y:15,a:[49,17,'Sky'],b:[50,17,'Sandstone']},{name:'Rock detail',color:'#9d5620',x:53,y:22,a:[54,24,'Sandstone'],b:[55,24,'Shadow']}];
const presets={'Red':[1,0,0],'Green':[0,1,0],'Blue':[0,0,1],'Average':[1/3,1/3,1/3],'Red \u2212 blue':[1,0,-1]};
let w=root.dataset.weights.split(',').map(Number);
// data-goal turns the lab into a challenge. Each goal tests the two displayed differences, edge and rock.
const GOALS={outline:{id:'2.3-outline',labels:['Goal: at least 50','Goal: 10 or less'],met:(edge,rock)=>[edge>=50-1e-7,rock<=10+1e-7],
both:'Correct. Both goals met. Your measurement preserves a strong difference at the outline and very little contrast within the rock.',
edge:'Not correct. The outline is distinct. Now look for a channel that is similar in the two rock pixels.',
rock:'Not correct. The rock detail is subtle now. Look for a channel that differs more across the outer edge.',
none:'Not correct. The outline difference is still too small, and the rock difference is too large. Compare the channel values in both pairs.'}};
const goal=Object.hasOwn(GOALS,root.dataset.goal||'')?GOALS[root.dataset.goal]:null;
const bad=[0,0,0],dot=c=>w[0]*c[0]+w[1]*c[1]+w[2]*c[2];
const g=$('photo').getContext('2d');
for(let y=0;y<54;y++)for(let x=0;x<96;x++){g.fillStyle=rgb(at(x,y));g.fillRect(x*6,y*6,6,6)}
patches.forEach((p,i)=>{
const bx=p.x*6,by=p.y*6,tx=i?bx+42:bx-18;
g.lineWidth=5;g.strokeStyle='#fff';g.strokeRect(bx,by,24,30);g.lineWidth=2.5;g.strokeStyle=p.color;g.strokeRect(bx,by,24,30);
g.fillStyle=p.color;g.beginPath();g.arc(tx,by+15,11,0,7);g.fill();g.fillStyle='#fff';g.font='bold 14px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,tx,by+16);
const card=document.createElement('div');card.className='card';
const vec=(k,s)=>'<div class="side"><div class="sw" aria-hidden="true" style="background:'+rgb(at(s[0],s[1]))+'">'+k+'</div><div class="vec col" role="img" aria-label="'+k+', '+s[2]+': '+at(s[0],s[1])+'">'+at(s[0],s[1]).map(v=>'<span>'+v+'</span>').join('')+'</div></div>';
card.innerHTML='<div class="head"><i style="background:'+p.color+'">'+(i+1)+'</i>'+p.name+'</div><div class="pair">'+vec('A',p.a)+'<canvas width="88" height="110"></canvas>'+vec('B',p.b)+'<b></b><div class="diff"><b></b><span></span></div><b></b></div>';
if(goal){const t=document.createElement('div');t.className='goal';t.textContent=goal.labels[i];card.append(t)}
$('cards').append(card);
const m=card.querySelector('canvas').getContext('2d');
for(let y=0;y<5;y++)for(let x=0;x<4;x++){m.fillStyle=rgb(at(p.x+x,p.y+y));m.fillRect(x*22,y*22,22,22)}
m.fillStyle='rgba(255,255,255,.35)';
for(let k=1;k<4;k++)m.fillRect(k*22,0,1,110);
for(let k=1;k<5;k++)m.fillRect(0,k*22,88,1);
[p.a,p.b].forEach((s,k)=>{const X=(s[0]-p.x)*22,Y=(s[1]-p.y)*22;m.lineWidth=2;m.strokeStyle='#fff';m.strokeRect(X+1,Y+1,20,20);m.lineWidth=3;m.strokeStyle='#222';m.font='bold 13px system-ui';m.textAlign='center';m.textBaseline='middle';m.strokeText('AB'[k],X+11,Y+12);m.fillStyle='#fff';m.fillText('AB'[k],X+11,Y+12)});
p.out=card.querySelectorAll('b');p.sub=card.querySelector('.diff span');
});
function draw(){
$('feedback').textContent='';
for(const p of patches){const A=dot(at(p.a[0],p.a[1])),B=dot(at(p.b[0],p.b[1])),d=Math.abs(A-B);p.out[0].textContent=fmt(A);p.out[2].textContent=fmt(B);p.out[1].textContent=fmt(d);const lo=Math.min(A,B);p.sub.textContent=fmt(Math.max(A,B))+' \u2212 '+(lo<0?'('+fmt(lo)+')':fmt(lo))}
$('msg').textContent=bad.some(Boolean)?'Each weight needs a number from \u22121 to 1.':'';
for(const b of $('presets').children)b.setAttribute('aria-pressed',presets[b.textContent].every((v,i)=>v===w[i]));
}
function setWeights(v){w=[...v];w.forEach((x,i)=>{$('w'+i).value=fmt(x);bad[i]=0});draw()}
for(const name in presets){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>setWeights(presets[name]);$('presets').append(b)}
[0,1,2].forEach(i=>$('w'+i).oninput=e=>{const t=e.target.value.trim().replace('\u2212','-'),v=t==='\u2153'?1/3:Number(t);bad[i]=t===''||!(Math.abs(v)<=1);if(!bad[i])w[i]=v;draw()});
setWeights(w);
if(goal){
// Where the chat app supports it, share a checked answer with the tutor and restore it after a reload.
const ID=goal.id;
let touched=false;
function save(shared,mine){try{Promise.resolve(window.openai?.setWidgetState?.({modelContent:{checkId:ID,...shared},privateContent:{checkId:ID,...mine}})).catch(()=>{})}catch{}}
function resume(apply){const go=()=>{const s=window.openai?.widgetState?.privateContent;if(!touched&&s?.checkId===ID){touched=true;apply(s)}};go();window.addEventListener('openai:set_globals',go)}
const diffs=()=>patches.map(p=>Math.abs(dot(at(p.a[0],p.a[1]))-dot(at(p.b[0],p.b[1]))));
const check=()=>{const [edge,rock]=goal.met(...diffs());$('feedback').textContent=bad.some(Boolean)?'Not correct. Each weight needs a number from \u22121 to 1.':goal[edge&&rock?'both':edge?'edge':rock?'rock':'none'];return edge&&rock};
$('goal').hidden=false;
root.addEventListener('input',()=>{touched=true});$('presets').addEventListener('click',()=>{touched=true});
$('check').onclick=()=>{touched=true;const correct=check(),[edge,rock]=diffs();if(!bad.some(Boolean))save({weights:[...w],edge,rock,correct},{weights:[...w]})};
resume(s=>{if(Array.isArray(s.weights)&&s.weights.length===3&&s.weights.every(v=>Math.abs(v)<=1)){setWeights(s.weights);check()}});
}
})();

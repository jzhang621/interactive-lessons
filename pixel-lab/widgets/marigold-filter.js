(()=>{
const root=document.getElementById('mg'),style=document.createElement('style');
style.textContent="#mg{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-muted:light-dark(#666,#babbb7);--pl-border:light-dark(#ccc,#535350);--pl-control-border:light-dark(#bbb,#666662);--pl-danger:light-dark(#a32d2d,#ff9f9f);--r:light-dark(#b3473e,#ffaaa4);--g:light-dark(#3a7d55,#9addb1);--b:light-dark(#41689e,#accdff);max-width:640px;margin:auto;padding:16px 16px 28px;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#mg .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center}\n#mg .cap{font-size:13px;color:var(--pl-muted)}\n#mg .vec{position:relative;display:grid;gap:2px;box-sizing:content-box;width:42px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}\n#mg .vec::before,#mg .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}\n#mg .vec::before{left:0;border-right:0}\n#mg .vec::after{right:0;border-left:0}\n#mg .sw{box-sizing:border-box;width:56px;height:56px;border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#mg .op{font-size:22px}\n#mg .ends{display:flex;justify-content:space-between;margin-top:8px;font-size:13px;color:var(--pl-muted)}\n#mg .photo{position:relative}\n#mg .photo canvas{display:block;width:100%;border-radius:3px;image-rendering:pixelated;cursor:crosshair}\n#mg canvas:focus-visible{outline:3px solid #5078ae;outline-offset:3px}\n#mg .name{margin-top:10px;font-size:14px}\n#mg .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px 16px}\n#mg .mark{position:absolute;box-sizing:content-box;width:10px;height:10px;margin:-5px;outline:2px solid #fff;box-shadow:0 0 0 3px #222;pointer-events:none}\n#mg .step{margin:12px 0 20px}\n#mg .photo canvas{cursor:default}\n#mg .vec{font-size:16px;width:36px}\n#mg .pair{margin-top:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}\n:where(.dark,[data-theme=\"dark\"],[data-color-scheme=\"dark\"]) #mg{color-scheme:dark}\n:where(.light,[data-theme=\"light\"],[data-color-scheme=\"light\"]) #mg{color-scheme:light}\n";
document.head.append(style);
root.innerHTML="<div class=\"cap\">Measure the intensity of blue</div>\n<div class=\"row step\"><span>[0, 0, 1]</span> · <div class=\"vec\" id=\"mg-input\"></div> = <b>195</b></div>\n<div class=\"cap\">Scale the Marigold color profile</div>\n<div class=\"row step\"><b>195</b> × <div class=\"vec\" id=\"mg-profile\"></div> = <div class=\"vec\" id=\"mg-output\"></div><div class=\"sw\" style=\"background:rgb(195,117,39)\"></div></div>\n<div class=\"pair\"><div class=\"photo\"><canvas width=\"96\" height=\"54\" id=\"mg-in\" aria-label=\"Original image of Grand Prismatic Spring\"></canvas><div class=\"name\">Original</div></div>\n<div class=\"photo\"><canvas width=\"96\" height=\"54\" id=\"mg-out\" aria-label=\"Blue measurement with a Marigold profile\"></canvas><div class=\"name\">Marigold</div></div></div>\n";
})();
(function mg(){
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
const $=k=>document.getElementById('mg-'+k),root=document.getElementById('mg');
const show=v=>Math.max(0,Math.min(255,Math.round(v))),rgb=c=>'rgb('+c+')',same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-9);
const fmt=String;
const cells=c=>c.map((v,i)=>'<span style="color:var(--'+'rgb'[i]+')">'+fmt(v)+'</span>').join('');
const palette=PALETTE.trim().split(/\s+/).map(h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)));
const photo=PHOTO.trim().split(/\s+/).map(r=>[...r.matchAll(/([a-z])(\d*)/g)].flatMap(m=>Array(+m[2]||1).fill(palette[m[1].charCodeAt()-97]||[255,0,255])));
const at=(x,y)=>(photo[y]||[])[x]||[255,0,255],clamp=(v,hi)=>Math.max(0,Math.min(hi,Math.round(v)||0));
const paint=(id,f)=>{const g=$(id).getContext('2d');for(let y=0;y<54;y++)for(let x=0;x<96;x++){g.fillStyle=rgb(f(at(x,y)));g.fillRect(x,y,1,1)}};
const profile=[1,.6,.2],input=[0,60,195],transform=p=>profile.map(k=>show(p[2]*k));
$('input').innerHTML=cells(input);$('profile').innerHTML=cells(profile);$('output').innerHTML=cells(transform(input));
paint('in',p=>p);paint('out',transform);
})();

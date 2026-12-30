# Widget: filter view

Shows the Arches photo beside its filtered version. The same pixel is marked in both, with its input and output color vectors below.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/filter-view.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show these input and output colors: [233, 137, 76] → [76, 61, 46] at pixel (50, 17), and [233, 175, 133] → [133, 106, 80] at pixel (49, 17).

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-pixel` | Starting pixel | Two whole numbers, x,y: x from 0 to 95 (left to right), y from 0 to 53 (top to bottom) |
| `data-show-vectors` | Whether to show the input and output vectors | `true` or `false` |

## Code

```html
<style>
#pf{--r:var(--text-tint-red,#b3473e);--g:var(--text-tint-green,#3a7d55);--b:var(--text-tint-blue,#41689e);max-width:640px;margin:auto;padding:16px 16px 32px;border:1px solid var(--border-strong,#ccc);border-radius:12px;background:var(--surface-2,#fff);color:var(--text-primary,#222);font:16px/1.4 system-ui,sans-serif;text-align:center}
#pf .photo{position:relative}
#pf canvas{display:block;image-rendering:pixelated;cursor:crosshair}
#pf .photo canvas{width:100%;border-radius:3px}
#pf canvas:focus-visible{outline:3px solid #5078ae;outline-offset:3px}
#pf .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px 16px}
#pf .name{margin-top:10px;font-size:14px}
#pf .mark{position:absolute;width:10px;height:10px;margin:-5px;outline:2px solid #fff;box-shadow:0 0 0 3px #222;pointer-events:none}
#pf .row{display:flex;gap:28px;align-items:center;justify-content:center;margin-top:44px}
#pf [hidden]{display:none}
#pf .color{display:flex;gap:18px;align-items:center}
#pf .sw{flex:none;width:72px;height:72px;box-sizing:border-box;border:1px solid rgba(128,128,128,.6);border-radius:12px}
#pf .arrow{font-size:28px}
#pf .vec{position:relative;display:grid;gap:2px;padding:8px 14px;font-size:20px;font-variant-numeric:tabular-nums}
#pf .vec::before,#pf .vec::after{content:'';position:absolute;top:0;bottom:0;width:7px;border:2px solid currentColor}
#pf .vec::before{left:0;border-right:0}
#pf .vec::after{right:0;border-left:0}
#pf .vec{width:42px;box-sizing:content-box}
@media(max-width:480px){#pf .color{flex-direction:column}}
</style>
<div id="pf" data-pixel="50,17" data-show-vectors="true">
<div class="pair">
<div><div class="photo"><canvas id="pf-in" width="96" height="54" tabindex="0" role="application"></canvas><div class="mark"></div></div><div class="name">Original</div></div>
<div><div class="photo"><canvas id="pf-out" width="96" height="54" tabindex="0" role="application"></canvas><div class="mark"></div></div><div class="name">Filtered</div></div>
</div>
<div class="row" id="pf-row" aria-live="polite" aria-atomic="true">
<div class="color"><div class="sw"></div><div class="vec" role="group" aria-label="Input"></div></div>
<span class="arrow" role="img" aria-label="becomes">→</span>
<div class="color"><div class="sw"></div><div class="vec" role="group" aria-label="Output"></div></div>
</div>
</div>
<script>
(function pf(){
const PALETTE=`e9894c 492d41 bb5340 382e38 a46a43 8b4041 8f6071 df9951 61453c c37d76 ffba83 79566b 241f30 ffbe87 ffbd86 ffbf88 fff5bf ffc089 ffc18a ffbc85 99878d a78e8c b3948a dda986 e3ac86 e9af85 eeb285 f4b484 ffc18b ffc38c 92848e a08b8c cbaa92 ad918b ba978a c09a89 c69d89 cca088 e9bb92 d8a687 f9b784 ffc48d ffc28b ffbd87 7b7890 7c7990 7c7991 7d7a91 7e7a91 837c8f 847d8f 847d90 857e90 867e90 867f90 878090 8b808e 8c818e 8c818f 8d828f 8e838f 8f8490 8f8590 93858e 93858f 94868f 95878f 968890 968990 978990 978a90 988a91 9a888d 9a888e 9b898e 9c8a8e 9c8b8f 9d8b8f 9e8c8f 9e8d90 9f8d90 a08e90 a08f90 a08f91 a28d8d a38e8d a38e8e a48f8e a5908e a5918f a6928f a79390 a89390 a89490 ad9590 ae9690 af9791 b09891 b09991 b19992 ae928b ae928c ae938c af938c af948d b0958d b1968d b2978e b3988f b4998f b59a90 b69c91 b79d91 b79e92 b89e92 b3958a b4958a b4958b b5968b b5978b b6978c b6988c b7998d b89b8e b99c8e ba9d8f bb9f90 bca091 bda191 bea292 bfa392 ba988a bb988a bb988b bb998b bc998b bc9a8c bd9b8c be9c8d be9d8d bf9e8e c1a08f c2a190 c3a391 c4a492 c5a692 c6a793 c6a893 c09b89 c19b8a c19c8a c29c8a c29d8b c39e8b c49f8c c5a18d c6a28e c7a48f c8a590 c9a791 caa992 ccab93 cdac94 c69e89 c79e8a c79f8a c8a08b c9a18c caa38c cba48d cca68e cda78f cea990 cfab91 d0ac92 d1ae93 d2af94 cca188 cea48a cfa58b d0a68c d0a78d d1a98e d2ab8f d3ac90 d5ae91 d6b092 d7b293 d6aa8c d7ac8d d8ae8e d9b090 dab291 dbb392 d2a387 d8a787 d8a788 d9a788 d9a888 d9a989 daaa8a daab8a dbac8b dcad8c dcaf8d ddb18f deb390 dfb491 e0b692 ddaa87 deaa87 deab87 deac88 dfac89 dfae89 e0af8a e0b08b e1b28d e2b38e e2b58f e3b791 e4b992 e3ad87 e4ad87 e4ae87 e4ae88 e4af89 e5b089 e5b18a e6b38b e6b48c e7b68e e7b88f e8b990 e9b085 e9b086 eab186 eab187 eab288 eab388 ebb489 ebb58a ebb78b ecb88d ecba8e edbb8f edbd91 eeb385 eeb386 eeb486 efb487 efb587 efb688 efb789 efb88a f0b98b f0ba8c f0bc8e f1bd8f f1bf90 f2c091 f4b585 f4b686 f4b786 f5b787 f5b888 f5b989 f5ba8a f5bc8b f5bd8c f9b986 f9ba87 f9bb87 f9bb88 ffc28c ffc48e ffbb84 ffc38d 7e7b91 878091 908590 988b91 a18f91 a18c8c a18c8d a99591 ccaa92 cba992 a78f8c a88f8c a88f8d a8908d a9908d a9918d aa918e ab928e ab938f ac948f b19a92 dbb595 dbb494 dab494 dab394 dab393 d9b393 d9b293 caa891 b89f92 bfa493 d0aa90 c7a894 dbb191 cdad94 e9ba92 cea38a cda289 cda189 f2c294 f3c294 f3c394 f3c395 f3c495 d5a98b d5a88a d4a789 d3a689 d3a588 d3a488 d2a487 fbc794 f9c491 f9c492 f9c693 f6c190 f6c18f f6bf8e f6be8d fcc38f fcc490 fcc591 fcc691 fcc692 fcc792 fcc793 fcc794 fcc894 fac490 fac390 fac38f fac28e fac18d fac08c fabf8b fabe8a fabc89 f9b885 ffc58e ffbe88`;
const PHOTO=`As7At4AuAv3AwJs9AwAv3AuAt4As62
Ax6Ay4AzBa2BbBc2Bd2Jt5Bd2Bc2BbBa2AzAy4Ax61
Be6Bf3BgBh2Bi2Bj2BkJu7BkBj2Bi2Bh2BgBf3Be61
Ae5Bl3BmBn2Bo2BpBqBrBsBt2Jv3Bt2BsBrBqBpBo2Bn2BmBl3Ae25a7Ae28
u4Bu3BvBw2BxByBzCaCbCcCdCeCfJw3CfCeCdCcCbCaBzByBxBw2BvBu3u21a14u2eu21
Af4Jx2JyCg2ChCiCjCkClCmCnCoCpJz5CpCoCnCmClCkCjCiChCgKaAg3Kb3Af17a6b2c5a5fAf20
v3KcKdKeKfKgKhKiKjKkKlCqCrCsCtCuCvKm3CvCuCtCsCrCqKn2KoKp2Kq3KrKsKt2vKu4v12b9c7b4v19
Ah3Cw2CxCyCzDaDbDcDdDeDfDgDhDiDjDkKv3DkDjDiDhDgDfDeDdDcDbDaCzCyCxCw2Ah18a12f2b7Ah19
w2DlDmDn2DoDpDqDrDsDtDuDvDwDxDyDzEa2KwEa2DzDyDxDwDvDuDtDsDrDqDpDoDn2DmDlw16ea12f2b7wKx4w14
Ai2EbEcEdEeEfEgEhEiEjEkElEmEnEoEpEqErKy3ErEqEpEoEnEmElEkEjEiEhEgEfEeEdEcEbAi16a3c2a14cb3Kz6Ai12
Aj2EsEt2EuEvEwExEyEzFaFbFcFdFeAgFfFgLa3FgFfAgFeFdFcFbFaEzEyExEwEvEuEt2EsAj14ea3cb5c4a8c2b2Aj17
Ak2FhFi2FjFk2FlFmFnFoFpFqFrFsFtFuq5FuFtFsFrFqFpFoFnFmFlFk2FjFi2FhAk14ea3fb5c4a8c2b2Ak17
Al2FvLb3AmFwFxFyFzGaGbGcGdGeGfq7GfGeGdGcGbGaFzFyFxFwLcLdLe2FvAl13a5c4b4c4ac5fb4Al16
Lf3Lg2LhLi3LjGgGhGiGjGkGlq9GlGkGjGiGhGgLkLlLmLnLoLp2LqGm12a9cb10ca3c2b3Gm16
An2GnGoGpGqGrGsGtGuGvGwGxGyGzHaq9HaGzGyGxGwGvGuGtGsGrGqGpGoGnAn12a9fb10ca3c2b3An16
x2Hb2HcHdHeHfHgHhHiHjHkHlHmHnq9HnHmHlHkHjHiHhHgHfHeHdHcHb2x11a7cb7xb6c5b3x16
y2Ho2HpHqHrHsHtHuHvHwHxHyHzAmq9AmHzHyHxHwHvHuHtHsHrHqHpHo2y11a3c3fb6y4b5c5fa3cy14
z2IaIb2IcIdIeIfIgIhIiIjIkIlImq9ImIlIkIjIiIhIgIfIeIdIcIb2Iaz11a2c4fb3z9b3c2a7cidz12
Aa2InIo2IpIqIrIsItIuIvIwIxIyIzJaq7JaIzIyIxIwIvIuItIsIrIqIpIo2InAa10a3c4fb3Lr5Aa4b3c2a7cb2Aa12
a2AbJb3JcJdJeJfJgJhJiJjLsLtLu2q5LvLwLxLyJjJiJhJgJfJeJdJcJb3Ab11a3bfcb4Ab12ba10f2bAb11
a4ejJk2JlJmJnLzMaMbMcMdMeMfMgMh2MiMjMkMlMmMnMoMpMqJnJmJlJk2Mr3Ao11a3b2fb3gAo13a10fb2iAo10
fc3f3t2onprsAcJoAdApJpMs3JpApAdJoAcsrpnot2Jq4k12c2b6k14c5b9k10
a9conprs2AqAd2JrApJrAd2Aqs2rpno2t2Jq3k13a3c2b2k16a9b5k9
ca3c3b4dnpr2sAcAq5Acsr2pnArog12k6a4c2b2k16a11b3k9
cb3c3b5Arnp2r2s5r2p2nArotg12k6a4cfb2k16a9c2b3k4g5
b5c2b5o2n2p3r3p3n2og4j8g4k5af2b3k18c11b4k3g5
b12to3n4Mtng10j8g6k2a4b3k6g8k5f4c4b7g4j3
b12t3o3g14j8g8a4b3k6g13f4c7b4g4j3
b12l2g7j5gj15g5a4b5k4g3j4g2j4a14b3j6
b5e2b2eb4g11j10g11a4cb2c2b2g2j14a14b3g6
b5e2b2eb4j4l3g25a4cf2c2b2g3j13a12c2b3g6
e3b2e6a10g25a3c6b2lg15a4c4a7b3g5
e10dic7b4g13j10a3c6b3g15a3c12b4j2lg
e10d2cacfb2cb4lg5j2g2j9gjg2a3c6b3g6lj4g3la3c12f2b2j2g2
e7d2ie4cb3cb5j15l6ga2c7b3g5j9a3c15b3j3
ed2e4d3e2idi2b8gl18a3b2c6b4j14a3c15b3j3
ed2ei2ed3e2idi2b8l18a4b2c6b4j14a3c15b3j3
d3ed2ed3i2d2ia13jl11a4b14jg8jg3lac5fc11b3j3
d6kd2hd6a8c2fb3l8a8cb3c4fb5l12ac4b3c10b4g2
d6hd2hd6a9c2f3e8a2ca5fb3c6fb3l12ac4b3c10b4l2
d3hd2hdhd3ed2ia26f2b6c5fb7l9a2b21l
dhd2hdh2edihd3a8ea30cf2cb8l4a4c10fcfcb7g
dihdhdh2edihdiada6e5a4ca26b10ja3cac10fc3b6lg
ade2hdh2dihdh2ia7e5a2ea5c4a24b5a4c9fc9fb3g
e4hdh2dehdedha3e2a2e5ie2ac12a27c6f3b3a6c2f2b4
dh2dhdh2dh2d2h3cae3ae5ie4c14a30f3b3a6c2fb5
d2he2mhd2hd2khd2e3die3d3e3ida3ec16a28fa6c3b6
d3himhd2hd2hd2ae3d3e2d3e3idae3c16a14c7a7fa6c3b6
h2d2ememem2edh2aed9e2idie4i2a12c12a12f3b5fc5b9
de2mi2midmi2eh2d15e5dia13f5c11a13f2b15
edmi3mi2mi2md2a3id10ide2d5a15f5c10a16cb11
dehdmdmdmd2mea12id12c7a13bf4c10a17c6
c2d2m7b5c4a5ed11c8a16f2c15a15c3
ac2aei2d2bc2b6c10d7c15a17c24a5`;
const $=k=>document.getElementById('pf-'+k),root=document.getElementById('pf');
const palette=PALETTE.trim().split(/\s+/).map(h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)));
const photo=PHOTO.trim().split(/\s+/).map(r=>[...r.matchAll(/([A-Z]?)([a-z])(\d*)/g)].flatMap(m=>Array(+m[3]||1).fill(palette[(m[1]?m[1].charCodeAt()*26-1664:0)+m[2].charCodeAt()-97]||[255,0,255])));
const at=(x,y)=>(photo[y]||[])[x]||[255,0,255],rgb=c=>'rgb('+c+')';
const clamp=(v,hi)=>Math.max(0,Math.min(hi,Math.round(v)||0)),pixel=(x,y)=>[clamp(x,95),clamp(y,53)];
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
const filter=c=>[c[2],Math.round(.8*c[2]),Math.round(.6*c[2])];
let p=pixel(...root.dataset.pixel.split(','));
const live=root.dataset.showVectors!=='false';
$('row').hidden=!live;
root.querySelectorAll('.mark').forEach(m=>m.hidden=!live);
const views=[['in','Original',c=>c],['out','Filtered',filter]];
function draw(){
root.querySelectorAll('.mark').forEach(m=>{m.style.left=(p[0]+.5)/.96+'%';m.style.top=(p[1]+.5)/.54+'%'});
views.forEach(([id,name,f],n)=>{
const c=f(at(...p));
$(id).setAttribute('aria-label',name+' Arches photo'+(live?'. Click or use arrow keys to move the selected pixel, now at '+p.join(', '):''));
root.querySelectorAll('.sw')[n].style.background=rgb(c);
root.querySelectorAll('.vec')[n].innerHTML=c.map((v,i)=>'<span style="color:var(--'+'rgb'[i]+')">'+v+'</span>').join('');
});
}
function move(x,y){p=pixel(x,y);draw()}
for(const [id,,f] of views){
const el=$(id),g=el.getContext('2d');
for(let y=0;y<54;y++)for(let x=0;x<96;x++){g.fillStyle=rgb(f(at(x,y)));g.fillRect(x,y,1,1)}
if(!live){el.removeAttribute('tabindex');el.setAttribute('role','img');el.style.cursor='default';continue}
el.onclick=e=>move(Math.floor(e.offsetX/el.clientWidth*96),Math.floor(e.offsetY/el.clientHeight*54));
el.onkeydown=e=>{const d=arrows[e.key];if(d){e.preventDefault();move(p[0]+d[0],p[1]+d[1])}};
}
draw();
})();
</script>
```

End of widget file.

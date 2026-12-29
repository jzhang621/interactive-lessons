'use strict';
// Dependency-free renderer shared by the two image templates.
const fs=require('node:fs'),path=require('node:path');
function core(){
 const W=600,ink='#292720',quiet='#77736a',paper='#faf9f4',edge='#e0ded4';
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const color=c=>'#'+c.map(x=>x.toString(16).padStart(2,'0')).join('');
 const rect=(x,y,w,h,f,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
 const label=(x,y,s,size=15,fill=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="middle">${escape(s)}</text>`;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const isRGB=c=>Array.isArray(c)&&c.length===3&&c.every(v=>Number.isInteger(v)&&v>=0&&v<=255);
 function unpack(a){
  if(!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1||a.height<1||a.width*a.height>1000000||!Array.isArray(a.runs))throw Error('Invalid asset');
  const pixels=[];
  for(const r of a.runs){if(!Number.isInteger(r[0])||r[0]<1||!isRGB(r.slice(1))||pixels.length+r[0]>a.width*a.height)throw Error('Invalid asset run');for(let i=0;i<r[0];i++)pixels.push(r.slice(1))}
  if(pixels.length!==a.width*a.height)throw Error('Asset length does not match dimensions');
  return pixels;
 }
 function validate(p,a){
  if(!['image-pixel-inspector','filter-transformation'].includes(p.template))throw Error('Unknown template');
  if(p.image!==a.id)throw Error('Unknown image asset');
  const valid=c=>Array.isArray(c)&&c.length===2&&c.every(Number.isInteger)&&c[0]>=0&&c[0]<a.width&&c[1]>=0&&c[1]<a.height;
  if(!valid(p.pixel??[0,0]))throw Error('Pixel outside image');
  if(p.view==='comparison'&&(!Array.isArray(p.pixels)||p.pixels.length!==2||!p.pixels.every(valid)))throw Error('Two valid pixels required');
  if(p.template==='filter-transformation'&&p.filter!=='blue-sepia')throw Error('Unknown filter; approved pilot filter is blue-sepia');
  if(p.patch_size!==undefined&&(![3,5,7].includes(p.patch_size)))throw Error('patch_size is 3, 5 or 7');
  return p;
 }
 function vector(x,y,c,scale=1,labels=false){
  let s=`<g transform="translate(${x} ${y}) scale(${scale})" fill="${ink}"><path d="M-21 -8 H-29 V77 H-21 M21 -8 H29 V77 H21" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
  c.forEach((v,i)=>{s+=label(0,6+28*i,v,23);if(labels)s+=label(-45,6+28*i,['R','G','B'][i],12,['#bd4f45','#478259','#476fb6'][i])});
  return s+'</g>';
 }
 function swatch(x,y,w,h,c){return rect(x,y,w,h,color(c),'rx="5" stroke="#a29d92" stroke-width=".7"')}
 function picture(x,y,w,h,pixels,a,id){
  // One path per color, with a horizontal integer-pixel run for each row.
  const by=new Map();
  for(let row=0;row<a.height;row++){
   for(let col=0;col<a.width;){
    const c=color(pixels[row*a.width+col]);let end=col+1;
    while(end<a.width&&color(pixels[row*a.width+end])===c)end++;
    by.set(c,(by.get(c)||'')+`M${col} ${row}h${end-col}v1h-${end-col}z`);col=end;
   }
  }
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${a.width} ${a.height}" shape-rendering="crispEdges" data-image="${id}" overflow="hidden">`+[...by].map(([c,d])=>`<path fill="${c}" d="${d}"/>`).join('')+'</svg>';
 }
 function mark(x,y,w,h,c,a,n=1){const px=x+c[0]*w/a.width,py=y+c[1]*h/a.height,dx=w/a.width,dy=h/a.height;return rect(px-.7,py-.7,dx+1.4,dy+1.4,'none','stroke="#272520" stroke-width="2"')+rect(px,py,dx,dy,'none','stroke="#fff" stroke-width="1.3"')}
 function sampleMark(x,y,w,h,c,a,num){
  const px=x+(c[0]+.5)*w/a.width,py=y+(c[1]+.5)*h/a.height,xx=px+(num===1?-42:42),yy=py+(num===1?-27:27);
  return mark(x,y,w,h,c,a)+`<path d="M${px} ${py}L${xx} ${yy}" stroke="white" stroke-width="1.4" fill="none"/><circle cx="${xx}" cy="${yy}" r="10" fill="#26241e" stroke="white"/>`+label(xx,yy+.5,num,12,'white');
 }
 const transform=c=>[c[2],Math.round(.8*c[2]),Math.round(.6*c[2])];
 function build(p,a){
  validate(p,a);const pixels=unpack(a), get=c=>pixels[c[1]*a.width+c[0]], selected=p.pixel??[0,0], c=get(selected);
  let body='', H, targets=[];
  if(p.template==='image-pixel-inspector'){
   const x=24,y=24,w=552,h=w*a.height/a.width;
   body+=picture(x,y,w,h,pixels,a,'original');
   if(p.view==='comparison'){
    H=y+h+175;
    p.pixels.forEach((pt,i)=>{
      const cc=get(pt),cx=150+300*i;
      body+=sampleMark(x,y,w,h,pt,a,i+1)+label(cx,y+h+22,`${i+1} · ${p.labels?.[i]??'Pixel'}`,14)+swatch(cx-83,y+h+45,76,76,cc)+vector(cx+43,y+h+47,cc,.86,true);
    });
   }else{
    H=y+h+192; const n=Math.min(p.patch_size??5,a.width,a.height), px=clamp(selected[0]-Math.floor(n/2),0,a.width-n),py=clamp(selected[1]-Math.floor(n/2),0,a.height-n);
    const gx=115,gy=y+h+28,cell=150/n;
    body+=rect(x+px*w/a.width,y+py*h/a.height,n*w/a.width,n*h/a.height,'none','stroke="#272520" stroke-width="2.5"')+rect(x+px*w/a.width,y+py*h/a.height,n*w/a.width,n*h/a.height,'none','stroke="white" stroke-width="1.3"')+mark(x,y,w,h,selected,a);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++)body+=rect(gx+i*cell,gy+j*cell,cell,cell,color(get([px+i,py+j])),'stroke="#faf9f4" stroke-opacity=".5" stroke-width=".65"');
    const sx=gx+(selected[0]-px)*cell, sy=gy+(selected[1]-py)*cell;
    body+=rect(sx+1,sy+1,cell-2,cell-2,'none','stroke="#292720" stroke-width="3"')+rect(sx+2,sy+2,cell-4,cell-4,'none','stroke="white" stroke-width="1.6"');
    body+=`<path d="M290 ${gy+75}h38m-8 -6 8 6 -8 6" stroke="${quiet}" fill="none" stroke-width="1.4"/>`;
    body+=swatch(381,gy,60,47,c)+vector(411,gy+66,c,.96,true);
    targets=[{x,y,w,h},{x:gx,y:gy,w:150,h:150,patch:{x:px,y:py,n}}];
   }
  }else{
   const x=18,x2=306,y=20,w=276,h=w*a.height/a.width,filtered=pixels.map(transform),one=p.view==='pixel';
   H=one?257:(p.show_vectors===false||p.view==='image-pair'?y+h+48:y+h+227);
   if(!one){
    body+=picture(x,y,w,h,pixels,a,'original')+picture(x2,y,w,h,filtered,a,'filtered');
    body+=mark(x,y,w,h,selected,a)+mark(x2,y,w,h,selected,a)+label(x+w/2,y+h+19,'Original',14,quiet)+label(x2+w/2,y+h+19,'Filtered',14,quiet);
    targets=[{x,y,w,h},{x:x2,y,w,h}];
   }
   if(p.show_vectors!==false&&p.view!=='image-pair'){
    const top=one?20:y+h+53, out=transform(c);
    body+=swatch(135,top,100,76,c)+swatch(365,top,100,76,out)+vector(185,top+91,c,1)+vector(415,top+91,out,1);
    body+=label(300,top+26,'Filter',17,quiet)+`<path d="M250 ${top+45}h100m-9 -7 9 7 -9 7" stroke="${ink}" fill="none" stroke-width="1.5"/>`;
   }
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Selected pixel ${selected.join(', ')}: RGB ${c.join(', ')}"><rect x="1" y="1" width="${W-2}" height="${H-2}" rx="13" fill="${paper}" stroke="${edge}"/><g font-family="Georgia, Times New Roman, serif">${body}</g></svg>`;
  return {svg,targets,width:W,height:H,rgb:c,output:p.template==='filter-transformation'?transform(c):null};
 }
 return {build,unpack,transform};
}
const engine=core();
function html(p,a){
 const j=JSON.stringify(p).replace(/</g,'\\u003c'), data=JSON.stringify(a).replace(/</g,'\\u003c');
 const initial=engine.build(p,a);
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pixel Lab image view</title><style>body{margin:0;padding:8px;background:transparent}main{max-width:600px;margin:auto}svg{display:block;width:100%;height:auto}main[data-editable="true"] svg{cursor:crosshair;touch-action:manipulation}main:focus-visible{outline:2px solid #476fb6}.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}</style></head><body><main data-editable="${p.editable!==false}" tabindex="0" aria-label="Pixel inspector; use arrow keys to select neighboring pixels">${initial.svg}</main><output class="sr" aria-live="polite">${initial.rgb.join(', ')}</output><script>(()=>{const engine=(${core.toString()})();const p=${j},a=${data},root=document.querySelector('main'),status=document.querySelector('output');let view=engine.build(p,a);function refresh(){view=engine.build(p,a);root.innerHTML=view.svg;status.textContent='Pixel '+p.pixel.join(', ')+'; RGB '+view.rgb.join(', ')+(view.output?'; output '+view.output.join(', '):'')}if(p.editable!==false&&p.view!=='comparison'){root.addEventListener('click',e=>{let r=root.querySelector(':scope > svg').getBoundingClientRect(),x=(e.clientX-r.left)*view.width/r.width,y=(e.clientY-r.top)*view.height/r.height,t=view.targets.find(z=>x>=z.x&&x<z.x+z.w&&y>=z.y&&y<z.y+z.h);if(!t)return;let xx=(x-t.x)/t.w,yy=(y-t.y)/t.h;p.pixel=t.patch?[t.patch.x+Math.floor(xx*t.patch.n),t.patch.y+Math.floor(yy*t.patch.n)]:[Math.floor(xx*a.width),Math.floor(yy*a.height)];refresh()});root.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();p.pixel=[Math.max(0,Math.min(a.width-1,p.pixel[0]+d[0])),Math.max(0,Math.min(a.height-1,p.pixel[1]+d[1]))];refresh()})}})();</script></body></html>`;
}
module.exports={...engine,html};
if(require.main===module){try{const [mode,input,output,asset]=process.argv.slice(2);if(!['svg','html'].includes(mode)||!input||!output)throw Error('Usage: node render.cjs svg|html params.json output.svg|html [asset.json]');const p=JSON.parse(fs.readFileSync(input)),a=JSON.parse(fs.readFileSync(asset||path.join(__dirname,'arches.json')));fs.writeFileSync(output,mode==='svg'?engine.build(p,a).svg:html(p,a))}catch(e){console.error(e.message);process.exitCode=1}}

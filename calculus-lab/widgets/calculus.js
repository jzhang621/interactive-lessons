/* Calculus Lab widgets. Standalone, no dependencies. */
(()=> {
'use strict';
if (window.CalculusLab) { window.CalculusLab.mountAll(); return; }
const DATA=[[1,10],[2,18],[3,17],[4,25],[5,26],[6,30]];
const C={blue:'#5489D1',green:'#369A93',orange:'#DB9253',gray:'#8995A6'};
const L=(m,b)=>DATA.reduce((s,[x,y])=>s+(m*x+b-y)**2,0)/DATA.length;
const G=(m,b)=>DATA.reduce(([a,c],[x,y])=>[a+2*x*(m*x+b-y)/6,c+2*(m*x+b-y)/6],[0,0]);
const round=(x,n=2)=>Math.abs(x)<.5*10**(-n)?(0).toFixed(n):x.toFixed(n);
const vec=(a,b)=>'<span class="cl-vector"><span>'+a+'</span><span>'+b+'</span></span>';
const style=document.createElement('style');
style.textContent=`
.cl-widget {--cl-ink:light-dark(#20242b,#e7e9ed);--cl-muted:light-dark(#56636e,#a9b0b9);--cl-border:light-dark(#d7dde4,#42464e);--cl-panel:light-dark(#f5f7f9,#292d33);color:var(--cl-ink);color-scheme:light dark;background:transparent;border:1px solid var(--cl-border);border-radius:13px;padding:14px;margin:20px 0;font:14px/1.45 system-ui,-apple-system,sans-serif;box-sizing:border-box;max-width:100%;overflow:hidden}
.cl-widget *{box-sizing:border-box}.cl-widget svg{display:block;width:100%;height:auto;max-height:340px}.cl-widget canvas{display:block;width:100%;height:325px;touch-action:none;cursor:grab}.cl-widget p{margin:8px 0}.cl-widget .cl-title{font-weight:650;text-align:center;margin:4px 0 7px}.cl-widget .cl-caption{color:var(--cl-muted);font-size:12px;text-align:center}.cl-widget .cl-row{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.cl-widget .cl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:8px}.cl-widget .cl-stat{font-variant-numeric:tabular-nums;min-width:0}.cl-widget .cl-stat small{color:var(--cl-muted);display:block}.cl-widget .cl-stat strong{display:block;font-size:19px;font-weight:650}.cl-widget .cl-rule{border-top:1px solid var(--cl-border);margin:14px 0}.cl-widget .cl-control{margin:10px 0}.cl-widget label{display:flex;justify-content:space-between;gap:10px;font-weight:550}.cl-widget input[type=range]{width:100%;accent-color:#5489D1;cursor:pointer;margin:8px 0;display:block}.cl-widget button{font:inherit;border:1px solid var(--cl-border);color:inherit;border-radius:7px;background:var(--cl-panel);padding:8px 11px;cursor:pointer;text-align:center}.cl-widget button:hover{border-color:#5489D1}.cl-widget button[aria-pressed=true]{background:#5489D129;border-color:#5489D1}.cl-widget button:disabled{opacity:.45;cursor:default}.cl-widget .cl-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.cl-widget .cl-primary{background:#3975bc;color:white;border-color:#3975bc;flex:1}.cl-widget .cl-equation{font:15px/1.65 ui-monospace,monospace;text-align:center;padding:8px 4px;overflow-wrap:anywhere}.cl-widget .cl-vector{border-left:1.5px solid currentColor;border-right:1.5px solid currentColor;border-radius:2px;padding:1px 7px;display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font:14px/1.5 ui-monospace,monospace}.cl-widget .cl-feedback{padding:10px;border-radius:8px;background:var(--cl-panel);margin-top:10px}.cl-widget .cl-feedback b{display:block;margin-bottom:4px}.cl-widget .cl-correct{color:#369A93}.cl-widget .cl-wrong{color:light-dark(#b43b3b,#ee9292)}.cl-widget .cl-choice{display:block;width:100%;text-align:left;margin-top:8px}.cl-widget .cl-legend{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;color:var(--cl-muted);font-size:11px}.cl-widget .cl-legend i{display:inline-block;width:10px;height:5px;border-radius:2px;margin-right:4px;vertical-align:middle}.cl-widget .cl-map-row{display:grid;grid-template-columns:58px 1fr;align-items:center;gap:12px;padding:10px;border-bottom:1px solid var(--cl-border)}.cl-widget .cl-map-row.active{background:#5489D118;border-radius:8px}.cl-widget .cl-map-row:last-child{border-bottom:0}.cl-widget .cl-map-row small{display:block;color:var(--cl-muted)}.cl-widget .cl-number{font-variant-numeric:tabular-nums}.cl-widget .cl-split{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cl-widget .cl-split svg{max-height:180px}.cl-widget:focus-visible,.cl-widget button:focus-visible,.cl-widget input:focus-visible{outline:2px solid #5489D1;outline-offset:2px}
@media(max-width:420px){.cl-widget{padding:10px}.cl-widget .cl-grid{gap:5px}.cl-widget .cl-stat strong{font-size:16px}.cl-widget .cl-actions button{padding:7px 8px}.cl-widget canvas{height:290px}}
`;
document.head.append(style);
const legend=(pairs)=>'<div class="cl-legend">'+pairs.map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join('')+'</div>';
const stat=(name,val,color='inherit')=>'<div class="cl-stat"><small>'+name+'</small><strong style="color:'+color+'">'+val+'</strong></div>';
const title=t=>'<div class="cl-title">'+t+'</div>';
const svg=(inner,box='0 0 360 262')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'" role="img">'+inner+'</svg>';
const line=(x1,y1,x2,y2,col='currentColor',width=1,extra='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+width+'" '+extra+'/>';
const text=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" fill="currentColor" font-size="11" '+extra+'>'+t+'</text>';
const circle=(x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
const path=(d,col,w=1.5,extra='')=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" '+extra+'/>';
function plot(m=0,b=12,{show=true,errors=false,compare=null,compact=false}={}){
 const H=compact?145:218, top=compact?13:10, bottom=H+44, X=x=>48+x*44,Y=y=>H-y*(H-top)/40;
 let a='';
 for(let y=0;y<=40;y+=10)a+=line(48,Y(y),335,Y(y),'currentColor',1,'opacity=".1"')+text(37,Y(y)+4,y,'text-anchor="end" opacity=".65"');
 for(let x=1;x<=6;x++)a+=text(X(x),H+16,x,'text-anchor="middle" opacity=".65"');
 a+=path('M48 '+top+' V'+H+' H335','currentColor',1,'opacity=".4"')+text(192,H+38,'Distance (km)','text-anchor="middle"')+text(12,(H+top)/2,'Time (min)','text-anchor="middle" transform="rotate(-90 12 '+(H+top)/2+')"');
 const model=(m,b,col,dash='')=>{
   let lo=0,hi=6.5;
   if(m!==0){const p=(0-b)/m,q=(40-b)/m;lo=Math.max(0,Math.min(p,q));hi=Math.min(6.5,Math.max(p,q));}
   if(m===0&&(b<0||b>40)||lo>hi)return '';
   return line(X(lo),Y(m*lo+b),X(hi),Y(m*hi+b),col,2.5,dash);
 };
 if(compare)a+=model(compare[0],compare[1],C.gray,'stroke-dasharray="4 3"');
 if(show)a+=model(m,b,C.blue);
 for(const [x,y] of DATA){
  const pred=m*x+b;
  if(errors&&pred>=0&&pred<=40)a+=line(X(x),Y(y),X(x),Y(pred),C.orange,1.8,'stroke-dasharray="4 3"');
  a+=circle(X(x),Y(y),4.6,C.gray);
  if(errors&&pred>=0&&pred<=40){a+=circle(X(x),Y(pred),3,C.blue);if(Math.abs(pred-y)>=.5)a+=text(X(x)+8,(Y(y)+Y(pred))/2+4,round(Math.abs(pred-y),0),'style="fill:'+C.orange+'" font-size="10"');}
 }
 return svg(a,'0 0 360 '+bottom);
}
const loss1=b=>L(0,b);
function lossPlot(b=10,{history=[],tangent=false,special=[]}={}){
 const X=x=>48+x*7.05,Y=y=>228-y*.4;let a='';
 for(let y=0;y<=500;y+=100)a+=line(48,Y(y),330,Y(y),'currentColor',1,'opacity=".1"')+text(38,Y(y)+4,y,'text-anchor="end" opacity=".6"');
 for(let x=0;x<=40;x+=10)a+=text(X(x),246,x,'text-anchor="middle" opacity=".6"');
 a+=path('M48 28 V228 H330','currentColor',1,'opacity=".4"')+text(188,266,'Model parameter (b)','text-anchor="middle"')+text(12,128,'Loss','text-anchor="middle" transform="rotate(-90 12 128)"');
 a+=path(Array.from({length:81},(_,i)=>(i?'L':'M')+X(i/2)+' '+Y(loss1(i/2))).join(' '),C.orange,2.5);
 if(history.length>1)a+=path(history.map((h,i)=>(i?'L':'M')+X(h)+' '+Y(loss1(h))).join(' '),C.blue,1.5,'opacity=".65" stroke-dasharray="4 4"');
 for(const h of history.slice(0,-1))a+=circle(X(h),Y(loss1(h)),3.3,C.blue,'opacity=".4"');
 if(b!==null){
  a+=line(X(b),Y(loss1(b)),X(b),228,C.blue,1,'stroke-dasharray="4 4" opacity=".6"');
  if(tangent){const d=2*(b-21),u=Math.max(0,b-5),v=Math.min(40,b+5);a+=line(X(u),Y(loss1(b)+d*(u-b)),X(v),Y(loss1(b)+d*(v-b)),C.green,2.6);}
  a+=circle(X(b),Y(loss1(b)),5.5,C.blue);
 }
 for(const p of special)a+=line(X(p.b),Y(loss1(p.b)),X(p.b),228,p.color,1,'stroke-dasharray="4 4" opacity=".6"')+circle(X(p.b),Y(loss1(p.b)),6,p.color)+text(X(p.b),Y(loss1(p.b))-13,p.label,'text-anchor="middle" style="fill:'+p.color+';font-weight:bold"');
 return svg(a,'0 0 360 273');
}
function shell(root,html){root.innerHTML=html;return root}
function controls(root,defs,onChange){
 const container=document.createElement('div');root.append(container);
 const vals={};
 for(const d of defs){
  const wrap=document.createElement('div');wrap.className='cl-control';
  const lab=document.createElement('label'),name=document.createElement('span'),val=document.createElement('span');
  name.textContent=d.label;name.style.color=d.color||'inherit';val.className='cl-number';lab.append(name,val);
  const input=document.createElement('input');input.type='range';input.min=d.min;input.max=d.max;input.step=d.step;input.value=d.value;input.setAttribute('aria-label',d.label);
  vals[d.key]=d.value;val.textContent=round(d.value,d.dec??1);
  input.oninput=()=>{vals[d.key]=Number(input.value);val.textContent=round(vals[d.key],d.dec??1);onChange({...vals})};
  wrap.append(lab,input);container.append(wrap);
 }
 return vals;
}
function stage(root){const a=document.createElement('div');root.append(a);return a;}
function actions(root,defs){const a=document.createElement('div');a.className='cl-actions';root.append(a);return defs.map(d=>{const b=document.createElement('button');b.textContent=d.label;if(d.primary)b.className='cl-primary';b.onclick=d.go;a.append(b);return b})}
function choice(root,options,correct,feedback){const area=stage(root),fb=stage(root);for(const [id,label] of options){const b=document.createElement('button');b.className='cl-choice';b.textContent=label;b.setAttribute('aria-pressed','false');b.onclick=()=>{for(const q of area.querySelectorAll('button'))q.setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');const ok=correct.includes(id);fb.innerHTML='<div class="cl-feedback"><b class="'+(ok?'cl-correct':'cl-wrong')+'">'+(ok?'Correct!':'Not correct.')+'</b>'+feedback[id]+'</div>';};area.append(b)}}
function segmented(root,options,value,cb){
 const area=stage(root);area.className='cl-actions';const btns=[];
 for(const [v,label] of options){const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',String(v===value));b.onclick=()=>{btns.forEach(n=>n.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');cb(v)};area.append(b);btns.push(b)}
}
function simple(root,kind){
 const graph=stage(root),metric=stage(root);
 const def={key:'b',label:'Prediction (b)',min:0,max:40,step:1,value:kind==='loss'||kind==='derivative'?10:12,dec:0,color:C.blue};
 function update({b}){
  if(kind==='constant')graph.innerHTML=plot(0,b);
  else if(kind==='error'){graph.innerHTML=plot(0,b,{errors:true});metric.innerHTML='<div class="cl-grid">'+DATA.map((p,i)=>stat('Delivery '+(i+1),'('+b+'−'+p[1]+')² = '+(b-p[1])**2,C.orange)).join('')+'</div><div class="cl-rule"></div><div class="cl-equation">Mean squared error = '+DATA.map(p=>(b-p[1])**2).join(' + ')+'<br>÷ 6 = <b>'+round(loss1(b))+'</b></div>';}
  else if(kind==='loss'){graph.innerHTML=title('Prediction model')+plot(0,b,{compact:true,errors:true})+'<div class="cl-rule"></div>'+title('Loss function')+lossPlot(b);metric.innerHTML='<div class="cl-grid">'+stat('Parameter (b)',b,C.blue)+stat('Loss',round(loss1(b)),C.orange)+'</div>'}
  else if(kind==='derivative'){graph.innerHTML=lossPlot(b,{tangent:true})+legend([[C.orange,'Loss function'],[C.green,'Tangent line']]);const d=2*(b-21);metric.innerHTML='<div class="cl-grid">'+stat('Parameter (b)',b,C.blue)+stat('Derivative (slope)',d,C.green)+'</div><p class="cl-caption">'+(d<0?'Increasing b locally decreases loss.':d>0?'Increasing b locally increases loss.':'The slope is zero.')+'</p>'}
  else{graph.innerHTML='<div class="cl-equation">L′(b) = 2(b − 21)<br>L′('+b+') = 2('+b+' − 21) = <b>'+2*(b-21)+'</b></div>';}
 }
 update(controls(root,[def],update));
}
function gd1(root){
 let hist=[10];const graph=stage(root),body=stage(root);
 const update=()=>{const b=hist.at(-1),d=2*(b-21);graph.innerHTML=lossPlot(b,{history:hist,tangent:true})+legend([[C.orange,'Loss'],[C.green,'Tangent'],[C.blue,'Current']]);body.innerHTML='<div class="cl-grid">'+stat('Parameter',round(b),C.blue)+stat('Slope',round(d),C.green)+stat('Loss',round(loss1(b)),C.orange)+'</div><div class="cl-equation">'+round(b)+' − 0.2 × ('+round(d)+') = '+round(b-.2*d)+'</div><p class="cl-caption">Step '+(hist.length-1)+'</p>'};
 actions(root,[{label:'Take a step →',primary:true,go:()=>{const b=hist.at(-1);hist.push(b-.2*2*(b-21));update()}},{label:'Reset',go:()=>{hist=[10];update()}}]);update();
}
function rates(root,check=false){
 let rate=check?'1.05':'0.05',tested=rate,step=check?6:0,submitted=false;const graph=stage(root),nums=stage(root),fb=stage(root);
 const update=()=>{const h=Array.from({length:step+1},(_,i)=>21-11*(1-2*Number(tested))**i),b=h.at(-1),loss=loss1(b);graph.innerHTML=lossPlot(b,{history:h});nums.innerHTML='<div class="cl-grid">'+(check?stat('Initial loss','165.67'):stat('Iteration',step+' / 6'))+stat(check?'Final loss':'Loss',round(loss),C.orange)+(check?stat('Target loss','Below 46'):stat('Parameter',round(b),C.blue))+'</div>';fb.innerHTML=check&&submitted?'<div class="cl-feedback"><b class="'+(loss<46?'cl-correct':'cl-wrong')+'">'+(loss<46?'Correct!':'Not correct.')+'</b>'+(loss<46?'Your learning rate approaches the minimum within six iterations.':Number(tested)<.1?'The model is moving in the right direction, but the steps are too small to reach the target.':'The steps are too large. The model overshoots the minimum and moves farther away.')+'</div>':!check&&step===6?'<div class="cl-feedback">'+(tested==='0.05'?'The loss decreases steadily, but progress is slow.':tested==='0.4'?'The model quickly approaches the minimum.':'The model overshoots, moving farther away from the minimum each time.')+'</div>':''};
 segmented(root,(check?['0.05','0.2','0.4','1.05']:['0.05','0.4','1.05']).map(x=>[x,x]),rate,x=>{rate=x;submitted=false;if(!check){tested=rate;step=0;}update()});
 if(check){actions(root,[{label:'Run six iterations',primary:true,go:()=>{tested=rate;step=6;submitted=true;update()}}]);const hint=stage(root);actions(root,[{label:'Hint',go:()=>{hint.textContent=hint.textContent?'':'We want steps large enough to make progress, but not so large that they overshoot and move farther away.'}}]);}
 else actions(root,[{label:'Take a step',primary:true,go:()=>{step=Math.min(6,step+1);update()}},{label:'Run all',go:()=>{step=6;update()}},{label:'Reset',go:()=>{step=0;update()}}]);update();
}
function lineModel(root,surface=false){
 const graph=stage(root),surf=surface?stage(root):null,metric=stage(root);let viewer=null;
 if(surface){surf.innerHTML=title('Loss surface')+'<canvas aria-label="Draggable three-dimensional loss surface"></canvas><p class="cl-caption">Drag to rotate the surface</p>';viewer=orbit(surf.querySelector('canvas'));}
 const defs=[{key:'m',label:'Slope (m)',min:surface?0:-4,max:surface?5:6,step:.1,value:0,color:C.green},{key:'b',label:'Intercept (b)',min:0,max:surface?24:30,step:.5,value:21,color:C.blue}];
 function update({m,b}){graph.innerHTML=(surface?title('Prediction model'):'')+plot(m,b,{compact:surface})+'<div class="cl-equation">ŷ = '+round(m,1)+'x + '+round(b,1)+'</div>';metric.innerHTML='<div class="cl-grid">'+stat('Previous constant model loss','44.67')+stat('Current loss',round(L(m,b)),C.orange)+'</div>';if(viewer)viewer.set(m,b,null);}
 update(controls(root,defs,update));
}
function orbit(canvas){
 const ctx=canvas.getContext('2d');let m=0,b=21,axis=null,yaw=Math.PI/4,elev=.54,drag=null,w=360,h=325,scale=100;
 const P=(m,b,z=0)=>{const x=2*m/5-1,y=2*b/24-1,zz=z/500*1.25,d=x*Math.sin(yaw)+y*Math.cos(yaw);return[w/2+(x*Math.cos(yaw)-y*Math.sin(yaw))*scale,h*.64-(d*Math.sin(elev)+zz*Math.cos(elev))*scale,d*Math.cos(elev)-zz*Math.sin(elev)]};
 const ln=(p,q,col,width=1,dash=[])=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])};
 const lab=(t,p,col,dx=0,dy=0)=>{ctx.fillStyle=col;ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillText(t,p[0]+dx,p[1]+dy)};
 function draw(){
  const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,3);w=r.width||360;h=r.height||325;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);scale=Math.min(w/3.65,h/3);
  const fg=getComputedStyle(canvas).color;
  for(let i=0;i<=5;i++)ln(P(i,0),P(i,24),'rgba(130,140,150,.19)');for(let j=0;j<=24;j+=4)ln(P(0,j),P(5,j),'rgba(130,140,150,.19)');
  const cells=[],n=22;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const xy=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,y])=>[5*x/n,24*y/n]);const v=xy.map(([x,y])=>P(x,y,L(x,y)));cells.push({v,d:v.reduce((s,p)=>s+p[2],0)/4,loss:xy.reduce((s,[x,y])=>s+L(x,y),0)/4})}
  cells.sort((a,b)=>b.d-a.d);for(const q of cells){ctx.beginPath();q.v.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(219,146,83,'+(axis?.3:.34+.45*Math.min(q.loss/500,1))+')';ctx.fill();ctx.strokeStyle='rgba(190,126,68,.38)';ctx.lineWidth=.42;ctx.stroke();}
  const col=axis==='m'?C.green:C.blue;
  if(axis){ln(axis==='m'?P(0,b):P(m,0),axis==='m'?P(5,b):P(m,24),col,1.6,[4,4]);ctx.beginPath();for(let i=0;i<=100;i++){const x=axis==='m'?5*i/100:m,y=axis==='m'?b:24*i/100,p=P(x,y,L(x,y));i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.strokeStyle=col;ctx.lineWidth=3.5;ctx.stroke();}
  const origin=P(0,0),me=P(5,0),be=P(0,24);ln(origin,me,C.green,1.5);ln(origin,be,C.blue,1.5);lab('Slope (m)',me,C.green,0,18);lab('Intercept (b)',be,C.blue,0,18);lab('0',origin,fg,0,14);
  const corner=[[0,0],[0,24],[5,0],[5,24]].sort((a,b)=>P(...a)[0]-P(...b)[0])[0];ln(P(...corner),P(...corner,500),'rgba(130,140,150,.65)');lab('Loss',P(...corner,500),fg,0,-8);[0,200,400].forEach(z=>{const p=P(...corner,z);ln([p[0]-4,p[1]],[p[0]+3,p[1]],'rgba(130,140,150,.55)');lab(String(z),p,fg,-17,3)});
  const p=P(m,b,L(m,b));ln(P(m,b),p,col,1.5,[4,3]);ctx.beginPath();ctx.arc(p[0],p[1],5.5,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();
 }
 canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;elev=Math.max(.12,Math.min(1.48,elev+(e.clientY-drag[1])*.009));drag=[e.clientX,e.clientY];draw()});
 const end=()=>{drag=null;canvas.style.cursor='grab'};canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(draw).observe(canvas);draw();
 return{set:(a,z,t)=>{m=a;b=z;axis=t;draw()}};
}
function partial(root){
 let axis='m';const selector=stage(root),view=stage(root),slice=stage(root);view.innerHTML='<canvas aria-label="Drag to rotate the highlighted slice through the loss surface"></canvas><p class="cl-caption">Drag to rotate · Current model: m = 1, b = 19</p>';const viewer=orbit(view.querySelector('canvas'));
 function update(){viewer.set(1,19,axis);const lo=axis==='m'?0:12,hi=axis==='m'?2.5:24,v=axis==='m'?1:19,f=t=>axis==='m'?L(t,19):L(1,t),d=axis==='m'?G(1,19)[0]:G(1,19)[1],color=axis==='m'?C.green:C.blue,X=t=>44+(t-lo)/(hi-lo)*290,Y=z=>164-z*1.9;let a='';
 for(let z=0;z<=80;z+=20)a+=line(44,Y(z),334,Y(z),'currentColor',1,'opacity=".1"')+text(34,Y(z)+4,z,'text-anchor="end" opacity=".6"');
 a+=path('M44 12 V164 H334','currentColor',1,'opacity=".4"');for(const t of axis==='m'?[0,.5,1,1.5,2,2.5]:[12,15,18,21,24])a+=text(X(t),180,t,'text-anchor="middle"');
 a+=path(Array.from({length:101},(_,i)=>{const t=lo+(hi-lo)*i/100;return(i?'L':'M')+X(t)+' '+Y(f(t))}).join(' '),color,2.6);
 const h=axis==='m'?.65:3;a+=line(X(v-h),Y(f(v)-d*h),X(v+h),Y(f(v)+d*h),'currentColor',2,'stroke-dasharray="4 3"')+circle(X(v),Y(f(v)),5,color)+text(190,202,axis==='m'?'Slope (m)':'Intercept (b)','text-anchor="middle"')+text(10,88,'Loss','text-anchor="middle" transform="rotate(-90 10 88)"');
 slice.innerHTML='<div class="cl-rule"></div>'+title('Loss as we vary '+axis)+svg(a,'0 0 350 210')+'<div class="cl-equation">∂L/∂'+axis+' = <b>'+round(d)+'</b></div>';
 }segmented(selector,[['m','Vary m, hold b fixed'],['b','Vary b, hold m fixed']],axis,v=>{axis=v;update()});update();
}
function measure(root){
 const graph=stage(root),eq=stage(root),g=G(1,19);
 function update({dm,db}){let a='';for(let x=70;x<=270;x+=25)a+=line(x,10,x,155,'currentColor',1,'opacity=".09"');for(let y=12;y<=137;y+=25)a+=line(60,y,280,y,'currentColor',1,'opacity=".09"');a+=line(55,87,285,87,'currentColor',1,'opacity=".3"')+line(170,6,170,158,'currentColor',1,'opacity=".3"')+line(170,87,170+1250*dm,87,C.green,2,'stroke-dasharray="3 3"')+line(170+1250*dm,87,170+1250*dm,87-1250*db,C.blue,2,'stroke-dasharray="3 3"')+arrow(170,87,170+1250*dm,87-1250*db,C.blue)+circle(170,87,4,'currentColor')+text(285,102,'m','style="fill:'+C.green+'"')+text(181,16,'b','style="fill:'+C.blue+'"');graph.innerHTML=svg(a,'0 0 340 165');const estimate=g[0]*dm+g[1]*db;eq.innerHTML='<div class="cl-equation">'+vec(round(g[0]),round(g[1]))+' · '+vec(round(dm),round(db))+' = <b>'+round(estimate,4)+'</b></div><div class="cl-grid">'+stat('Estimated change',round(estimate,4),C.orange)+stat('Actual change',round(L(1+dm,19+db)-L(1,19),4))+'</div>'}
 update(controls(root,[{key:'dm',label:'Change in m',min:-.05,max:.05,step:.01,value:.03,dec:2,color:C.green},{key:'db',label:'Change in b',min:-.05,max:.05,step:.01,value:-.02,dec:2,color:C.blue}],update));
}
function arrow(x1,y1,x2,y2,color,w=2.8){const d=Math.atan2(y2-y1,x2-x1),s=Math.hypot(x2-x1,y2-y1);if(s<.01)return '';const h=Math.min(9,s*.6),a=d+.48,b=d-.48;return line(x1,y1,x2,y2,color,w)+path('M'+(x2-h*Math.cos(a))+' '+(y2-h*Math.sin(a))+' L'+x2+' '+y2+' L'+(x2-h*Math.cos(b))+' '+(y2-h*Math.sin(b)),color,w);}
function direction(root){
 const graph=stage(root),eq=stage(root),g=G(1,19),mag=Math.hypot(...g);
 function update({angle}){const t=angle*Math.PI/180,x=Math.cos(t),y=Math.sin(t),v=g[0]*x+g[1]*y;let a='';a+=line(40,125,300,125,'currentColor',1,'opacity=".25"')+line(170,5,170,245,'currentColor',1,'opacity=".25"')+'<circle cx="170" cy="125" r="88" fill="none" stroke="currentColor" opacity=".2" stroke-dasharray="4 4"/>';a+=arrow(170,125,170+88*g[0]/mag,125-88*g[1]/mag,C.orange,3.4)+arrow(170,125,170+88*x,125-88*y,C.green,3.4)+circle(170,125,4,'currentColor')+text(298,140,'m')+text(179,16,'b');graph.innerHTML=svg(a,'0 0 340 250')+legend([[C.orange,'Gradient direction'],[C.green,'Unit direction']]);eq.innerHTML='<div class="cl-equation">'+vec(round(g[0]),round(g[1]))+' · '+vec(round(x),round(y))+'</div><div class="cl-caption">Directional slope</div><div class="cl-title" style="font-size:22px;color:'+(v<0?C.green:C.orange)+'">'+round(v)+'</div>'}
 update(controls(root,[{key:'angle',label:'Direction (degrees)',min:0,max:360,step:1,value:0,dec:0,color:C.green}],update));
}
let uid=0;
function contour(history,{special=[],coordinate=false,reveal=false}={}){
 const id='clclip'+(++uid),X=x=>46+(x+5)*17,Y=y=>267-(y-5)*17;
 let a='<defs><clipPath id="'+id+'"><rect x="46" y="12" width="255" height="255"/></clipPath></defs><g clip-path="url(#'+id+')">';
 for(const q of [1,5,12,25,50,100,200,400,600])a+=path(Array.from({length:181},(_,i)=>{const t=i*Math.PI/90,dx=Math.sqrt(q/(35/12))*Math.cos(t),dy=Math.sqrt(q)*Math.sin(t)-3.5*dx;return(i?'L':'M')+X(3.771428571+dx)+' '+Y(7.8+dy)}).join(' '),C.orange,1.2,'opacity=".45"');
 if(history.length>1)a+=path(history.map(([m,b],i)=>(i?'L':'M')+X(m)+' '+Y(b)).join(' '),C.blue,2.4);
 a+='</g>'+path('M46 12 V267 H301','currentColor',1,'opacity=".3"');
 for(const x of [-5,0,5,10])a+=text(X(x),283,x,'text-anchor="middle"');for(const y of [5,10,15,20])a+=text(36,Y(y)+4,y,'text-anchor="end"');
 a+=text(174,301,'Slope (m)','text-anchor="middle" style="fill:'+C.green+'"')+text(12,137,'Intercept (b)','text-anchor="middle" transform="rotate(-90 12 137)" style="fill:'+C.blue+'"');
 if(coordinate){
 for(let i=1;i<special.length;i++){const p=special[i-1].p,q=special[i].p;a+=arrow(X(p[0]),Y(p[1]),X(q[0]),Y(q[1]),C.blue)}
 for(const z of special)a+=circle(X(z.p[0]),Y(z.p[1]),4.5,C.blue)+text(X(z.p[0])+z.dx,Y(z.p[1])+z.dy,z.t,'style="fill:'+C.blue+';font-weight:bold"');
 if(reveal){const p=special.at(-1).p;a+=arrow(X(p[0]),Y(p[1]),X(p[0])+45,Y(p[1]),C.green)+text(X(p[0])+49,Y(p[1])+4,'Downhill','style="fill:'+C.green+'"')}
 }else{a+=circle(X(history[0][0]),Y(history[0][1]),4,C.gray)+'<circle cx="'+X(3.771428571)+'" cy="'+Y(7.8)+'" r="6" stroke="'+C.orange+'" stroke-width="1.4" fill="none"/>'+circle(X(history.at(-1)[0]),Y(history.at(-1)[1]),5,C.blue)}
 return svg(a,'0 0 340 305');
}
function gd2(root){
 let h=[[1,19]];const graph=stage(root),metric=stage(root);
 function update(){const [m,b]=h.at(-1),g=G(m,b);graph.innerHTML=title('Prediction model')+plot(m,b,{compact:true})+'<div class="cl-rule"></div>'+title('Path across the loss surface')+'<p class="cl-caption">Viewed from above</p>'+contour(h)+legend([[C.blue,'Current'],[C.orange,'Minimum']]);metric.innerHTML='<div class="cl-grid">'+stat('Slope (m)',round(m),C.green)+stat('Intercept (b)',round(b),C.blue)+stat('Loss',round(L(m,b)),C.orange)+'</div><div class="cl-equation">'+vec(round(m),round(b))+' − 0.04 × '+vec(round(g[0]),round(g[1]))+'</div><p class="cl-caption">Iteration '+(h.length-1)+'</p>'}
 function advance(n){for(let i=0;i<n;i++){const [m,b]=h.at(-1),g=G(m,b);h.push([m-.04*g[0],b-.04*g[1]])}update()}
 actions(root,[{label:'Take a step',primary:true,go:()=>advance(1)},{label:'Run 100 steps',go:()=>advance(100)},{label:'Reset',go:()=>{h=[[1,19]];update()}}]);update();
}
function check13(root){
 root.innerHTML=lossPlot(null,{special:[{b:12,label:'A',color:C.blue},{b:30,label:'B',color:C.green}]})+'<div class="cl-grid">'+stat('Model A','12 min',C.blue)+stat('Model B','30 min',C.green)+'</div>';
 choice(root,[['a','Model B fits the data better.'],['b','Both models fit equally well according to our loss function.'],['c','Both models make the same error on every delivery.']],['b'],{a:'Compare the vertical positions of the two points. The larger parameter does not necessarily produce a better fit.',b:'The models make different predictions, but their mean squared errors are identical.',c:'Individual errors can differ even when overall loss is identical.'});
}
function check14(root){
 const a=path('M42 15 V193 H316','currentColor',1,'opacity=".3"')+text(177,222,'Model parameter (b)','text-anchor="middle"')+text(13,104,'Loss','text-anchor="middle" transform="rotate(-90 13 104)"')+path('M98 148 Q170 110 242 51',C.orange,3)+line(102,151.8,238,58.2,C.green,2.5)+circle(170,105,5.5,C.blue)+text(242,93,'Slope: +14','style="fill:'+C.green+'"')+text(170,208,'28','text-anchor="middle"');
 root.innerHTML=svg(a,'0 0 340 230');choice(root,[['left','← Decrease b'],['right','Increase b →'],['unknown','We need to see the entire loss curve.']],['left'],{left:'A positive slope means increasing b locally increases loss. A sufficiently small step in the opposite direction reduces it.',right:'Moving right is locally uphill. We want the opposite direction.',unknown:'The derivative provides local information without knowing the global curve.'});
}
function checkNeutral(root){
 let a=line(20,145,300,145,'currentColor',1,'opacity=".25"')+line(160,15,160,250,'currentColor',1,'opacity=".25"')+arrow(160,145,75,100,C.orange,3)+text(66,87,'Gradient','style="fill:'+C.orange+'" text-anchor="middle"');
 for(const [x,y,t] of [[245,190,'A'],[205,60,'B'],[69,175,'C']])a+=arrow(160,145,x,y,C.green)+text(x,y+(t==='B'?-12:16),t,'text-anchor="middle" style="fill:'+C.green+';font-weight:bold"');a+=circle(160,145,4,'currentColor');
 root.innerHTML=svg(a,'0 0 320 270');choice(root,[['a','A'],['b','B'],['c','C']],['b'],{a:'A points opposite the gradient, producing a negative first-order change rather than zero.',b:'B is perpendicular to the gradient. Their dot product is zero; curvature can still cause a second-order change.',c:'C has a positive component along the gradient.'});
}
function checkLength(root){
 const a=line(25,112,320,112,'currentColor',1,'opacity=".22" stroke-dasharray="4 4"')+arrow(190,112,285,112,C.orange,3.2)+text(270,97,'Gradient','text-anchor="middle" style="fill:'+C.orange+'"')+arrow(190,112,127,112,C.green)+text(119,131,'A','style="fill:'+C.green+'"')+arrow(190,112,63,47,C.green)+text(57,33,'B','style="fill:'+C.green+'"')+circle(190,112,4.5,'currentColor');
 root.innerHTML=svg(a,'0 0 340 180');choice(root,[['a','A'],['b','B']],['b'],{a:'A would be better if the updates had equal length. Here compare their components opposite the gradient.',b:'B has a larger component downhill despite being less directly aligned with the negative gradient. The dot product accounts for both alignment and length.'});
}
function checkCoordinate(root){
 const a=[5,19],b=[108/91,19],c=[108/91,21-3.5*108/91],special=[{p:a,t:'A',dx:9,dy:-9},{p:b,t:'B',dx:-13,dy:-10},{p:c,t:'C',dx:-14,dy:7}],v=stage(root);v.innerHTML=contour([],{special,coordinate:true})+'<div class="cl-grid">'+stat('At point B','∂L/∂m = 0')+stat('At point C','∂L/∂b = 0')+'</div>';
 choice(root,[['a','Yes. We have found the best value for both parameters.'],['b','Not necessarily. Changing one parameter can change the partial derivative of the other.'],['c','Yes, but only if we normalize the gradient.']],['b'],{a:'The partial derivative with respect to m was zero at B, but we are no longer at B. Each derivative can depend on both parameters.',b:'Changing b also changes the slope in the m direction. At C the gradient is approximately '+vec('-15.08','0')+'. We can still reduce loss by increasing m.',c:'Normalization changes a nonzero vector length, not whether components are zero.'});
 const hint=stage(root);actions(root,[{label:'Hint',go:()=>{hint.textContent=hint.textContent?'':'When we move from B to C, are we still looking at the same slice of the loss surface along m?'}}]);
}
function map(root){
 const current=root.dataset.current||'1.1';
 const stages=[['1','Fitting a constant','Loss, derivatives, gradient descent'],['2','Fitting a line','Partial derivatives and gradients'],['3','Fitting a curve','Nonlinear models and the chain rule · planned'],['4','Building more expressive models','Function composition and backpropagation · planned']];
 root.innerHTML=title('Calculus Lab')+'<p class="cl-caption">Learning to train models from data</p>'+stages.map(([n,t,d],i)=>{const ds=['M8 42 H73','M8 57 L73 20','M8 59 Q40 -15 73 45','M8 58 C30 24 34 12 45 30 S66 58 73 25'];const icon=svg(path('M6 5 V60 H77','currentColor',1,'opacity=".3"')+[[13,49],[24,34],[38,23],[52,28],[67,42]].map(p=>circle(...p,2.8,C.gray)).join('')+path(ds[i],C.blue,2.7),'0 0 83 66');return '<div class="cl-map-row '+(current.startsWith(n+'.')?'active':'')+'">'+icon+'<div><b>'+n+'. '+t+'</b><small>'+d+'</small>'+(current.startsWith(n+'.')?'<small style="color:'+C.blue+'">Current · '+current+'</small>':'')+'</div></div>'}).join('');
}
const widgets={map,observations:r=>{r.innerHTML=plot(0,12,{show:false})+legend([[C.gray,'Observed deliveries']])},constant:r=>simple(r,'constant'),errors:r=>simple(r,'error'),loss:r=>simple(r,'loss'),derivative:r=>simple(r,'derivative'),'derivative-calc':r=>simple(r,'derivative-calc'),descent:gd1,rates:r=>rates(r),line:r=>lineModel(r),surface:r=>lineModel(r,true),partial,measure,direction,'descent-2':gd2,'check-1-3':check13,'check-1-4':check14,'check-1-6':r=>rates(r,true),'check-neutral':checkNeutral,'check-length':checkLength,'check-coordinate':checkCoordinate};
function mountAll(){for(const r of document.querySelectorAll('[data-calculus-widget]:not([data-cl-mounted])')){const fn=widgets[r.dataset.calculusWidget];if(!fn){r.textContent='Unknown Calculus Lab widget.';continue;}r.dataset.clMounted='true';r.classList.add('cl-widget');r.innerHTML='';try{fn(r)}catch(e){r.textContent='Widget unavailable: '+e.message;console.error(e)}}}
window.CalculusLab={mountAll,widgets:Object.keys(widgets),data:DATA,loss:L,gradient:G};mountAll();
})();

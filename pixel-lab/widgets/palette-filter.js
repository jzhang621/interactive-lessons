(()=>{
const root=document.getElementById('pp'),style=document.createElement('style');
style.textContent="#pp{color-scheme:light dark;--pl-surface:light-dark(#fff,#232322);--pl-ink:light-dark(#222,#eeeee9);--pl-border:light-dark(#ccc,#535350);max-width:640px;margin:auto;padding:20px 16px;box-sizing:border-box;border:1px solid var(--pl-border);border-radius:12px;background:var(--pl-surface);color:var(--pl-ink);font:16px/1.4 system-ui,sans-serif;text-align:center}\n#pp .name{font-size:14px}\n#pp .cols{display:grid;grid-template-columns:repeat(6,minmax(0,72px));justify-content:center;gap:clamp(8px,3vw,20px);margin:10px 0}\n#pp .sw{aspect-ratio:1;box-sizing:border-box;border:1px solid rgba(128,128,128,.6);border-radius:12px}\n#pp .arrow{height:44px;line-height:44px;font-size:24px}\n";
document.head.append(style);
root.innerHTML="<div class=\"name\">Original colors</div>\n<div class=\"cols\" id=\"pp-cols\" aria-hidden=\"true\"></div>\n<div class=\"name\">Filtered colors</div>\n";
})();
(function pp(){
const colors=[[255,245,191],[195,125,118],[233,137,76],[139,128,142],[187,83,64],[36,31,48]];
const filter=c=>[c[2],Math.round(.8*c[2]),Math.round(.6*c[2])];
const swatch=c=>'<div class="sw" style="background:rgb('+c+')"></div>';
document.getElementById('pp-cols').innerHTML=colors.map(c=>'<div>'+swatch(c)+'<div class="arrow">↓</div>'+swatch(filter(c))+'</div>').join('');
})();

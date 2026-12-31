'use strict';
// Edit widgets in src/. Then:
//   node build.cjs scripts        writes <name>.js from src/<name>.html; commit and push these
//   node build.cjs links <commit> points every <name>.md at that pushed commit
const fs=require('node:fs'),path=require('node:path'),dir=f=>path.join(__dirname,f);
const names=fs.readdirSync(dir('src')).filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5)).filter(n=>n!=='course-map'); // course-map has its own layout; update course-map.js by hand
const [mode,commit]=process.argv.slice(2);
function parts(name){
  const m=fs.readFileSync(dir('src/'+name+'.html'),'utf8').match(/^<style>\n([\s\S]*?)<\/style>\n(<div id="(\w+)"[^>]*>)\n([\s\S]*)<\/div>\n<script>\n([\s\S]*)\n<\/script>\s*$/);
  if(!m)throw Error('Unexpected layout in '+name);
  return {css:m[1],open:m[2],id:m[3],inner:m[4],js:m[5]};
}
for(const name of names){
  const p=parts(name);
  if(mode==='scripts'){
    fs.writeFileSync(dir(name+'.js'),`(()=>{\nconst root=document.getElementById('${p.id}'),style=document.createElement('style');\nstyle.textContent=${JSON.stringify(p.css)};\ndocument.head.append(style);\nroot.innerHTML=${JSON.stringify(p.inner)};\n})();\n${p.js}\n`);
  }else if(mode==='links'&&/^[0-9a-f]{40}$/.test(commit||'')){
    const file=dir(name+'.md'),text=fs.readFileSync(file,'utf8'),at=text.indexOf('## Code');
    if(at<0)throw Error('No Code section in '+name+'.md');
    const url=`https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@${commit}/pixel-lab/widgets/${name}.js`;
    fs.writeFileSync(file,text.slice(0,at)+`## Code\n\n\`\`\`html\n${p.open}Loading</div>\n<script src="${url}" onerror="document.getElementById('${p.id}').textContent='This app blocked the widget.'"></script>\n\`\`\`\n`);
  }else throw Error('Usage: node build.cjs scripts | links <40-character commit>');
}
console.log(mode,names.join(', '));

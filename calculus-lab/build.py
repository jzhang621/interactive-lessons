#!/usr/bin/env python3
"""Build dependency-free browser fallback from the authored lesson files."""
from pathlib import Path
import re, html, json
ROOT=Path(__file__).resolve().parent
JS=(ROOT/'widgets/calculus.js').read_text()
def e(s):return html.escape(s,quote=True)
def inline(s):
    s=e(s)
    s=re.sub(r'\\\((.*?)\\\)',r'<span class="math">\1</span>',s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)',r'<em>\1</em>',s)
    return s
def vec(*xs):return '<span class="vector">' + ''.join('<span>'+x+'</span>' for x in xs)+'</span>'
def frac(a,b):return '<span class="fraction"><span>'+a+'</span><span>'+b+'</span></span>'
def formula(s):
    # Offline equivalents of authored display equations; no external math renderer.
    if s.startswith(r'\hat y'):r=s.replace(r'\hat y','ŷ')
    elif s.startswith('(b-18)'):r='(b − 18)²'
    elif s.startswith(r'L(b)=\frac'):r='L(b) = '+frac('(b−10)² + (b−18)² + (b−17)² + (b−25)² + (b−26)² + (b−30)²','6')
    elif s.startswith(r'\frac{dL}'):r=frac('dL','db')
    elif s.startswith('L_1(b)'):r='L₁(b) = (b − 18)²'
    elif s.startswith("L_1'"):r='L₁′(b) = 2(b − 18)'
    elif s.startswith("L'(b)"):r='L′(b) = '+frac('2','6')+'[(b−10)+(b−18)+(b−17)+(b−25)+(b−26)+(b−30)] = 2(b−21)'
    elif s.startswith(r'b_{\text{new}}'):r='b<sub>new</sub> = b − α '+frac('dL','db')
    elif s.startswith('L(m,b)'):r='L(m,b) = '+frac('1','6')+' ∑<sub>i=1</sub><sup>6</sup> (mxᵢ + b − yᵢ)²'
    elif s.startswith(r'\Delta\mathbf p'):r='Δp = '+vec('Δm','Δb')
    elif s.startswith(r'\nabla L'):r='∇L = '+vec(frac('∂L','∂m'),frac('∂L','∂b'))+' = '+vec('−5.67','3')
    elif s.startswith(r'\Delta L'):r='ΔL ≈ ∇L · Δp'
    elif s.startswith(r'\text{Directional slope}'):r='Directional slope = ∇L · u'
    elif s.startswith(r'\begin{bmatrix}m_'):r=vec('m<sub>new</sub>','b<sub>new</sub>')+' = '+vec('m','b')+' − α '+vec(frac('∂L','∂m'),frac('∂L','∂b'))
    else:raise ValueError('Unhandled display math: '+s)
    return '<div class="formula">'+r+'</div>'
def lesson_pages(path,lesson):
    txt=path.read_text()
    lines=txt.splitlines()
    pages=[];page=None;unit=None;buf=[];fence=False;fenced=[]
    def flush():
        nonlocal buf
        if buf and page is not None:page['html']+='<p>'+inline(' '.join(buf))+'</p>'
        buf=[]
    def finish():
        nonlocal page
        flush()
        if page:pages.append(page)
        page=None
    for l in lines:
        if re.match(r'^## \d+\.\d+',l):
            finish();t=l[3:];unit=t.split(' ')[0];page={'unit':unit,'lesson':lesson,'title':t,'html':'','start':len(pages)==0};continue
        if page is None:continue
        if l.startswith('Tutor note —'):flush();continue
        if l.startswith('### '):
            finish();page={'unit':unit,'lesson':lesson,'title':l[4:],'html':'','start':False};continue
        if l.startswith('```'):
            flush()
            if not fence:fenced=[];fence=True
            else:
                code='\n'.join(fenced);widget=re.search(r'data-calculus-widget="([^"]+)"',code)
                if widget:page['html']+='<div data-calculus-widget="'+widget.group(1)+'">Loading</div>'
                fence=False
            continue
        if fence:fenced.append(l);continue
        if l.startswith('$$') and l.endswith('$$'):flush();page['html']+=formula(l[2:-2]);continue
        if l.startswith('- '):
            flush();page['html']+='<p class="bullet">• '+inline(l[2:])+'</p>';continue
        if not l.strip():flush();continue
        buf.append(l)
    finish()
    return pages
CSS='''
:root{color-scheme:light dark;--bg:light-dark(#fafafa,#17191d);--ink:light-dark(#20242b,#e7e9ed);--muted:light-dark(#68727c,#a5aeb7);--line:light-dark(#d7dde4,#42464e);--panel:light-dark(white,#202329)}
*{box-sizing:border-box}body{background:var(--bg);color:var(--ink);font:16px/1.58 system-ui,-apple-system,sans-serif;margin:0}
main{max-width:660px;margin:auto;padding:20px 18px 38px}header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px}header h1{font-size:20px;margin:0}button,select{font:inherit;color:inherit;background:var(--panel);border:1px solid var(--line);border-radius:7px;padding:8px 11px}button{cursor:pointer}button:disabled{opacity:.4;cursor:default}select{width:100%;margin:0 0 20px}h2{font-size:25px;line-height:1.25;font-weight:640;margin:18px 0 14px}p{margin:13px 0}.bullet{margin:5px 0}.lesson-name{color:var(--muted);font-size:13px}.formula{display:flex;justify-content:center;align-items:center;gap:7px;flex-wrap:wrap;margin:22px 0;font:17px/1.6 Georgia,serif;text-align:center;overflow-wrap:anywhere}.fraction{display:inline-flex;flex-direction:column;vertical-align:middle;align-items:center;max-width:100%;line-height:1.7}.fraction>span:first-child{border-bottom:1px solid currentColor;padding:0 6px}.vector{display:inline-flex;flex-direction:column;align-items:center;border-left:1.5px solid;border-right:1.5px solid;padding:2px 9px;border-radius:3px}.math{font-family:Georgia,serif;font-style:italic}.navigation{display:flex;gap:8px;align-items:center;border-top:1px solid var(--line);padding-top:14px;margin-top:28px}.navigation span{margin:auto;font-size:13px;color:var(--muted)}.navigation .primary{background:#3975bc;color:white;border-color:#3975bc}.map-toggle{font-size:13px}.course-map[hidden]{display:none}button:focus-visible,select:focus-visible{outline:2px solid #5489d1;outline-offset:2px}
'''
def write():
    pages=lesson_pages(ROOT/'lessons/lesson-1.md',1)+lesson_pages(ROOT/'lessons/lesson-2.md',2)
    # The browser course offers the same authored sequence, with checks as separate stops.
    payload=json.dumps(pages,ensure_ascii=False).replace('</','<\\/')
    nav=r'''
const pages=PAYLOAD;
const titles={1:'Lesson 1 · Fitting a constant',2:'Lesson 2 · Fitting a line'};
const sel=document.getElementById('unit-picker'),page=document.getElementById('page'),map=document.getElementById('map');
let i=0;
pages.forEach((p,k)=>{const o=document.createElement('option');o.value=k;o.textContent=p.unit+' · '+p.title.replace(/^\d+\.\d+[a-z]?\s*·\s*/,'');sel.append(o)});
const jump=()=>{const h=decodeURIComponent(location.hash.slice(1));if(h){const n=pages.findIndex(p=>p.unit===h);if(n>=0)i=n;}};
jump();
function show(){
 const p=pages[i];sel.value=i;document.getElementById('lesson-name').textContent=titles[p.lesson];
 page.innerHTML='<h2>'+p.title+'</h2>'+p.html;
 map.hidden=!p.start;map.innerHTML='<div data-calculus-widget="map" data-current="'+p.unit+'"></div>';
 window.CalculusLab.mountAll();document.getElementById('back').disabled=i===0;document.getElementById('next').disabled=i===pages.length-1;
 document.getElementById('next').textContent=i===pages.length-1?'Course complete':'Continue →';
 document.getElementById('progress').textContent=(i+1)+' / '+pages.length;
 window.scrollTo(0,0);
}
sel.onchange=()=>{i=+sel.value;show()};document.getElementById('back').onclick=()=>{if(i>0){i--;show()}};
document.getElementById('next').onclick=()=>{if(i<pages.length-1){i++;show()}};
document.getElementById('map-button').onclick=()=>{map.hidden=!map.hidden};
show();
'''.replace('PAYLOAD',payload)
    html_index='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><title>Calculus Lab</title><style>'+CSS+'</style></head><body><main><header><h1>Calculus Lab</h1><button class="map-toggle" id="map-button">Course map</button></header><div id="lesson-name" class="lesson-name"></div><label for="unit-picker" class="lesson-name">Unit</label><select id="unit-picker"></select><div class="course-map" id="map"></div><article id="page"></article><nav class="navigation"><button id="back">← Back</button><span id="progress"></span><button id="next" class="primary">Continue →</button></nav></main><script>'+JS+'</script><script>'+nav+'</script></body></html>'
    (ROOT/'index.html').write_text(html_index)
    # One self-contained source for any individual widget, for platforms blocking external scripts.
    stand='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>Calculus Lab widget</title><style>'+CSS+'</style></head><body><main style="padding:8px"><div data-calculus-widget="map" data-current="1.1" id="cl-standalone">Loading</div></main><script>const el=document.getElementById("cl-standalone");const id=location.hash.slice(1);if(id)el.dataset.calculusWidget=id;</script><script>'+JS+'</script></body></html>'
    (ROOT/'widgets/standalone.html').write_text(stand)
    print(f'Generated {len(pages)} teaching/check pages from two canonical lesson files.')
if __name__=='__main__':write()

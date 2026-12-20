const $=id=>document.getElementById(id);
function toast(m){const t=$('toast');t.textContent=m||'Copy ho gaya';t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1400)}
function copy(txt){const fb=()=>{const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast()}catch(e){toast('Copy nahi hua')}a.remove()};
try{navigator.clipboard.writeText(txt).then(()=>toast(),fb)}catch(e){fb()}}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;
document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('show',p.id===b.dataset.p))});
$('theme').onclick=()=>{const r=document.documentElement;const dark=getComputedStyle(r).getPropertyValue('--bg').trim()==='#171612';r.dataset.theme=dark?'light':'dark'};
/* timer */
let total=1500,left=1500,tm=null,done=0;
function draw(){const m=String(Math.floor(left/60)).padStart(2,'0'),s=String(left%60).padStart(2,'0');
$('clock').textContent=m+':'+s;$('fill').style.width=(left/total*100)+'%';document.title=(tm?m+':'+s+' | ':'')+'Tool Dabba'}
function stop(){clearInterval(tm);tm=null;$('go').textContent='Start'}
$('go').onclick=()=>{if(tm){stop();draw();return}
$('go').textContent='Pause';tm=setInterval(()=>{left--;if(left<=0){left=0;stop();done++;$('sess').textContent='pura hue: '+done;toast('Time khatam!')}draw()},1000)};
$('rst').onclick=()=>{stop();left=total;draw()};
$('modes').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;stop();
document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));total=left=b.dataset.m*60;draw()};
draw();
/* palette */
let cols=[],locked=[0,0,0,0,0];
function hsl2hex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l);
const g=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))))).toString(16).padStart(2,'0');return '#'+g(0)+g(8)+g(4)}
function genPal(){const base=Math.random()*360,sp=[25,40,60,150,180][Math.floor(Math.random()*5)];
for(let i=0;i<5;i++){if(locked[i]&&cols[i])continue;cols[i]=hsl2hex((base+i*sp+Math.random()*10)%360,40+Math.random()*45,25+i*12+Math.random()*8)}renderPal()}
function ink(h){const r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);return (r*299+g*587+b*114)/1000>150?'#111':'#fff'}
function renderPal(){const sw=$('sw');sw.innerHTML='';cols.forEach((c,i)=>{const d=document.createElement('div');d.style.background=c;d.style.color=ink(c);
d.innerHTML='<small data-l="1">'+(locked[i]?'locked':'lock')+'</small><span>'+c.toUpperCase()+'</span>';
d.onclick=e=>{if(e.target.dataset.l){locked[i]=locked[i]?0:1;renderPal()}else copy(c.toUpperCase())};sw.appendChild(d)})}
$('gen').onclick=genPal;
$('cssv').onclick=()=>copy(':root{\n'+cols.map((c,i)=>'  --rang-'+(i+1)+': '+c+';').join('\n')+'\n}');
document.addEventListener('keydown',e=>{if(e.code==='Space'&&$('pal').classList.contains('show')&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();genPal()}});
genPal();
/* password */
function pgen(){const sets=[['up','ABCDEFGHIJKLMNOPQRSTUVWXYZ'],['lo','abcdefghijklmnopqrstuvwxyz'],['nu','0123456789'],['sy','!@#$%^&*()-_=+?']].filter(s=>$(s[0]).checked).map(s=>s[1]);
if(!sets.length){$('pwo').textContent='Ek option to chuno';return}
const n=+$('len').value,all=sets.join(''),pick=m=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%m};
let p=sets.map(s=>s[pick(s.length)]);while(p.length<n)p.push(all[pick(all.length)]);
for(let i=p.length-1;i>0;i--){const j=pick(i+1);[p[i],p[j]]=[p[j],p[i]]}
p=p.slice(0,n).join('');$('pwo').textContent=p;
const pc=Math.min(100,n*Math.log2(all.length)/1.3),b=$('str');b.style.width=pc+'%';b.style.background=pc<40?'var(--er)':pc<70?'#e9a100':'var(--ok)'}
$('len').oninput=()=>{$('ln').textContent=$('len').value;pgen()};
['up','lo','nu','sy'].forEach(i=>$(i).onchange=pgen);$('pg').onclick=pgen;
$('pc').onclick=()=>{const t=$('pwo').textContent;if(t.length>20||/^\S{6,}$/.test(t))copy(t)};pgen();
/* json */
function jrun(min){try{const o=JSON.parse($('jin').value);$('jin').value=JSON.stringify(o,null,min?0:2);$('jer').textContent=''}catch(e){$('jer').textContent='Galat JSON: '+e.message}}
$('jf').onclick=()=>jrun(false);$('jm').onclick=()=>jrun(true);
$('jc').onclick=()=>copy($('jin').value);$('jx').onclick=()=>{$('jin').value='';$('jer').textContent=''};

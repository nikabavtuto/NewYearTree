const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const IM=n=>'img/'+n;
const COL={белый:'#ffffff',жёлтый:'#ffd400',красный:'#ff0000',синий:'#2a9df4',зелёный:'#12a812'};
const SHAPES=[['колокол','Колокол','<path d="M20 5c-2 0-3 1-3 2.5C11.5 9 10 13 10 18c0 5-2 7-4 9h28c-2-2-4-4-4-9 0-5-1.500-9-7-10.500C23 6 22 5 20 5zM16 30c0 2.200 1.800 4 4 4s4-1.800 4-4z" fill="#fff"/>'],
['шар','Шар','<path d="M18.500 3h3v4h-3z M20 8c-8 0-13 5-13 12s5 14 13 14 13-7 13-14S28 8 20 8z" fill="#fff"/>'],
['шишка','Шишка','<path d="M30 5C18 6 8 14 8 25c0 4 2 8 6 9 11 1 20-10 16-29z" fill="#fff"/>'],
['звезда','Звезда','<path d="M20 3l5 11.500 12.500 1.200-9.500 8.300 2.900 12.200L20 29.700 9.100 36.200 12 24 2.500 15.700 15 14.500z" fill="#fff"/>'],
['снежинка','Снежинка','<g stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M20 3v34M5 11.500l30 17M5 28.500l30-17"/><path d="M15 6l5 4 5-4M15 34l5-4 5 4M5 17l6-1 1 6M35 17l-6-1-1 6M5 23l6 1 1-6M35 23l-6 1-1-6"/></g>'],
['фигурка','Фигурка','<path d="M5 14c4-6 12-7 17-3l11-6-4 10c3 8-1 17-10 19l-4-6-9 3 3-8c-3-2-4-5-4-9z" fill="#fff"/>']];
const ico={snd:'<svg viewBox="0 0 36 36"><path d="M4 14h6l9-8v24l-9-8H4z" fill="#fff"/><path d="M24 11c4 3 4 11 0 14M28 7c7 5 7 17 0 22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
snw:'<svg viewBox="0 0 36 36"><g stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none"><path d="M18 3v30M5 10.500l26 15M5 25.500l26-15"/><path d="M13 5l5 4 5-4M13 31l5-4 5 4M4 15l6-1 1 6M32 15l-6-1-1 6M4 21l6 1 1-6M32 21l-6 1-1-6"/></g></svg>'};
// toys
const D=[['toy1','Красный шар с напылением','шар','красный','большой',1990],['toy2','Сосулька со снегом','шишка','красный','средний',2000],['toyc','Большой шар с рисунком Цветок','шар','жёлтый','большой',1960],['toyg','Зелёный шар с цветочным узором','шар','зелёный','большой',2000],
['toy3','Гроздь рябины','фигурка','красный','маленький',1980],['toy4','Красный шар с узором','шар','красный','средний',1975],['toy5','Стеклянный шар','шар','белый','средний',1960],['toy6','Красный глянцевый шар','шар','красный','большой',2005],
['toy7','Колокольчик с росписью','колокол','белый','средний',1985],['toy8','Золотой шар с узором','шар','жёлтый','большой',1970],['toy9','Серебристая шишка','шишка','белый','маленький',1995],['toy10','Белый шар с узором','шар','белый','средний',1965],
['toy11','Синий шар Зимний пейзаж','шар','синий','большой',2010],['toy12','Синий шар Деревенька','шар','синий','большой',1955],['toy13','Синий колокольчик','колокол','синий','средний',1999],['toy14','Яйцо Зимний вечер','фигурка','синий','маленький',1988],
['toy17.svg','Золотая звезда','звезда','жёлтый','средний',1975],['toy18.svg','Красная звезда','звезда','красный','большой',1990],['toy19.svg','Синяя звезда','звезда','синий','маленький',2003],['toy20.svg','Серебристая звезда','звезда','белый','средний',1968],
['toy21.svg','Снежинка ажурная','снежинка','белый','большой',1982],['toy22.svg','Голубая снежинка','снежинка','синий','средний',1996],['toy23.svg','Золотой колокольчик','колокол','жёлтый','средний',1972],['toy24.svg','Красный колокольчик с бантом','колокол','красный','большой',2008],
['toy25.svg','Леденец-трость','фигурка','красный','большой',1993],['toy26.svg','Снеговик','фигурка','белый','большой',1987],['toy27.svg','Пряничный человечек','фигурка','жёлтый','средний',2012],['toy28.svg','Красное сердце','фигурка','красный','маленький',1978],
['toy29.svg','Зелёный шар с золотыми полосами','шар','зелёный','большой',1984],['toy30.svg','Синий шар со снежинками','шар','синий','средний',2001],['toy31.svg','Зелёная сосулька','шишка','зелёный','маленький',1963],['toy32.svg','Золотая шишка','шишка','жёлтый','средний',1958]];
const CNT=[5,8,12,6];
const toys=D.map((d,i)=>({id:i,img:d[0].includes('.')?d[0]:d[0]+'.png',name:d[1],shape:d[2],color:d[3],size:d[4],year:d[5],count:CNT[i%4],fav:false}));
try{JSON.parse(localStorage.getItem('fav')||'[]').forEach(i=>toys[i]&&(toys[i].fav=true))}catch(e){}
const saveFav=()=>{try{localStorage.setItem('fav',JSON.stringify(toys.filter(t=>t.fav).map(t=>t.id)))}catch(e){}};
// header icons, sound, snow
let snd=true,snow=true,ac;
function beep(f=660){if(!snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.18);o.stop(ac.currentTime+.18)}catch(e){}}
$$('.icons').forEach(e=>e.innerHTML=`<button class="on" data-k="snd" title="Звук">${ico.snd}</button><button class="on" data-k="snw" title="Снег">${ico.snw}</button>`);
$$('.icons button').forEach(b=>b.onclick=()=>{if(b.dataset.k==='snd')snd=!snd;else snow=!snow;$$(`.icons [data-k=${b.dataset.k}]`).forEach(x=>x.classList.toggle('on',b.dataset.k==='snd'?snd:snow));mkSnow();beep()});
function mkSnow(){const s=$('#snow');s.innerHTML='';if(!snow)return;for(let i=0;i<45;i++){const d=document.createElement('div');d.className='fl';d.textContent='❄';d.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*16}px;animation-duration:${7+Math.random()*10}s;animation-delay:${-Math.random()*14}s`;s.appendChild(d)}}
mkSnow();
function show(p){$$('.page').forEach(x=>x.classList.toggle('on',x.id===p));document.body.classList.toggle('np',p!=='start');$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));scrollTo(0,0);beep(520);if(p==='tree')renderTree();if(p==='toys')draw()}
$('#go').onclick=()=>show('tree');$$('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.p));$('#toLink').onclick=()=>show('toys');
// ---------- catalog
const S={sh:new Set(),co:new Set(),sz:new Set(),q:'',sort:'n+',c:[1,12],y:[1940,2021],onlyF:false};
const cp=s=>({sh:new Set(s.sh),co:new Set(s.co),sz:new Set(s.sz),c:[...s.c],y:[...s.y],onlyF:s.onlyF});
let A=cp(S);
const match=(t,F)=>(!F.sh.size||F.sh.has(t.shape))&&(!F.co.size||F.co.has(t.color))&&(!F.sz.size||F.sz.has(t.size))&&t.count>=F.c[0]&&t.count<=F.c[1]&&t.year>=F.y[0]&&t.year<=F.y[1]&&(!F.onlyF||t.fav);
const active=F=>F.sh.size||F.co.size||F.sz.size||F.c[0]>1||F.c[1]<12||F.y[0]>1940||F.y[1]<2021||F.onlyF;
const tg=(s,k)=>s.has(k)?s.delete(k):s.add(k);
$('#shapes').innerHTML=SHAPES.map(s=>`<button class="sh" data-k="${s[0]}"><svg viewBox="0 0 40 40">${s[2]}</svg>${s[1]}</button>`).join('');
$('#cols').innerHTML=Object.entries(COL).map(([k,v])=>`<button class="col" data-k="${k}" style="background:${v}" title="${k}"></button>`).join('');
function dual(el,min,max,v,cb,l0,l1){el.innerHTML=`<div class="fl2"></div><input type="range" min="${min}" max="${max}" value="${v[0]}"><input type="range" min="${min}" max="${max}" value="${v[1]}">`;
 const [a,b]=el.querySelectorAll('input'),f=el.querySelector('.fl2');
 const up=e=>{let x=+a.value,y=+b.value;if(x>y){if(e&&e.target===a)a.value=x=y;else b.value=y=x}f.style.left=(x-min)/(max-min)*100+'%';f.style.right=(1-(y-min)/(max-min))*100+'%';$(l0).textContent=x;$(l1).textContent=y;cb([x,y])};
 a.oninput=b.oninput=up;up();el.set=v=>{a.value=v[0];b.value=v[1];up()}}
dual($('#drc'),1,12,[1,12],v=>{S.c=v;draw()},'#c0','#c1');
dual($('#dry'),1940,2021,[1940,2021],v=>{S.y=v;draw()},'#y0','#y1');
$$('.sh').forEach(b=>b.onclick=()=>{tg(S.sh,b.dataset.k);b.classList.toggle('on');$('#all').checked=!S.sh.size;draw()});
$('#all').onchange=e=>{S.sh.clear();$$('.sh').forEach(x=>x.classList.remove('on'));e.target.checked=true;draw()};
$$('.col').forEach(b=>b.onclick=()=>{tg(S.co,b.dataset.k);b.classList.toggle('on');draw()});
$$('.sz').forEach(b=>b.onchange=()=>{tg(S.sz,b.value);draw()});
$('#q').oninput=e=>{S.q=e.target.value.trim().toLowerCase();draw()};
$('#sort').onchange=e=>{S.sort=e.target.value;draw()};
$('#onlyF').onchange=e=>{S.onlyF=e.target.checked;draw()};
function resetF(){S.sh.clear();S.co.clear();S.sz.clear();S.q='';S.onlyF=false;$('#q').value='';$('#onlyF').checked=false;$('#all').checked=true;$$('.sh,.col').forEach(x=>x.classList.remove('on'));$$('.sz').forEach(x=>x.checked=false);$('#drc').set([1,12]);$('#dry').set([1940,2021]);A=cp(S)}
$('#ap').onclick=()=>{A=cp(S);draw();beep(750);toast('Готово! На странице «Ёлка» остались игрушки по вашим фильтрам')};
$('#rf').onclick=()=>{resetF();draw();beep(400)};
$('#rs').onclick=()=>{toys.forEach(t=>t.fav=false);saveFav();S.sort='n+';$('#sort').value='n+';resetF();draw();beep(300)};
function sig(F){return JSON.stringify([[...F.sh],[...F.co],[...F.sz],F.c,F.y,F.onlyF])}
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),3200)}
function draw(){
 $('#ap').classList.toggle('pend',sig(S)!==sig(A));
 let r=toys.filter(t=>match(t,S)&&t.name.toLowerCase().includes(S.q));
 const d=S.sort[1]==='+'?1:-1;r.sort((a,b)=>(S.sort[0]==='n'?a.name.localeCompare(b.name,'ru'):a.year-b.year)*d);
 $('#grid').innerHTML=r.length?r.map(t=>`<div class="toy ${t.fav?'f':''}" data-i="${t.id}"><span class="st">★</span><h4>${t.name}</h4><div class="pic"><img src="${IM(t.img)}" alt=""></div><small>Количество: ${t.count}<br>Год покупки: ${t.year} год<br>Форма игрушки: ${t.shape}<br>Цвет игрушки: ${t.color}<br>Размер игрушки: ${t.size}<br>Любимая: ${t.fav?'да':'нет'}</small></div>`).join(''):'<div class="empty">Извините, совпадений не обнаружено</div>';
 $$('.toy').forEach(c=>c.onclick=()=>{const t=toys[c.dataset.i];t.fav=!t.fav;saveFav();beep(800);draw()})}
draw();
// ---------- tree
const TF=['','hue-rotate(-14deg) brightness(.82)','saturate(1.25) brightness(1.1) hue-rotate(8deg)','sepia(.85) saturate(1.5) brightness(1.15)'];
const BG=[['bg1.jpg','center 62%'],['bg2.jpg','center 60%'],['bg3.jpg','center 50%'],['bg4.jpg','center 55%'],['bg5.jpg','center 55%'],['bg6.jpg','center 70%']];
const ROWS=[20,35,50,65,81],GF=['gar1.png','gar2.png','gar3.png','gar4.svg','gar5.svg'];
const T0=()=>({tree:0,bg:0,gar:-1,placed:[]});
const DEF=()=>[0,1,2,3].map(i=>({tree:i,bg:0,gar:-1,placed:[],d:1}));
const isDef=s=>s.d||(!s.placed.length&&s.gar<0&&s.bg===0);
let T=T0(),saved=DEF();
try{const c=JSON.parse(localStorage.getItem('cur')||'null');if(c)T=c;const s=JSON.parse(localStorage.getItem('sv')||'null');if(s)saved=s}catch(e){}
function treeHTML(s){
 let h=`<img class="tm" src="${IM('treebig1.webp')}" style="filter:${TF[s.tree]}" alt="" draggable="false">`;
 if(s.gar>=0)ROWS.forEach((y,i)=>{const w=(4+.46*y)*2*.94;h+=`<img class="gr" src="${IM(GF[s.gar])}" style="top:${y}%;width:${w}%;rotate:${i%2?-2:2}deg" alt="" draggable="false">`});
 return h+s.placed.map((p,i)=>`<div class="pl" data-i="${i}" style="left:${p.x}%;top:${p.y}%"><img src="${IM(toys[p.id].img)}" alt="" draggable="false"></div>`).join('')}
function renderTree(){
 {const b=BG[T.bg]||BG[0];const r=$('#room');r.style.backgroundImage=`url("${IM(b[0])}")`;r.style.backgroundPosition=b[1]}
 $('#tb').innerHTML=treeHTML(T);
 $('#trees').innerHTML=[0,1,2,3].map(i=>`<div class="op ${T.tree===i?'on':''}" data-i="${i}"><img src="${IM('treebig1.webp')}" style="filter:${TF[i]}" alt=""></div>`).join('');
 $('#bgs').innerHTML=BG.map((b,i)=>`<div class="op ${T.bg===i?'on':''}" data-i="${i}" style="background-image:url('${IM(b[0])}');background-position:${b[1]}"></div>`).join('');
 $('#gars').innerHTML=GF.map((f,i)=>`<div class="gar ${T.gar===i?'on':''}" data-i="${i}"><img src="${IM(f)}" alt=""></div>`).join('');
 $$('#trees .op').forEach(e=>e.onclick=()=>{T.tree=+e.dataset.i;beep(440);renderTree()});
 $$('#bgs .op').forEach(e=>e.onclick=()=>{T.bg=+e.dataset.i;beep(500);renderTree()});
 $$('#gars .gar').forEach(e=>e.onclick=()=>{T.gar=T.gar===+e.dataset.i?-1:+e.dataset.i;beep(600);renderTree()});
 $$('#tb .pl').forEach(e=>e.onpointerdown=ev=>drag(ev,toys[T.placed[e.dataset.i].id],+e.dataset.i));
 const TL=toys.filter(t=>match(t,A));$('#trayNote').textContent=active(A)?'Показаны игрушки по фильтрам из каталога':'';
 $('#tray').innerHTML=(TL.length?'':'<div class="note" style="grid-column:1/-1">Нет игрушек с такими параметрами. Измените фильтры в каталоге.</div>')+TL.map(t=>{const l=t.count-T.placed.filter(p=>p.id===t.id).length;return `<div class="tt ${l?'':'z'}" data-i="${t.id}"><img src="${IM(t.img)}" alt="" draggable="false"><b>${l}</b></div>`}).join('')+(active(A)?'':CNT.map(c=>`<div class="tt e"><b>${c}</b></div>`).join(''));
 $$('.tt[data-i]:not(.z)').forEach(e=>e.onpointerdown=ev=>drag(ev,toys[e.dataset.i],-1));
 $('#saved').innerHTML=saved.map((s,i)=>`<div class="sv" data-i="${i}" style="${isDef(s)?'':`background:url('${IM((BG[s.bg]||BG[0])[0])}') center/cover`}"><div class="tb">${treeHTML(s)}</div></div>`).join('');
 $$('#saved .sv').forEach(e=>e.onclick=()=>{const s=saved[e.dataset.i];if(isDef(s))T.tree=s.tree;else T=JSON.parse(JSON.stringify(s));beep(700);renderTree()});
 try{localStorage.setItem('cur',JSON.stringify(T));localStorage.setItem('sv',JSON.stringify(saved))}catch(e){}}
function drag(ev,t,idx){ev.preventDefault();const g=document.createElement('div');g.className='ghost';g.innerHTML=`<img src="${IM(t.img)}" alt="">`;document.body.appendChild(g);
 const mv=e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'};mv(ev);
 const up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.remove();
  const r=$('#tb').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
  const ok=y>6&&y<96&&Math.abs(x-50)<4+.46*y-3;
  if(ok){beep(900);const p={id:t.id,x:+x.toFixed(1),y:+y.toFixed(1)};idx>=0?T.placed[idx]=p:T.placed.push(p)}else if(idx>=0){T.placed.splice(idx,1);beep(300)}
  renderTree()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
$('#save').onclick=()=>{saved.unshift(JSON.parse(JSON.stringify(T)));saved=saved.slice(0,8);beep(1000);renderTree()};
$('#rst').onclick=()=>{T=T0();saved=DEF();try{localStorage.removeItem('cur');localStorage.removeItem('sv')}catch(e){}beep(300);renderTree()};
renderTree();

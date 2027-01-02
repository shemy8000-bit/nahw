/* محرّك دروس «تعلم مع الشيمي» — مشترك بين كل الدروس. بيانات كل درس في الكائن LESSON */
const $=(s,r=document)=>r.querySelector(s);
const E=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k==='class')e.className=a[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x&&x.nodeType?x:document.createTextNode(x??'')));return e};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const norm=s=>s.replace(/[\u064B-\u0652\u0640\s«»،.؟:ـ-]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const L=window.LESSON;const VIDEO=L.video||{};
const KEY='shemy_'+L.key+'_v1',TOT='shemy_total_v1';
let S={pts:0,streak:0,best:0,cur:0,curId:'',plus:false,stars:{},mist:[],done:{}};
try{const t=JSON.parse(localStorage.getItem(KEY)||'null');if(t&&t.done)S=Object.assign(S,t,{streak:0})}catch(e){}
/* ---- المسارات: الأساس / الإتقان ---- */
const TRK='shemy_track_v1';let TR=null;try{TR=localStorage.getItem(TRK)}catch(e){}
const isDeep=()=>TR==='deep'||!!S.plus;
const lessonDone=k=>{try{const s=JSON.parse(localStorage.getItem('shemy_'+k+'_v1')||'null');return !!(s&&Object.keys(s.done||{}).length)}catch(e){return false}};
const reqOk=x=>!x||!x.req||x.req.every(k=>k===L.key||lessonDone(k));
const vis=x=>!!x&&(!x.deep||isDeep())&&reqOk(x);
const LISTS=['compare','extras','acts','test'];
L.hasDeep=!!(L.star||(L.compare||[]).length>3||(L.parts||[]).some(p=>p.pre)||(L.parts||[]).some(p=>p.star||p.deep)||LISTS.some(k=>(L[k]||[]).some(x=>x&&x.deep))||((L.final&&L.final.acts)||[]).some(x=>x&&x.deep));
LISTS.forEach(k=>{if(L[k])L[k]=L[k].filter(vis)});
if(L.final&&L.final.acts)L.final.acts=L.final.acts.filter(vis);
L.parts=(L.parts||[]).filter(vis).map(p=>(isDeep()||!p.pre)?p:Object.assign({},p,{pre:null}));
if(!isDeep()&&L.compare)L.compare=L.compare.slice(0,3);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const addTotal=n=>{try{const t=JSON.parse(localStorage.getItem(TOT)||'{"pts":0}');t.pts+=n;localStorage.setItem(TOT,JSON.stringify(t))}catch(e){}};
const hud=()=>{$('#pts').textContent='★ '+AR(S.pts)+' نقطة';$('#streak').textContent='🔥 '+AR(S.streak)};
const good=(first)=>{const n=first?10:5;S.pts+=n;addTotal(n);if(first){S.streak++;S.best=Math.max(S.best,S.streak)}hud();save()};
const bad=(q,opts,ans)=>{S.streak=0;if(opts)S.mist.push({q,opts,ans});hud();save()};

/* ---- رسوم: بومة وسلحفاة (SVG) ---- */
const _P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,_C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,_E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,_L=(d,s,w=4)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const OWL_SVG=(cls='')=>{const T='#2f98a3',D='#1f7480';return `<svg class="art ${cls}" viewBox="0 0 160 180" aria-hidden="true">`+_P('M34 88Q10 112 28 146Q46 136 48 104Z',D)+_P('M126 88Q150 112 132 146Q114 136 112 104Z',D)+_L('M62 160V170M56 172H70M98 160V170M90 172H104','#f0962a',6)+_P('M80 28Q128 28 130 84Q136 162 80 164Q24 162 30 84Q32 28 80 28Z',T)+_P('M34 40Q36 24 40 18Q52 26 60 34ZM126 40Q124 24 120 18Q108 26 100 34Z',T)+_E(80,122,34,36,'#fff0d2')+_L('M66 112Q70 118 74 112M86 112Q90 118 94 112M76 126Q80 132 84 126M62 128Q66 134 70 128M90 128Q94 134 98 128','#e4c48c',2.5)+_E(58,66,22,21,'#c9edf0')+_E(102,66,22,21,'#c9edf0')+_C(58,64,15,'#fff')+_C(102,64,15,'#fff')+_C(58,65,10,'#175d74')+_C(102,65,10,'#175d74')+_C(58,65,6,'#0d2630')+_C(102,65,6,'#0d2630')+_C(61,60,3,'#fff')+_C(105,60,3,'#fff')+_P('M72 74H88L80 88Z','#f0962a')+_L('M56 98Q80 112 104 98','#e9b02e',3)+_P('M36 26L80 8L124 26L80 44Z','#23395d')+_P('M56 34V46Q80 56 104 46V34L80 44Z','#182a47')+_L('M80 26L42 32V52','#ffc93c',3)+_P('M38 52H46L48 62H36Z','#ffc93c')+'</svg>'};
// سلحفاة تنظر إلى اليسار (اتجاه السباق في الصفحة العربية)
const TURTLE_SVG=(cls='')=>`<svg class="art ${cls}" viewBox="0 0 140 90" aria-hidden="true">`+_E(70,82,50,5,'#0b2f3a','opacity=".18"')+_E(36,68,9,12,'#7fb069')+_E(100,70,9,12,'#7fb069')+_P('M122 66Q134 66 138 76Q126 76 118 72Z','#7fb069')+_P('M18 56Q8 46 14 38Q24 32 34 42Q38 52 30 60Z','#8fc27a')+_C(22,44,2.6,'#12323d')+_L('M14 50Q18 54 24 52','#12323d',2)+_P('M22 66Q20 26 70 22Q120 26 118 66Z','#3f8f5e')+_P('M22 66Q20 26 70 22Q96 24 108 40Q70 40 22 66Z','#4fa872','opacity=".55"')+_L('M50 30L46 50L62 62M86 28L92 48L74 60M46 50L30 58M92 48L112 56M62 62L74 60','#2b6e46',3)+_P('M62 36L80 36L88 48L80 58L62 58L54 48Z','#ffd25e','opacity=".85"')+_E(70,68,52,6,'#e9d08f')+_E(52,76,10,9,'#8fc27a')+_E(86,76,10,9,'#8fc27a')+'</svg>';
const svgEl=s=>{const d=document.createElement('div');d.innerHTML=s;return d.firstChild};
const owl=(who,text,kid)=>{const f=E('div',{class:'face'});if(kid)f.append('🧒');else{f.append('ب');f.classList.add('bv')}return E('div',{class:'owl'+(kid?' kid':'')},f,E('div',{class:'say'},E('b',{},who+': '),text))};

function actTap(q,text,min,fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},q));const tg=[];
 const t=E('div',{class:'txt'});
 text.split(/\s+/).forEach((w,i)=>{const isT=w.includes('‹');const clean=w.replace(/[‹›]/g,'').replace(/_/g,' ');const b=E('button',{class:'w',type:'button'},clean);b.dataset.t=isT?1:0;b.onclick=()=>{if(chk.disabled)return;b.classList.toggle('pick')};t.append(b,' ')});
 const info=E('div',{class:'msg',hidden:''});
 const chk=E('button',{class:'btn gold',type:'button',onclick:()=>{
   const ws=[...t.querySelectorAll('.w')];let ok=0,no=0,miss=0;
   ws.forEach(b=>{const p=b.classList.contains('pick'),T=b.dataset.t==='1';b.classList.remove('pick');
     if(p&&T){b.classList.add('ok');ok++}else if(p){b.classList.add('no');no++}else if(T){b.classList.add('miss');miss++}});
   chk.disabled=true;info.hidden=false;info.className='msg '+(no||miss?'no':'ok');
   info.textContent=(no||miss)?`وجدتَ ${AR(ok)} من ${AR(ok+miss)}. الأخضر صحيح، والأحمر ليس مطلوبًا، والمتقطّع فاتك.`:`ممتاز! وجدتَ الجميع.`;
   for(let i=0;i<ok;i++)good(!no&&!miss);if(no||miss)bad(null);
   fin({score:Math.max(0,ok-no),max:ok+miss})}},'تحقّق');
 box.append(t,E('div',{class:'row'},chk),info);return box}
function actSort(cfg,fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},cfg.q));let left=cfg.items.length,right=0,first=0;
 const pool=E('div',{class:'chips'});const bins=E('div',{class:'bins'});let sel=null;
 const info=E('div',{class:'msg',hidden:''});
 const place=(chip,bi)=>{const it=chip._it;
   if(it[1]===bi){chip.classList.remove('sel','no');chip.classList.add('ok');chip.draggable=false;binEls[bi].querySelector('.chips').append(chip);const f=!chip._miss;if(f)first++;good(f);right++;sel=null;
     if(right===cfg.items.length){info.hidden=false;info.className='msg ok';info.textContent=`أتممتَ الفرز! أصبتَ من أول مرة في ${AR(first)} من ${AR(right)}.`;fin({score:first,max:right})}}
   else{chip.classList.add('no');setTimeout(()=>chip.classList.remove('no'),400);if(!chip._miss){chip._miss=1;bad('«'+it[0]+'»: إلى أي قسم ينتمي؟',cfg.bins,it[1])}info.hidden=false;info.className='msg no';info.textContent='جرّب خانة أخرى. راجع بطاقة القاعدة.'}};
 const binEls=cfg.bins.map((n,i)=>{const b=E('div',{class:'bin',role:'button',tabindex:'0'},E('h4',{},n),E('div',{class:'chips'}));
   b.onclick=()=>{if(sel)place(sel,i)};
   b.ondragover=e=>{e.preventDefault();b.classList.add('over')};b.ondragleave=()=>b.classList.remove('over');
   b.ondrop=e=>{e.preventDefault();b.classList.remove('over');if(window._drag)place(window._drag,i)};bins.append(b);return b});
 shuffle(cfg.items).forEach(it=>{const c=E('button',{class:'chip',type:'button',draggable:'true'},it[0]);c._it=it;
   c.onclick=()=>{if(c.classList.contains('ok'))return;pool.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');sel=c};
   c.ondragstart=()=>{window._drag=c};pool.append(c)});
 box.append(pool,bins,info);return box}
function actChoose(items,fin,title){
 const box=E('div',{class:'card'});if(title)box.append(E('div',{class:'q'},title));
 let i=0,first=0;const area=E('div'),info=E('div',{class:'msg',hidden:''});
 const show=()=>{area.innerHTML='';info.hidden=true;const [q,opts,ans,hint]=items[i];let tried=false;
   area.append(E('div',{class:'q'},E('b',{},AR(i+1)+'/'+AR(items.length)+' '),q));
   const g=E('div',{class:'opts'});opts.forEach((o,k)=>{const b=E('button',{class:'opt',type:'button',onclick:()=>{
     if(b.classList.contains('ok'))return;
     if(k===ans){b.classList.add('ok');good(!tried);if(!tried)first++;info.hidden=false;info.className='msg ok';info.textContent='صحيح!';g.querySelectorAll('button').forEach(x=>x.disabled=true);
       setTimeout(()=>{i++;if(i<items.length)show();else{area.innerHTML='';info.hidden=false;info.className='msg ok';info.textContent=`انتهى القسم: أصبتَ من أول مرة في ${AR(first)} من ${AR(items.length)}.`;fin({score:first,max:items.length})}},900)}
     else{b.classList.add('no');if(!tried){tried=true;bad(q,opts,ans)}info.hidden=false;info.className='msg no';info.textContent='تلميح بيان: '+(hint||'أعد التفكير.')}}},o);g.append(b)});area.append(g)};
 show();box.append(area,info);return box}
function actType(items,fin,title){
 const box=E('div',{class:'card'});if(title)box.append(E('div',{class:'q'},title));let first=0,done=0;
 items.forEach(([q,a,hint])=>{let tries=0;const inp=E('input',{class:'tin',type:'text',autocomplete:'off','aria-label':'الإجابة'});const m=E('span',{class:'msg',hidden:''});
  const b=E('button',{class:'btn',type:'button',onclick:()=>{if(inp.disabled)return;tries++;
   if(norm(inp.value)===norm(a)){inp.disabled=true;b.disabled=true;inp.style.borderColor='var(--ok)';m.hidden=false;m.className='msg ok';m.textContent='صحيح';good(tries===1);if(tries===1)first++;done++;if(done===items.length)fin({score:first,max:items.length})}
   else{m.hidden=false;m.className='msg no';if(tries===1){bad(null)}m.textContent=tries<2?'ليس بعد. تلميح: '+hint:'الإجابة: '+a;if(tries>=2){inp.value=a;inp.disabled=true;b.disabled=true;done++;if(done===items.length)fin({score:first,max:items.length})}}}},'تحقّق');
  box.append(E('div',{class:'row'},E('span',{class:'q'},q),inp,b,m))});return box}
function actOdd(items,fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},'ابحث عن الكلمة الدخيلة في كل مجموعة:'));let first=0,done=0;
 items.forEach(([w,ans,why],gi)=>{let tried=false,fin2=false;const g=E('div',{class:'chips'});const m=E('div',{class:'msg',hidden:''});const grp=E('div',{class:'oddgroup'},E('div',{class:'ogh'},'المجموعة '+AR(gi+1)));
  w.forEach((x,k)=>g.append(E('button',{class:'chip',type:'button',onclick:function(){if(fin2)return;
    if(k===ans){this.classList.add('ok');fin2=true;good(!tried);if(!tried)first++;m.hidden=false;m.className='msg ok';m.textContent=why;done++;if(done===items.length)fin({score:first,max:items.length})}
    else{this.classList.add('no');if(!tried){tried=true;bad(null)}m.hidden=false;m.className='msg no';m.textContent='ليست هذه. فكّر في القسم الذي تنتمي إليه كل كلمة.'}}},x)));
  grp.append(g,m);box.append(grp)});return box}
function actMatch(pairs,fin,q){
 const box=E('div',{class:'card'},E('div',{class:'q'},q||'صِل كل كلمة بما يناسبها: المس عنصرًا من اليمين ثم المس ما يناسبه.'));let selR=null,n=0,first=0,mist=new Set();
 const R=E('div'),Lc=E('div');const info=E('div',{class:'msg',hidden:''});
 pairs.forEach((p,i)=>{const r=E('button',{class:'chip',type:'button',style:'display:block;margin:0 0 8px;width:100%'},p[0]);r._i=i;r.onclick=()=>{if(r.classList.contains('ok'))return;R.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));r.classList.add('sel');selR=r};R.append(r)});
 shuffle(pairs.map((p,i)=>[p[1],i])).forEach(([t,i])=>{const l=E('button',{class:'chip',type:'button',style:'display:block;margin:0 0 8px;width:100%;font-size:1.1rem'},t);l.onclick=()=>{if(!selR||l.classList.contains('ok'))return;
   if(selR._i===i){selR.classList.remove('sel');selR.classList.add('ok');l.classList.add('ok');const f=!mist.has(i);good(f);if(f)first++;selR=null;n++;if(n===pairs.length){info.hidden=false;info.className='msg ok';info.textContent='أحسنت! وصلتَ كل الأزواج.';fin({score:first,max:n})}}
   else{l.classList.add('no');setTimeout(()=>l.classList.remove('no'),400);if(!mist.has(selR._i)){mist.add(selR._i);bad(null)}}};Lc.append(l)});
 box.append(E('div',{class:'match'},R,Lc),info);return box}
function actTF(items,fin){
 const box=E('div',{class:'card'});let i=0,score=0,timed=false,tm=null;
 const mode=E('div',{class:'row'},E('b',{},'الوضع: '),E('button',{class:'btn ghost',type:'button',onclick:function(){timed=!timed;this.textContent=timed?'⏱ بوقت (١٠ ثوانٍ)':'🎯 وضع الدقة (بلا وقت)';}},'🎯 وضع الدقة (بلا وقت)'));
 const area=E('div'),info=E('div',{class:'msg',hidden:''});
 const next=()=>{clearInterval(tm);area.innerHTML='';info.hidden=true;if(i>=items.length){area.append(E('div',{class:'msg ok'},`النتيجة: ${AR(score)} من ${AR(items.length)}.`));fin({score,max:items.length});return}
  const [s,v]=items[i];let answered=false;const bar=E('div',{class:'timer'},E('i'));const answer=(val)=>{if(answered)return;answered=true;clearInterval(tm);
   const ok=val===v;if(ok){score++;good(true)}else bad(s,['صح','خطأ'],v?0:1);info.hidden=false;info.className='msg '+(ok?'ok':'no');info.textContent=ok?'صحيح!':(val===null?'انتهى الوقت. الصواب: '+(v?'صح':'خطأ'):'خطأ. الصواب: '+(v?'صح':'خطأ'));setTimeout(()=>{i++;next()},1100)};
  area.append(E('div',{class:'q'},E('b',{},AR(i+1)+'/'+AR(items.length)+' '),s));if(timed)area.append(bar);
  area.append(E('div',{class:'big'},E('button',{class:'t',type:'button',onclick:()=>answer(true)},'✔ صح'),E('button',{class:'f',type:'button',onclick:()=>answer(false)},'✘ خطأ')));
  if(timed){let t=0;tm=setInterval(()=>{t+=100;bar.firstChild.style.width=(100-t/100)+'%';if(t>=10000)answer(null)},100)}};
 box.append(mode,E('div',{class:'row'},E('button',{class:'btn gold',type:'button',onclick:function(){this.parentNode.remove();mode.remove();next()}},'ابدأ التحدّي')),area,info);return box}


function actGap(cfg,fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},cfg.q));let sel=null,done=0,first=0;
 const bank=E('div',{class:'chips'});const info=E('div',{class:'msg',hidden:''});
 const fill=(blank,it)=>{if(!sel)return;const w=sel.textContent;
   if(norm(w)===norm(it[1])){blank.textContent=w;blank.classList.add('on');blank.disabled=true;good(!blank._m);if(!blank._m)first++;sel.classList.remove('sel');sel=null;done++;
     if(done===cfg.items.length){info.hidden=false;info.className='msg ok';info.textContent='أتممتَ الجمل!';fin({score:first,max:done})}}
   else{blank._m=1;bad(it[0],cfg.bank,cfg.bank.indexOf(it[1]));info.hidden=false;info.className='msg no';info.textContent='ليست هذه الإجابة. اقرأ ما بين القوسين مرة أخرى.'}};
 cfg.bank.forEach(w=>{const c=E('button',{class:'chip',type:'button'},w);c.onclick=()=>{bank.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');sel=c};bank.append(c)});
 box.append(bank);
 cfg.items.forEach(it=>{const parts=it[0].split('........');const b=E('button',{class:'blank',type:'button'},'؟؟؟');b.onclick=()=>fill(b,it);box.append(E('div',{class:'q ar'},parts[0],b,parts[1]||''))});
 box.append(info);return box}
function actOrder(cfg,fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},cfg.q));let k=0,first=0,done=0;
 cfg.items.forEach(words=>{let got=[],miss=false;const line=E('div',{class:'txt',style:'min-height:60px;margin:6px 0'});const pool=E('div',{class:'chips'});const m=E('div',{class:'msg',hidden:''});
  shuffle(words.map((w,i)=>[w,i])).forEach(([w,i])=>{const c=E('button',{class:'chip',type:'button'},w);c.onclick=()=>{if(c.disabled)return;
    if(i===got.length){c.disabled=true;c.classList.add('ok');got.push(w);line.append(w+' ');if(got.length===words.length){good(!miss);if(!miss)first++;m.hidden=false;m.className='msg ok';m.textContent='جملة صحيحة!';done++;if(done===cfg.items.length)fin({score:first,max:done})}}
    else{c.classList.add('no');setTimeout(()=>c.classList.remove('no'),400);if(!miss){miss=true;bad(null)}m.hidden=false;m.className='msg no';m.textContent='ليست هذه الكلمة التالية. فكّر كيف تبدأ الجملة.'}};pool.append(c)});
  box.append(line,pool,m)});return box}
function actFlip(cards){
 const g=E('div',{class:'mapgrid'});cards.forEach(([f,b])=>{const c=E('button',{class:'mapbox',type:'button',style:'text-align:center;min-height:80px'},E('div',{class:'ar'},f));let on=false;c.onclick=()=>{on=!on;c.firstChild.textContent=on?b:f;c.style.background=on?'var(--sun)':''};g.append(c)});return g}


/* ---- ألعاب إضافية ---- */
function askQ(it,cb,retry){const [q,opts,ans,hint]=it;let tried=false;const box=E('div');const info=E('div',{class:'msg',hidden:''});
 box.append(E('div',{class:'q'},q));const g=E('div',{class:'opts'});
 opts.forEach((o,k)=>{const b=E('button',{class:'opt',type:'button',onclick:()=>{
  if(k===ans){b.classList.add('ok');g.querySelectorAll('button').forEach(x=>x.disabled=true);good(!tried);setTimeout(()=>cb(true,!tried),600)}
  else{b.classList.add('no');if(!tried){tried=true;bad(q,opts,ans)}info.hidden=false;info.className='msg no';info.textContent='تلميح بيان: '+(hint||'أعد التفكير.');
   if(!retry){g.querySelectorAll('button').forEach(x=>x.disabled=true);setTimeout(()=>cb(false,false),900)}}}},o);g.append(b)});
 box.append(g,info);return box}
function actRace(fin){
 const N=8,Q=shuffle(pool()).slice(0,N);let me=0,bot=0,i=0,over=false;
 const box=E('div',{class:'card'},E('div',{class:'q'},'سباق: أجب إجابات صحيحة لتتقدّم 🦉 قبل أن تصل السلحفاة 🐢 إلى خط النهاية (٨ أسئلة).'));
 const l1=E('div',{class:'lane'},E('i',{},'🦉')),l2=E('div',{class:'lane'},E('i',{},'🐢'));const area=E('div'),info=E('div',{class:'msg',hidden:''});
 const mv=()=>{const W=l1.clientWidth||300;l1.firstChild.style.right=Math.min(me/N,1)*(W-50)+'px';l2.firstChild.style.right=Math.min(bot/N,1)*(W-50)+'px'};
 const end=win=>{if(over)return;over=true;clearInterval(window._tm);area.innerHTML='';info.hidden=false;info.className='msg '+(win?'ok':'no');info.textContent=win?'🏆 فزتَ بالسباق!':'وصلت السلحفاة أولًا. أعد المحاولة بالضغط على «ابدأ من جديد».';fin({score:me,max:N})};
 const next=()=>{area.innerHTML='';if(i>=N){end(me>=bot);return}area.append(askQ(Q[i],(ok)=>{if(over)return;me++;i++;mv();if(me>=N)end(true);else next()},true))};
 const start=E('button',{class:'btn gold',type:'button',onclick:()=>{start.remove();next();window._tm=setInterval(()=>{bot++;mv();if(bot>=N&&!over)end(false)},9000)}},'ابدأ السباق');
 box.append(l1,l2,E('div',{class:'row'},start),area,info);return box}
function actBox(fin){
 const Q=shuffle(pool()).slice(0,6);const bonus=new Set(shuffle([0,1,2,3,4,5]).slice(0,2));let opened=0,first=0;
 const box=E('div',{class:'card'},E('div',{class:'q'},'اختر صندوقًا. بعض الصناديق ⭐ تعطي نقاطًا مضاعفة!'));const g=E('div',{class:'boxes'});const area=E('div');
 Q.forEach((it,k)=>{const b=E('button',{class:'bx',type:'button',onclick:()=>{if(b.classList.contains('open')||area.firstChild)return;
   area.append(E('div',{class:'idea'},E('b',{},bonus.has(k)?'⭐ صندوق مضاعف! ':'📦 '),askQ(it,(ok,f)=>{area.innerHTML='';b.classList.add('open');b.textContent=ok?(bonus.has(k)?'⭐':'✅'):'❌';if(ok&&bonus.has(k))good(true);if(f)first++;opened++;if(opened===Q.length)fin({score:first,max:Q.length})},false)))}},'🎁');g.append(b)});
 box.append(g,area);return box}
function actDuel(fin){
 const box=E('div',{class:'card'},E('div',{class:'q'},'لاعبان أو فريقان على الشاشة نفسها: يتناوبان على الأسئلة، ولكل إجابة صحيحة نقطة.'));
 const n1=E('input',{class:'tin',value:'فريق ١'}),n2=E('input',{class:'tin',value:'فريق ٢'});const area=E('div'),score=E('div',{class:'row'});let sc=[0,0],r=0,Q=[],names=[];
 const draw=()=>{score.innerHTML='';names.forEach((n,k)=>score.append(E('span',{class:'team'+(k===r%2?' turn':'')},n+': '+AR(sc[k]))))};
 const next=()=>{area.innerHTML='';if(r>=Q.length){const w=sc[0]===sc[1]?'تعادل! 🤝':'الفائز: '+(sc[0]>sc[1]?names[0]:names[1])+' 🏆';area.append(E('div',{class:'msg ok'},w));fin({score:1,max:1});return}
  draw();area.append(E('div',{class:'msg ok'},'الدور على: '+names[r%2]),askQ(Q[r],(ok)=>{if(ok)sc[r%2]++;r++;next()},false))};
 const st=E('button',{class:'btn gold',type:'button',onclick:()=>{names=[n1.value||'فريق ١',n2.value||'فريق ٢'];Q=shuffle(pool()).slice(0,8);st.parentNode.remove();next()}},'ابدأ');
 box.append(E('div',{class:'row'},n1,n2,st),score,area);return box}

/* ---- أنشطة إضافية ---- */
// كتابة ذاتية التصحيح: يكتب الطالب، ثم يقارن بالنموذج ويقرّر
function actSelf(cfg,fin){
 const box=E('div',{class:'card'});if(cfg.title)box.append(E('div',{class:'q'},cfg.title));
 let done=0,okc=0;const N=cfg.items.length;
 cfg.items.forEach(([p,model],i)=>{
  const row=E('div',{class:'selfq'});const inp=cfg.write?E('textarea',{class:'tin wide',rows:'3','aria-label':'إجابتك'}):E('input',{class:'tin wide',type:'text',autocomplete:'off','aria-label':'إجابتك'});
  const mod=E('div',{class:'msg',hidden:''});const act=E('div',{class:'row'});
  const fin1=ok=>{act.remove();inp.disabled=true;done++;if(ok){okc++;good(true)}else bad(null);if(done===N){fin({score:okc,max:N})}};
  const show=E('button',{class:'btn gold',type:'button',onclick:()=>{mod.hidden=false;mod.className='msg ok';mod.innerHTML='';mod.append(E('b',{},'الإجابة النموذجية: '),model);show.remove();
   act.append(E('button',{class:'btn',type:'button',onclick:()=>fin1(true)},'✔ إجابتي صحيحة'),E('button',{class:'btn ghost',type:'button',onclick:()=>fin1(false)},'✘ سأراجعها'))}},'اعرض الإجابة النموذجية');
  act.append(show);
  row.append(E('div',{class:'q ar'},E('b',{},(N>1?AR(i+1)+') ':'')),p),inp,act,mod);box.append(row)});
 return box}
// لعبة الذاكرة: اقلب بطاقتين متطابقتين
function actMemory(pairs,fin,q){
 const cards=shuffle(pairs.flatMap((p,i)=>[[p[0],i],[p[1],i]]));let open=[],found=0,tries=0,lock=false;
 const box=E('div',{class:'card'},E('div',{class:'q'},q||'لعبة الذاكرة: اقلب بطاقتين، فإن تطابقتا بقيتا مفتوحتين.'));
 const info=E('div',{class:'msg',hidden:''});const g=E('div',{class:'memgrid'});
 cards.forEach(([t,id])=>{const c=E('button',{class:'mem',type:'button'},E('span',{class:'f'},'؟'),E('span',{class:'b ar'},t));c._id=id;
  c.onclick=()=>{if(lock||c.classList.contains('on')||c.classList.contains('ok'))return;c.classList.add('on');open.push(c);
   if(open.length===2){tries++;const [a,b]=open;open=[];
    if(a._id===b._id){a.classList.replace('on','ok');b.classList.replace('on','ok');found++;good(true);
     if(found===pairs.length){info.hidden=false;info.className='msg ok';info.textContent=`أحسنت! أنهيتَ اللعبة في ${AR(tries)} محاولة.`;fin({score:Math.max(1,pairs.length*2-tries+pairs.length),max:pairs.length*2})}}
    else{lock=true;setTimeout(()=>{a.classList.remove('on');b.classList.remove('on');lock=false},900)}}};g.append(c)});
 box.append(g,info);return box}
// البحث عن الكلمات: سحب بالإصبع (أو الفأرة) على الحروف بخط مستقيم أفقيًّا أو رأسيًّا
function actWords(cfg,fin){
 const W0=cfg.words.map(w=>[...w.replace(/[\u064B-\u0652\s]/g,'')]);const R=cfg.size||7,C=cfg.size||7;
 let G,W;
 for(let tr=0;tr<300;tr++){G=Array.from({length:R},()=>Array(C).fill(''));W=[];let ok=true;
  for(const ch of shuffle(W0)){let placed=false;for(let t=0;t<80&&!placed;t++){const v=Math.random()<.5;const r=Math.random()*(v?R-ch.length+1:R)|0,c=Math.random()*(v?C:C-ch.length+1)|0;
    let fit=true;for(let k=0;k<ch.length;k++){const x=G[r+(v?k:0)][c+(v?0:k)];if(x&&x!==ch[k]){fit=false;break}}
    if(fit){for(let k=0;k<ch.length;k++)G[r+(v?k:0)][c+(v?0:k)]=ch[k];W.push([ch.join(''),r,c,v?1:0,v?0:1]);placed=true}}
   if(!placed){ok=false;break}}
  if(ok)break}
 const pr='بتثجخدذرزسشصضطظعغفقكلمنوي';let h=0;for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(!G[r][c]){h=(h*7+r*3+c*5+1)%pr.length;G[r][c]=pr[h]}
 const box=E('div',{class:'card'},E('div',{class:'q'},`ابحث عن ${AR(W.length)} كلمات مخبّأة: اسحب بإصبعك على حروف الكلمة (أفقيًّا أو رأسيًّا).${cfg.hint?' '+cfg.hint:''}`));
 const found=new Set();const list=E('div',{class:'ex ar wlist'},W.map(x=>E('span',{id:'w_'+x[0]},cfg.show===false?'؟؟؟':x[0])));
 const zone=E('div',{class:'popzone','aria-live':'polite'});const info=E('div',{class:'msg',hidden:''});
 const g=E('div',{class:'wsgrid',style:`grid-template-columns:repeat(${C},1fr)`});const cells={};
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const b=E('div',{class:'cell'},G[r][c]);b._r=r;b._c=c;cells[r+','+c]=b;g.append(b)}
 let a=null,cur=[];
 const clear=()=>g.querySelectorAll('.cell.s').forEach(x=>x.classList.remove('s'));
 const cellAt=e=>{const t=(document.elementFromPoint&&document.elementFromPoint(e.clientX,e.clientY))||e.target;return t&&t.closest?t.closest('.cell'):null};
 const line=(b)=>{ // خط مستقيم من نقطة البداية إلى أقرب اتجاه أفقي أو رأسي
  const dr=b._r-a._r,dc=b._c-a._c;const horiz=Math.abs(dc)>=Math.abs(dr);const len=horiz?Math.abs(dc):Math.abs(dr);const sr=horiz?0:Math.sign(dr),sc=horiz?Math.sign(dc):0;
  const out=[];for(let k=0;k<=len;k++)out.push([a._r+sr*k,a._c+sc*k]);return out};
 const paint=()=>{clear();cur.forEach(([r,c])=>cells[r+','+c].classList.add('s'))};
 const burst=(word)=>{zone.innerHTML='';const p=E('div',{class:'pop'},E('b',{},word));for(let k=0;k<10;k++){const s=E('i',{class:'sp'},['✦','★','✨'][k%3]);s.style.setProperty('--x',(Math.cos(k/10*6.283)*90|0)+'px');s.style.setProperty('--y',(Math.sin(k/10*6.283)*50|0)+'px');s.style.animationDelay=(k*30)+'ms';p.append(s)}zone.append(p);setTimeout(()=>{if(p.parentNode===zone)p.classList.add('out')},1500);setTimeout(()=>{if(p.parentNode===zone)p.remove()},2100);try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}};
 const finish=()=>{if(!a)return;const t=cur.map(([r,c])=>G[r][c]).join('');a=null;
  const hit=W.find(x=>(x[0]===t||[...x[0]].reverse().join('')===t)&&!found.has(x[0]));
  if(hit&&cur.length>1){found.add(hit[0]);cur.forEach(([y,x])=>{const e=cells[y+','+x];e.classList.remove('s');e.classList.add('f')});const sp=document.getElementById('w_'+hit[0]);sp.classList.add('got');sp.textContent=hit[0];good(true);burst(hit[0]);info.hidden=true;
   if(found.size===W.length){info.hidden=false;info.className='msg ok';info.textContent='وجدتَ كل الكلمات!';fin({score:W.length,max:W.length})}}
  else{if(cur.length>1){g.classList.add('shake');setTimeout(()=>g.classList.remove('shake'),350);bad(null)}clear()}
  cur=[]};
 g.addEventListener('pointerdown',e=>{const b=cellAt(e);if(!b)return;e.preventDefault();a=b;cur=[[b._r,b._c]];paint()});
 const move=e=>{if(!a)return;const b=cellAt(e);if(!b)return;e.preventDefault();cur=line(b);paint()};
 g.addEventListener('pointermove',move);
 g.addEventListener('pointerup',finish);g.addEventListener('pointercancel',()=>{a=null;cur=[];clear()});
 g.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')finish()});
 box.append(list,zone,g,info);return box}

/* ---- تحويل بيانات التمارين إلى أنشطة ---- */
const clean=t=>(t||'').replace(/^[^:]*:\s*/,'');
const GEN_HINT='راجع بطاقة القاعدة ثم حاول مرة أخرى.';
function renderX(x,fin,nt){const T=t=>nt?'':t;
 if(x.type==='cl')return actSort({q:clean(x.title)||x.title,bins:x.cols,items:x.rows.map(r=>[r[0],r[1]])},fin);
 if(x.type==='ch')return actChoose(x.items.map(it=>[it[0],it[1],it[2],it[3]||GEN_HINT]),fin,T(clean(x.title)));
 if(x.type==='tf')return actTF(x.items,fin);
 if(x.type==='fx')return actSelf({title:T(clean(x.title)),items:x.items.map(it=>[it[0],it[1]])},fin);
 if(x.type==='gr'){const keys=(x.key||'').split(' • ');const ok=keys.length===x.rows.length&&keys.every(k=>/^\S+\)/.test(k));const ttl=T(clean(x.title));
  if(ok)return actSelf({title:(ttl?ttl+' ':'')+'(اكتب: '+x.heads.slice(1).join(' / ')+')',items:x.rows.map((r,i)=>[r[0],keys[i].replace(/^[^)]*\)\s*/,'')])},fin);
  return actSelf({title:ttl,write:true,items:[[x.rows.map(r=>r[0]).filter(Boolean).join(' • '),(x.key||'').replace(/^أمثلة:\s*/,'')]]},fin)}
 if(x.type==='wr')return actSelf({title:T(clean(x.title)),write:true,items:[['',x.key||'إجابة مفتوحة: قارنها بما تعلّمتَه في القاعدة.']]},fin);
 if(x.type==='extract')return actSelf({title:x.ask,write:true,items:[[x.text.join(' '),x.key||'']]},fin);
 return E('div',{class:'msg'},'—')}
const plain=r=>typeof r==='string'?r:(Array.isArray(r)?r.map(plain).join(''):(r&&r.t)||'');
const poolFrom=()=>{const out=[];const all=[...(L.compare||[]),...(L.acts||[]),...((L.final&&L.final.acts)||[]),...((L.test||[]))];
 all.forEach(x=>{if(x.type==='cl')x.rows.forEach(r=>out.push(['«'+r[0]+'»: '+clean(x.title),x.cols,r[1],GEN_HINT]));
  else if(x.type==='ch')x.items.forEach(it=>out.push([it[0],it[1],it[2],GEN_HINT]));
  else if(x.type==='tf')x.items.forEach(it=>out.push([it[0],['صح','خطأ'],it[1]?0:1,GEN_HINT]))});
 (L.extras||[]).forEach(e=>{if(e.t==='choose')e.cfg.items.forEach(it=>out.push([it[0],it[1],it[2],it[3]||GEN_HINT]));if(e.t==='sort')e.cfg.items.forEach(it=>out.push(['«'+it[0]+'»: '+e.cfg.q,e.cfg.bins,it[1],GEN_HINT]))});
 return out};
const pool=()=>poolFrom();
const tfAll=()=>{const o=[];[...(L.compare||[]),...(L.acts||[]),...(L.test||[])].forEach(x=>{if(x.type==='tf')x.items.forEach(i=>o.push(i))});return (L.tfExtra||[]).concat(o)};
function askQ(it,cb,retry){const [q,opts,ans,hint]=it;let tried=false;const box=E('div');const info=E('div',{class:'msg',hidden:''});
 box.append(E('div',{class:'q'},q));const g=E('div',{class:'opts'});
 opts.forEach((o,k)=>{const b=E('button',{class:'opt',type:'button',onclick:()=>{
  if(k===ans){b.classList.add('ok');g.querySelectorAll('button').forEach(x=>x.disabled=true);good(!tried);setTimeout(()=>cb(true,!tried),600)}
  else{b.classList.add('no');if(!tried){tried=true;bad(q,opts,ans)}info.hidden=false;info.className='msg no';info.textContent='تلميح بيان: '+(hint||'أعد التفكير.');
   if(!retry){g.querySelectorAll('button').forEach(x=>x.disabled=true);setTimeout(()=>cb(false,false),900)}}}},o);g.append(b)});
 box.append(g,info);return box}

/* ---- ألعاب ---- */
function actRace(fin){
 const N=8,Q=shuffle(pool()).slice(0,N);let me=0,bot=0,i=0,over=false;
 const box=E('div',{class:'card'},E('div',{class:'q'},'سباق: أجب إجابات صحيحة ليتقدّم بيان قبل أن تصل السلحفاة إلى خط النهاية (٨ أسئلة).'));
 const mk=(art,cls)=>{const l=E('div',{class:'lane '+cls},E('span',{class:'flag'},'🏁'));const r=E('i',{class:'runner'});r.append(svgEl(art));l.append(r);return l};
 const l1=mk('<div class="bigemoji">🏃</div>','me'),l2=mk(TURTLE_SVG(),'bot');const area=E('div'),info=E('div',{class:'msg',hidden:''});
 const mv=()=>{const W=l1.clientWidth||300,rw=64;l1.querySelector('.runner').style.right=Math.min(me/N,1)*(W-rw-34)+'px';l2.querySelector('.runner').style.right=Math.min(bot/N,1)*(W-rw-34)+'px'};
 const restart=()=>{over=true;clearInterval(window._tm);const nb=actRace(fin);box.replaceWith(nb)};
 const again=E('button',{class:'btn ghost',type:'button',onclick:restart},'ابدأ من جديد');
 const end=win=>{if(over)return;over=true;clearInterval(window._tm);area.innerHTML='';info.hidden=false;info.className='msg '+(win?'ok':'no');info.textContent=win?'🏆 فزتَ بالسباق!':'وصلت السلحفاة أولًا. لا بأس، جرّب مرة أخرى.';again.classList.remove('ghost');again.classList.add('gold');fin({score:me,max:N})};
 const next=()=>{area.innerHTML='';if(i>=N){end(me>=bot);return}area.append(askQ(Q[i],(ok)=>{if(over)return;me++;i++;mv();if(me>=N)end(true);else next()},true))};
 const start=E('button',{class:'btn gold',type:'button',onclick:()=>{start.remove();next();window._tm=setInterval(()=>{bot++;mv();if(bot>=N&&!over)end(false)},9000)}},'ابدأ السباق');
 box.append(l1,l2,E('div',{class:'row'},start,again),area,info);setTimeout(mv,0);return box}
function actBox(fin){
 const Q=shuffle(pool()).slice(0,6);const bonus=new Set(shuffle([0,1,2,3,4,5]).slice(0,2));let opened=0,first=0;
 const box=E('div',{class:'card'},E('div',{class:'q'},'اختر صندوقًا. بعض الصناديق ⭐ تعطي نقاطًا مضاعفة!'));const g=E('div',{class:'boxes'});const area=E('div');
 Q.forEach((it,k)=>{const b=E('button',{class:'bx',type:'button',onclick:()=>{if(b.classList.contains('open')||area.firstChild)return;
   area.append(E('div',{class:'idea'},E('b',{},bonus.has(k)?'⭐ صندوق مضاعف! ':'📦 '),askQ(it,(ok,f)=>{area.innerHTML='';b.classList.add('open');b.textContent=ok?(bonus.has(k)?'⭐':'✅'):'❌';if(ok&&bonus.has(k))good(true);if(f)first++;opened++;if(opened===Q.length)fin({score:first,max:Q.length})},false)))}},'🎁');g.append(b)});
 box.append(g,area);return box}
function actDuel(fin){
 const SEC=15;
 const box=E('div',{class:'card'},E('div',{class:'q'},'لاعبان أو فريقان على الشاشة نفسها: يتناوبان على الأسئلة، ولكل إجابة صحيحة نقطة.'));
 const n1=E('input',{class:'tin',value:'فريق ١','aria-label':'اسم الفريق الأول'}),n2=E('input',{class:'tin',value:'فريق ٢','aria-label':'اسم الفريق الثاني'});
 const timed=E('input',{type:'checkbox',id:'duel_t'});const tl=E('label',{class:'chk','for':'duel_t'},timed,' بوقت (١٥ ثانية لكل سؤال، وهو اختياري)');
 const area=E('div'),score=E('div',{class:'row'});let sc=[0,0],r=0,Q=[],names=[],useT=false,tm=0;
 const draw=()=>{score.innerHTML='';names.forEach((n,k)=>score.append(E('span',{class:'team'+(k===r%2?' turn':'')},n+': '+AR(sc[k]))))};
 const next=()=>{clearInterval(tm);area.innerHTML='';if(r>=Q.length){const w=sc[0]===sc[1]?'تعادل! 🤝':'الفائز: '+(sc[0]>sc[1]?names[0]:names[1])+' 🏆';area.append(E('div',{class:'msg ok'},w));fin({score:1,max:1});return}
  draw();let done=false;const q=Q[r];
  const bar=E('div',{class:'tbar'},E('i',{}));const lab=E('span',{class:'tlab'},'');
  area.append(E('div',{class:'msg ok'},'الدور على: '+names[r%2]),useT?E('div',{class:'row'},bar,lab):'',askQ(q,(ok)=>{if(done)return;done=true;clearInterval(tm);if(ok)sc[r%2]++;r++;next()},false));
  if(useT){let left=SEC;lab.textContent=AR(left);bar.firstChild.style.width='100%';window._tm=tm=setInterval(()=>{left--;lab.textContent=AR(Math.max(left,0));bar.firstChild.style.width=(left/SEC*100)+'%';
    if(left<=0&&!done){done=true;clearInterval(tm);area.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===q[2])b.classList.add('ok')});area.append(E('div',{class:'msg no'},'انتهى الوقت! الإجابة الصحيحة ظاهرة أمامك.'));r++;setTimeout(next,1600)}},1000)}};
 const st=E('button',{class:'btn gold',type:'button',onclick:()=>{names=[n1.value||'فريق ١',n2.value||'فريق ٢'];useT=timed.checked;Q=shuffle(pool()).slice(0,8);setup.remove();next()}},'ابدأ');
 const setup=E('div',{},E('div',{class:'row'},n1,n2),tl,E('div',{class:'row'},st));
 box.append(setup,score,area);return box}

/* ---- تشجير الدرس (كما في الكتاب) ---- */
const BC=['#0B5563','#C9A227','#2f98a3','#b5543a','#6b5aa8','#3f8f5a'];
function treeEl(spec,o={}){
 const T=E('div',{class:'tr2'},E('div',{class:'trroot'},spec.root));
 const trunk=E('div',{class:'trunk'});
 spec.branches.forEach((b,i)=>{const c=BC[i%BC.length];const lit=o.lit?o.lit(i):'';
  const nd=E(o.pick?'button':'div',Object.assign({class:'tnode'+(lit?' lit':'')+(o.pick?' pk':''),style:'--bc:'+c},o.pick?{type:'button'}:{}),(lit?'✓ ':'')+b.title);
  const lv=E('div',{class:'tleaves',style:'--bc:'+c},b.leaves.map(l=>E('span',{class:'leaf'+(l.gold?' gold':'')},l.t)));
  const tb=E('div',{class:'tb',style:'--bc:'+c},nd,lv);
  if(o.pick){const pn=E('div',{class:'tpanel',hidden:''});const c2=o.pick(i);if(c2){pn.append(c2);nd.onclick=()=>{const was=pn.hidden;trunk.querySelectorAll('.tpanel').forEach(x=>x.hidden=true);trunk.querySelectorAll('.tnode.open').forEach(x=>x.classList.remove('open'));pn.hidden=!was;nd.classList.toggle('open',was)};tb.append(pn)}}
  trunk.append(tb)});
 T.append(trunk);return T}
/* ---- صندوق القاعدة متنوّع الشكل ---- */
const ICO=['🔑','🎯','🧩','🔎','⭐','💎'],MOT=['ركّز!','اكتشف!','انتبه!','تذكّر!','لاحظ!','أبدع!'];
function ruleBox(p,idx){
 const rows=p.uses||[];const v=rows.length<2?0:((L.no||0)+idx)%4;
 const warn=p.warn?E('div',{class:'warn'},E('b',{},'حذارِ:'),E('span',{},p.warn)):'';
 if(v===1)return E('div',{},E('div',{class:'tiles'},rows.map((u,i)=>E('div',{class:'tile',style:'--bc:'+BC[i%BC.length]},E('div',{class:'tico'},ICO[i%ICO.length]),E('b',{},u[0].replace(/[:\s]+$/,'')),E('span',{class:'ar'},u[1])))),warn?E('div',{class:'rulecard'},warn):'');
 if(v===2){const pn=E('div',{class:'bpanel'});const show=i=>{bs.forEach((b,k)=>b.classList.toggle('on',k===i));pn.innerHTML='';pn.style.setProperty('--bc',BC[i%BC.length]);pn.append(E('b',{},rows[i][0].replace(/[:\s]+$/,'')),E('p',{class:'ar'},rows[i][1]))};
  const bs=rows.map((u,i)=>E('button',{class:'bub',type:'button',style:'--bc:'+BC[i%BC.length],onclick:()=>show(i)},E('span',{},ICO[i%ICO.length]),E('small',{},u[0].replace(/[:\s]+$/,''))));show(0);
  return E('div',{},E('p',{class:'small'},'المس كل دائرة لترى شرحها:'),E('div',{class:'bubs'},bs),pn,warn?E('div',{class:'rulecard'},warn):'')}
 if(v===3)return E('div',{},E('p',{class:'small'},'المس البطاقة لتقلبها وتقرأ القاعدة:'),E('div',{class:'flips'},rows.map((u,i)=>{const f=E('button',{class:'fl',type:'button',style:'--bc:'+BC[i%BC.length]},E('div',{class:'fr'},E('div',{class:'tico'},ICO[(i+2)%ICO.length]),E('b',{},MOT[(i+idx)%MOT.length]),E('small',{},u[0].replace(/[:\s]+$/,''))),E('div',{class:'bk',hidden:''},E('b',{},u[0].replace(/[:\s]+$/,'')),E('span',{class:'ar'},u[1])));f.onclick=()=>{f.classList.toggle('on');f.firstChild.hidden=!f.firstChild.hidden;f.lastChild.hidden=!f.lastChild.hidden};return f})),warn?E('div',{class:'rulecard'},warn):'');
 return E('div',{class:'rulecard'},rows.map(u=>E('div',{},E('b',{},u[0].replace(/[:\s]+$/,'')+':'),E('span',{class:'ar'},u[1]))),warn)}

/* ---- الخطوات ---- */
const steps=[];
const stepResult=(id)=>(r)=>{const p=r.max?r.score/r.max:1;const st=p>=.9?3:p>=.6?2:1;if(!(S.stars[id]>=st))S.stars[id]=st;S.done[id]=1;S.mast=mastery();save();unlock();drawDots()};
const starsRow=(id)=>E('div',{class:'stars',id:'stars-'+id},'☆☆☆');
function showStars(id){const e=$('#stars-'+id);if(!e)return;const n=S.stars[id]||0;e.textContent='★'.repeat(n)+'☆'.repeat(3-n)}
const isKid=w=>w!=='بيان';
function blanks(txt){const f=E('div',{class:'q'});txt.split(/(\{[^}]+\})/).forEach(p=>{const m=p.match(/^\{(.+)\}$/);if(m){const b=E('button',{class:'blank',type:'button',onclick:()=>{b.textContent=m[1];b.classList.add('on')}},'؟؟؟');f.append(b)}else f.append(p)});return f}
const simple=(id,title,build)=>steps.push({id,title,render(m){const f=stepResult(id);m.append(E('h2',{},title));build(m,r=>{f(r);showStars(id)});m.append(starsRow(id));showStars(id)}});
const multi=(id,title,n,build)=>steps.push({id,title,render(m){const f=stepResult(id);let k=0,tot={score:0,max:0};const part=r=>{tot.score+=r.score;tot.max+=r.max;if(++k===n){f(tot);showStars(id)}};m.append(E('h2',{},title));build(m,part);m.append(starsRow(id));showStars(id)}});

steps.push({id:'intro',title:'البداية',render(m,fin){
 m.append(E('div',{class:'crumb'},L.unit+' · الدرس '+AR(L.no)),E('h2',{},L.title));
 m.append(E('div',{class:'card'},E('b',{},'أهدافك في هذا الدرس:'),E('ul',{},L.goals.map(g=>E('li',{},g)))));
 L.intro.forEach(d=>d.dlg.forEach(([w,t])=>m.append(owl(w,t,isKid(w)))));
 if(L.introBox)m.append(E('div',{class:'idea'},E('h3',{},L.introBox.title),E('div',{class:'rulecard'},L.introBox.rows.map(r=>E('div',{},E('b',{},r[0]+':'),E('span',{},r[1]))))));
 m.append(E('div',{class:'idea'},E('h3',{},'خريطة الدرس'),E('p',{},L.parts.length?L.parts.map(p=>p.title).join(' ← ')+' ← ثم نلعب ونختبر أنفسنا.':(L.introNote||'')),L.badge?E('p',{class:'lvlnote'},'ℹ️ '+L.badge):null));fin({score:1,max:1})}});
L.parts.forEach((p,i)=>{const id='p'+(i+1);steps.push({id,title:p.title,render(m){
 m.append(E('h2',{},p.title));
 const iv=((L.no||0)+i)%3;m.append(E('div',{class:'idea v'+iv},E('h3',{},['💡 الفكرة في دقيقة','⏱️ الفكرة في دقيقة','✨ الفكرة في دقيقة'][iv]),E('p',{},p.idea),VIDEO[id]?E('div',{class:'video'},E('iframe',{class:(VIDEO[id].v?'short':''),src:(VIDEO[id].src||VIDEO[id]),allow:'accelerometer; encrypted-media; picture-in-picture',allowfullscreen:'',title:'الفكرة في دقيقة'})):E('div',{class:'video'},'🎬 هنا يُوضع فيديو قصير للفكرة (يُضاف لاحقًا)')));
 (p.dlg||[]).forEach(([w,t])=>m.append(owl(w,t,isKid(w))));
 m.append(E('div',{class:'card'},E('b',{},'١) اكتشف:'),E('div',{class:'ex ar'},p.ex.map(x=>E('span',{},x))),E('div',{class:'q'},p.ask),blanks(p.concl)));
 m.append(E('div',{class:'card'},E('b',{},'٢) القاعدة:'),ruleBox(p,i)));
 const tot={score:0,max:0};let n=0;const want=(p.pre?1:0)+1;
 const f=r=>{tot.score+=r.score;tot.max+=r.max;if(++n===want){stepResult(id)(tot);showStars(id)}};
 if(p.pre){const q=p.pre;m.append(E('div',{class:'q'},E('b',{},'٣) جرّب بنفسك (النشاط الأول):')));
  m.append(q.t==='gap'?actGap(q,f):q.t==='order'?actOrder(q,f):q.t==='type'?actType(q.items,f,q.q):q.t==='sort'?actSort(q,f):actChoose(q.items,f,q.q));
  m.append(E('div',{class:'q'},E('b',{},'النشاط الثاني:')))}
 else m.append(E('div',{class:'q'},E('b',{},'٣) جرّب بنفسك:')));
 m.append(p.tap?actTap(p.tap.q,p.tap.text,p.tap.min,f):actChoose(p.choose.items,f,p.choose.q));
 if(p.star&&isDeep())m.append(E('div',{class:'idea star'},E('span',{class:'badge'},'★ للمتقدمين'),E('p',{},p.star)));
 m.append(starsRow(id));showStars(id)}})});
if(L.parts.length&&L.tree)steps.push({id:'map',title:'شجرة الدرس',render(m,fin){
 m.append(E('h2',{},'شجرة الدرس: '+L.tree.title),E('p',{},'هذه شجرة ما تعلّمتَه. المس أي غصن لترى قاعدته.'));
 const ids=L.treeIds||[];
 m.append(treeEl(L.tree.spec,{pick:i=>{const pi=ids[i]?+String(ids[i]).slice(1)-1:-1;const p=L.parts[pi];if(!p||!p.card)return null;return E('div',{class:'rulecard'},p.card.map(r=>E('div',{},E('b',{},r[0].replace(/[:\s]+$/,'')+':'),E('span',{class:'ar'},plain(r[1])))))}}));
 if(L.star&&isDeep())m.append(E('div',{class:'idea star'},E('span',{class:'badge'},'★ للمتقدمين'),E('p',{},L.star)));
 fin({score:1,max:1})}});
(L.compare||[]).forEach((x,i)=>simple('c'+(i+1),x.title,(m,f)=>{m.append(renderX(x,f,1))}));
(L.extras||[]).forEach((e,i)=>simple('x'+(i+1),e.title,(m,f)=>{
 m.append(e.t==='sort'?actSort(e.cfg,f):e.t==='odd'?actOdd(e.cfg,f):e.t==='match'?actMatch(e.cfg,f,e.q):e.t==='gap'?actGap(e.cfg,f):e.t==='order'?actOrder(e.cfg,f):e.t==='type'?actType(e.cfg,f,e.q):actChoose(e.cfg.items,f,e.cfg.q))}));
(L.acts||[]).forEach((x,i)=>simple('a'+(i+1),x.title,(m,f)=>{m.append(renderX(x,f,1))}));
simple('speed','التحدّي السريع: صح أم خطأ؟',(m,f)=>{m.append(owl('بيان','اختر «وضع الدقة» لتفكّر بهدوء، أو «بوقت» لتجرّب سرعتك.'),actTF(tfAll(),f))});
simple('race','لعبة السباق',(m,f)=>{m.append(actRace(f))});
simple('box','الصندوق المفاجئ',(m,f)=>{m.append(actBox(f))});
simple('duel','تحدّي فريقين',(m,f)=>{m.append(actDuel(f))});
if(L.words)simple('wsearch','البحث عن الكلمات',(m,f)=>{m.append(actWords(L.words,f))});
if(L.memory||L.pairs)simple('mem','لعبة الذاكرة',(m,f)=>{m.append(actMemory(L.memory||L.pairs,f,L.memoryQ))});
if(L.final)steps.push({id:'final',title:'النص الختامي',render(m){
 const F=L.final;const f=stepResult('final');const hand=[];if(F.tap)hand.push('tap');if(F.mcq)hand.push('mcq');const accs=(F.acts||[]);let n=0,tot={score:0,max:0};const want=hand.length+accs.length;
 const part=r=>{tot.score+=r.score;tot.max+=r.max;if(++n===want){f(tot);showStars('final')}};
 m.append(E('h2',{},F.title));
 m.append(E('div',{class:'txt story'},F.text.map(p=>E('p',{},p.map(([t,u])=>u?E('u',{},t):t)))));
 if(F.tap)m.append(actTap(F.tap.q,F.tap.text,F.tap.min,part));
 if(F.mcq)m.append(actChoose(F.mcq.map(q=>[q[0],q[1],q[2],q[3]||GEN_HINT]),part));
 accs.forEach(x=>{m.append(E('h3',{},x.title||x.ask||''));m.append(renderX(x,part))});
 m.append(starsRow('final'));showStars('final')}});
steps.push({id:'test',title:L.testTitle||'اختبار الدرس',render(m){
 const f=stepResult('test');let n=0,tot={score:0,max:0};const part=r=>{tot.score+=r.score;tot.max+=r.max;if(++n===L.test.length){f(tot);showStars('test')}};
 m.append(E('h2',{},L.testTitle||'اختبار الدرس'),E('p',{},'اختبار قصير، فيه أسئلة متنوعة. ثقتك بنفسك أهم من السرعة.'));
 L.test.forEach(x=>{m.append(renderX(x,part))});m.append(starsRow('test'));showStars('test')}});
steps.push({id:'review',title:'مراجعة الأخطاء',render(m,fin){const f=stepResult('review');m.append(E('h2',{},'مراجعة أخطائك'));
 const mis=S.mist.filter(x=>x&&x.opts&&x.q);if(!mis.length){m.append(E('div',{class:'msg ok'},'لا أخطاء مسجّلة! 🎉 أنت جاهز.'));f({score:1,max:1});return}
 m.append(E('p',{},'هذه الأسئلة التي أخطأتَ فيها. أعد المحاولة:'),actChoose(mis.slice(-8).map(x=>[x.q,x.opts,x.ans,'فكّر مرة أخرى في القاعدة.']),r=>{S.mist=[];save();f({score:1,max:1})}))}});
steps.push({id:'tree',title:'شجرتك',render(m,fin){
 const sp=L.tree.spec;const ids=L.treeIds||[];const lit=i=>{if(L.treeLessons){try{const s=JSON.parse(localStorage.getItem('shemy_'+L.treeLessons[i]+'_v1')||'null');return s&&Object.keys(s.done||{}).length?' lit':''}catch(e){return ''}}return (ids[i]&&S.stars[ids[i]])?' lit':''};
 m.append(E('h2',{},'شجرة الدرس: '+L.tree.title),E('p',{},'كلما أتقنتَ قسمًا تفتّح غصنه.'));
 const T=treeEl(sp,{lit:i=>lit(i)});
 const tot=Object.values(S.stars).reduce((a,b)=>a+b,0);
 m.append(T,E('div',{class:'card'},E('h3',{},'نتيجتك'),E('p',{},`الإتقان: ${AR(mastery())}٪ · النقاط: ${AR(S.pts)} · أفضل سلسلة صحيحة: ${AR(S.best)} · النجوم: ${AR(tot)}`),
  E('div',{class:'row'},L.next?E('a',{class:'btn gold',href:L.next},'الدرس التالي ←'):'',E('a',{class:'btn ghost',href:'../'},'الصفحة الرئيسية'),E('button',{class:'btn ghost',type:'button',onclick:()=>{if(confirm('هل تريد البدء من جديد؟')){S={pts:0,streak:0,best:0,cur:0,stars:{},mist:[],done:{}};save();location.reload()}}},'ابدأ هذا الدرس من جديد'))));fin({score:1,max:1})}});


/* ---- ترتيب المسار: أساسي ← اختياري (تدرّب أكثر / العب) ← ختام ---- */
let CORE=[];
const mastery=()=>CORE.length?Math.round(CORE.reduce((a,id)=>a+(S.stars[id]||0),0)/(CORE.length*3)*100):0;
const idxOf=id=>steps.findIndex(s=>s.id===id);
(()=>{
 const isMore=s=>/^(x|a)\d+$/.test(s.id)||s.id==='final',isPlay=s=>/^(speed|race|box|duel|wsearch|mem)$/.test(s.id),isEnd=s=>s.id==='review'||s.id==='tree';
 const core=steps.filter(s=>!isMore(s)&&!isPlay(s)&&!isEnd(s)),more=steps.filter(isMore),play=steps.filter(isPlay),end=steps.filter(isEnd);
 core.forEach(s=>s.ph='core');more.forEach(s=>s.ph='more');play.forEach(s=>s.ph='play');end.forEach(s=>s.ph='end');
 CORE=core.filter(s=>s.id!=='intro'&&s.id!=='map').map(s=>s.id);
 const hub={id:'hub',ph:'hub',title:'ماذا بعد؟',render(m){
  const mp=mastery();
  m.append(E('div',{class:'bigemoji'},'🎉'),E('h2',{},'أنهيتَ المسار الأساسي 👏'),
   E('div',{class:'card'},E('b',{},'إتقانك للدرس: '+AR(mp)+'٪'),E('div',{class:'meter'},E('i',{style:'width:'+mp+'%'})),
    E('p',{class:'small'},mp>=70?'✓ أتقنتَ الدرس! يمكنك الانتقال، أو العب لتزداد نجومك.':'تتقدّم بجمع النجوم، فلا يلزمك إكمال كل شيء. اجمع ٧٠٪ لتُتقن الدرس، وارجع إلى الخطوات التي نجومها قليلة في الأعلى.')));
  const grp=(t,col,list)=>{if(!list.length)return;m.append(E('h3',{style:'color:'+col},t));const g=E('div',{class:'hubgrid'});list.forEach(s=>{const n=S.stars[s.id]||0;g.append(E('button',{class:'hubbtn'+(S.done[s.id]?' done':''),style:'border-top:6px solid '+col,type:'button',onclick:()=>go(idxOf(s.id))},E('b',{},s.title),E('small',{},'★'.repeat(n)+'☆'.repeat(3-n))))});m.append(g)};
  grp('🧩 تدريبات إضافية','#2f98a3',more.filter(s=>/^x/.test(s.id)));grp('✍️ أنشطة','#3f8f5a',more.filter(s=>/^a/.test(s.id)));grp('📖 النص الختامي','#C9A227',more.filter(s=>s.id==='final'));grp('🎮 ألعاب','#6b5aa8',play);
  m.append(E('div',{class:'row'},E('button',{class:'btn gold',type:'button',onclick:()=>go(idxOf('review'))},'أنهِ الدرس ←')))}};
 steps.length=0;steps.push(...core,...((more.length||play.length)?[hub]:[]),...more,...play,...end);
})();
const hubIdx=()=>idxOf('hub');const hasHub=()=>idxOf('hub')>=0;
const nextIdx=i=>{const s=steps[i];if(s.ph==='more'||s.ph==='play'){const n=steps[i+1];return n&&n.ph===s.ph?i+1:hubIdx()}if(s.ph==='hub')return idxOf('review');return i+1};
const prevIdx=i=>{const s=steps[i],p=steps[i-1];if(!p)return 0;if(!hasHub())return i-1;if((s.ph==='more'||s.ph==='play'||s.ph==='end')&&p.ph!==s.ph&&s.id!=='review')return hubIdx();if(s.id==='review')return hubIdx();return i-1};
const CAT=s=>{const id=s.id;if(id==='intro'||/^p\d+$/.test(id)||id==='map')return['learn','شرح','#7fd0dc'];if(/^c\d+$/.test(id))return['prac','تمارين','#e9c24d'];if(id==='test')return['test','اختبار','#ff8a76'];if(id==='hub')return['more','المزيد','#c7a6ff'];return['end','الختام','#9be3b5']};
function drawDots(){const d=$('#dots');d.innerHTML='';const cur=steps[S.cur]||steps[0];let last=null,row=null;steps.forEach((s,i)=>{if(s.ph==='more'||s.ph==='play')return;const on=s.id===cur.id||(s.id==='hub'&&(cur.ph==='more'||cur.ph==='play'));const c=CAT(s);if(!last||last!==c[0]){const g=E('div',{class:'dg',style:'--dc:'+c[2]}),r=E('div',{class:'drow'});g.append(r,E('small',{},c[1]));d.append(g);row=r;last=c[0]}
 row.parentNode.style.setProperty('--n',row.children.length+1);row.append(E('button',{class:'dot'+(S.done[s.id]?' done':'')+(on?' cur':''),title:s.title,'aria-label':s.title,onclick:()=>go(i)}))})}
function unlock(){$('#next').disabled=S.cur>=steps.length-1}
function go(i){clearInterval(window._tm);S.cur=i;S.curId=steps[i].id;save();const m=$('#main');m.innerHTML='';window.scrollTo(0,0);const s=steps[i];s.render(m,stepResult(s.id));drawDots();$('#prev').disabled=false;$('#prev').textContent=i===0?'↩ صفحة الوحدة':'→ السابق';const last=(s.ph==='more'||s.ph==='play')&&!(steps[i+1]&&steps[i+1].ph===s.ph);$('#next').textContent=i===steps.length-1?'انتهى':last?'العودة للقائمة':'التالي';unlock()}
$('#prev').onclick=()=>S.cur>0?go(prevIdx(S.cur)):(location.href='index.html');
$('#next').onclick=()=>S.cur<steps.length-1&&go(nextIdx(S.cur));
/* ---- واجهة المسار: زر «+ إتقان» وإعدادات المسار وشاشة الاختيار ---- */
const TRN={base:'الأساس',deep:'الإتقان'};
function sheet(title,...c){const o=E('div',{class:'ovl',role:'dialog','aria-modal':'true'},E('div',{class:'sheet'},E('h2',{},title),...c));document.body.append(o);return o}
function chooseTrack(v){try{localStorage.setItem(TRK,v)}catch(e){}S.plus=false;save();location.reload()}
function trackCards(cur){return E('div',{class:'tcards'},[['base','🌱 مسار الأساس','شرح مبسّط وأنشطة كافية لتتقن الفكرة. مناسب لمن يبدأ.'],['deep','🌳 مسار الإتقان','الأساس نفسه مع تفاصيل وأنشطة أعمق في كل درس.']].map(([v,t,d])=>E('button',{class:'tcard'+(cur===v?' on':''),type:'button',onclick:()=>chooseTrack(v)},E('b',{},t),E('span',{},d))))}
const trackNote=E('p',{class:'small'},'الاختيار للمستوى فقط، لا نطلب منك أي بيانات شخصية. تقدّمك محفوظ، ويمكنك التبديل بين المسارين في أي وقت.');
const setBtn=E('button',{class:'pill setbtn',type:'button',title:'مسار التعلّم',onclick:()=>{const o=sheet('مسارك: '+TRN[TR||'base'],trackCards(TR||'base'),trackNote,E('button',{class:'btn ghost',type:'button',onclick:()=>o.remove()},'إغلاق'))}},'⚙️ '+TRN[TR||'base']);
$('.top .in > span').append(' ',setBtn);
if(L.hasDeep&&TR!=='deep'){const pb=E('button',{class:'plusbtn'+(S.plus?' on':''),type:'button',title:S.plus?'إخفاء إضافات الإتقان في هذا الدرس':'إضافات الإتقان في هذا الدرس فقط',onclick:()=>{S.plus=!S.plus;save();location.reload()}},S.plus?'− إتقان':'+ إتقان');document.body.append(pb)}
/* ---- رأس الصفحة: الرئيسية والرجوع بحجم مناسب ---- */
(()=>{const hm=$('.top a.home');if(hm){hm.className='hbtn';hm.textContent='🏠 الرئيسية';hm.title='الرئيسية'}
 const bk=E('button',{class:'hbtn',type:'button',title:'رجوع خطوة',onclick:()=>{if(S.cur>0)go(prevIdx(S.cur));else location.href='index.html'}},'↩ رجوع');
 const b=$('.top .in > b');if(hm){hm.after(bk)}else b.prepend(bk);
 const pv=$('#prev');pv.textContent='→ السابق';})();
hud();go(Math.min((S.curId&&idxOf(S.curId)>=0)?idxOf(S.curId):(S.cur||0),steps.length-1));

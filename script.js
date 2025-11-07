function getCol(x,y){const b=B.find(b=>b.x===x&&b.y===y);if(b)return b.c;const t=MD[y][x];return{0:'#22c55e',1:'#166534',4:'#fbbf24',5:'#60a5fa'}[t]||'#22c55e'}
function rMap(){const m=document.getElementById('map');m.innerHTML='';const sx=Math.max(0,Math.min(G.pX-8,G.mw-G.vw)),sy=Math.max(0,Math.min(G.pY-8,G.mh-G.vh));for(let vy=0;vy<G.vh;vy++)for(let vx=0;vx<G.vw;vx++){const x=sx+vx,y=sy+vy,t=document.createElement('div');t.className='tile';if(x<G.mw&&y<G.mh){t.style.background=getCol(x,y);const ip=G.pX===x&&G.pY===y,b=B.find(b=>b.x===x&&b.y===y),v=V.find(v=>v.x===x&&v.y===y&&!v.s),ha=b?.a&&!G.aed.has(b.n);if(ip)t.textContent='🤴';else if(v)t.innerHTML='<span class="blink">🆘</span>';else if(ha)t.innerHTML='<span class="blink">❤️</span>';else if(b)t.textContent=b.e}else t.style.background='#000';m.appendChild(t)}}
function uStat(){document.getElementById('level').textContent=`Lv${G.lv}`;document.getElementById('hp').textContent=G.hp;document.getElementById('maxhp').textContent=G.mhp;document.getElementById('exp').textContent=G.exp;document.getElementById('expneed').textContent=G.lv*50;document.getElementById('gold').textContent=G.gld;document.getElementById('aed').textContent=G.aed.size;document.getElementById('saved').textContent=G.sav;document.getElementById('hp-bar').style.width=`${G.hp/G.mhp*100}%`}
function sMsg(m){document.getElementById('message-text').innerHTML=m}

function mov(dx,dy){
if(G.bat||G.isEventActive)return;
const nx=Math.max(0,Math.min(G.mw-1,G.pX+dx)),ny=Math.max(0,Math.min(G.mh-1,G.pY+dy));
const b=B.find(b=>b.x===nx&&b.y===ny);
const v=V.find(v=>v.x===nx&&v.y===ny&&!v.s);
if(b||v){
if(b){
if(b.t==='castle'){
if(!G.cu){sMsg('まおうの しろは **ふういんされてしまった**...<br/>すべての AEDの ちからを とりもどすのじゃ！');return}
encDK();return}
if(b.t==='shop'){opShop();return}
if(b.t==='training'){sTrQ();return}
if(b.t==='inn'){opInn(b.n);return}
if(b.a&&!G.aed.has(b.n)){
G.bld=b;G.isEventActive=true;
const isSealed=G.seal.has(b.n);
let msg=`**${b.n}**で AEDを はっけん！`;
if(isSealed)msg=`**${b.n}**で AEDを はっけん！しかし...<br/>まおうの のろいで **AEDの ちしきが うばわれている！**<br/>**きゅうめい ちしき クイズに せいかいして<br/>この AEDの ちからを とりもどそう！**`;
else msg+='<br/>きゅうめい ちしき クイズに せいかいして AEDを てにいれよう！';
sMsg(msg);return}}
if(v&&G.aed.size>0){G.vic=v;sRQ();return}
if(b&&G.aed.has(b.n)){sMsg(`${b.n}は ちからを とりもどしている`);return}}
G.pX=nx;G.pY=ny;
if(!b&&!v&&Math.random()<.15){encMon();return}
sMsg('あるいている...');rMap()}

function encMon(){const d=Math.sqrt(Math.pow(G.pX-18,2)+Math.pow(G.pY-22,2));let ms=[];if(d<5)ms=MT.st;else if(d<10)ms=G.pY<10?MT.wt:[{n:'スライム',h:30,a:6,x:8,e:'🟢',g:15}];else if(d<15)ms=G.pY<10?MT.wt:MT.gr;else if(d<25)ms=G.pY<10?MT.wt:G.pX>=40?MT.fo:G.pY>=28?MT.ds:MT.gr;else ms=G.pX>=40?MT.fo:Math.abs(G.pY-18)+Math.abs(G.pX-27)<9?MT.mt:G.pY>=28?MT.ds:MT.gr;let mt;if(d>=10&&Math.random()<.05)mt=MT.ra[~~(Math.random()*MT.ra.length)];else mt=ms[~~(Math.random()*ms.length)];const lb=d<10?G.lv*2:G.lv*10;G.mon={...mt,ch:mt.h+lb,mh:mt.h+lb};G.bat=1;document.getElementById('monster-icon').textContent=G.mon.e;document.getElementById('monster-name').textContent=G.mon.n;let bm=`${G.mon.e} ${G.mon.n}が あらわれた！`;if(G.mon.r)bm+='<div style="color:#ffd700">レアモンスターだ！</div>';document.getElementById('battle-log').innerHTML=`<div>${bm}</div>`;document.getElementById('battle-screen').classList.add('show')}

function encDK(){G.mon={n:'まおう',h:800,a:60,x:300,e:'👿',g:2000,ch:800,mh:800,boss:1};G.bat=1;document.getElementById('monster-icon').textContent=G.mon.e;document.getElementById('monster-name').textContent=G.mon.n;document.getElementById('battle-log').innerHTML=`<div>まおうが あらわれた！</div><div>「AEDの ちからで たちむかうか...」</div>`;document.getElementById('battle-screen').classList.add('show')}

function battleAction(ac){
if(!G.bat||!G.mon||G.mon.ch<=0)return;
const log=document.getElementById('battle-log');
let dmg=0;
if(ac==='attack'){
const wb=G.eq.w?.at||0;
dmg=10+G.lv*3+wb+~~(Math.random()*8);
if(G.atkBoost>0){dmg=~~(dmg*1.5);log.innerHTML+='<div style="color:#ff0">⚡ こうげきりょく アップ ちゅう！</div>';G.atkBoost--}
G.mon.ch=Math.max(0,G.mon.ch-dmg);
log.innerHTML+=`<div style="color:#ff0">⚔️ ${dmg}の ダメージ！</div>`}
else if(ac==='spell'&&G.sk.sp>0){
G.sk.sp--;const hl=40;G.hp=Math.min(G.mhp,G.hp+hl);
log.innerHTML+=`<div style="color:#0f0">✨ かいふくの じゅもん！<br/>HPが ${hl} かいふくした！</div>`;
uStat();uBCmd();log.scrollTop=log.scrollHeight;return}
else if(ac==='special'&&G.sk.sp2>0){
G.sk.sp2--;const wb=G.eq.w?.at||0;
dmg=50+G.lv*8+wb;
G.mon.ch=Math.max(0,G.mon.ch-dmg);
log.innerHTML+=`<div style="color:#f0f">⚡ かいしんの いちげき！<br/>${dmg}の ダメージ！</div>`;
uBCmd()}
else{log.innerHTML+='<div>つかえない！</div>';log.scrollTop=log.scrollHeight;return}
if(G.mon.ch<=0){hVic();return}
if(G.pty.length>0){
G.pty.forEach(ally=>{
if(Math.random()<0.3){
if(ally.r==='warrior'){
if(Math.random()<0.5){
const aDmg=15+G.lv*2;G.mon.ch=Math.max(0,G.mon.ch-aDmg);
log.innerHTML+=`<div style="color:#ffd700">⚔️ ${ally.n}の こうげき！<br/>${aDmg}の ダメージ！</div>`}
else{
log.innerHTML+=`<div style="color:#ffd700">🛡️ ${ally.n}が みを ていして まもった！</div>`;
const shield=~~(G.mon.a*0.5);G.hp=Math.min(G.mhp,G.hp+shield);uStat()}}
else if(ally.r==='priest'){
if(Math.random()<0.6){
const aHeal=25;G.hp=Math.min(G.mhp,G.hp+aHeal);
log.innerHTML+=`<div style="color:#7ff">💖 ${ally.n}が かいふくしてくれた！<br/>HPが ${aHeal} かいふくした！</div>`;uStat()}
else{
G.sk.sp=Math.min(G.msk.sp,G.sk.sp+1);
log.innerHTML+=`<div style="color:#7ff">✨ ${ally.n}が きょうかしてくれた！<br/>かいふく かいすうが もどった！</div>`;uBCmd()}}
else if(ally.r==='mage'){
if(Math.random()<0.5){
const mDmg=20+G.lv*3;G.mon.ch=Math.max(0,G.mon.ch-mDmg);
log.innerHTML+=`<div style="color:#ff69b4">💥 ${ally.n}の こうげき まほう！<br/>${mDmg}の ダメージ！</div>`}
else{
G.atkBoost=2;
log.innerHTML+=`<div style="color:#ff69b4">✨ ${ally.n}が まほうで きょうか！<br/>つぎの こうげきりょくが アップ！</div>`}}
else if(ally.r==='thief'){
if(Math.random()<0.6){
G.inv.push({n:'やくそう',t:'item',ef:'heal',v:50});
log.innerHTML+=`<div style="color:#90ee90">💰 ${ally.n}が やくそうを ぬすんだ！</div>`}
else{
const tDmg=12+G.lv*2;G.mon.ch=Math.max(0,G.mon.ch-tDmg);
log.innerHTML+=`<div style="color:#90ee90">🗡️ ${ally.n}の こうげき！<br/>${tDmg}の ダメージ！</div>`}}}})}
if(G.mon.ch<=0){hVic();return}
const ab=G.eq.a?.df||0,md=Math.max(1,G.mon.a-ab);G.hp=Math.max(0,G.hp-md);
log.innerHTML+=`<div style="color:#f00">💥 ${G.mon.n}の こうげき！<br/>${md}の ダメージを うけた！</div>`;
uStat();log.scrollTop=log.scrollHeight;
if(G.hp<=0){G.bat=0;G.mon=null;log.innerHTML+='<div>あなたは しんでしまった...<br/>しゅとに もどされた</div>';
setTimeout(()=>{G.hp=G.mhp;G.pX=RESPAWN_X;G.pY=RESPAWN_Y;G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;G.atkBoost=0;uStat();rMap();document.getElementById('battle-screen').classList.remove('show')},3000)}}

function uBCmd(){document.getElementById('spell-count').textContent=G.sk.sp;document.getElementById('special-count').textContent=G.sk.sp2}

function hVic(){const log=document.getElementById('battle-log');G.def++;G.gld+=G.mon.g;G.exp+=G.mon.x;if(G.mon.boss){log.innerHTML+='<div>まおうを たおした！</div><div>へいわが もどった！</div>';G.dk=1;setTimeout(()=>{if(G.sav>=4)sEnd();else{G.bat=0;document.getElementById('battle-screen').classList.remove('show')}},3000)}else{log.innerHTML+=`<div>${G.mon.n}を たおした！</div><div>けいけんち ${G.mon.x}を かくとく</div><div>${G.mon.g}ゴールドを てにいれた</div>`;const en=G.lv*50;if(G.exp>=en){G.lv++;G.exp=0;G.mhp+=10;G.hp=G.mhp;G.msk.sp=Math.min(10,G.msk.sp+1);G.msk.sp2=Math.min(5,G.msk.sp2+1);G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;log.innerHTML+='<div style="color:#0f0;font-size:20px">🎉 レベルが あがった！</div><div>レベル '+G.lv+' に なった！</div><div>かいふくと ひっさつわざが つよくなった！</div>'}uStat();uBCmd();setTimeout(()=>{G.bat=0;G.atkBoost=0;document.getElementById('battle-screen').classList.remove('show')},3000)}log.scrollTop=log.scrollHeight}

function opInn(innName){
G.isEventActive=true;const price=15;
document.getElementById('inn-title').textContent=innName;
document.getElementById('inn-screen').classList.add('show');
if(G.hp===G.mhp&&G.sk.sp===G.msk.sp&&G.sk.sp2===G.msk.sp2){
document.getElementById('inn-message').innerHTML='おや、もう おからだは かいふくしていますね。<br/>ごゆっくり！';
document.querySelector('#inn-screen button:first-child').style.display='none';
document.querySelector('#inn-screen button:last-child').textContent='とじる'}
else{
document.getElementById('inn-message').innerHTML=`おひとばん ${price}G ですが、ごりようされますか？`;
document.querySelector('#inn-screen button:first-child').style.display='inline-block';
document.querySelector('#inn-screen button:last-child').textContent='▶ いいえ'}}

function handleInnAction(accept){
document.getElementById('inn-screen').classList.remove('show');G.isEventActive=false;const price=15;
if(accept){
if(G.gld>=price){
G.gld-=price;G.hp=G.mhp;G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;
sMsg(`「ぐっすり おやすみになられましたね！<br/>HPと まほうを **ぜんかい**しました。」<br/>しょじきんが ${price}G へりました。`);
uStat();uBCmd()}
else sMsg(`「あれ？ ${price}G たりませんね...。」`)}
else sMsg('「そうでしたか。またの ごりようを おまちしています。」');
rMap()}

function sAQ(){
G.isEventActive=true;
let availQ=AQ.filter(q=>!G.usedQ.has(q.q));
if(availQ.length===0){G.usedQ.clear();availQ=AQ}
const q=availQ[~~(Math.random()*availQ.length)];
G.usedQ.add(q.q);
document.getElementById('quiz-title').textContent='きゅうめい ちしき クイズ';
document.getElementById('quiz-question').innerHTML=q.q;
document.getElementById('quiz-hint').textContent=`ヒント: ${q.h}`;
const bd=document.getElementById('quiz-buttons');bd.innerHTML='';
q.as.forEach((a,i)=>{
const b=document.createElement('button');b.textContent=a;b.onclick=()=>aAQ(i===q.co);
b.style.cssText='background:#0842a0;color:#fff;border:3px solid #fff;padding:20px 40px;font-size:24px;cursor:pointer;font-family:"MS Gothic",monospace';
bd.appendChild(b)});
document.getElementById('quiz-screen').classList.add('show');sMsg('')}

function aAQ(cor){
document.getElementById('quiz-screen').classList.remove('show');G.isEventActive=false;
if(cor){
const b=G.bld;
let msg=`せいかい！<br/>${b.n}で<br/>AEDを はっけん！`;
if(G.seal.has(b.n)){
G.seal.delete(b.n);
msg=`かんぺき！<br/>${b.n}の AEDに かかっていた<br/>まおうの のろい **「ちしきの ぼうきゃく」**が とけた！<br/>AEDの ちからを とりもどした！`}
G.aed.add(b.n);G.bld=null;
const hd=Math.min(30,G.mhp-G.hp);G.hp=Math.min(G.mhp,G.hp+30);
G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;
msg+=`<br/>HPが ${hd} かいふくした！<br/>かいふくと ひっさつわざが つかえる！`;
sMsg(msg);uStat();uBCmd();
const ac=B.filter(b=>b.a).length;
if(G.aed.size===ac&&!G.cu){
G.cu=1;
if(!G.inv.some(i=>i.n==='でんせつのけん'))G.inv.push({n:'でんせつのけん',t:'weapon',at:60});
sMsg('すべての AEDの ちからを とりもどした！<br/>まおうの しろが ひらいた！<br/>でんせつのけんを てにいれた！')}
rMap()}
else{sMsg('ふせいかい...<br/>もういちど ちょうせんしよう');G.bld=null;rMap()}}

function sRQ(){
G.isEventActive=true;
let availQ=RQ.filter(q=>!G.usedRQ.has(q.q));
if(availQ.length===0){G.usedRQ.clear();availQ=RQ}
const q=availQ[~~(Math.random()*availQ.length)];
G.usedRQ.add(q.q);
document.getElementById('rescue-question').innerHTML=q.q;
document.getElementById('rescue-hint').textContent=`ヒント: ${q.h}`;
const bd=document.getElementById('rescue-buttons');bd.innerHTML='';
q.as.forEach((a,i)=>{
const b=document.createElement('button');b.textContent=a;b.onclick=()=>aRQ(i===q.co);
b.style.cssText='background:#0842a0;color:#fff;border:3px solid #fff;padding:15px 30px;font-size:20px;cursor:pointer;font-family:"MS Gothic",monospace';
bd.appendChild(b)});
document.getElementById('rescue-quiz-screen').classList.add('show')}

function aRQ(cor){
document.getElementById('rescue-quiz-screen').classList.remove('show');G.isEventActive=false;
if(cor){
const v=G.vic;v.s=1;G.sav++;G.hp=Math.min(G.mhp,G.hp+20);G.pty.push(v);
if(G.sav>=4&&!G.inv.some(i=>i.n==='でんせつのよろい')){
G.inv.push({n:'でんせつのよろい',t:'armor',df:60});
sMsg(`せいかい！<br/>${v.n}を<br/>AEDで すくった！<br/>なかまに くわわった！<br/><br/>ぜんいん すくった！<br/>でんせつのよろいを てにいれた！`)}
else sMsg(`せいかい！<br/>${v.n}を<br/>AEDで すくった！<br/>なかまに くわわった！`);
G.vic=null;uStat();
if(G.sav>=4&&G.dk)sEnd();rMap()}
else{sMsg('ふせいかい...<br/>きゅうめいの じゅんばんを かくにんしよう');G.vic=null;rMap()}}

function opShop(){
G.isEventActive=true;document.getElementById('shop-gold').textContent=G.gld;
const id=document.getElementById('shop-items');id.innerHTML='';
SI.forEach(it=>{
const d=document.createElement('div');d.style.padding='10px';d.style.marginBottom='5px';
d.style.background='#000';d.style.border='2px solid #fff';d.style.cursor='pointer';
d.onclick=()=>buyIt(it);
let ds=`${it.n} - ${it.p}G`;
if(it.t==='weapon')ds+=` (こうげき+${it.at})`;
if(it.t==='armor')ds+=` (ぼうぎょ+${it.df})`;
if(it.ef==='heal')ds+=` (HP+${it.v})`;
d.textContent=ds;id.appendChild(d)});
document.getElementById('shop-screen').classList.add('show')}

function buyIt(it){
if(G.gld<it.p){sMsg('ゴールドが たりない！');return}
G.gld-=it.p;
if(it.t==='weapon'){G.eq.w=it;sMsg(`${it.n}を そうびした！`)}
else if(it.t==='armor'){G.eq.a=it;sMsg(`${it.n}を そうびした！`)}
else if(it.t==='item'){G.inv.push(it);sMsg(`${it.n}を かった！`)}
uStat();document.getElementById('shop-gold').textContent=G.gld}

function closeShop(){document.getElementById('shop-screen').classList.remove('show');G.isEventActive=false;rMap()}
function closeMenu(){document.getElementById('menu-screen').classList.remove('show');G.isEventActive=false;rMap()}

function showStatus(){
G.isEventActive=true;const c=document.getElementById('status-detail-content');
const at=10+G.lv*3+(G.eq.w?.at||0),df=G.eq.a?.df||0;
c.innerHTML=`<div>レベル: ${G.lv}</div><div>HP: ${G.hp}/${G.mhp}</div><div>こうげきりょく: ${at}</div><div>ぼうぎょりょく: ${df}</div><div>ゴールド: ${G.gld}</div><div>けいけんち: ${G.exp}/${G.lv*50}</div><div style="margin-top:10px">AEDはっけん: ${G.aed.size}/7</div><div>きゅうめい: ${G.sav}/4</div><div>とうばつすう: ${G.def}</div>`;
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('status-detail').classList.add('show')}

function closeStatusDetail(){document.getElementById('status-detail').classList.remove('show');document.getElementById('menu-screen').classList.add('show')}

function showEquipment(){
const c=document.getElementById('status-detail-content');
c.innerHTML=`<div style="font-size:24px;margin-bottom:20px">そうび</div><div>ぶき: ${G.eq.w?G.eq.w.n:'なし'}</div><div>よろい: ${G.eq.a?G.eq.a.n:'なし'}</div>`;
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('status-detail').classList.add('show')}

function showParty(){
const c=document.getElementById('status-detail-content');
if(G.pty.length===0)c.innerHTML='<div style="font-size:24px;margin-bottom:20px">なかま</div><div>なかまは いない</div>';
else{
let h='<div style="font-size:24px;margin-bottom:20px">なかま</div>';
G.pty.forEach(m=>{
let role='';
if(m.r==='warrior')role='(こうげき/みがわり)';
else if(m.r==='priest')role='(かいふく/きょうか)';
else if(m.r==='mage')role='(まほう/こうげきUP)';
else if(m.r==='thief')role='(とうぞく/こうげき)';
h+=`<div style="margin-bottom:10px">${m.n} ${role}</div>`});
c.innerHTML=h}
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('status-detail').classList.add('show')}

function showInventory(){
const c=document.getElementById('status-detail-content');
if(G.inv.length===0)c.innerHTML='<div style="font-size:24px;margin-bottom:20px">どうぐ</div><div>どうぐは ない</div>';
else{
let h='<div style="font-size:24px;margin-bottom:20px">どうぐ</div>';
G.inv.forEach((it,i)=>{
h+=`<div style="padding:8px;margin-bottom:4px;background:#000;border:2px solid #fff;cursor:pointer" onclick="useIt(${i})">${it.n}`;
if(it.t==='weapon')h+=` (こうげき+${it.at})`;
if(it.t==='armor')h+=` (ぼうぎょ+${it.df})`;
if(it.ef==='heal')h+=` (HP+${it.v})`;
h+='</div>'});
c.innerHTML=h}
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('status-detail').classList.add('show')}

function useIt(i){
const it=G.inv[i];if(!it)return;
if(it.ef==='heal'){
G.hp=Math.min(G.mhp,G.hp+it.v);
sMsg(`${it.n}を つかった！<br/>HPが ${it.v} かいふくした！`);
G.inv.splice(i,1);uStat();showInventory()}
else if(it.t==='weapon'){G.eq.w=it;sMsg(`${it.n}を そうびした！`);G.inv.splice(i,1);showInventory()}
else if(it.t==='armor'){G.eq.a=it;sMsg(`${it.n}を そうびした！`);G.inv.splice(i,1);showInventory()}}

function showMap(){
G.isEventActive=true;const fm=document.getElementById('full-map');fm.innerHTML='';
fm.style.display='grid';fm.style.gridTemplateColumns=`repeat(${G.mw},12px)`;
fm.style.gridTemplateRows=`repeat(${G.mh},12px)`;
for(let y=0;y<G.mh;y++)for(let x=0;x<G.mw;x++){
const t=document.createElement('div');t.style.width='12px';t.style.height='12px';
t.style.background=getCol(x,y);t.style.display='flex';
t.style.alignItems='center';t.style.justifyContent='center';t.style.fontSize='10px';
const ip=G.pX===x&&G.pY===y,b=B.find(b=>b.x===x&&b.y===y),v=V.find(v=>v.x===x&&v.y===y&&!v.s);
if(ip)t.textContent='🤴';else if(v)t.textContent='🆘';else if(b)t.textContent=b.e;
fm.appendChild(t)}
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('map-screen').classList.add('show')}

function closeMap(){document.getElementById('map-screen').classList.remove('show');document.getElementById('menu-screen').classList.add('show')}

function sTrQ(){
G.isEventActive=true;
let availQ=AQ.filter(q=>!G.usedQ.has(q.q));
if(availQ.length===0){G.usedQ.clear();availQ=AQ}
const q=availQ[~~(Math.random()*availQ.length)];
G.usedQ.add(q.q);
document.getElementById('quiz-title').textContent='きゅうめい くんれん クイズ';
document.getElementById('quiz-question').innerHTML=q.q;
document.getElementById('quiz-hint').textContent=`ヒント: ${q.h}`;
const bd=document.getElementById('quiz-buttons');bd.innerHTML='';
q.as.forEach((a,i)=>{
const b=document.createElement('button');b.textContent=a;b.onclick=()=>aTrQ(i===q.co);
b.style.cssText='background:#0842a0;color:#fff;border:3px solid #fff;padding:20px 40px;font-size:24px;cursor:pointer;font-family:"MS Gothic",monospace';
bd.appendChild(b)});
document.getElementById('quiz-screen').classList.add('show')}

function aTrQ(cor){
document.getElementById('quiz-screen').classList.remove('show');G.isEventActive=false;
if(cor){G.know++;sMsg(`せいかい！<br/>きゅうめいの ちしきが ふかまった！<br/>(${G.know}/3)`)}
else sMsg('ふせいかい...<br/>もういちど ちょうせんしよう')}

function sEnd(){
const e=document.getElementById('ending-screen');
if(G.dk&&G.sav>=4){
document.getElementById('ending-emoji').textContent='👑';
document.getElementById('ending-title').textContent='かんぜん しょうり';
document.getElementById('ending-desc').textContent='まおうを たおし\nすべての いのちを すくった！'}
else if(G.dk){
document.getElementById('ending-emoji').textContent='⭐';
document.getElementById('ending-title').textContent='しょうり';
document.getElementById('ending-desc').textContent='まおうを たおした！'}
document.getElementById('ending-stats').innerHTML=`レベル: ${G.lv}<br/>AEDはっけん: ${G.aed.size}/7<br/>きゅうめい: ${G.sav}/4<br/>とうばつすう: ${G.def}<br/>ゴールド: ${G.gld}G`;
e.classList.add('show')}

function startGameEvent(){
G.isEventActive=true;
sMsg("「おお、ゆうしゃよ！<br/>まおうによって、このせかいじゅうの **AEDに かかる ちしき**が うばわれてしまったのじゃ...」");
setTimeout(()=>{
sMsg("「その AEDの ちからを とりもどすには、きゅうめいに かんする **つよい ちしき**が ひつようじゃ。」")},3000);
setTimeout(()=>{
sMsg("「そなたには、**すべての AEDの ちからを とりもどし**、その ちからで **まおうを たおして** くるのじゃ！<br/>ゆけ！ ゆうしゃよ！」")},6000);
setTimeout(()=>{
sMsg("たたかいの たびが いま はじまる！");G.isEventActive=false;rMap()},9000)}

document.addEventListener('keydown',e=>{
const isMoveKey=['ArrowUp','w','W','ArrowDown','s','S','ArrowLeft','a','A','ArrowRight','d','D'].includes(e.key);
const isConfirmKey=e.key==='Enter'||e.key===' ';
if(G.bat)return;
if(G.isEventActive&&(isConfirmKey||isMoveKey)){
if(document.getElementById('inn-screen').classList.contains('show'))return;
if(G.bld){sAQ();e.preventDefault();return}
if(document.getElementById('message-text').textContent){
document.getElementById('message-text').innerHTML='あるいている...';
G.isEventActive=false;e.preventDefault();rMap();return}}
if(document.getElementById('menu-screen').classList.contains('show')||document.getElementById('status-detail').classList.contains('show')||document.getElementById('shop-screen').classList.contains('show')||document.getElementById('quiz-screen').classList.contains('show')||document.getElementById('rescue-quiz-screen').classList.contains('show')||document.getElementById('map-screen').classList.contains('show')||document.getElementById('inn-screen').classList.contains('show')){
if(e.key==='Escape'){
document.getElementById('menu-screen').classList.remove('show');
document.getElementById('status-detail').classList.remove('show');
document.getElementById('shop-screen').classList.remove('show');
document.getElementById('quiz-screen').classList.remove('show');
document.getElementById('rescue-quiz-screen').classList.remove('show');
document.getElementById('map-screen').classList.remove('show');
document.getElementById('inn-screen').classList.remove('show');
G.isEventActive=false;rMap()}
return}
const mv={ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1],ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0]};
if(mv[e.key]){mov(...mv[e.key]);e.preventDefault()}
else if(isConfirmKey){document.getElementById('menu-screen').classList.add('show');G.isEventActive=true;e.preventDefault()}});

setTimeout(()=>{
try{
rMap();
uStat();
startGameEvent();
}catch(err){
console.error('Init error:',err);
document.getElementById('message-text').innerHTML='ゲームを よみこんでいます...';
setTimeout(()=>{rMap();uStat();startGameEvent()},500);
}
},100);
if(G.mon.ch<=0){hVic();return}
const ab=G.eq.a?.df||0,md=Math.max(1,G.mon.a-ab);G.hp=Math.max(0,G.hp-md);
log.innerHTML+=`<div style="color:#f00">💥 ${G.mon.n}の こうげき！<br/>${md}の ダメージを うけた！</div>`;
uStat();log.scrollTop=log.scrollHeight;
if(G.hp<=0){G.bat=0;G.mon=null;log.innerHTML+='<div>あなたは しんでしまった...<br/>しゅとに もどされた</div>';
setTimeout(()=>{G.hp=G.mhp;G.pX=RESPAWN_X;G.pY=RESPAWN_Y;G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;G.atkBoost=0;uStat();rMap();document.getElementById('battle-screen').classList.remove('show')},3000)}}
if(G.mon.ch<=0){hVic();return}

// モンスターの攻撃を0.5秒遅らせることで、HP表示の更新を確実にします。
setTimeout(()=>{
    const ab=G.eq.a?.df||0,md=Math.max(1,G.mon.a-ab);G.hp=Math.max(0,G.hp-md);
    log.innerHTML+=`<div style="color:#f00">💥 ${G.mon.n}の こうげき！<br/>${md}の ダメージを うけた！</div>`;
    uStat(); // ダメージを減らした後、HP表示を更新します
    log.scrollTop=log.scrollHeight;

    // プレイヤーが死んだかどうかのチェック
    if(G.hp<=0){G.bat=0;G.mon=null;log.innerHTML+='<div>あなたは しんでしまった...<br/>しゅとに もどされた</div>';
    setTimeout(()=>{G.hp=G.mhp;G.pX=RESPAWN_X;G.pY=RESPAWN_Y;G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;G.atkBoost=0;uStat();rMap();document.getElementById('battle-screen').classList.remove('show')},3000)}
}, 500); // 500ミリ秒（0.5秒）の遅延

log.scrollTop=log.scrollHeight;}
// (省略)
        // 戦闘画面を閉じる処理を1秒後に実行
        setTimeout(()=>{
            G.bat=0;
            G.atkBoost=0;
            uStat(); 
            document.getElementById('battle-screen').classList.remove('show');
            rMap(); 

            // ★ 修正ポイント: 画面が完全に閉じられた後に再度HPを更新
            setTimeout(() => { uStat(); }, 50); 
            
        },1000);
// (省略)
// (省略)
        // 3秒待ってから復活処理を実行
        setTimeout(()=>{
            G.hp=G.mhp;G.pX=RESPAWN_X;G.pY=RESPAWN_Y;
            G.sk.sp=G.msk.sp;G.sk.sp2=G.msk.sp2;G.atkBoost=0;
            uStat();rMap();
            document.getElementById('battle-screen').classList.remove('show')

            // ★ 修正ポイント: 画面が完全に閉じられた後に再度HPを更新
            setTimeout(() => { uStat(); }, 50); 
            
        },3000);
        return; // ここで処理を終了
// (省略)
// uStat()関数内
document.getElementById('hp-bar').style.width=`${G.hp/G.mhp*100}%`
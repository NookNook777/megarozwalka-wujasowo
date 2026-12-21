
'use strict';{
const A=__ASSETS__;
const W=640,H=360,T=32,COLS=20,ROWS=11,RH=ROWS*T,FW=96,GRAV=.34;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
const img=s=>{const i=new Image();i.src=s;return i;};
const SP={};for(const k in A.sp)SP[k]=img(A.sp[k]);const BG={};for(const k in A.bg)BG[k]=img(A.bg[k]);
const HS={};for(const h in A.heroes){HS[h]={};for(const a of ['idle','run','jump','shoot','up','down','hit','climb'])HS[h][a]=img(A.heroes[h][a]);}
const PU={};for(const k in A.pu)PU[k]=img(A.pu[k]);const BUL={};for(const h in A.bul)BUL[h]=img(A.bul[h]);const EN={};for(const k in A.en)EN[k]=img(A.en[k].img);
const HERO={b:{name:'BADZIEJEK',c:'#ffd040',cd:6,spd:9,dmg:1.3,snd:[1100,380,'square']},m:{name:'MAREWIK',c:'#ff8a3a',cd:10,spd:9.5,dmg:2,snd:[700,160,'square']},l:{name:'ŁYSA',c:'#ff5ad0',cd:9,spd:7.2,dmg:1.5,snd:[520,140,'sawtooth']}};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- dźwięk ---------- */
let ac=null,mus=null,MUTED=false;try{MUTED=localStorage.getItem('nawaMute')==='1';}catch(e){}
function audio(){if(!ac){try{ac=new AudioContext();}catch(e){}}if(!mus){mus=new Audio(A.music);mus.loop=true;mus.volume=.45;}if(!MUTED&&mus.paused)mus.play().catch(()=>{});}
function beep(f0,f1,d,v,t){if(!ac)return;const o=ac.createOscillator(),gn=ac.createGain();o.type=t||'square';o.frequency.setValueAtTime(f0,ac.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),ac.currentTime+d);gn.gain.setValueAtTime(v,ac.currentTime);gn.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(gn).connect(ac.destination);o.start();o.stop(ac.currentTime+d);}
document.getElementById('mute').onclick=e=>{MUTED=!MUTED;try{localStorage.setItem('nawaMute',MUTED?'1':'0');}catch(_){}audio();if(MUTED)mus.pause();e.target.textContent=MUTED?'♪ WYCISZONA':'♪ MUZYKA';e.target.blur();};
document.getElementById('mute').textContent=MUTED?'♪ WYCISZONA':'♪ MUZYKA';
/* ---------- wejście ---------- */
const K={},KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',KeyZ:'j',KeyK:'j',Space:'j',KeyX:'f',KeyJ:'f'};
const KP={};addEventListener('keydown',e=>{const k=KM[e.code];if(k){if(!K[k])KP[k]=1;K[k]=1;e.preventDefault();}audio();});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)K[k]=0;});
/* ================= POKOJE =================
   20×11 kafelków po 32 px. # ściana · = kratka (można przeskoczyć od dołu) · H drabina · ^ strzykawki na podłodze · v strzykawki pod sufitem
   Obiekty pokoju w kafelkach: lift (winda góra–dół), gurney (wózek lewo–prawo), crumb (kruszejąca kratka), zap (kabel pod napięciem),
   fan (wiatrak, dmucha), rad (kaloryfer), walk/shoot (wrogowie — na razie sprite'y z Piwnicy), deco (dekoracje), door (koniec) */
/* ================= WIEŻOWIEC FUNDACJI „NAWALON” =================
   Pokoje 20×11 kafelków po 32 px, numerowane od dołu: cały czas pod górę, boss na dachu.
   # ściana · = kratka (od dołu przeskakujesz) · H drabina · ^ strzykawki w podłodze · v strzykawki pod sufitem
   Obiekty (w kafelkach): walk/shoot (robol/kanalarz, zastępczo), drone (dron z kroplówką), vent (zombie z wentylacji),
   nurse (pielęgniarka ze strzykawkami), chair (fotel-kamikaze), rad/zap (niszczalne), fan, gurney, crumb, cp (checkpoint),
   hp (kebab +30), deco (meble do skakania), spawn (wylęgarnia dronów przy drabinie), ride (jazda windą przez 3 pokoje) */
const ROOMS={
 '0,9':{bg:'korytarz',name:'PARTER · RECEPCJA',map:[
  '####################',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#..........=====....',
  '#...................',
  '#...................',
  '####################'],obj:[{t:'deco',k:'desk',x:2,y:10},{t:'rad',x:7,y:10},{t:'walk',x:15,y:10}]},
 '1,9':{bg:'openspace',name:'PARTER · OPEN SPACE',map:[
  '####################',
  '...................#',
  '...................#',
  '...........=====...#',
  '...................#',
  '...................#',
  '....====......===..#',
  '....................',
  '....................',
  '....................',
  '######^^^^^#########'],obj:[{t:'deco',k:'boxes',x:1.6,y:10},{t:'walk',x:3,y:10},{t:'shoot',x:13,y:3},{t:'chair',x:16,y:10},{t:'deco',k:'cabinet',x:17.5,y:10}]},
 '2,9':{bg:'szyb',name:'SZYB · PIĘTRO 1',map:[
  '##########H#########',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##',
  '##=======.H.=======#',
  '##........H.......##',
  '##........H.......##',
  '..........H.......##',
  '..........H.......##',
  '..........H.......##',
  '####################'],obj:[{t:'zap',x:2.2,y:2.4,ph:0},{t:'vent',x:12,y:5.2},{t:'walk',x:16,y:4},{t:'hp',x:3,y:4},{t:'cam',x:18,y:6.5,m:'R'}]},
 '2,8':{bg:'szyb',name:'SZYB · PIĘTRO 2',map:[
  '##########H#########',
  '##........H.......##',
  '##.......=H=......##',
  '##........H.......##',
  '##........H.......##',
  '##..=====.H.......##',
  '##........H.......##',
  '##........H.======##',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##'],obj:[{t:'drone',x:5,y:3},{t:'vent',x:12,y:2.2},{t:'vent',x:7,y:8.2},{t:'spawn',x:15,y:1,n:2,every:300},{t:'zap',x:16.6,y:4.4,ph:70},{t:'cam',x:2,y:7.5,m:'L'}]},
 '2,7':{bg:'szyb',name:'SZYB · PIĘTRO 3',map:[
  '####################',
  '...................#',
  '...................#',
  '...................#',
  '========.=H=.......#',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##',
  '##........H.......##'],obj:[{t:'shoot',x:2,y:4},{t:'fan',x:18.4,y:3,dir:-1,w:5},{t:'drone',x:15,y:6},{t:'cam',x:14,y:2,m:'T'}]},
 '1,7':{bg:'openspace',name:'PIĘTRO 3 · OPEN SPACE',map:[
  '####################',
  '####################',
  '....................',
  '....................',
  '..............======',
  '...................#',
  '.......====........#',
  '...................#',
  '...................#',
  '...................#',
  '####################'],obj:[{t:'deco',k:'desk',x:2,y:10},{t:'deco',k:'boxes',x:12.5,y:10},{t:'chair',x:9,y:10},{t:'drone',x:5,y:3},{t:'nurse',x:8.5,y:6},{t:'hp',x:17,y:4}]},
 '0,7':{bg:'korytarz',name:'PIĘTRO 3 · KORYTARZ',map:[
  '###H################',
  '#..H...............#',
  '#..H................',
  '#..H................',
  '#..H.....====.......',
  '#..H................',
  '#..H................',
  '#..H................',
  '#..H................',
  '#..H................',
  '####################'],obj:[{t:'nurse',x:15,y:10},{t:'walk',x:9,y:10},{t:'rad',x:12,y:10},{t:'drone',x:6,y:2}]},
 '0,6':{bg:'szyb',name:'PIĘTRO 4 · SZYB SŁUŻBOWY',map:[
  '################H###',
  '#...............H..#',
  '#...v...........H..#',
  '#..........=====H..#',
  '#..................#',
  '#..................#',
  '#..H..==..====.....#',
  '#..H...............#',
  '#..H...............#',
  '#..H...............#',
  '#..H...............#'],obj:[{t:'vent',x:17.2,y:5.4},{t:'vent',x:5,y:9.2},{t:'spawn',x:2,y:1.5,n:2,every:260},{t:'zap',x:1.1,y:4.2,ph:40},{t:'cam',x:9,y:1,m:'T'}]},
 '0,5':{bg:'izolatka',name:'PIĘTRO 5 · IZOLATKI',map:[
  '####################',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '################H###'],obj:[{t:'cp',x:13,y:10},{t:'hp',x:4,y:10},{t:'deco',k:'cabinet',x:2,y:10}]},
 '1,5':{bg:'korytarz',name:'PIĘTRO 5 · ODDZIAŁ B',map:[
  '####################',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '......=====.........',
  '....................',
  '....................',
  '....................',
  '######^^^^##########'],obj:[{t:'nurse',x:8,y:6},{t:'walk',x:14,y:10},{t:'rad',x:3,y:10},{t:'chair',x:17,y:10},{t:'drone',x:12,y:3}]},
 '2,5':{bg:'archiwum',name:'PIĘTRO 5 · ARCHIWUM',map:[
  '#################H##',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '.................H.#',
  '####^^^^^^^^^^^^####'],obj:[{t:'gurney',y:8.4,x0:4.2,x1:12.2,spd:1.1},{t:'crumb',x:6,y:6},{t:'zap',x:9,y:5.6,ph:30},{t:'drone',x:14,y:3},{t:'fan',x:1,y:4,dir:1,w:5}]},
 '2,4':{bg:'szyb',name:'WINDA TOWAROWA',map:[
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########......==H##',
  '#########........H##',
  '#################H##'],obj:[{t:'ride'},{t:'drone',x:15,y:3}]},
 '2,3':{bg:'szyb',name:'WINDA TOWAROWA',map:[
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##'],obj:[{t:'zap',x:11.6,y:3,ph:0},{t:'zap',x:13.6,y:7,ph:75},{t:'drone',x:11,y:2},{t:'spawn',x:16,y:1,n:2,every:200},{t:'cam',x:9,y:5.5,m:'L'}]},
 '2,2':{bg:'szyb',name:'WINDA TOWAROWA',map:[
  '####################',
  '#########...........',
  '#########...........',
  '#########......=====',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##',
  '#########.........##'],obj:[{t:'zap',x:12.2,y:5.5,ph:20},{t:'drone',x:13,y:5}]},
 '3,2':{bg:'archiwum',name:'PIĘTRO 8 · SERWEROWNIA',map:[
  '##################H#',
  '..................H#',
  '..................H#',
  '====..............H#',
  '#.................H#',
  '#.................H#',
  '#.................H#',
  '#.................H#',
  '#.................H#',
  '#.................H#',
  '#^^^^^^^^^^^^^^#####'],obj:[{t:'gurney',y:5.4,x0:4.5,x1:12.8,spd:1.2},{t:'crumb',x:6,y:6},{t:'crumb',x:11,y:6},{t:'zap',x:8.5,y:2.6,ph:60},{t:'drone',x:15,y:2},{t:'nurse',x:17,y:10}]},
 '3,1':{bg:'szyb',name:'PIĘTRO 9 · SZYB',map:[
  '####H###############',
  '#...H..............#',
  '#...H..............#',
  '#...H..............#',
  '#...H.=..=====.....#',
  '#..................#',
  '#..................#',
  '#.............====H#',
  '#.................H#',
  '#.................H#',
  '#.................H#'],obj:[{t:'vent',x:15,y:4.2},{t:'vent',x:6,y:1.2},{t:'spawn',x:10,y:1,n:2,every:240},{t:'zap',x:1.1,y:7,ph:0},{t:'hp',x:12,y:4},{t:'cam',x:19,y:3.5,m:'R'}]},
 '3,0':{bg:'openspace',name:'PIĘTRO 10 · ZARZĄD',map:[
  '####################',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '#........====.......',
  '#...................',
  '#...................',
  '#...................',
  '#...................',
  '####H###############'],obj:[{t:'cp',x:6,y:10},{t:'nurse',x:10,y:5},{t:'heavy',x:16,y:10},{t:'drone',x:14,y:3},{t:'deco',k:'desk',x:11.5,y:10}]},
 '4,0':{bg:'korytarz',name:'PIĘTRO 10 · WYJŚCIE NA DACH',map:[
  '################H###',
  '................H..#',
  '................H..#',
  '................H..#',
  '................H..#',
  '.......====.....H..#',
  '................H..#',
  '................H..#',
  '................H..#',
  '................H..#',
  '####################'],obj:[{t:'heavy',x:6,y:10},{t:'nurse',x:9,y:5},{t:'drone',x:12,y:2},{t:'vent',x:18,y:6.2},{t:'rad',x:12,y:10}]},
 '4,-1':{bg:'dach',name:'DACH',map:[
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '..====........====..',
  '....................',
  '....................',
  '....................',
  '################H###'],obj:[{t:'deco',k:'dish',x:18,y:10},{t:'deco',k:'palarnia',x:7,y:10},{t:'boss',x:10,y:10}]}
};
for(const k in ROOMS){const R=ROOMS[k];if(R.map.length!==ROWS)console.error('rows',k);R.map=R.map.map((r,i)=>{if(r.length!==COLS)console.error('cols',k,i,r.length);return r.padEnd(COLS,'#').slice(0,COLS).split('');});}
const START={rx:0,ry:9,x:90};

/* meble, na które da się wskoczyć: [szerokość blatu, wysokość blatu nad podłogą] */
const DECO_TOP={palarnia:[195,97],ac:[89,63],hut:[104,80],boxes:[84,50],desk:[96,40],cabinet:[38,78],shelf:[56,74],scaf:[110,52]};
const roomAt=(rx,ry)=>ROOMS[rx+','+ry];
function tileAt(px,py){const rx=Math.floor(px/W),ry=Math.floor(py/RH),R=roomAt(rx,ry);if(!R)return '#';const tx=Math.floor((px-rx*W)/T),ty=Math.floor((py-ry*RH)/T);if(ty<0||ty>=ROWS||tx<0||tx>=COLS)return '#';return R.map[ty][tx];}
const solid=c=>c==='#'||c==='^'||c==='v';
/* ---------- stan ---------- */
let g;
function reset(h){g={hero:h,t:0,rx:START.rx,ry:START.ry,cam:{x:START.rx*W,y:START.ry*RH},ride:null,taken:{},check:null,trans:null,bul:[],eb:[],parts:[],wr:[],fx:[],en:[],objs:[],fade:30,deaths:0,msg:'',msgT:0,shake:0,done:false,
  P:{x:START.rx*W+START.x,y:START.ry*RH+10*T,vx:0,vy:0,face:1,ground:false,climb:false,cd:0,hp:100,inv:0,hitT:0,kb:0,anim:'idle',fr:0,at:0,dead:0,clT:0,buf:0,coy:0,drop:0}};
  g.check={rx:g.rx,ry:g.ry,x:g.P.x,y:g.P.y};enterRoom(true);msg('FUNDACJA „NAWALON” — CEL: DACH|drabiny: GÓRA / DÓŁ · zeskok z kratki: DÓŁ + SKOK',220);}
function msg(s,t){g.msg=s;g.msgT=t||90;}
function puff(x,y,c,n){for(let i=0;i<(n||8);i++)g.parts.push({x,y,vx:rnd(-2,2),vy:rnd(-2.5,.5),life:rnd(14,26),c});}
function enterRoom(first){const R=roomAt(g.rx,g.ry),ox=g.rx*W,oy=g.ry*RH;g.en=[];g.eb=[];g.objs=[];g.wr=[];g.fx=[];g.corpse=[];g.papers=[];
  for(const o0 of R.obj){const o={...o0,ty:o0.t},b={...o,tm:0,x:ox+o0.x*T,y:oy+(o0.y||0)*T};
    if(o.ty==='walk')g.en.push({k:'walk',x:b.x,y:b.y,vx:-.7,face:-1,hp:6,flash:0,t:0});
    else if(o.ty==='shoot')g.en.push({k:'shoot',x:b.x,y:b.y,face:-1,hp:8,flash:0,t:rnd(0,60),cd:90});
    else if(o.ty==='drone')g.en.push(mkDrone(b.x,b.y));
    else if(o.ty==='vent')g.en.push({k:'vent',x:b.x,y:b.y,hp:5,flash:0,t:0,st:'hid'});
    else if(o.ty==='nurse')g.en.push({k:'nurse',x:b.x,y:b.y,face:-1,hp:7,flash:0,t:0,cd:60+((Math.random()*40)|0)});
    else if(o.ty==='boss')g.en.push(mkBoss(b.x,b.y));
    else if(o.ty==='heavy')g.en.push({k:'heavy',x:b.x,y:b.y,face:-1,hp:14,flash:0,t:0,st:'walk',vx:-.45,cd:40,wt:0,slow:0});
    else if(o.ty==='cam')g.en.push(mkCam(b.x,b.y,o0.m||'R'));
    else if(o.ty==='chair')g.en.push({k:'chair',x:b.x,y:b.y,face:-1,hp:6,flash:0,t:0,st:'idle',cd:40,vx:0});
    else if(o.ty==='hp'){const id=g.rx+','+g.ry+':'+b.x;if(!g.taken[id]){b.id=id;b.chp=3;b.open=false;b.flash=0;g.objs.push(b);}}/* kebab w skrzynce: 3 strzały, żeby otworzyć */
    else if(o.ty==='ride'){if(!g.ride)g.ride={x:ox+12*T,w:96,py:oy+8*T,y0:oy+8*T,yTop:(g.ry-2)*RH+3*T,st:'wait',t:0,off:0};}
    else if(o.ty==='lift'){b.y0=oy+o.y0*T;b.y1=oy+o.y1*T;b.py=b.y0;b.dir=-1;b.w=96;g.objs.push(b);}
    else if(o.ty==='gurney'){b.x0=ox+o.x0*T;b.x1=ox+o.x1*T;b.px=b.x0;b.dir=1;b.w=104;g.objs.push(b);}
    else if(o.ty==='crumb'){b.st=0;b.w=64;g.objs.push(b);}
    else{if(o.ty==='deco'&&DECO_TOP[o0.k]){const d=DECO_TOP[o0.k];b.w=d[0];b.top=d[1];}g.objs.push(b);}}
  g.spawn={x:g.P.x,y:g.P.y,climb:g.P.climb};
  /* zabezpieczenie: po wejściu nie utknij w ścianie */
  for(let i=0;i<12&&hitSolidRect(g.P.x-PW,g.P.y-PH+2,g.P.x+PW,g.P.y-2);i++)g.P.y-=8;}
/* ---------- kolizje ---------- */
const PW=10,PH=54;/* pół szerokości, wysokość bohatera */
function hitSolidRect(x0,y0,x1,y1){for(let y=Math.floor(y0/T)*T;y<y1;y+=T)for(let x=Math.floor(x0/T)*T;x<x1;x+=T)if(solid(tileAt(x+1,y+1)))return true;return false;}
/* platformy jednokierunkowe: kratki, szczyt drabiny, ruchome */
function oneWayTop(x,yPrev,yNow){for(const xx of [x-PW+2,x+PW-2]){const r=oneWayTop1(xx,yPrev,yNow);if(r!==null&&oneWayTop1(x,yPrev,yNow)===null)return r;}return oneWayTop1(x,yPrev,yNow);}
function ledgeTop(P){const M=24;for(let ty=Math.ceil((P.y-M)/T)*T;ty<P.y;ty+=T){let ok=false;
    for(const x of [P.x-PW+2,P.x,P.x+PW-2]){const c=tileAt(x,ty+1),ca=tileAt(x,ty-T+1);if(c==='='||(c==='H'&&ca!=='H')||(solid(c)&&!solid(ca)))ok=true;}
    if(ok&&!hitSolidRect(P.x-PW,ty-PH,P.x+PW,ty-1))return ty;}
  for(const o of g.objs){if(o.ty==='crumb'&&o.st>=2)continue;if(!o.w)continue;const top=platTop(o),l=platX(o);if(P.x>l-6&&P.x<l+o.w+6&&top<P.y&&top>=P.y-M&&!hitSolidRect(P.x-PW,top-PH,P.x+PW,top-1))return top;}
  return null;}
function oneWayTop1(x,yPrev,yNow){/* zwraca y wierzchołka, jeśli stopy przeszły przez górę platformy */
  for(let y=Math.floor(yPrev/T)*T;y<=yNow+1;y+=T){if(y<yPrev-1)continue;const c=tileAt(x,y+1),ca=tileAt(x,y-T+1);
    if((c==='='||(c==='H'&&ca!=='H'))&&yPrev<=y+.5&&yNow>=y)return y;}
  const Rd=g.ride;if(Rd&&x>Rd.x-4&&x<Rd.x+Rd.w+4&&yPrev<=Rd.py+2&&yNow>=Rd.py-1)return Rd.py;
  for(const o of g.objs){if(o.ty==='crumb'&&o.st>=2)continue;if(!o.w)continue;const top=platTop(o),l=platX(o);if(x>l-4&&x<l+o.w+4&&yPrev<=top+.5+(o.vyPrev>0?o.vyPrev:0)&&yNow>=top)return top;}
  return null;}
function platTop(o){return o.ty==='lift'?o.py:o.ty==='gurney'?o.y-18:o.ty==='deco'?o.y-o.top:o.y;}
function platX(o){return o.ty==='gurney'?o.px:o.x;}
/* ---------- bohater ---------- */
/* ---------- dialog z Prezesem (styl jak w głównej grze) ---------- */
const DIALOG_PREZES={
 l:[['zb','O, Natalia. Jak miło Cie widzieć? Już fajrant?'],['hero','Tak, "szefie". Ale zanim pójdę, muszę załatwić jeszcze jedną rzecz.'],['zb','A co, jeśli można wiedzieć?'],['hero','Ciebie, placku jeden. DAWAJ NA ŚRODEK!']],
 b:[['zb','Witamy nowych podopiecznych!'],['hero','Eee... M-m-mam rentę. Nadam się do Was tam? Natalia mówiła, żeście fajne pee... znaczy sie kumple. I że sie opierdzielacie tam za piniondze,'],['zb','Znajdziemy miejsce dla wszystkich, drogi Badzieju. Ale zanim przyjmiemy Cie w nasze progi, to musimy wykonać... kilka testów.'],['hero','Ale że co?! Jakie testy?! Natalia nic mi nie mówiła! A jak będą za trudne, to ci wypłace loda w kubku, placku.'],['zb','Że jak...?'],['hero','Sklej pizdę, cwelotronie. ŁUTUTUTUTU!']],
 m:[['zb','Witamy nowych podopiecznych! Czy też masz rente?'],['hero','Nie mam.'],['zb','A co masz?'],['hero','Mam zlecenie na ciebie, placku. Ostatnie słowa?'],['zb','KOCHAĆ WSZYSTKICH! NIKOGO NIE OSZCZĘDZAĆ!'],['hero','Ech. Będe potrzebował urlopu na Bahamach po tym wszystkim.']]};
const PREZES_BYE='Miłość zwyciężyyyyyyyyy!';
const POR={};for(const k in A.por)POR[k]=img(A.por[k]);
function dlgTick(){const d=g.dlg,txt=d.L[d.i][1];d.t++;const shown=Math.floor(d.t*1.2);if(shown<txt.length&&d.t%3===0)beep(d.L[d.i][0]==='zb'?420:760,null,.025,.025,'square');
  if(KP.j||KP.f){if(shown<txt.length)d.t=Math.ceil(txt.length/1.2)+1;else{d.i++;d.t=0;if(d.i>=d.L.length){const cb=d.cb;g.dlg=null;if(cb)cb();}}}}
function wrapT(t,w){const out=[];let cur='';for(const wd of t.split(' ')){const tr=cur?cur+' '+wd:wd;if(ctx.measureText(tr).width>w&&cur){out.push(cur);cur=wd;}else cur=tr;}if(cur)out.push(cur);return out;}
function drawDlg(){const d=g.dlg;if(!d)return;const [who,txt]=d.L[d.i],shown=txt.slice(0,Math.floor(d.t*1.2)),h=HERO[g.hero],zb=who==='zb';
  ctx.save();ctx.textBaseline='alphabetic';ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#000';ctx.fillRect(0,0,W,22);
  const bx=14,bh=86,by=H-bh-10,bw=W-28;ctx.fillStyle='#0b0a18';ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle='#fff3dc';ctx.lineWidth=2;ctx.strokeRect(bx+1,by+1,bw-2,bh-2);ctx.strokeStyle='#4a3f7a';ctx.strokeRect(bx+5,by+5,bw-10,bh-10);
  const px=bx+10,py=by+9,ps=bh-18,col=zb?'#8ae8ff':h.c;ctx.fillStyle='#1c1830';ctx.fillRect(px,py,ps,ps);ctx.strokeStyle=col;ctx.strokeRect(px-1,py-1,ps+2,ps+2);
  const im=POR[zb?'zb':g.hero];if(im&&im.complete){ctx.imageSmoothingEnabled=false;ctx.drawImage(im,px,py,ps,ps);}
  ctx.font='8px "Wujas Pixel",monospace';sh(zb?'PREZES':h.name,px+ps+14,by+18,col);
  ctx.font='10px "Wujas Pixel",monospace';wrapT(shown,bw-ps-48).forEach((l,i)=>sh(l,px+ps+14,by+36+i*14,'#fff3dc'));
  if(shown.length>=txt.length&&(g.t>>4)&1){ctx.font='8px "Wujas Pixel",monospace';sh('▶',bx+bw-20,by+bh-14,'#ffd040');}
  ctx.font='7px "Wujas Pixel",monospace';sh((d.i+1)+'/'+d.L.length,bx+bw-40,by+18,'#6a628a');ctx.restore();}
/* ostatnie słowa Prezesa — trzęsący się napis jak „NiEeeEE” Ghosta i pożegnanie BRS-a */
function drawBye(){const e=g.en.find(e=>e.k==='boss');if(!e||e.st!=='dead'||e.wt>150)return;const a=Math.min(1,e.wt/6,(150-e.wt)/15);
  ctx.save();ctx.globalAlpha=a;ctx.font='14px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.textBaseline='alphabetic';const X=W/2,Y=Math.max(40,Math.round(e.y-g.cam.y-100));let x=X-ctx.measureText(PREZES_BYE).width/2;
  for(const ch of PREZES_BYE){const w=ctx.measureText(ch).width,dx=rnd(-1.5,1.5),dy=rnd(-1.5,1.5),cx=x+w/2+dx;ctx.fillStyle='#0a3a50';for(const [ox,oy] of [[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,1],[-1,1],[1,-1]])ctx.fillText(ch,cx+ox,Y+dy+oy);ctx.fillStyle='#ffffff';ctx.fillText(ch,cx,Y+dy);x+=w;}ctx.restore();}
/* poza strzału na drabinie i w powietrzu: skos w górę / w dół / prosto — pocisk wylatuje z lufy tej pozy */
function aimPose(P){const dy=K.u?-1:K.d?1:0;if(P.climb)return dy<0?['up',0]:dy>0?['down',0]:['jump',3];if(!P.ground&&dy)return [dy<0?'up':'down',0];return null;}
function update(){const P=g.P,h=HERO[g.hero];g.t++;if(g.dlg){dlgTick();for(const k in KP)delete KP[k];return;}if(g.msgT>0)g.msgT--;if(g.fade>0)g.fade--;if(g.shake>0)g.shake*=.85;
  if(g.trans){const t=g.trans;t.t++;const k=Math.min(1,t.t/40),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;g.cam.x=t.fx+(t.tx-t.fx)*e;g.cam.y=t.fy+(t.ty-t.fy)*e;P.x+=t.px/40;P.y+=t.py/40;if(P.onRide&&g.ride)g.ride.py+=t.py/40;if(t.t>=40){g.trans=null;enterRoom();}return;}
  objUpdate();
  if(P.dead){P.dead++;if(P.dead>70){const C=g.check;P.dead=0;P.hp=100;P.inv=100;g.rx=C.rx;g.ry=C.ry;g.cam.x=C.rx*W;g.cam.y=C.ry*RH;P.x=C.x;P.y=C.y;P.vx=P.vy=0;P.climb=false;g.ride=null;g.deaths++;g.fade=20;enterRoom();msg('OD CHECKPOINTU',60);}parts();return;}
  if(P.inv>0)P.inv--;if(P.cd>0)P.cd--;if(P.drop>0)P.drop--;
  if(P.stun>0){P.stun--;for(const k in K)K[k]=0;for(const k in KP)KP[k]=0;if(P.stun%3===0)g.parts.push({x:P.x+rnd(-12,12),y:P.y-rnd(10,60),vx:rnd(-1,1),vy:rnd(-1,0),life:6,c:Math.random()<.5?'#8ae8ff':'#ffffff'});}
  const mx=(K.r?1:0)-(K.l?1:0);if(mx)P.face=mx;
  const lc=Math.floor(P.x/T)*T+T/2,onLad=c=>c==='H';
  const ladHere=onLad(tileAt(P.x,P.y-8))||onLad(tileAt(P.x,P.y-30)),ladBelow=onLad(tileAt(P.x,P.y+4));
  if(KP.j)P.buf=7;if(P.buf>0)P.buf--;
  /* ---- wspinaczka ---- */
  if(P.ladCD>0)P.ladCD--;const airGrab=!P.ground&&!(P.ladCD>0)&&ladHere&&!K.d&&P.vy>-3&&Math.abs(P.x-lc)<12;/* skok z platformy na drabinę: łapie sam, w locie */
  if(!P.climb&&P.hitT<=0&&((K.u&&ladHere&&(!K.f||!P.ground)&&!(P.ladCD>0&&!P.ground))||(K.d&&ladBelow&&P.ground)||airGrab)&&Math.abs(P.x-lc)<16){P.climb=true;P.x=lc;P.vx=P.vy=0;if(K.d&&ladBelow&&P.ground)P.y+=6;}
  if(P.climb){const dy=(K.d?1:0)-(K.u?1:0);const shoot=K.f;P.y+=shoot?0:dy*1.8;if(dy&&!shoot)P.clT+=1.8;
    const stillLad=onLad(tileAt(P.x,P.y-4))||onLad(tileAt(P.x,P.y-30))||onLad(tileAt(P.x,P.y+2));
    /* wyjście na szczyt drabiny */
    if(dy<0&&!onLad(tileAt(P.x,P.y-1))&&!solid(tileAt(P.x,P.y-1))&&onLad(tileAt(P.x,P.y+1))){P.y=Math.floor((P.y+1)/T)*T;P.climb=false;P.ground=true;}
    else if(!stillLad){P.climb=false;}
    /* skok z drabiny: z kierunkiem — odbicie w bok, bez kierunku — puszczenie się */
    if(P.buf>0){P.climb=false;P.buf=0;P.ladCD=24;P.vy=mx?-8.2:0;if(mx){P.face=mx;P.ljT=14;}}
    if(dy>0&&solid(tileAt(P.x,P.y+1))){P.climb=false;}
    P.ground=false;
  }else{
    P.vx=P.hitT>0?P.kb:mx*2.6;P.kb*=.85;
    if(P.ground)P.coy=6;else if(P.coy>0)P.coy--;
    if(P.buf>0&&P.coy>0){if(K.d&&standOneWay(P)){P.drop=12;P.y+=3;P.buf=0;P.ground=false;}else{P.vy=-9.4;P.coy=0;P.buf=0;P.ground=false;beep(300,700,.08,.03,'square');}}
    if(P.ljT>0)P.ljT--;else if(!K.j&&P.vy<-3.5)P.vy=-3.5;/* odbicie z drabiny ma pełną wysokość nawet przy krótkim wciśnięciu */
    P.vy=Math.min(9,P.vy+GRAV);
    /* wiatr z wiatraków */
    for(const o of g.objs)if(o.ty==='fan'){const fx=o.x,dir=o.dir,x0=dir<0?fx-o.w*T:fx,x1=dir<0?fx:fx+o.w*T;if(P.x>x0&&P.x<x1&&P.y>o.y-60&&P.y-PH<o.y+70)P.vx+=dir*.9;}
    moveX(P,P.vx);
    const yp=P.y;P.y+=P.vy;
    if(P.vy<0){if(hitSolidRect(P.x-PW,P.y-PH,P.x+PW,P.y-PH+2)){P.y=Math.floor((P.y-PH)/T)*T+T+PH;P.vy=0;}}
    P.ground=false;
    if(P.vy>=0){if(hitSolidRect(P.x-PW,P.y-2,P.x+PW,P.y)){P.y=Math.floor(P.y/T)*T;P.vy=0;P.ground=true;}
      else if(P.drop<=0){const top=oneWayTop(P.x,yp,P.y);if(top!==null){P.y=top;P.vy=0;P.ground=true;}}}
    if(!P.ground&&P.vy>-2&&P.vy<6&&P.drop<=0&&!K.d){const t=ledgeTop(P);if(t!==null){P.y=t;P.vy=0;P.ground=true;}}/* łapanie krawędzi: stopy kawałek pod brzegiem = wskakujesz */
    riding(P);
    const Rd=g.ride;P.onRide=!!(Rd&&P.ground&&Math.abs(P.y-Rd.py)<3&&P.x>Rd.x-4&&P.x<Rd.x+Rd.w+4);
  }
  if(P.hitT>0)P.hitT--;
  /* strzał: poziomo, w górę (GÓRA na ziemi), na drabinie w lewo/prawo */
  /* strzał jak w głównej grze: GÓRA/DÓŁ = po skosie (na ziemi z ruchem, w powietrzu i na drabinie zawsze) */
  if(K.f&&P.cd<=0){P.cd=h.cd;let dx=P.face,dy=0,sx,sy;
    if(P.climb||!P.ground){dy=K.u?-1:K.d?1:0;const ap=aimPose(P)||['jump',P.fr],M=A.heroes[g.hero].meta[ap[0]],mz=M.muz[Math.min(ap[1],M.muz.length-1)]||M.muz[0];sx=P.x+P.face*(mz[0]-(FW/2-4));sy=P.y-(FW-1)+mz[1];}
    else{const an=K.u?'up':(K.d&&mx)?'down':mx?'run':'shoot';dy=an==='up'?-1:an==='down'?1:0;const M=A.heroes[g.hero].meta[an];const mz=M.muz[Math.min(P.fr,M.muz.length-1)]||M.muz[0];sx=P.x+P.face*(mz[0]-(FW/2-4));sy=P.y-(FW-1)+mz[1];}
    const a_=Math.atan2(dy,dx);g.bul.push({x:sx,y:sy,vx:Math.cos(a_)*h.spd,vy:Math.sin(a_)*h.spd,life:70,dmg:h.dmg,rot:a_});
    beep(h.snd[0],h.snd[1],.05,.035,h.snd[2]);P.shotT=10;}
  if(P.shotT>0)P.shotT--;
  hazards(P);
  /* przejścia między pokojami (jak w Mega Manie: ekran przesuwa się o cały pokój) */
  const ox=g.rx*W,oy=g.ry*RH;let dx=0,dy=0;
  if(P.x>ox+W-4)dx=1;else if(P.x<ox+4)dx=-1;else if(P.y-PH/2<oy&&(P.climb||P.vy<0||P.onRide))dy=-1;else if(P.y>oy+RH+2)dy=1;
  if(dx||dy){if(roomAt(g.rx+dx,g.ry+dy)){g.trans={t:0,fx:g.cam.x,fy:g.cam.y,tx:(g.rx+dx)*W,ty:(g.ry+dy)*RH,px:dx*26,py:dy<0?-30:dy>0?20:0};g.rx+=dx;g.ry+=dy;g.bul=[];g.eb=[];if(dy<0)P.climb=onLad(tileAt(P.x,P.y-40))||P.climb;}
    else if(dy>0){hurt(30,true);}else P.x=clamp(P.x,ox+6,ox+W-6);}
  enemies(P);bullets();parts();
  /* animacja */
  const an=P.climb?'climb':P.hitT>0?'hit':!P.ground?'jump':mx?(K.u?'up':K.d?'down':'run'):K.u?'up':P.shotT>0?'shoot':'idle';
  if(an!==P.anim){P.anim=an;P.fr=0;P.at=0;}
  const M=A.heroes[g.hero].meta[an==='climb'?'up':an];if(an==='jump'){P.fr=clamp(Math.floor((P.vy+9.4)/18.8*7),0,7);}else if(an==='up'&&!mx){P.fr=0;}else if(an!=='climb'&&M){if(++P.at>=(an==='run'?4:6)){P.at=0;P.fr=(P.fr+1)%M.n;}}
  for(const k in KP)delete KP[k];}
function standOneWay(P){const c=tileAt(P.x,P.y+2);if(c==='='||(c==='H'&&tileAt(P.x,P.y-T+2)!=='H'))return true;for(const o of g.objs)if(o.w&&Math.abs(platTop(o)-P.y)<2&&P.x>platX(o)-4&&P.x<platX(o)+o.w+4)return true;return false;}
function moveX(P,vx){if(!vx)return;const nx=P.x+vx;if(!hitSolidRect(nx-PW,P.y-PH+2,nx+PW,P.y-2))P.x=nx;else{P.x=vx>0?Math.floor((nx+PW)/T)*T-PW-.01:Math.floor((nx-PW)/T)*T+T+PW+.01;}}
function riding(P){if(!P.ground)return;for(const o of g.objs){if(!o.w||(o.ty==='crumb'&&o.st>=2))continue;const top=platTop(o),l=platX(o);if(Math.abs(P.y-top)<2.5&&P.x>l-4&&P.x<l+o.w+4){P.y=top;if(o.ty==='gurney')moveX(P,o.dir*o.spd);if(o.ty==='crumb'&&o.st===0){o.st=1;o.t2=0;}}}}
/* ---------- obiekty: winda, wózek, kruszejąca kratka ---------- */
function objUpdate(){const P=g.P;
  /* winda towarowa: rusza, gdy na nią wejdziesz; jedzie przez trzy pokoje; spadniesz — wraca na dół */
  const R=g.ride;if(R){R.t++;const on=P.onRide;
    if(R.st==='wait'&&on){R.st='up';msg('JAZDA W GÓRĘ!|drony i kable — ruszaj się po platformie',140);beep(120,240,.6,.05,'sawtooth');}
    if(R.st==='up'){if(on)R.off=0;else if(++R.off>150){R.st='down';}const py=R.py;R.py=Math.max(R.yTop,R.py-.72);if(on&&!g.trans)P.y=R.py;if(R.py<=R.yTop)R.st='top';}
    else if(R.st==='down'){R.py=Math.min(R.y0,R.py+2.5);if(R.py>=R.y0)R.st='wait';}
    else if(on)P.y=R.py;}
  for(const o of g.objs){
    if(o.ty==='cp'&&!o.done&&Math.abs(P.x-o.x)<30&&Math.abs(P.y-o.y)<40&&!P.dead){const C=g.check;if(!(C.rx===g.rx&&C.ry===g.ry)){g.check={rx:g.rx,ry:g.ry,x:o.x,y:o.y};P.hp=100;msg('CHECKPOINT! HP ODNOWIONE',90);beep(600,1200,.25,.05,'triangle');}o.done=true;}
    if(o.ty==='hp'&&o.open&&o.pop>24&&!o.got&&Math.abs(P.x-(o.x+8))<20&&P.y>o.y-30&&P.y-PH<o.y){o.got=true;g.taken[o.id]=1;P.hp=Math.min(100,P.hp+30);msg('KEBAB! +30 HP',60);beep(520,1040,.18,.05,'triangle');}
    if(o.ty==='spawn'){o.tm2=(o.tm2||0)+1;if(o.tm2>=o.every){o.tm2=0;if(g.en.filter(e=>e.k==='drone'&&e.hp>0).length<o.n&&!P.dead){g.en.push(mkDrone(o.x,o.y));puff(o.x,o.y,'#9aff5a',10);}}}
  }
  for(const o of g.objs){o.tm++;
    if(o.ty==='lift'){const py=o.py;o.py+=o.dir*o.spd;if(o.py<o.y1){o.py=o.y1;o.dir=1;}if(o.py>o.y0){o.py=o.y0;o.dir=-1;}o.vyPrev=o.py-py;const P=g.P;if(P.ground&&!P.climb&&Math.abs(P.y-py)<2.5&&P.x>o.x-4&&P.x<o.x+o.w+4){P.y=o.py;}}
    else if(o.ty==='gurney'){o.px+=o.dir*o.spd;if(o.px>o.x1){o.px=o.x1;o.dir=-1;}if(o.px<o.x0){o.px=o.x0;o.dir=1;}}
    else if(o.ty==='crumb'){if(o.st===1){o.t2++;if(o.t2>32){o.st=2;o.t2=0;puff(o.x+32,o.y+6,'#8a9a9a',10);beep(200,60,.2,.05,'noise');}}else if(o.st===2){o.t2++;if(o.t2>180){o.st=0;o.rt=30;}}}
  }}
/* ---------- przeszkody ---------- */
let GOD=false;try{GOD=localStorage.getItem('nawaGod')==='1';}catch(e){}
function hurt(d,pit,force){/* force: jak tramwaj w Łodzi — przebija nietykalność po trafieniu */const P=g.P;if(P.dead||(!pit&&!force&&P.inv>0))return;if(GOD){if(pit){P.x=g.spawn.x;P.y=g.spawn.y;P.vx=P.vy=0;P.climb=!!g.spawn.climb;}else{P.inv=40;P.hitT=10;P.kb=-P.face*2;}return;}/* tryb testowy: bez obrażeń */P.hp-=d;P.inv=70;P.hitT=14;P.kb=-P.face*2.5;g.shake=8;beep(200,80,.15,.06,'square');
  if(P.hp<=0){P.hp=0;P.dead=1;P.climb=false;puff(P.x,P.y-30,'#ff5a5a',16);return;}
  if(pit){P.x=g.spawn.x;P.y=g.spawn.y;P.vx=P.vy=0;P.climb=!!g.spawn.climb;msg('AUĆ! Z POWROTEM',50);}}
function hazards(P){
  /* strzykawki: podłoga (dotyk stopami) i sufit (dotyk głową) — dużo obrażeń i powrót na start pokoju */
  const fl=tileAt(P.x,P.y+2),cl=tileAt(P.x,P.y-PH-2);
  if(fl==='^'&&P.ground)hurt(30,true);else if(cl==='v'&&P.vy<=0&&!P.climb&&hitSolidRect(P.x-PW,P.y-PH-3,P.x+PW,P.y-PH)){hurt(20);P.vy=2;}
  for(const o of g.objs){
    if(o.dead)continue;
    if(o.ty==='rad'&&Math.abs(P.x-(o.x+26))<30&&P.y>o.y-42&&P.y-PH<o.y)hurt(12);
    if(o.ty==='zap'){const on=((o.tm+(o.ph||0))%150)>95;o.on=on;if(on&&g.t%3===0)g.parts.push({x:o.x+rnd(10,38),y:o.y+rnd(14,32),vx:rnd(-1.2,1.2),vy:rnd(-1.5,.5),life:rnd(6,12),c:Math.random()<.5?'#8ae8ff':'#ffffff'});if(on&&Math.abs(P.x-(o.x+24))<26&&P.y>o.y-6&&P.y-PH<o.y+40)hurt(18);}
  }}
/* ---------- wrogowie (placeholder: robol i kanalarz z Piwnicy) ---------- */
/* ---------- nowi wrogowie: mniej ich, ale każdy przeszkadza tam, gdzie gracz jest bezbronny ---------- */
function mkDrone(x,y){return {k:'drone',x,y,hx:x,hy:y,hp:3,flash:0,t:rnd(0,80),st:'hover',vx:0,vy:0};}
function inRoom(x,y){const ox=g.rx*W,oy=g.ry*RH;return {x:clamp(x,ox+20,ox+W-20),y:clamp(y,oy+20,oy+RH-20)};}
/* dron z kroplówką: krąży nad graczem, mruga na czerwono i nurkuje */
function droneAI(e,P){e.t++;
  if(e.st==='hover'){const tg=inRoom(P.x+Math.sin(e.t*.025)*90,Math.max(g.ry*RH+T+22,P.y-PH-70+Math.sin(e.t*.05)*10));/* nie wlatuje w sufit — inaczej z górnej platformy nie da się go zestrzelić */e.vx+=(tg.x-e.x)*.004;e.vy+=(tg.y-e.y)*.004;e.vx*=.94;e.vy*=.94;e.x+=e.vx;e.y+=e.vy;
    if(e.t%150===0&&!P.dead&&Math.hypot(P.x-e.x,P.y-30-e.y)<300){e.st='warn';e.wt=0;beep(1400,1400,.08,.03,'square');}}
  else if(e.st==='warn'){e.wt++;e.x+=rnd(-.6,.6);if(e.wt>=26){e.st='dive';e.wt=0;const dx=P.x-e.x,dy=(P.y-28)-e.y,d=Math.hypot(dx,dy)||1;e.vx=dx/d*4.6;e.vy=dy/d*4.6;beep(600,200,.25,.04,'sawtooth');}}
  else if(e.st==='dive'){e.wt++;e.x+=e.vx;e.y+=e.vy;if(e.wt>40||solid(tileAt(e.x,e.y+6))){e.st='hover';e.vx*=-.3;e.vy=-2;}}
  if(!P.dead&&Math.abs(P.x-e.x)<16&&e.y>P.y-PH-4&&e.y<P.y+4){hurt(14);if(e.st==='dive'){e.st='hover';e.vy=-3;}}}
/* zombie z wentylacji: kratka w ścianie grzechocze i wyskakuje z niej zombie */
function ventAI(e,P){e.t++;
  if(e.k==='vent'){if(e.st==='hid'){if(Math.abs(P.x-e.x)<120&&Math.abs(P.y-30-e.y)<110&&!P.dead){e.st='rattle';e.wt=0;}}
    else if(e.st==='rattle'){if(++e.wt>=28){e.k='zomb';e.cover=true;e.vx=Math.sign(P.x-e.x||1)*2.2;e.vy=-4.5;e.face=Math.sign(e.vx);e.y+=14;puff(e.x,e.y-14,'#7a8a8a',10);beep(160,90,.2,.06,'square');}}return;}
  /* zombie po wyskoczeniu: grawitacja, ląduje i lezie do gracza */
  e.vy=Math.min(8,e.vy+GRAV);const yp=e.y;e.y+=e.vy;let gr=false;
  if(e.vy>=0){if(solid(tileAt(e.x,e.y))){e.y=Math.floor(e.y/T)*T;e.vy=0;gr=true;}else{const top=oneWayTop(e.x,yp,e.y);if(top!==null){e.y=top;e.vy=0;gr=true;}}}
  e.gr=gr;if(gr){/* hipis: nie staje na krawędzi — zbiega z platform i spada; przy ścianie albo gdy gracz jest wyżej, podskakuje */const dir=Math.abs(P.x-e.x)>6?Math.sign(P.x-e.x):e.face,sp=Math.abs(P.x-e.x)<200?1.9:1.2,nx=e.x+dir*sp,wall=tileAt(nx+dir*12,e.y-20)||'.',wall2=tileAt(nx+dir*12,e.y-50)||'.';
    if(!solid(wall)&&!solid(wall2)){e.x=nx;e.vx=dir*sp;e.stk=0;}else{e.vx=0;e.stk=(e.stk||0)+1;}e.face=dir;
    if(!P.dead&&(e.stk>24||(P.y<e.y-50&&Math.abs(P.x-e.x)<90&&e.t%45===0))){e.vy=-7.2;e.vx=dir*2.2;e.stk=0;e.y-=2;beep(500,900,.1,.04,'square');}}else{e.x+=e.vx;if(solid(tileAt(e.x,e.y-20)))e.x-=e.vx;}
  if(e.y>g.ry*RH+RH+80||e.y<g.ry*RH-80){e.hp=0;e.flash=0;}/* wypadł z pokoju (np. szybem drabiny) */
  if(!P.dead&&Math.abs(P.x-e.x)<20&&P.y>e.y-56&&P.y-PH<e.y)hurt(14);}
/* pielęgniarka: strzykawki po łuku; wbite w podłogę zostają chwilę i kłują */
/* pani z HR: zamach (poza rzutu) -> firmowy kubek po łuku -> rozbija się w kałużę kawy, która chwilę parzy */
function nurseAI(e,P){const inR=!P.dead&&Math.abs(P.x-e.x)<400&&Math.abs(P.y-e.y)<220;if(e.cd>32||!e.thr)e.face=P.x<e.x?-1:1;
  if(e.cd===33&&!inR){}else e.cd--;
  if(e.cd===32){e.thr=1;beep(1300,1700,.12,.03,'square');}/* chichot + start animacji rzutu (8 klatek x 4) */
  if(e.cd===8){const fl=48,gg=.22,sx=e.x+e.face*26,sy=e.y-58,dx=P.x-sx,dy=(P.y-8)-sy;g.eb.push({x:sx,y:sy,vx:dx/fl,vy:(dy-.5*gg*fl*fl)/fl,g:gg,life:240,syr:true,mug:true,rot:0});beep(700,300,.08,.03,'triangle');}
  if(e.cd<=0){e.cd=115;e.thr=0;}
  if(!P.dead&&Math.abs(P.x-e.x)<20&&P.y>e.y-60&&P.y-PH<e.y)hurt(12);}
/* fotel-kamikaze: przyczaja się, trzęsie i z rozpędu wjeżdża w gracza */
function chairAI(e,P){if(e.cd>0)e.cd--;
  if(e.st==='idle'){if(e.cd<=0&&!P.dead&&Math.abs(P.y-e.y)<40&&Math.abs(P.x-e.x)<330){e.st='warn';e.wt=0;e.face=Math.sign(P.x-e.x)||-1;}}
  else if(e.st==='warn'){if(++e.wt>=22){e.st='roll';e.vx=e.face*5.6;beep(220,520,.3,.05,'sawtooth');}}
  else if(e.st==='roll'){const nx=e.x+e.vx,ahead=tileAt(nx+e.face*10,e.y+4),wall=tileAt(nx+e.face*10,e.y-12);
    if(solid(wall)||!(solid(ahead)||ahead==='='||ahead==='H')){e.st='idle';e.cd=70;e.vx=0;puff(e.x+e.face*10,e.y-10,'#8a8a8a',6);}else{e.x=nx;if(e.t%3===0)g.parts.push({x:e.x-e.face*8,y:e.y-2,vx:-e.face,vy:-.5,life:10,c:'#5a5a5a'});}}
  if(!P.dead&&Math.abs(P.x-e.x)<22&&P.y>e.y-46&&P.y-PH<e.y&&e.st==='roll'){hurt(15);P.kb=e.face*6;P.hitT=18;}}
/* kamera-działko: m = ściana montażu: R (prawa ściana, celuje w lewo), L (lewa, w prawo), T (sufit, w dół) */
const CAMROT={R:[1,0,0,1],L:[-1,0,0,1],T:[0,-1,1,0]};/* macierz lokalne->świat: [a,b,c,d] => X=a*x+c*y, Y=b*x+d*y */
function camPt(e,lx,ly){const m=CAMROT[e.m];return [e.x+m[0]*lx+m[2]*ly,e.y+m[1]*lx+m[3]*ly];}
function mkCam(x,y,m){const e={k:'cam',x,y,m,hp:4,flash:0,t:rnd(0,60),st:'scan',wt:0,cd:40,ax:0,ay:0};[e.bx,e.by]=camPt(e,-24,-9);return e;}
function camLOS(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/12);for(let i=1;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(solid(tileAt(x,y)))return false;}return true;}
function camAI(e,P){const [mx,my]=camPt(e,-36,4),tx=P.x,ty=P.y-30,dx=tx-mx,dy=ty-my,d=Math.hypot(dx,dy)||1,m=CAMROT[e.m],fx=-m[0],fy=-m[1];
  const sees=!P.dead&&d<400&&(dx*fx+dy*fy)/d>.45&&camLOS(mx,my,tx,ty);
  if(e.st==='scan'){if(--e.cd<=0&&sees){e.st='warn';e.wt=0;beep(1200,1200,.06,.03,'square');}}
  else if(e.st==='warn'){e.wt++;if(e.wt<=24){e.ax=dx/d;e.ay=dy/d;}if(!sees&&e.wt<12){e.st='scan';e.cd=20;}
    if(e.wt>=34){g.eb.push({x:mx,y:my,vx:e.ax*3.8,vy:e.ay*3.8,life:220});beep(520,180,.1,.05,'square');e.st='fire';e.wt=0;}}
  else if(e.st==='fire'){if(++e.wt>=12){e.st='scan';e.cd=70;}}}
/* korpoludek: chodzi z laptopem; widzi cię na swojej wysokości przed sobą -> chwila zaskoczenia -> szarża aż do ściany/krawędzi -> otumanienie */
function korpoBlocked(e,dir){const nx=e.x+dir*14,ahead=tileAt(nx,e.y+4),wall=tileAt(nx,e.y-20);return solid(wall)||!(solid(ahead)||ahead==='='||ahead==='H');}
function korpoAI(e,P){e.st=e.st||'walk';
  if(e.st==='walk'){if(korpoBlocked(e,Math.sign(e.vx)))e.vx*=-1;else e.x+=e.vx;e.face=Math.sign(e.vx);
    if(!P.dead&&Math.abs(P.y-e.y)<40&&Math.abs(P.x-e.x)<300&&Math.sign(P.x-e.x)===e.face&&camLOS(e.x,e.y-40,P.x,P.y-40)){e.st='spot';e.wt=0;beep(700,1100,.08,.04,'square');}}
  else if(e.st==='spot'){e.wt++;e.face=P.x<e.x?-1:1;if(e.wt>=22){e.st='run';e.vx=e.face*4.2;e.wt=0;beep(300,120,.15,.05,'sawtooth');}}
  else if(e.st==='run'){e.wt++;if(korpoBlocked(e,e.face)||(e.wt>20&&(P.x-e.x)*e.face<-140)){e.st='daze';e.wt=0;g.shake=Math.max(g.shake||0,2);puff(e.x+e.face*14,e.y-30,'#d8d8d8',8);beep(120,60,.12,.06,'square');}
    else{e.x+=e.vx;if(e.wt%4===0)g.parts.push({x:e.x-e.face*10,y:e.y-2,vx:-e.face*rnd(.3,1),vy:-rnd(.2,.8),life:16,c:'#8a8f96'});}}
  else if(e.st==='daze'){if(++e.wt>=45){e.st='walk';e.vx=e.face*.7;}}
  if(!P.dead&&Math.abs(P.x-e.x)<20&&P.y>e.y-64&&P.y-PH<e.y)hurt(e.st==='run'?25:15);}
/* agent ochrony: patroluje; widzi cię -> celuje -> seria 2 strzałów; na nadlatującą kulę czasem robi unik odchyleniem (kule przelatują) */
function agentAI(e,P){if(!e.st){e.st='walk';e.vx=.6*(e.face||-1);e.dcd=0;e.shots=0;}
  const mx=e.x+e.face*41,my=e.y-48,sees=!P.dead&&Math.abs(P.x-e.x)<420&&Math.abs((P.y-30)-my)<180&&camLOS(e.x,my,P.x,P.y-30);
  if(e.dcd>0)e.dcd--;
  if(e.st!=='dodge'&&e.dcd<=0){for(const b of g.bul){if(Math.abs(b.y-(e.y-40))<36&&(e.x-b.x)*Math.sign(b.vx)>0&&Math.abs(e.x-b.x)<90){if(Math.random()<.55){e.st='dodge';e.wt=0;beep(220,90,.25,.04,'sine');e.dcd=150;}else e.dcd=25;break;}}}
  if(e.st==='walk'){if(e.cd>0)e.cd--;if(korpoBlocked(e,Math.sign(e.vx)))e.vx*=-1;else e.x+=e.vx;e.face=Math.sign(e.vx);if(sees&&e.cd<=0){e.st='aim';e.wt=0;e.face=P.x<e.x?-1:1;}}
  else if(e.st==='aim'){e.face=P.x<e.x?-1:1;if(++e.wt>=18){if(sees){e.st='fire';e.wt=0;}else{e.st='walk';e.cd=30;e.vx=.6*e.face;}}}
  else if(e.st==='fire'){e.wt++;if(e.wt===4){const dx=P.x-mx,dy=(P.y-30)-my,d=Math.hypot(dx,dy)||1;g.eb.push({x:mx,y:my,vx:dx/d*3.8,vy:dy/d*3.8,life:200});beep(400,160,.1,.04,'square');e.shots++;}
    if(e.wt>=24){if(e.shots<2&&sees){e.wt=0;e.face=P.x<e.x?-1:1;}else{e.st='walk';e.cd=80;e.shots=0;e.vx=.6*e.face;}}}
  else if(e.st==='dodge'){if(++e.wt>=40){e.st='aim';e.wt=8;}}
  if(!P.dead&&e.st!=='dodge'&&Math.abs(P.x-e.x)<20&&P.y>e.y-64&&P.y-PH<e.y)hurt(12);}
/* goryl ochrony: tarcza z przodu odbija kule na wysokości tułowia (trafiaj w hełm z góry albo w plecy); z bliska: zamach -> wypad z paralizatorem -> odsłonięty */
const GS=94/71;/* goryl rysowany w skali karka z Łodzi (94 px) */
function heavyAI(e,P){const dx=P.x-e.x,same=Math.abs(P.y-e.y)<60,near=!P.dead&&Math.abs(dx)<360&&same;if(e.slow>0)e.slow--;if(e.cd>0)e.cd--;
  if(e.st==='walk'){if(near)e.face=dx<0?-1:1;const v=(near?e.face*.5:e.vx)*(e.slow>0?.25:1);if(korpoBlocked(e,Math.sign(v)||e.face)){if(!near)e.vx*=-1;}else e.x+=v;if(!near)e.face=Math.sign(e.vx)||e.face;
    if(near&&Math.abs(dx)<170&&e.cd<=0){e.st='wind';e.wt=0;beep(90,140,.35,.05,'sawtooth');}}
  else if(e.st==='wind'){e.face=dx<0?-1:1;e.wt++;if(e.wt%3===0)g.parts.push({x:e.x-e.face*26+rnd(-4,4),y:e.y-86+rnd(-4,4),vx:rnd(-1,1),vy:rnd(-1.5,0),life:8,c:Math.random()<.5?'#8ae8ff':'#ffffff'});if(e.wt>=26){e.st='lunge';e.wt=0;beep(1400,300,.2,.05,'square');}}
  else if(e.st==='lunge'){e.wt++;if(!korpoBlocked(e,e.face))e.x+=e.face*4.6;if(e.wt%2===0)g.parts.push({x:e.x+e.face*54,y:e.y-50+rnd(-3,3),vx:e.face*rnd(.5,2),vy:rnd(-1,1),life:7,c:Math.random()<.5?'#8ae8ff':'#ffffff'});
    if(!P.dead&&Math.abs(P.x-(e.x+e.face*32))<32&&P.y>e.y-88&&P.y-PH<e.y&&P.inv<=0){hurt(20);if(!GOD)P.stun=45;g.shake=10;beep(1800,200,.3,.06,'square');}
    if(e.wt>=20){e.st='recover';e.wt=0;}}
  else if(e.st==='recover'){if(++e.wt>=46){e.st='walk';e.cd=70;}}
  if(!P.dead&&e.st!=='lunge'&&Math.abs(P.x-e.x)<30&&P.y>e.y-88&&P.y-PH<e.y)hurt(14);}

/* ================= BOSS: ZŁOBASTIAN ZWARCIOCH-ZIMOSKI =================
   prezes fundacji, cyborg na lewitującym fotelu, głowa = monitor CRT z minkami (rysowane w kodzie).
   cykl: lot -> salwa kul elektrycznych -> lot -> BURZA (schowaj się pod wiatą) / ZWARCIE (podłoga pod prądem, wskocz wyżej) -> ...
   faza 2 (<50% HP): szybszy, szersze salwy, podczas zwarcia dalej strzela. */
const BOSS_HP=220;
function mkBoss(x,y){return {k:'boss',x:x,y:y-260,hp:1,bhp:BOSS_HP,flash:0,t:0,st:'intro',wt:0,tx:x,ty:y,face:'smug',hurtT:0,cyc:0,bolts:[],zap:0,zapW:0,dead:0,vx:0,vy:0};}
function bossRoom(){return {ox:g.rx*W,oy:g.ry*RH,fy:g.ry*RH+10*T};}
function shelter(){return g.objs.find(o=>o.ty==='deco'&&o.k==='palarnia');}
function underShelter(P){const s=shelter();if(!s)return false;return P.x>s.x+16&&P.x<s.x+s.w-16&&P.y-PH>s.y-s.top+2;}
function bossGo(e,st){e.st=st;e.wt=0;}
/* rajd: tor naprzemiennej sinusoidy między podłogą a wysokością kratownic; kolejne rajdy w przeciwnej fazie */
/* fala dopasowana do dachu: grzbiety nad lewą kratownicą (x≈128) i prawą+klimą (x≈514), dolina pod wiatą (x≈321); faza π odwraca */
const RALLY_A=100;function rallyY(e,x){const {ox,fy}=bossRoom();const f=(1+Math.cos(2*Math.PI*(x-ox-128)/386+e.ph))/2;return fy-40-RALLY_A*f*f;}/* f² = płaskie doliny, żeby dach wiaty/kratownica przy niskim przejeździe naprawdę chroniły */
function rallyPrep(e){const {ox}=bossRoom();e.x0=e.x;e.x1=e.dir<0?ox+62:ox+W-62;e.ph=((e.rN=(e.rN||0)+1)%2)*Math.PI;}
function bossPick(e){const {ox,oy}=bossRoom(),p2=e.bhp<BOSS_HP/2;e.tx=ox+rnd(90,550);e.ty=oy+rnd(100,175);bossGo(e,'move');e.mvT=p2?40:60;}
function bossAI(e,P){const {ox,oy,fy}=bossRoom(),p2=e.bhp<BOSS_HP/2,sp=p2?3.2:2.3;e.wt++;if(e.hurtT>0)e.hurtT--;
  const fly=(tx,ty,k)=>{const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);if(d>1){const v=Math.min(d*.08,(k||sp));e.x+=dx/d*v;e.y+=dy/d*v;}return d;};
  if(e.st!=='dead')e.face=P.x<e.x?-1:1;
  if(e.st==='intro'){e.emo='smug';e.face=P.x<e.x?-1:1;fly(ox+W/2,oy+120,2);if(e.wt===95&&!e.talked){e.talked=1;P.vx=0;g.bul=[];g.dlg={L:DIALOG_PREZES[g.hero]||DIALOG_PREZES.m,i:0,t:0,cb:()=>{g.bossBanner=220;beep(80,40,1.2,.08,'sawtooth');}};}if(e.wt>=190){bossPick(e);}return;}
  if(e.st==='dead'){/* ginie na dobre: animacja rozpadu, fotel siada na dachu i zostaje jako dymiący wrak */const ty=fy-62;if(e.wt<40){e.y+=Math.sin(e.wt*.7)*.6;e.x+=rnd(-1,1);}else{e.vy=Math.min(5,(e.vy||0)+.2);e.y=Math.min(ty,e.y+e.vy);if(e.y>=ty&&!e.landed){e.landed=1;boom(e.x,fy-20,1.2);g.shake=10;beep(70,30,.5,.1,'sawtooth');}}
    /* seria wielkich eksplozji jak po BRS-ie: lekkie wstrząsy przez całą serię, mocniejsze przy każdym huku, finał tuż przed złomem */
    if(e.wt>=8&&e.wt<248)g.shake=Math.max(g.shake||0,1.6);
    if(e.wt%9===1&&e.wt>=8&&e.wt<240){xboom(Math.random()<.6?'fire':'debris',e.x+rnd(-55,55),e.y+rnd(-60,25),.55+Math.random()*.4);g.shake=Math.max(g.shake,3.2);beep(rnd(70,160),30,.3,.07,'sawtooth');}
    if(e.wt===50||e.wt===100||e.wt===150||e.wt===200){xboom('column',e.x+(e.wt%100===50?-55:55)+rnd(-15,15),fy+2,1.1);g.shake=Math.max(g.shake,4.5);beep(60,30,.5,.1,'sawtooth');}
    if(e.wt===246){xboom('fire',e.x,e.y-10,2.2);xboom('debris',e.x,e.y-10,1.6,4);g.stormFlash=10;g.shake=9;beep(50,25,.9,.14,'sawtooth');}
    if(e.wt>250&&e.wt%11===0)g.parts.push({x:e.x+rnd(-50,50),y:fy-rnd(8,40),vx:rnd(-.6,.6),vy:-rnd(.8,1.8),life:14,c:Math.random()<.5?'#ffffff':'#8ae8ff'});/* iskry ze złomu */
    if(e.wt===320){msg('PREZES ODŁĄCZONY OD SIECI|zarząd fundacji Nawalon rozwiązany',260);}if(e.wt>=540){g.done=true;}return;}
  if(!['rev','dash','dazed'].includes(e.st))e.y+=Math.sin(e.t*.07)*.35;if(p2&&e.t%5===0)g.parts.push({x:e.x-e.face*44+rnd(-4,4),y:e.y-10,vx:-e.face*rnd(.3,1),vy:-rnd(.6,1.4),life:22,c:Math.random()<.6?'#4a4a52':'#ff8a30'});
  if(e.st==='move'){e.emo=p2?'sweat':'smug';if(fly(e.tx,e.ty)<4||e.wt>e.mvT+60){e.cyc++;const c=e.cyc%4;bossGo(e,c===1||c===3?'shoot':c===0?'land':(e.lastBig==='storm'?'zap':'storm'));}}
  else if(e.st==='land'){e.emo='grin';/* RAJD: ląduje przy murku dalej od gracza */if(e.wt===1){e.dir=P.x<ox+W/2?-1:1;e.lx=e.dir<0?ox+W-70:ox+70;e.dash=0;}
    e.face=e.dir;if(fly(e.lx,e.ph0=fy-40,4.5)<4||e.wt>90){bossGo(e,'rev');boom(e.x,fy-8,.7);g.shake=6;beep(70,50,.3,.08,'sawtooth');}}
  else if(e.st==='rev'){e.emo='grin';e.face=e.dir;e.x+=rnd(-1,1);if(e.x0!==undefined&&e.wt>1)e.y+=(rallyY(e,e.x0)-e.y)*.15;if(e.wt===1){rallyPrep(e);msg('RAJD PO DACHU!',60);}if(e.wt%10===0)beep(80+e.wt*6,120+e.wt*6,.12,.05,'sawtooth');
    if(e.wt%3===0)g.parts.push({x:e.x-e.dir*58,y:fy-16+rnd(-4,4),vx:-e.dir*rnd(1,3),vy:rnd(-1,0),life:12,c:Math.random()<.5?'#4a4a52':'#ff8a30'});
    if(e.wt>=55){bossGo(e,'dash');e.dash++;beep(200,900,.4,.08,'sawtooth');}}/* ~0,9 s ostrzeżenia jak tramwaj */
  else if(e.st==='dash'){e.emo='evil';e.face=e.dir;e.x+=e.dir*(p2?10:9);e.y=rallyY(e,e.x);g.shake=Math.max(g.shake||0,3);if(e.wt%2===0)g.parts.push({x:e.x-e.dir*56,y:fy-12+rnd(-6,6),vx:-e.dir*rnd(1,3),vy:rnd(-1,.5),life:10,c:'#8ae8ff'});
    if(!P.dead&&Math.abs(P.x-e.x)<52&&P.y>e.y-50&&P.y-PH<e.y+34&&!(e.hitP>0)){hurt(40,false,true);if(!GOD)P.stun=34;P.kb=-e.dir*-6;e.hitP=40;g.shake=18;msg('POTRĄCONY PRZEZ PREZESA!',70);beep(80,40,.5,.12,'sawtooth');}if(e.hitP>0)e.hitP--;
    const wall=e.dir<0?ox+60:ox+W-60;if((e.dir<0&&e.x<=ox+62)||(e.dir>0&&e.x>=ox+W-62)){e.x=e.dir<0?ox+62:ox+W-62;e.dir*=-1;
      for(let i=0;i<3;i++)boom(e.x+e.dir*40+rnd(-10,10),fy-30+rnd(-20,10),1,i*4);g.shake=16;beep(60,30,.6,.1,'sawtooth');
      if(p2&&e.dash<2){bossGo(e,'rev');e.wt=20;rallyPrep(e);}else bossGo(e,'dazed');}}
  else if(e.st==='dazed'){e.emo='dizzy';e.y+=(fy-40-e.y)*.12;if(e.wt%6===0)g.parts.push({x:e.x+rnd(-30,30),y:e.y-40,vx:rnd(-.5,.5),vy:-rnd(.5,1.5),life:20,c:Math.random()<.5?'#4a4a52':'#ffd040'});if(e.wt>=(p2?80:110))bossPick(e);}
  else if(e.st==='shoot'){e.emo='evil';const n=p2?5:3,gap=p2?14:20,vol=p2?4:3;
    if(e.wt%gap===0&&e.wt/gap<vol&&!P.dead){const mx=e.x+e.face*55,my=e.y-10,a0=Math.atan2((P.y-30)-my,P.x-mx);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.22;g.eb.push({x:mx,y:my,vx:Math.cos(a)*3.1,vy:Math.sin(a)*3.1,life:260,orb:true,pass:true});}beep(900,300,.12,.05,'square');for(let i=0;i<5;i++)g.parts.push({x:mx,y:my,vx:rnd(-2,2),vy:rnd(-2,2),life:8,c:'#8ae8ff'});}
    if(e.x<ox+60||e.x>ox+W-60)fly(ox+W/2,e.y,1);else fly(P.x+(P.x<e.x?170:-170),oy+rnd(100,160),1.2);
    if(e.wt>gap*vol+30)bossPick(e);}
  else if(e.st==='storm'){e.lastBig='storm';e.emo='angry';fly(ox+W/2,oy+92,3);const WARN=55,DUR=p2?190:160;/* ostrzeżenie jak tramwaj w Łodzi: ~0,9 s */
    if(e.wt===1){msg('BURZA!|schowaj się pod wiatą',WARN+20);beep(60,40,1.4,.08,'sawtooth');}
    if(e.wt<WARN){if(e.wt%14===0){g.stormFlash=6;beep(1500,1500,.08,.05,'square');}}
    else if(e.wt<WARN+DUR){const k=e.wt-WARN;if(k%(p2?5:7)===0)bossBolt(e,ox+rnd(10,W-10));if(k%28===0&&!P.dead)bossBolt(e,P.x+rnd(-6,6),true);}
    else bossPick(e);
    g.storm=e.wt<WARN?Math.min(1,e.wt/25):e.wt<WARN+DUR?1:Math.max(0,1-(e.wt-WARN-DUR)/20);}
  else if(e.st==='zap'){e.lastBig='zap';e.emo='grin';const WARN=55,DUR=p2?170:150;/* ~0,9 s na ucieczkę w górę */fly(ox+W/2+Math.sin(e.wt*.03)*200,fy-150,2.4);
    if(e.wt===1){msg('ZWARCIE!|podłoga pod prądem — wskocz wyżej',WARN+20);beep(200,1200,.8,.05,'square');}if(e.wt<WARN&&e.wt%14===0)beep(1500,1500,.08,.05,'square');
    e.zap=e.wt<WARN?1:e.wt<WARN+DUR?2:0;
    if(e.zap===2){if(e.zt>0)e.zt--;if(P.ground&&!P.dead&&Math.abs(P.y-fy)<3&&!P.climb&&!(e.zt>0)){hurt(26,false,true);e.zt=40;if(!GOD)P.stun=24;g.shake=10;for(let i=0;i<4;i++)g.parts.push({x:P.x+rnd(-10,10),y:P.y-rnd(0,40),vx:rnd(-1,1),vy:rnd(-2,0),life:8,c:'#8ae8ff'});}
      if(p2&&e.wt%40===0&&!P.dead){const mx=e.x,my=e.y,a0=Math.atan2((P.y-30)-my,P.x-mx);for(let i=0;i<3;i++){const a=a0+(i-1)*.25;g.eb.push({x:mx,y:my,vx:Math.cos(a)*2.8,vy:Math.sin(a)*2.8,life:240,orb:true,pass:true});}}
      if(e.wt%6===0)beep(rnd(120,220),60,.05,.02,'square');}
    if(e.wt>=WARN+DUR){e.zap=0;bossPick(e);}}
  // kolizja z ciałem
  if(e.st!=='dash'&&e.st!=='dazed'&&!P.dead&&Math.abs(P.x-e.x)<46&&P.y>e.y-52&&P.y-PH<e.y+40)hurt(15);
  e.x=Math.max(ox+40,Math.min(ox+W-40,e.x));}
function bossBolt(e,x,aimed){const s=shelter(),{oy,fy}=bossRoom();let y1=fy;if(s&&x>s.x+4&&x<s.x+s.w-4)y1=s.y-s.top+3;const P=g.P;
  e.bolts.push({x,y1,t:10,seed:Math.random()*999});g.stormFlash=3;beep(rnd(300,600),40,.15,.05,'sawtooth');for(let i=0;i<5;i++)g.parts.push({x:x+rnd(-6,6),y:y1-2,vx:rnd(-2,2),vy:rnd(-3,-.5),life:10,c:Math.random()<.5?'#ffffff':'#8ae8ff'});
  if(!P.dead&&Math.abs(P.x-x)<16&&!underShelter(P)&&P.y>oy){if(aimed){hurt(34,false,true);if(!GOD)P.stun=30;g.shake=14;}else hurt(20);}}
function bossHit(e,b){if(e.st==='intro'||e.st==='dead')return false;if(Math.abs(b.x-e.x)<50&&b.y>e.y-60&&b.y<e.y+40){e.bhp-=b.dmg*(e.st==='dazed'?2:1);if(e.st==='dazed'&&g.t%6===0)g.parts.push({x:b.x,y:b.y,vx:rnd(-1,1),vy:-1.5,life:14,c:'#ffd040'});e.flash=3;e.hurtT=14;b.life=0;
  if(e.bhp<=0){e.bhp=0;bossGo(e,'dead');e.zap=0;g.storm=0;g.eb=[];beep(60,20,2,.1,'sawtooth');}else if(e.bhp<BOSS_HP/2&&!e.p2){e.p2=1;msg('PREZES SIĘ WKURZYŁ',90);boom(e.x,e.y,1.2);g.shake=8;}return true;}return false;}
/* --- rysowanie bossa (placeholder: fotel-poduszkowiec, frak z muchą, monitor CRT) --- */
function crtFace(x,y,emo,t){/* ekran 24x18, piksel 2 */const G=emo==='bsod'?'#ffffff':emo==='angry'||emo==='evil'?'#ff6a6a':'#9aff9a';
  ctx.fillStyle=emo==='bsod'?'#1030b0':'#061a10';ctx.fillRect(x,y,24,18);
  const px=(a,b,w,h)=>{ctx.fillStyle=G;ctx.fillRect(x+a*2,y+b*2,(w||1)*2,(h||1)*2);};
  if(emo==='bsod'){px(2,1);px(2,3);px(5,2,1,1);px(6,1,1,1);px(6,3,1,1);ctx.fillStyle='#fff';ctx.fillRect(x+3,y+12,18,1);ctx.fillRect(x+3,y+15,12,1);}
  else if(emo==='hurt'){px(2,2);px(4,2);px(3,3);px(2,4);px(4,4);px(7,2);px(9,2);px(8,3);px(7,4);px(9,4);px(3,7,6,1);}
  else{const blink=(t%140)<5;
    if(emo==='angry'||emo==='evil'){px(2,1,2,1);px(3,2);px(9,1,-0,0);px(8,1,2,1);px(8,2);}
    if(!blink){px(3,3,1,emo==='grin'?1:2);px(8,3,1,emo==='grin'?1:2);}else{px(2,4,2,1);px(7,4,2,1);}
    if(emo==='smug'){px(3,7,6,1);px(9,6);}
    else if(emo==='evil'){px(2,6);px(3,7,6,1);px(9,6);px(4,8,4,0);}
    else if(emo==='angry'){px(3,7,6,1);px(2,8);px(9,8);}
    else if(emo==='grin'){px(2,6,8,1);px(3,7,6,1);px(4,8,4,1);}
    else if(emo==='dizzy'){const k=(t>>3)&1;ctx.fillStyle='#061a10';ctx.fillRect(x,y,24,10);px(2,2+k);px(3,1+k);px(4,2+k);px(3,3+k);px(7,2+1-k);px(8,1+1-k);px(9,2+1-k);px(8,3+1-k);px(3,7);px(4,8);px(5,7);px(6,8);px(7,7);px(8,8);}
    else if(emo==='sweat'){px(3,7,2,1);px(5,8,2,1);px(7,7,2,1);if((t>>4)&1){ctx.fillStyle='#8ae8ff';ctx.fillRect(x+21,y+2+((t>>2)&3),2,3);}}}
  ctx.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<18;i+=2)ctx.fillRect(x,y+i,24,1);}
const BOSS_SCR=[[-2.9,-41.2,12.6,13.9],[-9.2,-41.2,13,14.3],[-12.6,-41.2,13,13.9],[-15.1,-41.6,12.6,13.9],[-27.3,-37.8,14.3,12.6],[-26.9,-38.2,11.8,13.9]];
const ZB={fw:150,fh:150,ax:75,ay:80,row:{idle:0,shoot:1,storm:2,stun:3,hit:4,death:5}};/* arkusz Złobastiana (SpriteCook): rzędy animacji, klatka 150×150, środek postaci = (75,80) */
function zbFrame(e){const p2=e.bhp<BOSS_HP/2;
  if(e.st==='dead')return ['death',Math.min(9,Math.floor(e.wt/22))];
  if(e.st==='dazed')return ['stun',(e.wt>>2)%6];
  if(e.st==='shoot'){const gap=p2?14:20,vol=p2?4:3;if(e.wt<gap*vol+6){const k=e.wt%gap;return ['shoot',Math.min(5,Math.floor(k*6/Math.min(gap,18)))];}return ['idle',(e.t>>3)%6];}
  if(e.st==='storm'){const WARN=55,DUR=p2?190:160;if(e.wt<WARN)return ['storm',Math.min(3,Math.floor(e.wt/14))];if(e.wt<WARN+DUR)return ['storm',3+((e.wt>>2)%3)];return ['storm',Math.min(7,6+((e.wt-WARN-DUR)>>3))];}
  if(e.st==='zap'){const WARN=55;if(e.wt<WARN)return ['storm',Math.min(3,Math.floor(e.wt/14))];return ['storm',3+((e.wt>>2)%3)];}
  return ['idle',(e.t>>3)%6];}
function zbRing(e,x,y){if(e.st==='dead')return;const t=e.t,dash=e.st==='dash'||e.st==='rev',w=(dash?40:30)+((t>>2)&1)*2,yy=y+56;/* pierścień energii pod fotelem — rysowany w grze */
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(138,232,255,.18)';ctx.beginPath();ctx.ellipse(x,yy,w+8,7,0,0,6.3);ctx.fill();ctx.strokeStyle='rgba(138,232,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,yy,w,4.5,0,0,6.3);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,yy,w-6,3,0,0,6.3);ctx.stroke();
  if(t%3===0)for(let i=0;i<2;i++){const a=Math.random()*6.3;ctx.fillStyle=Math.random()<.5?'#ffffff':'#8ae8ff';ctx.fillRect(Math.round(x+Math.cos(a)*w),Math.round(yy+Math.sin(a)*4+rnd(0,6)),1,2);}ctx.restore();}
function drawBossSprite(e,x,y){const im=SP.zlob,f=e.face||-1;const [an,fr]=zbFrame(e);
  if(e.st==='dead'&&e.wt>=250&&SP.zwreck.complete){/* po wielkim wybuchu zostaje sam złom (jak wrak BRS-a) */const w=SP.zwreck,fy=bossRoom().fy-g.cam.y;ctx.save();ctx.scale(1,1);ctx.translate(Math.round(x),Math.round(fy));ctx.scale(-f,1);ctx.drawImage(w,-Math.round(w.width/2),-w.height+2);ctx.restore();return;}
  if(e.st==='dash'){ctx.save();ctx.globalAlpha=.35;for(let k=1;k<=3;k++){ctx.save();ctx.translate(x-e.dir*k*16,y);ctx.scale(-f,1);ctx.rotate(-.1);ctx.drawImage(im,0,0,ZB.fw,ZB.fh,-ZB.ax,-ZB.ay,ZB.fw,ZB.fh);ctx.restore();ctx.globalAlpha*=.6;}ctx.restore();}
  zbRing(e,x,y);
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(-f,1);if(e.st==='dash')ctx.rotate(-.1);else if(e.st==='rev')ctx.rotate(-.04+.02*Math.sin(e.wt));
  if(e.flash>0)ctx.filter='brightness(2.5)';else if(e.hurtT>10&&e.st!=='dead')ctx.filter='brightness(1.4)';
  ctx.drawImage(im,fr*ZB.fw,ZB.row[an]*ZB.fh,ZB.fw,ZB.fh,-ZB.ax,-ZB.ay,ZB.fw,ZB.fh);ctx.restore();}
function drawBoss(e,x,y){if(SP.zlob&&SP.zlob.complete)return drawBossSprite(e,x,y);const t=e.t,f=e.face||1,fl=e.flash>0;
  ctx.save();ctx.translate(x,y);if(fl)ctx.filter='brightness(2.5)';
  // dysze pod fotelem
  for(const dx of[-16,16]){const h=8+((t>>1)&3)*2+(e.st==='move'?4:0);ctx.fillStyle='rgba(138,232,255,.35)';ctx.fillRect(dx-5,30,10,h+4);ctx.fillStyle='#8ae8ff';ctx.fillRect(dx-3,30,6,h);ctx.fillStyle='#fff';ctx.fillRect(dx-1,30,2,h-3);}
  ctx.scale(f,1);
  // fotel: podstawa, oparcie, podłokietniki
  ctx.fillStyle='#000';ctx.fillRect(-32,14,64,18);ctx.fillStyle='#4a5260';ctx.fillRect(-31,15,62,15);ctx.fillStyle='#ffd040';ctx.fillRect(-31,26,62,2);ctx.fillStyle='#2a2f38';ctx.fillRect(-26,17,52,7);
  for(let i=0;i<4;i++){ctx.fillStyle=((t>>3)+i)&1?'#9aff5a':'#245a20';ctx.fillRect(-22+i*12,20,3,2);}
  ctx.fillStyle='#000';ctx.fillRect(-28,-30,14,46);ctx.fillStyle='#3a404c';ctx.fillRect(-27,-29,12,44);/* oparcie z tyłu */
  ctx.fillStyle='#000';ctx.fillRect(10,2,22,8);ctx.fillStyle='#5a6270';ctx.fillRect(11,3,20,6);ctx.fillStyle=(t>>2)&1?'#ff4040':'#801818';ctx.fillRect(26,4,3,2);
  // nogi (siedzi)
  ctx.fillStyle='#000';ctx.fillRect(-8,4,26,9);ctx.fillRect(12,4,9,22);ctx.fillStyle='#16161c';ctx.fillRect(-7,5,24,7);ctx.fillRect(13,5,7,20);ctx.fillStyle='#000';ctx.fillRect(12,24,12,5);ctx.fillStyle='#2a2a30';ctx.fillRect(13,25,10,3);
  // tułów: frak
  ctx.fillStyle='#000';ctx.fillRect(-15,-28,28,36);ctx.fillStyle='#1a1a22';ctx.fillRect(-14,-27,26,34);ctx.fillStyle='#0e0e14';ctx.fillRect(-20,-6,8,20);/* poła fraka */
  ctx.fillStyle='#f0f0f0';ctx.beginPath();ctx.moveTo(-2,-27);ctx.lineTo(10,-27);ctx.lineTo(4,-6);ctx.closePath();ctx.fill();/* gors */
  ctx.fillStyle='#d02020';ctx.fillRect(-1,-26,10,4);ctx.fillStyle='#000';ctx.fillRect(3,-26,2,4);/* mucha */
  ctx.fillStyle='#e8e0c8';ctx.fillRect(5,-18,2,2);ctx.fillRect(5,-13,2,2);/* guziki */
  // ręka (strzał: wyciągnięta)
  const shoot=e.st==='shoot'||e.st==='storm',ay=shoot?-20:-14;ctx.fillStyle='#000';if(shoot){ctx.fillRect(4,ay-1,26,9);ctx.fillStyle='#1a1a22';ctx.fillRect(5,ay,24,7);ctx.fillStyle='#d8d8d8';ctx.fillRect(28,ay,5,7);ctx.fillStyle='#8a9098';ctx.fillRect(32,ay+1,4,5);
    if((t>>1)&1){ctx.fillStyle='#8ae8ff';ctx.fillRect(36,ay-3+((t>>2)&3),3,2);ctx.fillRect(37,ay+6-((t>>2)&3),2,3);}}
  else{ctx.fillRect(4,-20,9,22);ctx.fillStyle='#1a1a22';ctx.fillRect(5,-19,7,20);ctx.fillStyle='#8a9098';ctx.fillRect(5,1,7,4);}
  // kable z karku do fotela
  ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-30);ctx.quadraticCurveTo(-26,-34,-22,-12);ctx.stroke();ctx.strokeStyle='#9aff5a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,-31);ctx.quadraticCurveTo(-24,-38,-20,-14);ctx.stroke();
  // szyja + monitor CRT
  ctx.fillStyle='#000';ctx.fillRect(-4,-34,10,8);ctx.fillStyle='#8a9098';ctx.fillRect(-3,-33,8,6);
  ctx.fillStyle='#000';ctx.fillRect(-18,-64,38,32);ctx.fillStyle='#d8cfb0';ctx.fillRect(-17,-63,36,30);ctx.fillStyle='#b8ae90';ctx.fillRect(-17,-37,36,4);ctx.fillRect(-21,-60,4,22);ctx.fillStyle='#000';ctx.fillRect(-22,-61,1,24);
  ctx.fillStyle=(t>>4)&1?'#9aff5a':'#ffd040';ctx.fillRect(15,-36,2,2);
  ctx.restore();
  // ekran rysowany bez lustra, żeby minki się nie odwracały
  const sx=x+(f>0?-13:-12),sy=y-60;ctx.save();if(fl)ctx.filter='brightness(2)';crtFace(sx+ (f>0?1:0),sy,e.hurtT>0&&e.st!=='dead'?'hurt':e.emo,t);ctx.restore();}
function drawBossFX(cx,cy){const e=g.en.find(e=>e.k==='boss');if(!e)return;const {ox,oy,fy}=bossRoom();
  // zwarcie podłogi
  if(e.zap){const Y=Math.round(fy-cy),im=SP.zapB,tw=402,fh=16,step=tw-12,fr=e.zap===1?(e.wt>>3)&1:2+((e.wt>>2)&3),off=((e.wt>>3)*89)%step;/* prąd na podłodze: naelektryzowane kałuże */
    if(im&&im.complete){ctx.globalAlpha=e.zap===1?.65+.3*Math.sin(e.wt*.5):1;for(let X=-off;X<W;X+=step)ctx.drawImage(im,0,fr*fh,tw,fh,X,Y-fh+4,tw,fh);ctx.globalAlpha=1;}}
  if(e.zap===1&&(e.wt>>3)&1){ctx.strokeStyle='#9aff5a';ctx.lineWidth=2;const R=roomAt(g.rx,g.ry);for(let y=0;y<ROWS;y++){let x0=-1;for(let x=0;x<=COLS;x++){const c=x<COLS?R.map[y][x]:'.';if(c==='='&&x0<0)x0=x;if(c!=='='&&x0>=0){ctx.strokeRect(ox-cx+x0*T-1,oy-cy+y*T-3,(x-x0)*T+2,8);x0=-1;}}}
    for(const o of g.objs)if(o.w&&o.ty==='deco'){ctx.strokeRect(Math.round(o.x-cx)-1,Math.round(o.y-o.top-cy)-3,o.w+2,8);}}
  // pioruny
  for(const b of e.bolts){const X=Math.round(b.x-cx),Y1=Math.round(b.y1-cy);ctx.globalAlpha=b.t/10;for(let k=0;k<2;k++){ctx.strokeStyle=k?'#ffffff':'#8ae8ff';ctx.lineWidth=k?1:4;ctx.beginPath();let x=X,y=0;ctx.moveTo(x,y);let r=b.seed;while(y<Y1){y+=10;r=(r*9301+49297)%233280;x=X+((r/233280)-.5)*18;ctx.lineTo(x,Math.min(y,Y1));}ctx.stroke();}ctx.globalAlpha=1;}
  e.bolts=e.bolts.filter(b=>--b.t>0);}
function drawStorm(){if(g.storm>0){ctx.fillStyle=`rgba(4,6,20,${.45*g.storm})`;ctx.fillRect(0,0,W,H);}if(g.stormFlash>0){ctx.fillStyle=`rgba(220,240,255,${.12*g.stormFlash})`;ctx.fillRect(0,0,W,H);g.stormFlash--;}}
function drawBossHUD(){const e=g.en.find(e=>e.k==='boss');if(!e)return;ctx.save();ctx.font='8px "Wujas Pixel",monospace';ctx.textBaseline='top';
  if(e.st!=='intro'||e.wt>60){const w=300,x=(W-w)/2,y=H-26;sh('ZŁOBASTIAN ZWARCIOCH-ZIMOSKI',W/2,y-12,'#ffd040','center');ctx.fillStyle='#000';ctx.fillRect(x-2,y-2,w+4,10);ctx.fillStyle='#2a2238';ctx.fillRect(x,y,w,6);ctx.fillStyle=e.flash>0?'#ffffff':e.bhp<BOSS_HP/2?'#ff5a5a':'#8ae8ff';ctx.fillRect(x,y,Math.round(w*e.bhp/BOSS_HP),6);}
  if(g.bossBanner>0){g.bossBanner--;const a=Math.min(1,g.bossBanner/30,(220-g.bossBanner)/20);ctx.globalAlpha=a;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,150,W,54);ctx.font='14px "Wujas Pixel",monospace';sh('ZŁOBASTIAN ZWARCIOCH-ZIMOSKI',W/2,160,'#ffd040','center');ctx.font='8px "Wujas Pixel",monospace';sh('PREZES FUNDACJI NAWALON · ZASILANY Z SIECI',W/2,184,'#8ae8ff','center');ctx.globalAlpha=1;}
  ctx.restore();}
/* --- wiata palarni (placeholder) --- */
function drawPalarnia(o,x,y){const w=o.w,top=o.top,X=Math.round(x),Y=Math.round(y);
  ctx.fillStyle='rgba(150,190,200,.18)';ctx.fillRect(X+8,Y-top+10,w-16,top-24);ctx.strokeStyle='rgba(180,220,230,.35)';ctx.strokeRect(X+8.5,Y-top+10.5,w-17,top-25);/* tylna szyba */
  ctx.fillStyle='#000';ctx.fillRect(X+4,Y-top,5,top);ctx.fillRect(X+w-9,Y-top,5,top);ctx.fillStyle='#5a6270';ctx.fillRect(X+5,Y-top,3,top);ctx.fillRect(X+w-8,Y-top,3,top);
  ctx.fillStyle='#000';ctx.fillRect(X-4,Y-top-2,w+8,12);ctx.fillStyle='#3a414c';ctx.fillRect(X-3,Y-top-1,w+6,10);for(let i=0;i<w+6;i+=6){ctx.fillStyle='#4e5764';ctx.fillRect(X-3+i,Y-top-1,3,10);}ctx.fillStyle='#ffd040';ctx.fillRect(X-3,Y-top+7,w+6,2);
  ctx.fillStyle='#000';ctx.fillRect(X+w/2-26,Y-top+12,52,11);ctx.fillStyle='#163a20';ctx.fillRect(X+w/2-25,Y-top+13,50,9);ctx.font='8px "Wujas Pixel",monospace';ctx.textBaseline='top';ctx.fillStyle='#9aff5a';ctx.textAlign='center';ctx.fillText('PALARNIA',X+w/2,Y-top+14);ctx.textAlign='left';
  ctx.fillStyle='#000';ctx.fillRect(X+w-30,Y-22,12,22);ctx.fillStyle='#8a9098';ctx.fillRect(X+w-29,Y-21,10,20);ctx.fillStyle='#c8ccd0';ctx.fillRect(X+w-30,Y-24,12,3);/* popielniczka */
  ctx.fillStyle='#000';ctx.fillRect(X+20,Y-18,40,4);ctx.fillStyle='#6a5040';ctx.fillRect(X+21,Y-17,38,2);ctx.fillRect(X+24,Y-14,3,14);ctx.fillRect(X+53,Y-14,3,14);/* ławka */}
function enemies(P){for(const e of g.en){e.t++;if(e.flash>0)e.flash--;if(e.hp<=0)continue;
  if(e.k==='walk')korpoAI(e,P);
  else if(e.k==='shoot')agentAI(e,P);}
  for(const e of g.en){if(e.hp<=0)continue;
    if(e.k==='drone')droneAI(e,P);else if(e.k==='vent'||e.k==='zomb')ventAI(e,P);else if(e.k==='nurse')nurseAI(e,P);else if(e.k==='chair')chairAI(e,P);else if(e.k==='cam')camAI(e,P);else if(e.k==='heavy')heavyAI(e,P);else if(e.k==='boss')bossAI(e,P);}
  g.en=g.en.filter(e=>e.hp>0||e.flash>0);
  for(const b of g.eb){if(b.stuck){b.life--;if(!P.dead&&Math.abs(b.x-P.x)<12&&P.y>b.y-6&&P.y-PH<b.y)hurt(10);continue;}
    if(b.g){b.vy+=b.g;b.rot=b.mug?b.rot+.35*Math.sign(b.vx||1):Math.atan2(b.vy,b.vx);}b.x+=b.vx;b.y+=b.vy;b.life--;
    const c=tileAt(b.x,b.y);if(solid(c)||(b.g&&b.vy>0&&(c==='='||oneWayTop(b.x,b.y-b.vy,b.y)!==null))){if(b.syr){if(b.mug&&!b.stuck){for(let k=0;k<6;k++)g.parts.push({x:b.x,y:b.y-2,vx:rnd(-1.6,1.6),vy:rnd(-2.6,-.6),life:rnd(10,18),c:k<4?'#f0f0f0':'#6b3a1e'});beep(2200,900,.06,.04,'square');}b.stuck=true;b.life=160;b.y=Math.floor(b.y/T)*T+(solid(c)?0:2);if(oneWayTop(b.x,b.y-12,b.y+4)!==null)b.y=oneWayTop(b.x,b.y-12,b.y+4);}else b.life=0;continue;}
    if(!P.dead&&Math.abs(b.x-P.x)<12&&b.y>P.y-PH&&b.y<P.y){hurt(b.syr?12:14);b.life=0;}}
  g.eb=g.eb.filter(b=>b.life>0);}
/* kable i kaloryfery da się rozwalić: kilka trafień i przestają szkodzić */
function boom(x,y,sc,dl){g.fx.push({x,y,sc:sc||1,t:-(dl|0)});}
function hitHazard(b){for(const o of g.objs){if(o.dead||(o.ty!=='zap'&&o.ty!=='rad'))continue;const w=o.ty==='zap'?48:52,top=o.ty==='zap'?o.y:o.y-40,hgt=o.ty==='zap'?36:40;
  if(b.x>o.x&&b.x<o.x+w&&b.y>top&&b.y<top+hgt){o.hp=(o.hp==null?(o.ty==='zap'?5:8):o.hp)-b.dmg;o.flash=4;puff(b.x,b.y,o.ty==='zap'?'#8ae8ff':'#ff9a40',3);
    if(o.hp<=0){o.dead=true;boom(o.x+w/2,top+hgt/2,o.ty==='zap'?.8:1);puff(o.x+w/2,top+hgt/2,o.ty==='zap'?'#8ae8ff':'#ff8a30',18);puff(o.x+w/2,top+hgt/2,'#6a6a6a',10);g.shake=4;beep(o.ty==='zap'?900:180,60,.3,.06,o.ty==='zap'?'sawtooth':'square');}return true;}}return false;}
function corpse(e,k,row,sc,fw){(g.corpse=g.corpse||[]).push({x:e.x,y:e.y,face:e.face||1,t:0,k,row,sc:sc||1,fw:fw||96});
  if(k==='hr')for(let i=0;i<6;i++)(g.papers=g.papers||[]).push({x:e.x+rnd(-10,10),y:e.y-55+rnd(-8,8),vx:rnd(-1.6,1.6),vy:-rnd(1.2,2.8),fy:e.y,ph:rnd(0,6.3),t:0});}/* papiery HR-ówy: fruwają i opadają na podłogę */
function hitCrate(b){for(const o of g.objs){if(o.ty!=='hp'||o.open||o.got)continue;if(b.x>o.x-12&&b.x<o.x+36&&b.y>o.y-46&&b.y<o.y+2){o.chp--;o.flash=4;puff(b.x,b.y,'#c8d0c0',3);beep(900,700,.04,.03,'square');
    if(o.chp<=0){o.open=true;o.pop=0;for(let i=0;i<12;i++)g.parts.push({x:o.x+12+rnd(-14,14),y:o.y-20+rnd(-12,12),vx:rnd(-3,3),vy:rnd(-4,-1),life:rnd(18,30),c:Math.random()<.6?'#6a7a6a':'#3a443c'});puff(o.x+12,o.y-20,'#9aa39a',10);beep(300,900,.18,.05,'triangle');}return true;}}return false;}
/* duże eksplozje (te same co po BRS-ie w głównej grze): paski 8 klatek; column stoi na podłodze */
const XB={};for(const k in A.xb)XB[k]=img(A.xb[k]);const XBM={fire:{fw:90,fh:96},column:{fw:78,fh:112,ground:1},debris:{fw:82,fh:96}};
function xboom(k,x,y,sc,d){(g.xb=g.xb||[]).push({k,x,y,sc:sc||1,t:-(d||0)});}
function xbDraw(cx,cy){if(!g.xb)return;for(const e of g.xb){e.t++;if(e.t<0)continue;const im=XB[e.k],M=XBM[e.k];if(!im||!im.complete)continue;const f=Math.min(7,e.t>>2),w=Math.round(M.fw*e.sc),h=Math.round(M.fh*e.sc);
  ctx.drawImage(im,f*M.fw,0,M.fw,M.fh,Math.round(e.x-cx-w/2),Math.round(M.ground?e.y-cy-h:e.y-cy-h/2),w,h);}g.xb=g.xb.filter(e=>e.t<32);}
function bullets(){for(const o of g.objs)if(o.flash>0)o.flash--;for(const b of g.bul){b.x+=b.vx;b.y+=b.vy;b.life--;if(solid(tileAt(b.x,b.y))){b.life=0;puff(b.x,b.y,'#ffd040',3);continue;}if(hitHazard(b)||hitCrate(b)){b.life=0;continue;}
  for(const e of g.en){if(e.hp<=0)continue;if(e.k==='vent'&&e.st==='hid')continue;if(e.k==='shoot'&&e.st==='dodge')continue;if(e.k==='boss'){if(bossHit(e,b))break;continue;}if(e.k==='heavy'){if(Math.abs(b.x-e.x)<32&&b.y<e.y&&b.y>e.y-94){const front=Math.sign(b.vx)===-e.face||Math.abs(b.vx)<.5?false:Math.sign(b.vx)===-e.face,guard=e.st==='walk'||e.st==='wind';if(guard&&Math.sign(b.vx)===-e.face&&b.y>e.y-74){b.life=0;e.slow=14;for(let i=0;i<4;i++)g.parts.push({x:e.x+e.face*32,y:b.y,vx:e.face*rnd(.5,2.5),vy:rnd(-2,1),life:8,c:'#ffffff'});beep(1500,1100,.04,.03,'triangle');}else{e.hp-=b.dmg;e.flash=4;b.life=0;if(e.hp<=0){corpse(e,'heavy',3,1,128);g.shake=5;beep(160,40,.35,.07,'sawtooth');}}break;}continue;}if(e.k==='cam'){if(Math.abs(b.x-e.bx)<20&&Math.abs(b.y-e.by)<18){e.hp-=b.dmg;e.flash=4;b.life=0;if(e.hp<=0){boom(e.bx,e.by,.9);g.shake=3;beep(160,40,.3,.07,'sawtooth');}break;}continue;}const hh=e.k==='shoot'?70:e.k==='chair'?50:e.k==='vent'?30:60,yb=e.k==='drone'?e.y+10:e.k==='vent'?e.y+16:e.y;if(Math.abs(b.x-e.x)<18&&b.y<yb&&b.y>yb-(e.k==='drone'?24:hh)){e.hp-=b.dmg;e.flash=4;b.life=0;if(e.hp<=0){if(e.k==='chair')g.wr.push({k:e.k,x:e.x,y:e.y,vx:e.k==='drone'?b.vx*.15:0,vy:e.k==='drone'?-1.5:0,face:e.face||(g.P.x<e.x?-1:1),t:0,gr:e.k==='chair'});if(e.k==='drone'){boom(e.x,e.y,1);g.shake=4;beep(160,40,.3,.07,'sawtooth');}else if(e.k==='chair'){boom(e.x,e.y-20,1);boom(e.x+rnd(-10,10),e.y-38,.6,6);g.shake=3;beep(160,40,.3,.07,'sawtooth');}else if(e.k==='zomb'){corpse(e,'hippie',2,1);beep(700,120,.35,.06,'sawtooth');}else if(e.k==='nurse'){corpse(e,'hr',2,1);beep(1500,500,.3,.05,'square');}else puff(e.x,e.y-20,'#9aff5a',14);beep(300,80,.2,.05,'square');}break;}}}
  g.bul=g.bul.filter(b=>b.life>0&&Math.abs(b.x-g.P.x)<700);}
function parts(){for(const f of g.fx){f.t++;if(f.t>12)f.y-=.25;}g.fx=g.fx.filter(f=>f.t<32);for(const w of g.wr){w.t++;if(!w.gr){w.vy=Math.min(7,w.vy+.3);const yp=w.y;w.y+=w.vy;w.x+=w.vx;const fy=w.y+38;if(solid(tileAt(w.x,fy))){w.y=Math.floor(fy/T)*T-38;w.gr=true;w.vx=0;puff(w.x,w.y+18,'#8a8a8a',6);beep(140,60,.12,.05,'square');}else{const top=oneWayTop(w.x,yp+38,fy);if(top!==null){w.y=top-38;w.gr=true;w.vx=0;}}if(w.y>g.ry*RH+RH+60)w.t=999;}else if(w.t%9===0&&w.t<100)g.parts.push({x:w.x+rnd(-6,6),y:w.y-(w.k==='drone'?0:14),vx:rnd(-.4,.4),vy:-1.2,life:14,c:Math.random()<.5?'#ffd040':'#9aff5a'});}g.wr=g.wr.filter(w=>w.t<200);for(const p of g.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.life--;}g.parts=g.parts.filter(p=>p.life>0);}
/* ================= RYSOWANIE ================= */
function sh(s,x,y,c,al){ctx.textAlign=al||'left';ctx.fillStyle='#000';ctx.fillText(s,x+1,y+1);ctx.fillStyle=c;ctx.fillText(s,x,y);}
/* dach: noc, deszcz i miasto w dole (tymczasowo rysowane w kodzie) */
const SKY=(()=>{const c=document.createElement('canvas');c.width=W;c.height=RH+8;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,RH);gr.addColorStop(0,'#04060c');gr.addColorStop(1,'#14223a');x.fillStyle=gr;x.fillRect(0,0,W,RH+8);
  let sd=7;const r=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<60;i++){x.fillStyle='rgba(255,255,255,'+(.2+r()*.5)+')';x.fillRect(r()*W|0,r()*150|0,1,1);}
  for(let layer=0;layer<2;layer++){let bx=0;while(bx<W){const bw=20+r()*50|0,bh=(layer?70:120)+r()*(layer?60:90)|0,top=RH-bh-(layer?0:30);x.fillStyle=layer?'#0a0f18':'#101a2a';x.fillRect(bx,top,bw,bh+40);
    for(let wy=top+6;wy<RH;wy+=8)for(let wx=bx+3;wx<bx+bw-3;wx+=6)if(r()<.25){x.fillStyle=r()<.7?'rgba(255,210,120,.55)':'rgba(140,255,220,.45)';x.fillRect(wx,wy,2,3);}bx+=bw+2;}}
  return c;})();
function drawRoof(ox,oy){const bg=BG.dach;if(bg&&bg.complete)ctx.drawImage(bg,ox,oy,W,RH+8);else ctx.drawImage(SKY,ox,oy);ctx.strokeStyle='rgba(160,200,230,.35)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<70;i++){const x=ox+((i*97+g.t*7)%W),y=oy+((i*53+g.t*11)%RH);ctx.moveTo(x,y);ctx.lineTo(x-3,y+9);}ctx.stroke();}
/* dach: pas podłogi z kawałków (lewy koniec, powtarzalny środek, prawy koniec) i murki na krawędziach */
function roofFloor(R,ox,oy){const fy=oy+10*T,L=SP.rfL,M=SP.rfM,Rr=SP.rfR,pL=SP.parL,pR=SP.parR;if(!(L.complete&&M.complete&&Rr.complete))return;
  if(pL.complete)ctx.drawImage(pL,ox,fy-pL.height+4);if(pR.complete)ctx.drawImage(pR,ox+W-pR.width,fy-pR.height+4);
  for(let x=L.width;x<W-Rr.width;x+=M.width-8){const w=Math.min(M.width,W-Rr.width-x+8);ctx.drawImage(M,0,0,w,M.height,ox+x-4,fy-2,w,M.height);}
  ctx.drawImage(L,ox,fy-7);ctx.drawImage(Rr,ox+W-Rr.width,fy-7);}
function drawRoom(rx,ry){const R=roomAt(rx,ry);if(!R)return;const ox=Math.round(rx*W-g.cam.x),oy=Math.round(ry*RH-g.cam.y);
  if(R.bg==='dach'){drawRoof(ox,oy);roofFloor(R,ox,oy);}else{const bg=BG[R.bg];if(bg&&bg.complete)ctx.drawImage(bg,ox,oy,W,RH+8);}
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const c=R.map[y][x],px=ox+x*T,py=oy+y*T;
    if(R.bg==='dach'&&(c==='#'||c==='=')){if(c==='='){const L=x>0&&R.map[y][x-1]==='=',Rr=x<COLS-1&&R.map[y][x+1]==='=';const im=SP[!L?'rcwL':!Rr?'rcwR':'rcwM'];if(im.complete){const sx=!L?0:!Rr?im.width-32:(x*32)%(im.width-32);ctx.save();ctx.filter='brightness(1.7)';ctx.drawImage(im,sx,0,32,im.height,px,py-2,32,im.height);ctx.restore();ctx.fillStyle='#7fd8d0';ctx.fillRect(px,py,32,1);}}}
    else if(c==='#'){const im=SP[(x+y)%3?'blkA':'blkB'];if(im.complete)ctx.drawImage(im,(x%2)*32,(y%2)*32,32,32,px,py,32,32);
      const up=y>0?R.map[y-1][x]:'#';if(up!=='#'){ctx.fillStyle='#0c1414';ctx.fillRect(px,py,32,2);ctx.fillStyle='#3f6a66';ctx.fillRect(px,py+2,32,1);}}
    else if(c==='='){const L=x>0&&R.map[y][x-1]==='=',Rr=x<COLS-1&&R.map[y][x+1]==='=';const im=SP.grT;if(im.complete)ctx.drawImage(im,!L?0:!Rr?64:32,0,32,16,px,py,32,16);}
    else if(c==='H'){const im=SP.ladder;if(im.complete){ctx.drawImage(im,0,(y%3)*32+8,32,32,px,py,32,32);}if(y===0||R.map[y-1][x]!=='H'){const t=SP.ladTop;if(t.complete)ctx.drawImage(t,px-4,py-8);}}
    else if(c==='^'){const im=SP.spkU;if(im.complete)ctx.drawImage(im,(x%4)*31,0,32,22,px,py-6,32,22);ctx.fillStyle='#1a2222';ctx.fillRect(px,py+16,32,16);}
    else if(c==='v'){const im=SP.spkD;if(im.complete)ctx.drawImage(im,(x%4)*31,0,32,22,px,py+10,32,22);}
  }}
function bimg(k,x,y,ax,ay,a){const im=SP[k];if(!im||!im.complete)return;ctx.drawImage(im,Math.round(x-(ax||0)),Math.round(y-(ay||0)));}
/* rysowanie nowych wrogów — sylwetki zastępcze, póki nie ma sprite'ów */
function drawNew(e,cx,cy){const x=Math.round(e.x-cx),y=Math.round(e.y-cy),fl=e.flash>0;
  if(e.k==='boss'){drawBoss(e,x,y);return true;}
  if(e.k==='heavy'){/* ochroniarz z tarczą (SpriteCook): chód / ładowanie tarczy / szarża */const im=SP.heavy;let row=0,fr=((e.t/7)|0)%8,dx=0;if(e.st==='wind'){row=1;fr=Math.min(5,(e.wt/5)|0);dx=(e.wt>>1)&1?1:-1;}else if(e.st==='lunge'){row=2;fr=Math.min(5,(e.wt/3)|0);}else if(e.st==='recover'){row=2;fr=5;}
    if(!im.complete)return true;ctx.save();ctx.translate(Math.round(x+dx),Math.round(y));ctx.scale(e.face||-1,1);if(fl)ctx.filter='brightness(3)';else if(e.slow>0)ctx.filter='brightness(1.4)';ctx.drawImage(im,fr*128,row*128,128,128,-64,-127,128,128);ctx.restore();/* arkusz w docelowej wielkości (bez skalowania — piksele jak u reszty) */
    if(e.st==='recover'&&(e.wt>>2)&1){ctx.fillStyle='#ffd040';for(let i=0;i<3;i++){const a=e.wt*.15+i*2.1;ctx.fillRect(Math.round(x+Math.cos(a)*14),Math.round(y-100+Math.sin(a)*3),2,2);}}return true;}
  if(e.k==='shoot'&&e.st){const f=e.face||-1;let im,fw,fh,ax,fr=0;
    if(e.st==='walk'){im=SP.agent_walk;fw=43;fh=73;ax=18;fr=((e.t/7)|0)%8;}else if(e.st==='dodge'){im=SP.agent_dodge;fw=71;fh=66;ax=50;}else{im=SP.agent_shoot;fw=67;fh=72;ax=18;fr=e.st==='fire'?Math.min(5,e.wt>>2):0;}
    if(!im.complete)return true;
    if(e.st==='dodge'&&e.wt<14){const s2=SP.agent_shoot;if(s2.complete){ctx.save();ctx.globalAlpha=.35*(1-e.wt/14);ctx.translate(x,y);ctx.scale(f,1);ctx.drawImage(s2,0,0,67,72,-18,-71,67,72);ctx.restore();}}
    ctx.save();ctx.translate(x,y);ctx.scale(f,1);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*fw,0,fw,fh,-ax,-fh+1,fw,fh);ctx.restore();return true;}
  if(e.k==='walk'){const run=e.st==='run',im=SP[run?'korpo_run':'korpo_walk'];if(!im.complete)return true;const fw=run?60:48,fh=run?72:75,ax=run?30:24;
    const fr=run?((e.t/3)|0)%8:e.st==='walk'?((e.t/7)|0)%8:0;let dx=0,dy=0,rot=0;
    if(e.st==='spot'){dx=(e.wt>>1)&1?1:-1;dy=e.wt<6?-3:0;}else if(e.st==='daze')rot=Math.sin(e.wt*.5)*.12;
    ctx.save();ctx.translate(x+dx,y+dy);ctx.scale(e.face||1,1);ctx.rotate(rot);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*fw,0,fw,fh,-ax,-fh+1,fw,fh);ctx.restore();
    if(e.st==='spot'){ctx.fillStyle='#ff3030';ctx.font='10px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.fillText('!',x,y-80);}
    if(e.st==='daze'){ctx.fillStyle='#ffd040';for(let i=0;i<3;i++){const a=e.wt*.15+i*2.1;ctx.fillRect(Math.round(x+Math.cos(a)*12),Math.round(y-78+Math.sin(a)*3),2,2);}}return true;}
  if(e.k==='cam'){const im=SP.cam;if(!im.complete)return true;const fr=e.st==='warn'?3:e.st==='fire'?(e.wt<6?4:5):[0,1,2,1][(e.t>>4)&3],m=CAMROT[e.m];
    if(e.st==='warn'){const [lx,ly]=camPt(e,-33,-10);let L=8;while(L<520&&!solid(tileAt(lx+e.ax*L,ly+e.ay*L)))L+=6;ctx.strokeStyle=e.wt>24&&(e.wt>>1)&1?'rgba(255,255,255,.9)':'rgba(255,40,40,.75)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+lx-e.x,y+ly-e.y);ctx.lineTo(x+lx-e.x+e.ax*L,y+ly-e.y+e.ay*L);ctx.stroke();}
    ctx.save();ctx.translate(x,y);ctx.transform(m[0],m[1],m[2],m[3],0,0);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*47,0,47,46,-46,-27,47,46);ctx.restore();return true;}
  if(e.k==='drone'){const im=SP.drone;if(!im.complete)return true;const fw=46,fr=e.st==='dive'?6:e.st==='warn'?4+((e.wt>>2)&1):(e.t>>3)&3,f=e.st==='dive'?(e.vx>0?1:-1):(g.P.x<e.x?-1:1);
    ctx.save();ctx.translate(x,y);ctx.scale(-f,1);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*fw,0,fw,78,-23,-31,fw,78);ctx.restore();return true;}
  if(e.k==='vent'){const sx=e.st==='rattle'?((e.wt>>1)&1?2:-2):0;const v=SP.vent;if(v.complete)ctx.drawImage(v,x-30+sx,y-15);return true;}
  if(e.k==='zomb'){/* hipis w kaftanie (SpriteCook): w locie skulony, na ziemi szarżuje z wrzaskiem */const im=SP.hippie;if(!im.complete)return true;const air=!e.gr,row=air?1:0,fr=air?(e.t>>2)%4:(e.t>>2)%8;
    ctx.save();ctx.translate(x,y);ctx.scale(e.face||1,1);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*96,row*96,96,96,-48,air?-70:-95,96,96);ctx.restore();
    if(!air&&Math.abs(g.P.x-e.x)<220&&((e.t>>4)&3)!==3){ctx.save();ctx.font='8px "Wujas Pixel",monospace';ctx.textAlign='center';const tx=x+(e.face||1)*6,ty=y-80+((e.t>>1)&1);const w=ctx.measureText('AAAAAA!').width+8;ctx.fillStyle='#fff3dc';ctx.fillRect(tx-w/2,ty-10,w,13);ctx.fillRect(tx-2,ty+3,4,3);ctx.fillStyle='#000';ctx.strokeStyle='#000';ctx.strokeRect(tx-w/2+.5,ty-9.5,w-1,12);ctx.fillText('AAAAAA!',tx+rnd(-.6,.6),ty);ctx.restore();}
    return true;}
  if(e.k==='nurse'){/* pani z HR (SpriteCook): chichot / rzut kubkiem */const im=SP.hr,thr=e.thr&&e.cd<=32,row=thr?1:0,fr=thr?Math.min(7,(32-e.cd)>>2):((e.t/6)|0)%6;if(!im.complete)return true;
    ctx.save();ctx.translate(x,y);ctx.scale(e.face||1,1);if(fl)ctx.filter='brightness(3)';ctx.drawImage(im,fr*96,row*96,96,96,-48,-95,96,96);ctx.restore();return true;}
  if(e.k==='chair'){const im=SP.chair;if(!im.complete)return true;const sh=e.st==='warn'?((e.wt>>1)&1?1:-1):0,bob=e.st==='roll'&&(e.t>>1)&1?-1:0,f=e.face||-1;
    ctx.save();ctx.translate(x+sh,y+bob);ctx.scale(-f,1);if(e.st==='roll')ctx.rotate(-.08);ctx.filter=fl?'brightness(3)':'brightness(1.3)';ctx.drawImage(im,0,0,47,56,-23,-56,47,56);ctx.restore();
    if(e.st==='warn'){ctx.fillStyle='#ff3030';ctx.font='10px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.fillText('!',x+sh,y-62);}return true;}
  return false;}
function draw(){ctx.save();ctx.fillStyle='#050608';ctx.fillRect(0,0,W,H);
  const sk=g.shake>.5?[rnd(-g.shake,g.shake),rnd(-g.shake,g.shake)]:[0,0];ctx.translate(Math.round(sk[0]),Math.round(sk[1]));
  const r0x=Math.floor(g.cam.x/W),r0y=Math.floor(g.cam.y/RH);for(let ry=r0y;ry<=r0y+1;ry++)for(let rx=r0x;rx<=r0x+1;rx++)drawRoom(rx,ry);
  const cx=g.cam.x,cy=g.cam.y;
  /* dekoracje i obiekty */
  for(const o of g.objs){const x=o.x-cx,y=o.y-cy;
    if(o.ty==='deco'&&o.k==='palarnia'&&!(SP.palarnia&&SP.palarnia.complete)){drawPalarnia(o,x,y);}
    else if(o.ty==='deco'){const im=SP[o.k];if(im&&im.complete)ctx.drawImage(im,Math.round(x),Math.round(y-im.height));}
    else if(o.ty==='rad'){if(o.dead)continue;else{if(o.flash>0)ctx.filter='brightness(2)';bimg('radiator',x,y,0,40);ctx.filter='none';}}
    else if(o.ty==='zap'){if(o.dead)continue;else{const fr=o.on?((g.t>>2)&1?2:1):0;bimg('zap'+fr,x,y);}}
    else if(o.ty==='fan'){bimg('fan'+((g.t>>2)&3),x-28,y-28);ctx.fillStyle='rgba(200,240,240,.12)';for(let i=0;i<4;i++){const lx=x+o.dir*((g.t*3+i*70)%(o.w*T)),ly=y-20+i*14;ctx.fillRect(Math.round(lx),Math.round(ly),18,1);}}
    else if(o.ty==='lift'){const im=SP.lift;if(im.complete){ctx.drawImage(im,Math.round(x-4),Math.round(o.py-cy-im.height+10));}ctx.fillStyle='#222';ctx.fillRect(Math.round(x+o.w/2),Math.round(o.y1-cy-60),2,Math.round(o.py-o.y1+10));}
    else if(o.ty==='gurney'){const r=SP.rail;if(r.complete)for(let rx=o.x0-8;rx<o.x1+o.w;rx+=r.width)ctx.drawImage(r,Math.round(rx-cx),Math.round(o.y-cy-36));const im=SP.gurney;if(im.complete)ctx.drawImage(im,Math.round(o.px-cx-4),Math.round(o.y-cy-30));}
    else if(o.ty==='crumb'){/* kruszejąca kratka: zardzewiała i popękana, żeby odróżniała się od zwykłych; wraca po chwili, żeby nie dało się utknąć */const back=o.st===0&&o.rt>0?Math.min(1,o.rt/30):1;if(o.st===0&&o.rt>0)o.rt--;if(o.st===2)continue;const sx=o.st===1?rnd(-1.5,1.5):0,sy=o.st===1&&o.t2>20?rnd(0,1):0;
      ctx.save();ctx.globalAlpha=back;ctx.filter='sepia(1) saturate(2.2) hue-rotate(-18deg) brightness(.85)';for(let i=0;i<2;i++){const im=SP.grT;if(im.complete)ctx.drawImage(im,i?64:0,0,32,16,Math.round(x+i*32+sx),Math.round(y+sy),32,16);}ctx.filter='none';
      ctx.fillStyle='#1a0d06';const X=Math.round(x+sx),Y=Math.round(y+sy);for(const [cx0,len] of [[9,5],[22,4],[37,6],[51,4]]){ctx.fillRect(X+cx0,Y+1,1,len);ctx.fillRect(X+cx0+1,Y+1+len,1,3);}
      ctx.fillStyle='#ffb020';for(let i=0;i<4;i++)ctx.fillRect(X+4+i*16,Y-1,6,1);ctx.restore();
      if(o.st===1&&g.t%4===0)g.parts.push({x:x+cx+rnd(4,60),y:y+cy+10,vx:rnd(-.3,.3),vy:rnd(.5,1.5),life:16,c:Math.random()<.5?'#8a5a30':'#5a3a20'});}
    else if(o.ty==='cp'){ctx.fillStyle='#2a2a2a';ctx.fillRect(Math.round(x),Math.round(y-70),3,70);ctx.fillStyle=g.check&&g.check.rx===g.rx&&g.check.ry===g.ry?'#4ade5a':'#e8203a';const wv=Math.sin(g.t*.15)*2;ctx.beginPath();ctx.moveTo(x+3,y-70);ctx.lineTo(x+26,y-63+wv);ctx.lineTo(x+3,y-55);ctx.fill();}
    else if(o.ty==='hp'){if(o.got)continue;if(!o.open){const im=SP.crate;if(o.flash>0)o.flash--;if(im.complete){ctx.save();if(o.flash>0)ctx.filter='brightness(2.2)';ctx.drawImage(im,Math.round(x-11+(o.flash&1?1:0)),Math.round(y-im.height+1));ctx.restore();}continue;}o.pop=(o.pop||0)+1;const k=Math.min(1,o.pop/24),hop=o.pop<24?-Math.sin(k*Math.PI)*26:Math.sin(g.t*.1)*2;const im=PU.kebab;if(im.complete)ctx.drawImage(im,Math.round(x),Math.round(y-im.height-2+hop));}
    else if(o.ty==='spawn'){ctx.fillStyle='#0b1212';ctx.fillRect(Math.round(x-14),Math.round(y-8),28,16);ctx.fillStyle='#3a5a56';for(let i=0;i<4;i++)ctx.fillRect(Math.round(x-12),Math.round(y-6+i*4),24,1);}
    else if(o.ty==='door'){bimg('dDoor',x,y,24,64);if((g.t>>4)&1){ctx.font='8px "Wujas Pixel",monospace';sh('META ▼',Math.round(x),Math.round(y-74),'#9aff5a','center');}}
  }
  const Rd=g.ride;if(Rd){const x=Math.round(Rd.x-cx),y=Math.round(Rd.py-cy),im=SP.lift;ctx.fillStyle='#1a1a1a';ctx.fillRect(x+10,Math.max(-10,y-RH*3),2,RH*3);ctx.fillRect(x+Rd.w-12,Math.max(-10,y-RH*3),2,RH*3);if(im.complete)ctx.drawImage(im,x-4,y-im.height+10);}
  for(const e of g.en){if(drawNew(e,cx,cy))continue;const im=EN[e.k==='walk'?'robol_walk':'kanalarz_shoot'],M=A.en[e.k==='walk'?'robol_walk':'kanalarz_shoot'];if(!im.complete)continue;const f=e.k==='walk'?(e.t>>3)%M.n:(e.st>0?1+((e.st>>2)%3):0);
    ctx.save();ctx.translate(Math.round(e.x-cx),Math.round(e.y-cy));ctx.scale(-e.face,1);if(e.flash>0)ctx.filter='brightness(3)';ctx.drawImage(im,f*M.fw,0,M.fw,M.fh,-M.fw/2,-M.fh+4,M.fw,M.fh);ctx.restore();}
  drawHero();
  const bi=BUL[g.hero];for(const b of g.bul){ctx.save();ctx.translate(Math.round(b.x-cx),Math.round(b.y-cy));ctx.rotate(b.rot);if(bi.complete)ctx.drawImage(bi,-bi.width/2,-bi.height/2);ctx.restore();}
  for(const b of g.eb){const X=Math.round(b.x-cx),Y=Math.round(b.y-cy);if(b.orb){const im=SP.eorb;if(im.complete){ctx.save();ctx.translate(X,Y);ctx.rotate(((g.t>>2)&3)*Math.PI/2);ctx.drawImage(im,-8,-8);ctx.restore();}continue;}if(b.mug){/* kubek z logo N; po roztrzaskaniu kałuża kawy, która chwilę parzy */if(b.stuck){/* płaska rozlewająca się kałuża kawy; na kratce kapie w dół */b.pt=(b.pt||0)+1;if(b.pt===1){b.grate=tileAt(b.x,b.y+2)==='=';for(let i=0;i<8;i++)g.parts.push({x:b.x,y:b.y-2,vx:rnd(-2.2,2.2),vy:-rnd(.8,2.4),life:rnd(10,18),c:Math.random()<.6?'#5a3418':'#e8e0d0'});}
      const k=Math.min(1,b.pt/18),w=Math.round(6+20*k),a=Math.min(1,b.life/40);ctx.globalAlpha=a;
      ctx.fillStyle='#2a1508';ctx.fillRect(X-(w>>1)-1,Y-2,w+2,3);ctx.fillStyle='#5a3418';ctx.fillRect(X-(w>>1),Y-2,w,2);ctx.fillRect(X-(w>>1)+3,Y-3,w-6,1);ctx.fillStyle='#8a5a30';ctx.fillRect(X-(w>>2),Y-3,(w>>2)+2,1);ctx.fillStyle='#d8c8a8';ctx.fillRect(X-(w>>1)+4,Y-2,1,1);ctx.fillRect(X+(w>>2),Y-2,1,1);
      if(b.grate&&b.life>20){for(let i=0;i<3;i++){const dx=X-8+i*8,len=4+((b.pt+i*7)%14);ctx.fillStyle='#5a3418';ctx.fillRect(dx,Y+1,1,len);if(((b.pt+i*11)%24)<2)g.parts.push({x:b.x-8+i*8,y:b.y+1+len,vx:0,vy:1.5,life:30,c:'#5a3418'});}}
      if(b.life%20<10){ctx.fillStyle='rgba(220,220,220,.45)';ctx.fillRect(X-3+((b.life>>3)&3),Y-7-((b.life>>2)&3),1,3);}ctx.globalAlpha=1;}
    else{const im=SP.mug;ctx.save();ctx.translate(X,Y);ctx.rotate(b.rot);if(im.complete)ctx.drawImage(im,-8,-8);ctx.restore();}continue;}
    if(b.syr){ctx.save();ctx.translate(X,Y);ctx.rotate(b.stuck?Math.PI/2:b.rot);ctx.fillStyle='#000';ctx.fillRect(-9,-2,16,4);ctx.fillStyle='#e8f0f0';ctx.fillRect(-8,-1,10,2);ctx.fillStyle='#ff8a30';ctx.fillRect(-6,-1,5,2);ctx.fillStyle='#c8d0d8';ctx.fillRect(2,0,5,1);ctx.restore();if(b.stuck&&b.life<40&&(b.life>>2)&1){}continue;}
    {const im=SP.pbul;if(im.complete){ctx.save();ctx.translate(X,Y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.drawImage(im,-10,-2);ctx.restore();}}}/* pocisk agenta */
  if(g.papers){for(const p of g.papers){p.t++;if(p.y<p.fy-1){p.vy=Math.min(.55,p.vy+.06);p.vx*=.985;p.x+=p.vx+Math.sin(p.t*.11+p.ph)*.9;p.y=Math.min(p.fy-1,p.y+p.vy);}const a=p.t>150?Math.max(0,(180-p.t)/30):1;if(a<=0)continue;
    const X=Math.round(p.x-cx),Y=Math.round(p.y-cy),air=p.y<p.fy-1,w=air?Math.max(1,Math.round(Math.abs(Math.cos(p.t*.16+p.ph))*7)):7,h=air?4:2;ctx.globalAlpha=a;ctx.fillStyle='#1a1418';ctx.fillRect(X-Math.ceil(w/2)-1,Y-h-1,w+2,h+2);ctx.fillStyle='#f4f0e6';ctx.fillRect(X-Math.ceil(w/2),Y-h,w,h);if(w>3){ctx.fillStyle='#9a9a9a';ctx.fillRect(X-Math.ceil(w/2)+1,Y-h+1,w-2,1);}ctx.globalAlpha=1;}g.papers=g.papers.filter(p=>p.t<180);}
  if(g.corpse){for(const c of g.corpse){c.t++;const im=SP[c.k];if(!im||!im.complete)continue;const fr=Math.min(7,c.t>>2),a=c.t>150?Math.max(0,(180-c.t)/30):1;if(a<=0)continue;ctx.save();ctx.globalAlpha=a;ctx.translate(Math.round(c.x-cx),Math.round(c.y-cy));ctx.scale(c.face*c.sc,c.sc);const F=c.fw;ctx.drawImage(im,fr*F,c.row*F,F,F,-F/2,-F+1,F,F);ctx.restore();}g.corpse=g.corpse.filter(c=>c.t<180);}
  for(const w of g.wr){const im=SP[w.k];if(!im.complete)continue;ctx.globalAlpha=w.t>170?(200-w.t)/30:1;const X=Math.round(w.x-cx),Y=Math.round(w.y-cy);ctx.save();ctx.translate(X,Y);ctx.scale(-w.face,1);if(w.k==='drone'){if(!w.gr)ctx.rotate(w.t*.25);ctx.drawImage(im,7*46,0,46,78,-23,-31,46,78);}else{ctx.filter='brightness(1.3)';ctx.drawImage(im,47,0,47,56,-23,-56,47,56);}ctx.restore();}ctx.globalAlpha=1;
  {const im=SP.boom;if(im.complete)for(const f of g.fx){if(f.t<0)continue;const fr=Math.min(7,f.t>>2),d=Math.round(54*f.sc);ctx.drawImage(im,fr*54,0,54,54,Math.round(f.x-cx-d/2),Math.round(f.y-cy-d/2),d,d);}}
  drawBossFX(cx,cy);
  for(const p of g.parts){ctx.globalAlpha=Math.min(1,p.life/10);ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x-cx),Math.round(p.y-cy),2,2);}ctx.globalAlpha=1;
  xbDraw(cx,cy);ctx.restore();drawStorm();hud();drawBossHUD();drawBye();drawDlg();if(g.fade>0){ctx.fillStyle=`rgba(0,0,0,${g.fade/30})`;ctx.fillRect(0,0,W,H);}}
function drawHero(){const P=g.P;const x=Math.round(P.x-g.cam.x),y=Math.round(P.y-g.cam.y);
  if(P.dead){if((P.dead>>2)&1)return;}else if(P.inv>0&&P.hitT<=0&&(P.inv>>2)&1)return;
  let an=P.anim,fr=P.fr,face=P.face;{const ap=(an==='climb'&&K.f)||(an==='jump'&&P.shotT>0)?aimPose(P):null;if(ap){an=ap[0];fr=ap[1];}}if(an==='climb'){{const ci=HS[g.hero].climb;if(ci&&ci.complete&&ci.naturalWidth){ctx.save();ctx.translate(x,y);if(P.hitT>0&&(P.hitT>>1)&1)ctx.filter='brightness(1.8) sepia(1) hue-rotate(-30deg) saturate(4)';ctx.drawImage(ci,(Math.floor(P.clT/6)%6)*96,0,96,96,-48,-95,96,96);ctx.restore();return;}an='up';fr=2;}}/* wspinaczka: widok od tyłu, 6 klatek, klatka idzie razem z ruchem po drabinie */
  let im=HS[g.hero][an];if(!im||!im.naturalWidth)im=HS[g.hero].idle;if(!im.complete||!im.naturalWidth)return;ctx.save();ctx.translate(x,y);ctx.scale(face,1);if(P.hitT>0&&(P.hitT>>1)&1)ctx.filter='brightness(1.8) sepia(1) hue-rotate(-30deg) saturate(4)';
  ctx.drawImage(im,fr*FW,0,FW,FW,-(FW/2-4),-(FW-1),FW,FW);ctx.restore();}
function hud(){const P=g.P,h=HERO[g.hero];ctx.save();ctx.font='8px "Wujas Pixel",monospace';ctx.textBaseline='top';
  sh(h.name,8,8,h.c);ctx.fillStyle='#000';ctx.fillRect(8,20,104,9);ctx.fillStyle='#2a2238';ctx.fillRect(10,22,100,5);ctx.fillStyle=P.hitT>0&&(P.hitT&2)?'#fff':h.c;ctx.fillRect(10,22,Math.max(0,P.hp),5);
  const R=roomAt(g.rx,g.ry);sh((R?R.name:'')+'  ·  PROTOTYP PIONU  ·  zgony '+g.deaths,W-8,8,'#9aff5a','right');if(GOD)sh('NIEŚMIERTELNY (I)',8,32,'#9aff5a');
  if(g.msgT>0){const [a,b]=g.msg.split('|');ctx.globalAlpha=Math.min(1,g.msgT/20);ctx.font='10px "Wujas Pixel",monospace';sh(a,W/2,104,'#ffd040','center');if(b){ctx.font='8px "Wujas Pixel",monospace';sh(b,W/2,120,'#e8e0f0','center');}ctx.globalAlpha=1;}
  if(g.done){ctx.fillStyle='rgba(6,4,20,.8)';ctx.fillRect(0,0,W,H);ctx.font='16px "Wujas Pixel",monospace';sh('KONIEC PROTOTYPU',W/2,140,'#9aff5a','center');ctx.font='8px "Wujas Pixel",monospace';sh('zgony: '+g.deaths+' · R = od nowa',W/2,170,'#e8e0f0','center');}
  ctx.restore();}
/* ---------- pętla ---------- */
let last=0,acc=0;
function loop(ts){requestAnimationFrame(loop);try{loopBody(ts);}catch(err){console.error(err);}}
function loopBody(ts){if(!last)last=ts;acc+=Math.min(100,ts-last);last=ts;while(acc>=1000/60){acc-=1000/60;if(!g.done){update();const P=g.P;for(const o of g.objs)if(o.ty==='door'&&Math.abs(P.x-(o.x))<26&&Math.abs(P.y-o.y)<8){g.done=true;beep(500,1500,.5,.06,'triangle');}}}draw();}
addEventListener('keydown',e=>{if(e.code==='KeyR'&&(g.done||g.ry<0))reset(g.hero);});
const ORD=['m','b','l'];document.getElementById('hero').onclick=e=>{const i=(ORD.indexOf(g.hero)+1)%3;reset(ORD[i]);e.target.textContent='BOHATER: '+HERO[ORD[i]].name;e.target.blur();};
const GB=document.getElementById('god');function godLbl(){GB.textContent='NIEŚMIERTELNOŚĆ: '+(GOD?'WŁ':'WYŁ');GB.style.color=GOD?'#9aff5a':'#ffd040';}
function godToggle(){GOD=!GOD;try{localStorage.setItem('nawaGod',GOD?'1':'0');}catch(e){}godLbl();msg(GOD?'NIEŚMIERTELNOŚĆ WŁĄCZONA':'NIEŚMIERTELNOŚĆ WYŁĄCZONA',60);}
GB.onclick=e=>{godToggle();e.target.blur();};addEventListener('keydown',e=>{if(e.code==='KeyI')godToggle();});godLbl();
/* skrót testowy: od razu na dach (checkpoint też tam, żeby śmierć nie cofała na dół) */
function toRoof(){if(!g||g.done)return;const P=g.P;g.rx=4;g.ry=-1;g.cam.x=4*W;g.cam.y=-1*RH;P.x=4*W+9*T+16;P.y=-1*RH+10*T;P.vx=P.vy=0;P.climb=false;P.dead=0;P.hp=100;g.ride=null;g.trans=null;g.check={rx:4,ry:-1,x:P.x,y:P.y};enterRoom();g.fade=20;msg('DACH',60);}
document.getElementById('roof').onclick=e=>{toRoof();e.target.blur();};
/* przełącznik pięter (test): wybór pokoju z listy; start na pierwszym wolnym miejscu nad podłogą, licząc od dołu */
(()=>{const sel=document.getElementById('floor');if(!sel)return;const keys=Object.keys(ROOMS).sort((a,b)=>{const[ax,ay]=a.split(',').map(Number),[bx,by]=b.split(',').map(Number);return by-ay||ax-bx;});
  const cnt={},tot={};keys.forEach(k=>tot[ROOMS[k].name]=(tot[ROOMS[k].name]||0)+1);sel.innerHTML='<option value="">PIĘTRO…</option>'+keys.map(k=>{const n=ROOMS[k].name;cnt[n]=(cnt[n]||0)+1;return '<option value="'+k+'">'+n+(tot[n]>1?' '+cnt[n]+'/'+tot[n]:'')+'</option>';}).join('');
  sel.onchange=()=>{const k=sel.value;sel.value='';sel.blur();if(!k||!g||g.done)return;const[rx,ry]=k.split(',').map(Number),m=ROOMS[k].map,ok=c=>c==='.'||c==='H';
    let tx=1,ty=10;if(k==='4,-1'){toRoof();return;}outer:for(let y=m.length-1;y>=2;y--)for(let x=2;x<m[0].length-2;x++){const below=tileAt(rx*W+x*T+16,ry*RH+(y+1)*T+4);if(ok(m[y][x])&&ok(m[y-1][x])&&ok(m[y-2]?m[y-2][x]:'.')&&(below==='#'||below==='=')){tx=x;ty=y+1;break outer;}}
    const P=g.P;g.rx=rx;g.ry=ry;g.cam.x=rx*W;g.cam.y=ry*RH;P.x=rx*W+tx*T+16;P.y=ry*RH+ty*T;P.vx=P.vy=0;P.climb=false;P.dead=0;P.hp=100;g.ride=null;g.trans=null;g.dlg=null;g.check={rx,ry,x:P.x,y:P.y};enterRoom();g.fade=20;msg(ROOMS[k].name,60);};})();addEventListener('keydown',e=>{if(e.code==='KeyO')toRoof();});
reset('m');requestAnimationFrame(loop);
window.DBG={get g(){return g},ROOMS,K,corpse,goto(rx,ry,tx,ty){g.rx=rx;g.ry=ry;g.cam.x=rx*W;g.cam.y=ry*RH;g.P.x=rx*W+tx*T+16;g.P.y=ry*RH+ty*T;g.P.vy=0;g.P.climb=false;enterRoom();}};
}
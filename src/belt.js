'use strict';
/* NEW ŁÓDŹ CITY — mapa w stylu Double Dragon / Final Fight (beat'em up, ale ze strzelaniem).
   Osobny silnik w obrębie gry: ruch po pasie (głębokość Y0..Y1 + skok z), areny z falami, tramwaj, zaułek z bossami
   (Lady M, potem Ghost Rypiarz). Ze wspólnych systemów bierze: sterowanie (I), dźwięk (beep, S, musPlay), statystyki bohaterów,
   dymki/teksty, ekrany pauzy, zwycięstwa i GAME OVER (stan gry trzymany w G_, jak na innych mapach). */
const BELT=(()=>{

const W=640,H=360,FW=96,ST=180,TR0=ST+86,TR1=ST+110;let Y0=ST+18,Y1=346;
const img=s=>{const i=new Image();i.src=s;return i;};
const NEON={};for(const k in A.belt.neon)NEON[k]=img(A.belt.neon[k]);const NM={"long": {"w": 133, "h": 45, "in": [29, 13, 95, 14]}, "arrow": {"w": 104, "h": 58, "in": [9, 25, 86, 15]}, "vert": {"w": 52, "h": 81, "in": [30, 24, 13, 47]}, "square": {"w": 71, "h": 63, "in": [26, 13, 36, 31]}, "longbig": {"w": 177, "h": 60, "in": [39, 17, 126, 19]}};
const ALLEY=img(A.belt.alley),TRAM=img(A.belt.tram),STREET=img(A.belt.street),FAR=IM.LZ.far,PAN=['a1','b1','a2','c1','a3','b2','a4','c2'].map(k=>IM.LZ[k]);
const PR=PL;/* rekwizyty Łodzi z głównej gry */
const HERO=HEROES;/* statystyki bohaterów wspólne z główną grą */
const ET={rat:{walk:'szczur_run',hp:2,w:26,h:30,spd:2.3,coins:1},robol:{walk:'robol_walk',atk:'robol_spit',hp:5,w:24,h:60,spd:1,keep:170,cd:110,coins:2},
  kan:{walk:'kanalarz_walk',atk:'kanalarz_shoot',hp:14,w:36,h:76,spd:.8,keep:220,cd:95,coins:4},
  swif:{sp:true,hp:3,w:34,h:70,spd:3.6,cd:70,coins:2},
  /* gang Ghosta (SpriteCook, animacje v1.5: mob_*_walk/_atk/_die) */
  dres:{sp:'mob_dresopunk',ult:6,hp:5,w:30,h:72,spd:1.5,cd:50,coins:2},
  neon:{sp:'mob_neonka',ult:7,hp:4,w:30,h:70,spd:1.2,keep:200,cd:120,coins:3},
  butel:{sp:'mob_butelkarz',ult:7,hp:4,w:36,h:72,spd:.9,keep:170,cd:130,coins:2},
  kark:{sp:'mob_kark',ult:16,hp:16,w:44,h:88,spd:.55,cd:70,coins:5}};/* Swifciak 3000 — ODSTAWKA (nie ma go w falach; kod i sprite'y zostają na później): kurier-szczyl na hulajnodze — przejazdy przez ekran, rzuca paczką, taranuje */
/* areny: kamera staje, fale wrogów z obu stron; tramwaj na 3. arenie */
const ARENAS=[{x:500,name:'UL. LUTOMIERSKA',waves:[['dres','R',2],['neon','R',1],['dres','L',2]]},
  {x:1350,name:'UL. RYBNA',waves:[['dres','L',2],['butel','R',1],['neon','L',1],['dres','R',2]]},
  {x:2250,name:'UL. LIMANOWSKIEGO',tram:true,waves:[['dres','R',2],['butel','L',1],['neon','R',2],['kark','L',1],['dres','R',2]]},
  {x:3200,name:'BAŁUCKI RYNEK',waves:[['kark','R',1],['neon','L',2],['dres','R',3],['butel','L',2],['kark','L',1],['neon','R',1]]}];
const END=4050;
/* neony na fasadach (x w świecie budynków, przesuwają się razem z nimi); txt pusty = gotowy szyld z napisem */
const SIGNS=[['barto',373,69,''],['barto',1690,74,''],['long',980,70,'MEMEFAKTURA','#ff5ad0',3],['arrow',1560,112,'ŻABKA 2077','#7ef0ff',1],['vert',2050,60,'MEMPK','#7ef0ff',2],
  ['square',2420,104,'PIWO|24H','#e07cff',0],['longbig',2880,66,'ZAKŁADY U BUKA','#ff5ad0',4],['longbig',3290,22,'MEGAZUS','#ff5ad0',5],['arrow',3800,104,'MEMPK','#7ef0ff',2]];
/* napisy w pustych kasetonach tła: [x,y,szer,wys (wnętrze ramki), tekst ('|' = 2 linie), kolor, sq=dozwolone ściśnięcie]
   font UI (8px), gdy mieści się bez ściskania; inaczej mały font pikselowy PF (5px); zawsze wyśrodkowane na pełnych pikselach */
const BOXTXT=[[41,98,64,20,'LOVE KROVE','#3a0838',1],[306,98,64,20,'BAR|U ZBYCHA','#3a0838',1],
  [492,119,62,11,'LOMBARD','#063640'],[1314,107,82,16,'CHWILÓWKI','#3a0838'],[2602,63,61,18,'SKUP|ZŁOMU','#3a0838'],
  [2843,95,33,14,'GSM','#3a0838'],[3115,110,53,12,'BARBER','#3a0838']];
const BREAK=[['kosz',380,262],['automat',900,250],['smieci',1250,340]/* przesunięta: stała na prawej krawędzi 1. areny, w połowie za ekranem */,['kosz',1700,330],['automat',2050,256],['kosz',2700,264],['smieci',2950,338],['automat',3500,252],['kosz',3560,336]/* przesunięty: zasłaniał apteczkę Profesora */];
/* ---------- dźwięk ---------- */
function bell(){[0,.18,.36,.54].forEach(d=>setTimeout(()=>{beep(1560,1500,.14,.05,'triangle');beep(2340,2300,.12,.025,'sine');},d*1000));}
/* ---------- wejście: z głównej gry (klawisze z ustawień, pad, dotyk) ---------- */
const K={};function readInput(){K.l=I.l;K.r=I.r;K.u=I.u;K.d=I.d;K.j=I.j;K.f=I.f;K.ult=I.x;}
/* ---------- stan ---------- */
const ENTOTAL=ARENAS.reduce((s,A_)=>s+A_.waves.reduce((t,w)=>t+w[2],0),0);
let g;function reset(h){Y0=ST+18;Y1=346;g={belt:true,h:HEROES[h],lives:3,over:0,dmgFlash:0,cpDone:false,cp2Done:false,streak:0,quip:null,
  st:{time:0,kills:0,deaths:0,dmg:0,shots:0,hits:0,bossT0:-1,bossEnd:-1,enTotal:ENTOTAL},bs:null,lm:null,gr:null,cans:[],fx:[],shake:0,bossTime:0,scene:'street',alleyT:0,hero:h,t:0,camX:0,lock:-1,ai:0,wave:0,waveT:0,go:0,coins:0,deaths:0,kills:0,done:false,
  P:{x:120,y:300,z:0,vz:0,face:1,hp:100,cd:0,inv:90,hitT:0,anim:'idle',fr:0,ft:0,dead:0,shotT:0},
  en:[],bul:[],eb:[],parts:[],items:[],dn:[],br:BREAK.map(([k,x,y])=>({k,x,y,hp:4,dead:false,flash:0})),tram:null,tramT:0,msg:'',msgT:0,wl:1,kur:null,kurT:420,ult:0,ultT:0,cut:null,flash:0,fires:[]};
  g.prof={x:3880,y:298,cx:3834,cy:306,st:'hidden',t:0,bub:'',bubT:0};msg(HEROES[h].name+' W NEW ŁÓDŹ CITY!|GÓRA / DÓŁ — chodzisz w głąb ulicy',170);const Q=QUIPS[h];if(Q)g.quip={txt:pickQ(Q,'q'),t0:0};}
function msg(s,t){g.msg=s;g.msgT=t;}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function puff(x,y,c,n){for(let i=0;i<n;i++)g.parts.push({x,y,vx:rnd(-2,2),vy:rnd(-3,.5),life:rnd(14,26),c});}
/* dystansowcy zawsze wchodzą w głąb ekranu — inaczej stoją w połowie za kadrem, nietrafialni, i blokują falę */
function keepIn(e,mvx,spd){const lo=g.camX+34,hi=g.camX+W-34;if(e.x<lo)return Math.max(mvx,spd);if(e.x>hi)return Math.min(mvx,-spd);return mvx;}
const MOBAI={
  /* Dresopunk: podbiega i wali kijem */
  dres(e,P,dx,dy){const T=ET.dres;if(e.cd>0)e.cd--;
    /* szarża: krótki zamach w miejscu (przykuc + kurz), potem bieg na gracza; dobiegnie — od razu wali kijem */
    if(e.st==='chW'){e.face=Math.sign(dx)||e.face;if(e.st_t%4===0)puff(e.x-e.face*10,e.y-4,'#6a6078',2);if(++e.st_t>=20){e.st='ch';e.st_t=0;beep(180,420,.18,.05,'sawtooth');}return;}
    if(e.st==='ch'){e.st_t++;moveBody(e,e.face*5.6,clamp(dy*.12,-1.6,1.6),0);if(e.st_t%3===0)g.parts.push({x:e.x-e.face*12,y:e.y-rnd(2,10),vx:-e.face*rnd(.5,1.5),vy:-rnd(.2,.8),life:14,c:'#8a7ab8'});
      if(!P.dead&&Math.abs(P.x-e.x)<46&&Math.abs(P.y-e.y)<12&&(P.x-e.x)*e.face>-6){e.st='wind';e.st_t=10;return;}
      if((P.x-e.x)*e.face<-30||e.st_t>60||!inArena(e)&&e.st_t>10){e.st='';e.cd=30+rnd(0,20);}return;}
    /* gdy tylko wejdzie cały na ekran i widzi gracza — od razu szarża */
    if(!e.seen&&!e.st&&inArena(e)&&!P.dead){e.seen=1;e.st='chW';e.st_t=6;e.face=Math.sign(dx)||e.face;return;}
    if(e.st==='wind'){if(++e.st_t>=16){e.st='swing';e.st_t=0;beep(300,120,.12,.05,'sawtooth');if(!P.dead&&Math.abs(P.x-e.x)<44&&Math.abs(P.y-e.y)<11&&(P.x-e.x)*e.face>-6&&P.z<30){hurt(12,e.face);P.kb=e.face*4;}}return;}
    if(e.st==='swing'){if(++e.st_t>=12){e.st='';e.cd=T.cd+rnd(0,30);}return;}
    e.face=Math.sign(dx)||e.face;if(Math.abs(dx)>30)moveBody(e,Math.sign(dx)*T.spd,clamp(dy,-.9,.9),0);else moveBody(e,0,clamp(dy,-.9,.9),0);e.mv=1;
    if(e.cd<=0&&Math.abs(dx)<40&&Math.abs(P.y-e.y)<10&&!P.dead){e.st='wind';e.st_t=0;}
    else if(e.cd<=0&&Math.abs(dx)>70&&Math.abs(dx)<300&&Math.abs(P.y-e.y)<45&&inArena(e)&&!P.dead&&Math.random()<.07){e.st='chW';e.st_t=0;e.face=Math.sign(dx)||e.face;}},
  /* Neonka: trzyma dystans, krótkie serie z uzi */
  neon(e,P,dx,dy){const T=ET.neon;if(e.cd>0)e.cd--;e.face=Math.sign(dx)||e.face;
    if(e.st==='burst'){e.st_t++;if(e.st_t%7===1&&e.st_t<20){g.eb.push({x:e.x+e.face*24,y:e.y,hz:40,vx:e.face*5.4,k:'neon',life:120});beep(1400,500,.04,.03,'square');e.kick=3;}if(e.st_t>=26){e.st='';e.cd=T.cd+rnd(0,40);}return;}
    const want=Math.abs(dx)-T.keep;let mvx=clamp(want*Math.sign(dx)*.05,-T.spd,T.spd);mvx=keepIn(e,mvx,T.spd);moveBody(e,mvx,clamp(dy,-.8,.8),0);e.mv=Math.abs(mvx)>.2;
    if(e.cd<=0&&inArena(e)&&Math.abs(P.y-e.y)<9&&Math.abs(dx)<320&&!P.dead){e.st='burst';e.st_t=0;}},
  /* Butelkarz: rzuca flaszkę łukiem — rozbija się tam, gdzie stałeś */
  butel(e,P,dx,dy){const T=ET.butel;if(e.cd>0)e.cd--;e.face=Math.sign(dx)||e.face;
    if(e.st==='throw'){if(++e.st_t===14){const tx=P.x,ty=P.y,fl=40;e.thr=(e.thr||0)+1;g.eb.push({k:'bottle',molo:true,x:e.x+e.face*10,y:e.y,hz:58,vx:(tx-e.x-e.face*10)/fl,vy:(ty-e.y)/fl,vz:(0-58+.5*.25*fl*fl)/fl,rot:0,life:fl+10});/* każdy rzut = mołotow z kałużą ognia */beep(700,300,.12,.03,'triangle');}if(e.st_t>=26){e.st='';e.cd=T.cd+rnd(0,40);}return;}
    const want=Math.abs(dx)-T.keep;let mvx=clamp(want*Math.sign(dx)*.05,-T.spd,T.spd);mvx=keepIn(e,mvx,T.spd);moveBody(e,mvx,clamp(dy,-.6,.6),0);e.mv=Math.abs(mvx)>.2;
    if(e.cd<=0&&inArena(e)&&Math.abs(dx)<300&&!P.dead){e.st='throw';e.st_t=0;}},
  /* Kark: powoli napiera za drzwiami; z bliska taranuje drzwiami */
  kark(e,P,dx,dy){const T=ET.kark;if(e.cd>0)e.cd--;if(e.clang>0)e.clang--;
    if(e.st==='bashW'){if(++e.st_t>=20){e.st='bash';e.st_t=0;beep(120,60,.2,.08,'sawtooth');if(!P.dead&&Math.abs(P.x-e.x)<52&&Math.abs(P.y-e.y)<12&&(P.x-e.x)*e.face>-8&&P.z<36){hurt(16,e.face);P.kb=e.face*7;}}return;}
    if(e.st==='bash'){e.x+=e.face*(e.st_t<6?3:0);if(++e.st_t>=22){e.st='';e.cd=T.cd+rnd(0,30);}return;}
    if(Math.abs(dx)>20)e.face=Math.sign(dx)||e.face;if(Math.abs(dx)>40)moveBody(e,Math.sign(dx)*T.spd,clamp(dy,-.5,.5),0);else moveBody(e,0,clamp(dy,-.5,.5),0);e.mv=1;
    if(e.cd<=0&&Math.abs(dx)<50&&Math.abs(P.y-e.y)<11&&!P.dead){e.st='bashW';e.st_t=0;}}};
function bottleUpd(b,P){b.x+=b.vx;b.y+=b.vy;b.hz+=b.vz;b.vz-=.25;b.rot+=.35;b.life--;if(b.molo&&g.t%2===0)g.parts.push({x:b.x,y:b.y-b.hz,vx:rnd(-.3,.3),vy:-rnd(.3,.9),life:14,c:g.t%4?'#ffb030':'#4a4048'});
  if(b.hz<=0){b.life=0;if(b.molo){g.fires.push({x:b.x,y:b.y,t:0,life:420});beep(180,60,.35,.06,'sawtooth');for(let i=0;i<14;i++)g.parts.push({x:b.x+rnd(-10,10),y:b.y-rnd(0,8),vx:rnd(-2,2),vy:rnd(-3,-1),life:rnd(14,24),c:i%2?'#ffd040':'#ff5a1a'});}for(let i=0;i<10;i++)g.parts.push({x:b.x+rnd(-6,6),y:b.y-rnd(0,4),vx:rnd(-2,2),vy:rnd(-2.5,-.5),life:rnd(12,22),c:i%3?'#7a4a1a':'#d8e8f0'});beep(2400,600,.08,.04,'square');
    if(!P.dead&&P.inv<=0&&Math.abs(P.x-b.x)<20&&Math.abs(P.y-b.y)<11&&P.z<20)hurt(12,Math.sign(b.vx)||1);}}
const MOBS={dres:'mob_dres',neon:'mob_neon',butel:'mob_butel',kark:'mob_kark'};
function drawMob(e){const T=ET[e.k],n=MOBS[e.k],x=e.x-g.camX,o={flash:!!(e.flash&1)};let dx=0,strip=n+'_walk',f=0;
  if(e.hp<=0){const d=e.dieT||0;o.a=d>34?Math.max(0,1-(d-34)/12):1;shadow(x,e.y,T.w*.6,0);bFrame(n+'_die',Math.min(7,d>>2),x,e.y,e.face,o);return;}
  shadow(x,e.y,T.w*.55,0);
  if(e.px!==undefined)e.wd=(e.wd||0)+Math.hypot(e.x-e.px,e.y-e.py);e.px=e.x;e.py=e.y;
  const t=e.st_t||0;
  if(e.st==='chW'){strip=n+'_atk';f=0;dx=(Math.random()*2-1)|0;}
  else if(e.st==='ch'){f=Math.floor((e.wd||0)/6)%8;}
  else if(e.st==='wind'){strip=n+'_atk';f=Math.min(2,Math.floor(t/16*3));}
  else if(e.st==='swing'){strip=n+'_atk';f=Math.min(7,3+Math.floor(t/12*5));}
  else if(e.st==='burst'){strip=n+'_atk';const i=Math.min(2,Math.floor(t/7));f=t>=20?7:(t%7<3?[1,5,1][i]:[2,3,6][i]);if(e.kick>0){dx=-e.face*e.kick;e.kick--;}}
  else if(e.st==='throw'){strip=n+'_atk';f=t<14?Math.min(4,Math.floor(t/14*5)):Math.min(7,5+Math.floor((t-14)/4));}
  else if(e.st==='bashW'){strip=n+'_atk';f=Math.min(4,Math.floor(t/20*5));}
  else if(e.st==='bash'){strip=n+'_atk';f=Math.min(7,5+Math.floor(t/5));}
  else f=Math.floor((e.wd||0)/4)%8;
  if(e.k==='kark'&&e.clang>0)dx+=-e.face;
  bFrame(strip,f,x+dx,e.y,e.face,o);}
function swifAI(e,P,dx){const T=ET.swif;if(e.cd>0)e.cd--;
  if(e.at>=0){e.at++;e.x+=e.face*1.4;if(e.at===22){g.eb.push({x:e.x+e.face*16,y:e.y,hz:44,vx:e.face*4.2,k:'box',life:150});beep(520,200,.1,.04,'square');}if(e.at>=28)e.at=-1;return;}
  e.x+=e.face*T.spd;e.y+=clamp(P.y-e.y,-.35,.35);
  const ahead=(P.x-e.x)*e.face;if(e.cd<=0&&inArena(e)&&ahead>70&&ahead<240&&Math.abs(P.y-e.y)<10&&!P.dead){e.at=0;e.cd=T.cd+rnd(0,50);}
  if(!P.dead&&P.inv<=0&&Math.abs(P.x-e.x)<18&&Math.abs(P.y-e.y)<10&&P.z<18){hurt(10,e.face);puff(P.x,P.y-20,'#ffb030',6);}
  /* wyjechał za ekran → zawraca innym pasem */
  if((e.face>0&&e.x>g.camX+W+70)||(e.face<0&&e.x<g.camX-70)){e.face*=-1;e.y=rnd(Y0+6,Y1-4);e.cd=Math.min(e.cd,30);beep(660,650,.08,.03,'square');}}
function drawSwif(e){shadow(e.x-g.camX,e.y,22,0);const o={flash:!!(e.flash&1)};let n,i;
  if(e.hp<=0){n='sw_crash';i=Math.min(BSM.sw_crash.n-1,(e.dieT||0)>>2);if((e.dieT||0)>50)o.a=1-((e.dieT-50)/20);}
  else if(e.at>=0){n='sw_throw';i=Math.min(BSM.sw_throw.n-1,e.at>>2);}
  else{n='sw_ride';i=e.t>>2;}
  bFrame(n,i,e.x-g.camX,e.y,e.face,o);}
function spawn(k,side){if(k==='kark'&&!g.karkN){g.karkN=1;msg('KARK ZA DRZWIAMI!|strzelaj z wyskoku albo od tyłu',150);}const T=ET[k],x=side==='L'?g.camX-(k==='swif'?80:30):g.camX+W+(k==='swif'?80:30);g.en.push({k,x,y:rnd(Y0+6,Y1-4),hp:T.hp,face:side==='L'?1:-1,t:0,cd:rnd(40,T.cd||60),at:-1,flash:0,off:rnd(-8,8),bite:0});}
/* ---------- logika ---------- */
function update(){readInput();const P=g.P,h=HERO[g.hero];g.t++;if(g.dmgFlash>0)g.dmgFlash--;g.tilt=(g.tilt||0)+((g.dlg?DLG_TILT:0)-(g.tilt||0))*.15;if(Math.abs(g.tilt)<.3)g.tilt=g.dlg?g.tilt:0;if(g.msgT>0)g.msgT--;if(g.done)return;
  if(g.shake>0)g.shake--;/* wstrząs gaśnie wszędzie (wcześniej tylko w zaułku — na ulicy trząsł w nieskończoność) */
  if(g.flash>0)g.flash--;
  if(g.dlg){dlgUpdate();return;}
  if(g.cut){updCut();return;}
  if(!(g.bs&&g.bs.st==='end'))g.st.time++;
  ultTick(P);fireTick(P);
  if(P.dead){P.deathT=(P.deathT||0)+1;P.dead=P.deathT;P.taunt=0;if(P.z>0){P.z=Math.max(0,P.z-4);}moveBody(P,P.kb||0,0,0);P.kb=(P.kb||0)*.92;
    if(P.deathT>=120){if(g.lives<=0){state='over';g.t=0;return;}P.dead=0;P.deathT=0;P.hp=100;P.inv=130;P.kb=0;msg('ZOSTAŁO ŻYĆ: '+g.lives,70);}}
  else if(P.stunT>0){P.stunT--;moveBody(P,P.kb||0,0,0);P.kb*=.88;P.z=Math.max(0,P.z-4);}/* ogłuszony po taranie */
  else{if(I.vp&&P.z<=0&&P.hitT<=0&&!P.taunt&&!(g.ultT>0&&g.hero==='l'))P.taunt=TAUNT_T;if(P.taunt>0&&(K.l||K.r||K.u||K.d||K.j||K.f||I.xp||P.hitT>0))P.taunt=0;if(P.taunt>0)P.taunt--;/* V = docinka, jak w głównej grze */
    const tn=P.taunt>0,mx=tn?0:(K.r?1:0)-(K.l?1:0),my=tn?0:(K.d?1:0)-(K.u?1:0);
    if(P.hitT>0){P.hitT--;moveBody(P,P.kb||0,0,P.z);P.kb*=.85;}else if(g.ultT>0&&g.hero==='l'){moveBody(P,0,my*1.1,0);P.shotT=12;}/* promień: tylko góra/dół — omiatasz pasy */else{moveBody(P,mx*2.3,my*1.5,P.z);if(mx)P.face=mx;}
    if(K.j&&P.z<=0&&!P.jl&&!(g.ultT>0&&g.hero==='l')){P.vz=6.2;/* promień Łysej: bez skoku, jak w głównej grze */P.jl=1;beep(300,620,.12,.04);}if(!K.j)P.jl=0;
    if(P.z>0||P.vz>0){P.z+=P.vz;P.vz-=.36;if(P.z<=0){P.z=0;P.vz=0;}}
    P.y=clamp(P.y,Y0,Y1);
    const lo=g.scene==='alley'?24:Math.max(20,g.camX+16),hi=g.scene==='alley'?W-24:g.camX+W-16;P.x=clamp(P.x,lo,hi);
    if(P.cd>0)P.cd--;if(P.inv>0)P.inv--;if(P.shotT>0)P.shotT--;
    const canShoot=!g.bs||g.bs.st==='p1'||g.bs.st==='p2';if(K.f&&P.cd<=0&&P.hitT<=0&&canShoot&&!(g.ultT>0&&g.hero==='l')){P.cd=Math.max(3,h.cd-(g.wl>=2&&g.hero==='m'?3:0));P.shotT=12;const M=A.heroes[g.hero].meta[P.z>0?'jump':P.shotT&&!mx&&!my?'shoot':'run'],m=M.muz[P.fr%M.muz.length]||[72,64];
      const hz=(FW-1-m[1])+P.z,bx=P.x+(m[0]-(FW/2-4))*P.face;beep(h.snd[0],h.snd[1],.05,.04,h.snd[2]);
      /* strzał z przyłożenia: wróg między bohaterem a lufą dostaje od razu (inaczej pocisk rodzi się już za nim) */
      let pb=null;for(const e of g.en){if(e.hp<=0||!inArena(e))continue;const T=ET[e.k],rel=(e.x-P.x)*P.face;if(Math.abs(e.y-P.y)<14&&rel>-8&&rel<(bx-P.x)*P.face+T.w/2&&hz<T.h+12){pb=e;break;}}
      const S=shotPattern(g.hero,g.wl,h);let skip0=false;
      if(pb){hitEn(pb,S[0].dmg,bx,P.y,hz,P.face);skip0=!S[0].pierce;}else if(g.bs&&(bossHitTest(bx,P.y,hz,S[0].dmg,P.face)||bossHitTest(P.x+P.face*10,P.y,hz,S[0].dmg,P.face)))skip0=true;
      S.forEach((o,i)=>{if(i===0&&skip0)return;g.st.shots++;g.bul.push({x:bx,y:P.y+(o.dy||0),vy:o.vy||0,hz,vx:h.spd*P.face,life:Math.round(330/h.spd),dmg:o.dmg,sc:o.sc||1,tol:o.tol||14,pierce:!!o.pierce,hit:i===0&&pb?[pb]:[]});});}
    P.anim=P.hitT>0?'hit':P.z>0?'jump':(mx||my)?'run':P.shotT>0?'shoot':'idle';
    const M=A.heroes[g.hero].meta[P.anim];if(++P.ft>=(P.anim==='run'?4:P.anim==='idle'?8:5)){P.ft=0;P.fi=((P.fi||0)+1)%M.order.length;}P.fr=M.order[(P.fi||0)%M.order.length];}
  /* kamera i areny */
  const A_=ARENAS[g.ai];
  if(g.scene==='alley'){}else if(g.lock<0){const tg=clamp(Math.max(g.camX,P.x-240),0,END-W+120),d=tg-g.camX;g.camX+=Math.min(d,Math.max(2.6,Math.min(d*.06,5)));if(A_&&g.camX>=A_.x){g.camX=A_.x;g.lock=g.ai;g.wave=0;g.waveT=24;g.go=0;g.sign={name:A_.name,t:0};if(A_.tram)g.tramT=200;}}
  else{const AR=ARENAS[g.lock];if(g.waveT>0&&--g.waveT===0){const [k,s,n]=AR.waves[g.wave];g.spq=g.spq||[];for(let i=0;i<n;i++)g.spq.push({k,s,t:i*16});}
    /* kolejka wejść liczona w klatkach (wcześniej setTimeout: wrogowie wchodzili w pauzie, a fala potrafiła się skończyć, zanim weszli wszyscy) */
    if(g.spq&&g.spq.length){for(const q of g.spq)q.t--;while(g.spq.length&&g.spq[0].t<=0){const q=g.spq.shift();spawn(q.k,q.s);}}
    if(g.waveT<=0&&!g.en.some(e=>e.hp>0)&&!(g.spq&&g.spq.length)){g.wave++;if(g.wave<AR.waves.length)g.waveT=18;/* następna fala rusza, gdy padnie ostatni żywy (trupy jeszcze gasną) */else{g.lock=-1;g.ai++;if(g.ai>=2)g.cpDone=true;g.go=200;g.tram=null;msg(g.ai<ARENAS.length?'DALEJ →':'NA KONIEC ULICY →',90);}}
    if(AR.tram){if(!g.tram&&--g.tramT<=0){g.tram={st:'warn',t:0,x:g.camX+W+40};bell();}}}
  if(g.go>0)g.go--;
  profUpdate(P);
  if(g.scene==='street'&&g.ai>=ARENAS.length&&P.x>END-60&&!g.trans&&(!g.prof||g.prof.st==='gone'))g.trans=36;
  if(g.trans>0&&--g.trans===0){g.scene='alley';g.cp2Done=true;musPlay('boss');g.camX=0;g.fires=[];P.x=70;P.y=310;Y0=272;Y1=350;g.en=[];g.eb=[];g.bul=[];g.items=[];g.tram=null;g.fade=40;g.sign={name:'UL. PIWNA',t:0};bossInit();}
  if(g.scene==='alley'){if(g.fade>0)g.fade--;g.alleyT++;bossUpdate();}
  /* tramwaj */
  const tr=g.tram;if(tr){tr.t++;if(tr.st==='warn'&&tr.t>55){/* krótkie ostrzeżenie (~0,9 s) */tr.st='go';tr.x=g.camX+W+30;beep(180,120,.6,.06,'sawtooth');}
    if(tr.st==='go'){tr.x-=13;const L=tr.x,R=tr.x+TRAM.width;
      if(!P.dead&&!tr.hit&&P.y>=TR0-4&&P.y<=TR1+4&&P.z<60&&P.x>L&&P.x<R){tr.hit=1;hurt(55,-1,true);P.stunT=50;g.shake=20;g.flash=6;puff(P.x,P.y-40,'#ffd040',18);beep(80,40,.5,.12,'sawtooth');msg('ROZJECHANY PRZEZ MPK!',80);}/* tramwaj: 55 obrażeń, ignoruje nietykalność, ogłusza, wyrzuca daleko */
      for(const e of g.en)if(e.y>=TR0-4&&e.y<=TR1+4&&e.x>L&&e.x<R&&e.hp>0){e.hp=0;kill(e,true);}
      if(R<g.camX-40){g.tram=null;g.tramT=rnd(260,380);}}}
  /* pociski gracza */
  for(const b of g.bul){b.x+=b.vx;b.y+=b.vy;b.life--;if(b.y<Y0-30||b.y>Y1+20)b.life=0;if(g.bs&&bossHitTest(b.x,b.y,b.hz,b.dmg,Math.sign(b.vx))){hitMark(b);b.life=0;continue;}
    const R2=g.prof;if(R2&&R2.st==='offer'&&g.scene==='street'&&Math.abs(b.y-R2.cy)<b.tol+4&&Math.abs(b.x-R2.cx)<20&&b.hz<36){hitMark(b);b.life=0;profGive();continue;}
    const K_=g.kur;if(K_&&!K_.down&&Math.abs(b.y-K_.y)<b.tol+2&&Math.abs(b.x-K_.x)<26&&b.hz<46){hitMark(b);b.life=0;kurHit(K_,b.dmg,b.x,b.hz);continue;}
    for(const e of g.en){if(e.hp<=0||!inArena(e))continue;const T=ET[e.k];if(b.hit.includes(e))continue;if(Math.abs(b.y-e.y)<b.tol&&Math.abs(b.x-e.x)<T.w/2+5&&b.hz<T.h+12){hitEn(e,b.dmg,b.x,b.y,b.hz,Math.sign(b.vx));hitMark(b);if(b.pierce)b.hit.push(e);else{b.life=0;break;}}}
    for(const o of g.br){if(o.dead)continue;const im=PR[o.k];if(Math.abs(b.y-o.y)<b.tol+2&&Math.abs(b.x-o.x)<im.width/2+3&&b.hz<im.height+6){b.life=0;o.hp-=b.dmg;o.flash=4;puff(b.x,b.y-b.hz,'#c8c0d8',3);
      if(o.hp<=0){o.dead=true;puff(o.x,o.y-20,'#8a7ab8',14);beep(220,60,.2,.06,'sawtooth');const r_=Math.random(),k=r_<.1?'dopalka':r_<.45?'kebab':'zlotowka',n=k==='zlotowka'?3:1;for(let i=0;i<n;i++)g.items.push({k,x:o.x+rnd(-12,12),y:clamp(o.y+rnd(-8,8),Y0,Y1),z:10,vz:rnd(2,4),t:0});}break;}}}
  g.bul=g.bul.filter(b=>b.life>0);hfxTick(g);
  kurUpdate();
  /* wrogowie */
  for(const e of g.en){const T=ET[e.k];e.t++;if(e.flash>0)e.flash--;if(e.hp<=0)continue;const dx=P.x-e.x,dy=(P.y+e.off)-e.y;
    if(e.k==='swif'){swifAI(e,P,dx);continue;}
    if(MOBAI[e.k]){if(e.hp>0&&g.lock>=0&&!inArena(e)){const s_=e.x<g.camX+W/2?1:-1;e.x+=s_*2;if(!e.st)e.face=s_;}/* wejście na ekran szybkim krokiem — bez długiego czekania na falę */MOBAI[e.k](e,P,dx,dy);e.y=clamp(e.y,Y0,Y1);continue;}
    if(e.at>=0){e.at++;if(e.at===14){const hz=e.k==='kan'?50:40;g.eb.push({x:e.x+e.face*22,y:e.y,hz,vx:e.face*(e.k==='kan'?4.6:3.3),k:e.k,life:160});beep(e.k==='kan'?260:420,120,.12,.04,'sawtooth');}if(e.at>=24)e.at=-1;continue;}
    if(e.k==='rat'&&e.back>0){e.back--;moveBody(e,-Math.sign(dx)*2.2,0,0);}
    else if(e.k==='rat'){e.face=Math.sign(dx)||e.face;const ox=e.x,oy=e.y;moveBody(e,Math.sign(dx)*T.spd*(Math.abs(dx)>14?1:0),clamp(dy,-1.2,1.2),0);if(e.x===ox&&Math.abs(dx)>14)moveBody(e,0,(e.y<P.y?-1:1)*1.4,0);
      if(e.bite>0)e.bite--;else if(!P.dead&&Math.abs(dx)<20&&Math.abs(P.y-e.y)<10&&P.z<18){hurt(9,Math.sign(dx));e.bite=50;e.back=26;}}
    else{e.face=Math.sign(dx)||e.face;const want=Math.abs(dx)-T.keep,mvx=clamp(want*Math.sign(dx)*.05,-T.spd,T.spd),ox=e.x;moveBody(e,mvx,clamp(dy,-.9,.9),0);if(mvx&&e.x===ox)moveBody(e,0,(e.y<P.y?-1:1)*1,0);
      if(--e.cd<=0&&inArena(e)&&Math.abs(P.y-e.y)<9&&Math.abs(dx)<300&&!P.dead){e.at=0;e.cd=T.cd+rnd(0,40);}}
    for(const o of g.en)if(o!==e&&o.hp>0&&Math.abs(o.x-e.x)<22&&Math.abs(o.y-e.y)<10){e.y+=e.y<o.y?-.9:.9;e.x+=e.x<o.x?-.5:.5;}
    e.y=clamp(e.y,Y0,Y1);}
  g.en=g.en.filter(e=>e.hp>0||e.flash>0||(e.k==='swif'&&e.dieT<70)||(MOBAI[e.k]&&(e.dieT||0)<46));for(const e of g.en)if(MOBAI[e.k]&&e.hp<=0)e.dieT=(e.dieT||0)+1;for(const e of g.en)if(e.k==='swif'&&e.hp<=0){e.dieT=(e.dieT||0)+1;if(e.dieT<20)e.x+=e.face*(3-e.dieT*.15);}
  for(const b of g.eb){if(b.k==='bottle'){bottleUpd(b,P);continue;}b.x+=b.vx;if(b.vy)b.y+=b.vy;if(b.k==='wave'){b.t++;(b.tr=b.tr||[]).push([b.x,b.y]);if(b.tr.length>16)b.tr.shift();if(b.t%3===0)g.parts.push({x:b.x-b.vx*3,y:b.y-rnd(0,3),vx:-b.vx*.15,vy:-rnd(.3,1),life:12,c:b.t%2?'#8a6a78':'#ff4a5a'});if(b.t%4===0)g.parts.push({x:b.x-b.vx*4,y:b.y-b.hz+rnd(-14,14),vx:-b.vx*.1,vy:rnd(-.5,.5),life:8,c:'#ff4a5a'});}b.life--;if(!P.dead&&P.inv<=0&&Math.abs(b.y-P.y)<11&&Math.abs(b.x-P.x)<12&&b.hz>P.z-4&&b.hz<P.z+64){b.life=0;hurt(b.k==='kan'?14:b.k==='lm'?12:b.k==='neon'?7:b.k==='wave'?24:10,Math.sign(b.vx));}}
  g.eb=g.eb.filter(b=>b.life>0&&b.x>g.camX-60&&b.x<g.camX+W+60);
  /* znajdźki */
  for(const it of g.items){it.t++;if(it.z>0||it.vz>0){it.z+=it.vz;it.vz-=.3;if(it.z<0){it.z=0;it.vz=0;}}
    /* fanty zawsze w zasięgu: nie wypadają za krawędź ekranu ani poza pas */
    if(it.t<40){if(g.scene==='street')it.x=clamp(it.x,g.camX+22,g.camX+W-22);else it.x=clamp(it.x,26,W-26);}it.y=clamp(it.y,Y0,Y1);/* tylko przy wypadnięciu — potem leżą w miejscu (wcześniej ciągnęły się za ekranem) */
    /* lekki magnes: z bliska fanty same podjeżdżają do bohatera */
    const mdx=P.x-it.x,mdy=P.y-it.y;if(!P.dead&&it.z<=0&&Math.abs(mdx)<56&&Math.abs(mdy)<30){const d=Math.hypot(mdx,mdy)||1,v=Math.min(d,2.6);it.x+=mdx/d*v;it.y+=mdy/d*v;}
    if(!P.dead&&Math.abs(it.x-P.x)<20&&Math.abs(it.y-P.y)<14&&P.z<24){it.got=1;if(it.k==='kebab'){P.hp=Math.min(100,P.hp+35);msg('KEBAB! +35 HP',60);S.pick();}else if(it.k==='dopalka'){if(g.wl<3){g.wl++;msg('DOPAŁKA!|BROŃ POZIOM '+g.wl,90);}else if(g.over<50){g.over=Math.min(50,g.over+25);addUlt(20);msg('DOPAŁKA!|NADMIAR MOCY +25 HP',90);}else{g.coins+=10;msg('DOPAŁKA!|NADMIAR NA MAKSA · +10 ZŁ',90);}S.pick();}else{g.coins++;S.coin();}}}
  g.items=g.items.filter(i=>!i.got&&i.t<900);
  for(const p of g.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.life--;}g.parts=g.parts.filter(p=>p.life>0);
  for(const d of g.dn)d.t--;g.dn=g.dn.filter(d=>d.t>0);
  for(const o of g.br)if(o.flash>0)o.flash--;}
/* ================= BOSS: LADY M + GHOST RYPIARZ (placeholdery rysowane w kodzie) ================= */
const DOOR={x:290,y:266};
function bossInit(){g.bs={st:'wait',t:0,line:-1,lt:0,door:0,burst:false,t0:0};g.lm={x:400,y:300,z:0,face:-1,hp:230,max:230,st:'idle',t:0,cnt:0,flash:0,vis:true,bub:'',bubT:0};
  g.gr={x:340,y:284,z:0,face:-1,hp:480,max:480,st:'watch',t:0,flash:0,vis:true,bub:'',bubT:0,second:0};g.cans=[];g.fx=[];g.shake=0;}
const INTRO=[['gr','Patrz, M. Turyści na Bałutach.'],['lm','Zgubiliście się, placki?'],['gr','Załatw ich. Ja sobie popatrzę.']];
function say(e,s,t){e.bub=s;e.bubT=t||110;e.bub0=e.bubT;}
function walkTo(e,x,y,s){const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d<s){e.x=x;e.y=y;return true;}e.x+=dx/d*s;e.y+=dy/d*s;e.wd=(e.wd||0)+s;if(Math.abs(dx)>1)e.face=Math.sign(dx);return false;}
function bossUpdate(){const B=g.bs,P=g.P,L=g.lm,Gh=g.gr;B.t++;if(L.bubT>0)L.bubT--;if(Gh.bubT>0)Gh.bubT--;if(L.flash>0)L.flash--;if(Gh.flash>0)Gh.flash--;
  for(const f of g.fx)f.t--;g.fx=g.fx.filter(f=>f.t>0);
  /* oboje już czekają w zaułku — bez wychodzenia z knajpy */
  if(B.st==='wait'){L.face=Math.sign(P.x-L.x)||-1;Gh.face=Math.sign(P.x-Gh.x)||-1;if(B.t>50){B.st='intro';B.t=0;dlgStart(INTRO,()=>{Gh.vis=false;puff(Gh.x,Gh.y-50,'#3a3048',18);B.st='p1';B.t=0;B.t0=g.t;if(g.st.bossT0<0)g.st.bossT0=g.st.time;L.st='idle';L.t=0;msg('LADY M',90);});}return;}
  if(B.st==='intro'){L.face=Math.sign(P.x-L.x)||-1;Gh.face=Math.sign(P.x-Gh.x)||-1;return;}
  if(B.st==='p1'){ladyAI(L,P);if(L.hp<=0){B.st='p1end';B.t=0;L.st='kneel';g.eb=[];B.dropAt=0;}return;}
  if(B.st==='p1end'){/* Ghost spada z nieba na środek zaułka */
    if(B.t===40&&!B.d1){B.d1=1;dlgStart([['lm','GHOST! Rozwal ich!']],()=>{B.tpAt=B.t+6;});}
    /* M się teleportuje: cyjanowy błysk, smuga w górę, znika */
    if(B.tpAt&&B.t>=B.tpAt&&L.vis){const k=B.t-B.tpAt;if(k===0){beep(400,2400,.35,.05,'sine');}L.tp=k;if(k%2===0)g.fx.push({k:'ghostimg',x:L.x+rnd(-6,6),y:L.y-k*3,face:L.face,t:12});
      if(k===16){L.vis=false;for(let i=0;i<26;i++)g.parts.push({x:L.x+rnd(-14,14),y:L.y-rnd(0,70),vx:rnd(-1.5,1.5),vy:rnd(-4,-1),life:rnd(16,30),c:i%2?'#7ef0ff':'#fff'});B.dropAt=B.t+30;}}
    if(B.dropAt&&B.t===B.dropAt){Gh.vis=true;Gh.x=clamp(P.x+(P.x<320?110:-110),80,560);Gh.y=clamp(P.y,Y0+6,Y1-6);Gh.z=300;Gh.vz=0;Gh.st='fall';Gh.face=Math.sign(P.x-Gh.x)||-1;beep(900,200,.5,.04,'sine');}
    if(Gh.st==='fall'){Gh.vz-=.6;Gh.z+=Gh.vz;if(Gh.z<=0){Gh.z=0;Gh.st='watch';g.shake=30;beep(60,30,.5,.12,'sawtooth');for(let i=0;i<30;i++)g.parts.push({x:Gh.x+rnd(-36,36),y:Gh.y-rnd(0,10),vx:rnd(-3,3),vy:rnd(-3,0),life:rnd(18,34),c:i%2?'#8a8aa0':'#5a4a3a'});
        if(!P.dead&&Math.abs(P.x-Gh.x)<40&&Math.abs(P.y-Gh.y)<16)hurt(20,Math.sign(P.x-Gh.x)||1);Gh.landT=-1;}}
    if(Gh.landT===-1&&g.shake<=0){Gh.landT=-2;dlgStart([['gr','KTO RUSZYŁ MOJĄ M?!'],['gr','Teraz ja się z wami pobawię.']],()=>{Gh.landT=B.t;});}
    if(Gh.landT>0&&Gh.st==='watch'){Gh.face=Math.sign(P.x-Gh.x)||Gh.face;if(B.t>Gh.landT+60){B.st='p2';B.t=0;Gh.st='walk';Gh.t=0;msg('GHOST RYPIARZ',90);}}return;}
  if(B.st==='p2'){ghostAI(Gh,P);if(Gh.hp<=0){B.st='end';B.t=0;Gh.st='scream';Gh.t=0;Gh.bubT=0;g.lm.bubT=0;B.endDlg=1;g.cans=[];g.eb=[];g.bossTime=g.t-B.t0;g.st.bossEnd=g.st.time;}return;}
  if(B.st==='end'){/* porażka: klęka, ręce ku niebu i wrzask */if(B.endDlg===1&&B.t===12){g.shake=22;g.flash=8;beep(620,80,1.6,.09,'sawtooth');beep(310,60,1.6,.05,'square');}
    if(B.endDlg===1&&B.t>12&&B.t<150&&B.t%9===0)g.shake=Math.max(g.shake,6);
    if(B.endDlg===1&&B.t>190){B.endDlg=2;dlgStart([['gr','To... jeszcze... nie koniec...']],()=>{B.endT=B.t;});}if(B.endT&&B.t>B.endT+50&&!g.done){g.done=true;state='win';g.t=0;}}}
/* ---- Lady M: szybka, nieuchwytna ---- */
/* czubki luf w klatkach biegu (zmierzone z cyjanowych pikseli sprite'a): [x od środka, wysokość] */
const LM_RUNTIP=[[22,22],[13,20],[14,38],[21,55],[15,39],[13,29],[17,31],[23,45]];
/* Lady M się nabija: kwestie zależne od płci bohatera (Łysa = koleżanko), z odstępem, żeby nie gadała bez przerwy */
function lmTaunt(L,kind,force){if(L.tcd>0&&!force)return;const f=g.hero==='l',T={
  dodge:[f?'Za wolno, koleżanko!':'Za wolno, kolego!','Tu jestem! Haloo!','Próbuj szczęścia, placku!',f?'Za wolno, koleżanko!':'Za wolno, kolego!'],
  hit:['Boli? Ma boleć!','Ale masz śmiszny ryj!','Ja się dopiero rozgrzewam.','I kto tu jest bossem?'],
  miss:[f?'Fuksiara.':'Fuksiarz.','Następnym razem nie uskoczysz.'],
  dead:['Następny proszę!','Leżeć i nie wstawać!']}[kind];
  const l=!L.slow&&kind==='dodge'?T[0]:T[Math.floor(Math.random()*T.length)];if(kind==='dodge')L.slow=1;say(L,l,80);L.tcd=200;}
function ladyAI(L,P){const sp=L.hp<L.max/2?1.35:1;L.t++;if(L.tcd>0)L.tcd--;if(P.dead&&!L.deadT){L.deadT=1;lmTaunt(L,'dead',1);}if(!P.dead)L.deadT=0;
  const pick=()=>{if(L.cnt>=3){L.st='reload';L.t=0;say(L,'Przeładowuję!',70);L.tcd=120;beep(600,300,.15,.04);return;}
    const r=Math.random(),nx=r<.5?'aim':'run';if(r>=.75){/* 50% celownik, 25% bieg ze strzelaniem (wcześniej nieosiągalny), 25% salto */L.st='flip';L.t=0;lmTaunt(L,'dodge',!L.slow);L.fx0=L.x;L.side=Math.sign(P.x-L.x)||1;L.fx1=clamp(P.x+L.side*80,50,590);return;}
    const side=Math.random()<.5?-1:1;L.tx=clamp(P.x+side*rnd(150,220),50,590);L.ty=clamp(P.y+rnd(-26,26),Y0,Y1);L.st='dash';L.next=nx;L.t=0;beep(1200,400,.08,.03);};
  if(L.st==='idle'){L.face=Math.sign(P.x-L.x)||L.face;if(L.t>20/sp)pick();}
  else if(L.st==='dash'){const d=walkTo(L,L.tx,L.ty,10*sp);if(L.t%2===0)g.fx.push({k:'ghostimg',x:L.x,y:L.y,face:L.face,t:10});if(d){L.st=L.next;L.t=0;L.face=Math.sign(P.x-L.x)||L.face;
      if(L.st==='aim'){L.rx=P.x;L.ry=P.y;L.shot=0;L.lock=0;beep(1800,1800,.3,.02,'sine');}
      if(L.st==='run'){L.ry=P.y;L.y=P.y;L.dir=Math.sign(P.x-L.x)||1;}}}
  else if(L.st==='aim'){/* celownik: jedzie za graczem, staje, miga na czerwono, strzał; potem drugi pistolet — krócej */
    const TR=(L.shot?26:50)/sp,LK=16;L.face=Math.sign(L.rx-L.x)||L.face;
    if(L.t<TR){L.rx+=(P.x-L.rx)*.16;L.ry+=(P.y-L.ry)*.16;}else if(!L.lock){L.lock=1;beep(2200,2200,.08,.03,'square');}
    if(L.t>=TR+LK){g.fx.push({k:'tracer',x:L.x,y:L.y,rx:L.rx,ry:L.ry,face:L.face,t:8});puff(L.rx,L.ry-30,'#7ef0ff',6);beep(300,80,.2,.07,'sawtooth');
      if(!P.dead&&Math.abs(P.x-L.rx)<14&&Math.abs(P.y-L.ry)<10&&P.z<30){hurt(16,L.face);if(Math.random()<.5)lmTaunt(L,'hit');}else if(L.shot===1&&Math.random()<.25)lmTaunt(L,'miss');
      if(++L.shot>=2){L.cnt++;if(Math.random()<.5){/* odskok po serii */const side=Math.sign(L.x-P.x)||1;L.tx=clamp(L.x+side*rnd(70,120),50,590);L.ty=clamp(L.y+rnd(-24,24),Y0,Y1);L.st='dash';L.next='idle';L.t=0;beep(1200,400,.08,.03);lmTaunt(L,'dodge',!L.slow);}else{L.st='idle';L.t=0;}}else{L.t=0;L.lock=0;}}}
  else if(L.st==='run'){L.x+=L.dir*6.5*sp;L.face=L.dir;if(L.t%5===0){const T=LM_RUNTIP[(g.t>>2)%8],mx=L.x+L.dir*(T[0]+4);g.eb.push({x:mx,y:L.y,vy:(L.t%10?.4:-.4),hz:T[1],vx:L.dir*(6.5*sp+5),k:'lm',life:90});g.fx.push({k:'mflash',x:mx,y:L.y,hz:T[1],t:4});beep(900,300,.05,.03);}/* pociski szybsze od niej — wcześniej je wyprzedzała i ciągnęła na sobie jak kropki */
    if(!P.dead&&P.inv<=0&&Math.abs(P.x-L.x)<16&&Math.abs(P.y-L.y)<10&&P.z<20)hurt(14,L.dir);if(L.x<50||L.x>590){L.x=clamp(L.x,50,590);L.cnt++;L.st='idle';L.t=0;}}
  else if(L.st==='flip'){const T=34/sp,k=Math.min(1,L.t/T);L.x=L.fx0+(L.fx1-L.fx0)*k;L.y+= (P.y-L.y)*.08;L.z=Math.sin(Math.PI*k)*72;if(k>=1){L.z=0;L.face=Math.sign(P.x-L.x)||L.face;L.st='flipshot';L.t=0;}}
  else if(L.st==='flipshot'){if(L.t>=4&&L.t<=19&&L.t%5===4){g.fx.push({k:'mflash',x:L.x+L.face*32,y:L.y,hz:53,t:4});g.eb.push({x:L.x+L.face*32,y:L.y,vy:((L.t>>2)%2?.3:-.3),hz:53,vx:L.face*9,k:'lm',life:120});beep(900,300,.05,.03);}if(L.t>24){L.cnt++;L.st='idle';L.t=0;}}
  else if(L.st==='reload'){if(L.t>80/sp){L.cnt=0;L.st='idle';L.t=0;}}}
/* ---- Ghost Rypiarz: wolny taran ---- */
/* obrót z opóźnieniem i martwą strefą — koniec z migotaniem lewo/prawo, gdy gracz jest blisko */
function turnTo(e,dx,delay){const s=Math.sign(dx);if(!s||s===e.face||Math.abs(dx)<16){e.turnT=0;return;}if(++e.turnT>=delay){e.face=s;e.turnT=0;}}
const ENRAGE_T=70*60;/* enrage (WoW): po 70 s fazy Ghosta taran leci bez przerwy */
function ghostAI(Gh,P){const rage=Gh.hp<Gh.max*.4;Gh.t++;const dx=P.x-Gh.x,dy=P.y-Gh.y;const enr=g.bs&&g.bs.st==='p2'&&g.bs.t>ENRAGE_T;
  if(enr&&!Gh.enr){Gh.enr=1;say(Gh,'DOŚĆ TEGO. ROZJADĘ WAS.',110);msg('GHOST WPADA W SZAŁ!|taran bez przerwy — kończ go!',150);g.shake=18;beep(60,30,.6,.12,'sawtooth');
    if(Gh.st==='walk'||Gh.st==='recover'){Gh.st='chargeW';Gh.t=0;Gh.second=0;}}
  if(enr&&g.t%3===0)g.parts.push({x:Gh.x+rnd(-18,18),y:Gh.y-rnd(10,95),vx:rnd(-.4,.4),vy:-rnd(.6,1.4),life:18,c:g.t%2?'#ff2a3a':'#ff8a30'});
  if(rage&&!Gh.raged){Gh.raged=1;say(Gh,'MASKA PĘKŁA. TERAZ BOLI.',100);g.shake=14;}
  const toRecover=n=>{Gh.st='recover';Gh.t=0;Gh.rec=n;};
  if(Gh.st==='walk'&&enr){Gh.st='chargeW';Gh.t=0;Gh.second=0;}
  else if(Gh.st==='walk'){turnTo(Gh,dx,12);let mx=clamp(dx,-.7,.7),my=clamp(dy,-.5,.5);if(Math.sign(mx)!==Gh.face)mx=0;/* nie cofa się tyłem — najpierw się obraca */Gh.x+=mx;Gh.y+=my;Gh.wd=(Gh.wd||0)+Math.hypot(mx,my);
    if(Gh.t>40){const d=Math.abs(dx);if(d<80&&Math.abs(dy)<18){Gh.st='slashW';Gh.t=0;beep(220,440,.2,.04);}
      else if(Gh.t>80||d>120){Gh.t=0;const r=Math.random();if(d>220&&r<.55){Gh.st='waveW';beep(800,1600,.25,.03,'sine');}else if(d<210&&r<.6){Gh.st='pump';beep(160,120,.08,.08,'square');}else if(r<.8||d<210){Gh.st='chargeW';Gh.second=0;}else Gh.st='kick';}}}
  else if(Gh.st==='pump'){if(Gh.t<30)turnTo(Gh,dx,6);if(Gh.t===20)beep(160,120,.08,.08,'square');if(Gh.t>40){const r=(P.x-Gh.x)*Gh.face,wid=10+r*(rage?.32:.22);
      if(!P.dead&&r>0&&r<190&&Math.abs(P.y-Gh.y)<wid&&P.z<40)hurt(r<80?34:20,Gh.face);g.fx.push({k:'cone',x:Gh.x,y:Gh.y,face:Gh.face,t:12,rage});g.shake=6;beep(120,40,.3,.1,'sawtooth');toRecover(40);}}
  /* fala z maczety (Ninja Gaiden): zamach z błyskiem, półksiężyc leci tam, gdzie stałeś; w furii dwie fale */
  else if(Gh.st==='waveW'){if(Gh.t<12)turnTo(Gh,dx,4);if(Gh.t>24){Gh.st='wave';Gh.t=0;Gh.wn=0;Gh.wy=P.y;}}
  else if(Gh.st==='wave'){const fire=(ty)=>{const fl=Math.max(20,Math.abs(P.x-Gh.x)/5.2);g.eb.push({k:'wave',x:Gh.x+Gh.face*30,y:Gh.y,vy:(ty-Gh.y)/fl,hz:30,vx:Gh.face*5.2,life:160,t:0});beep(260,90,.25,.07,'sawtooth');};
    if(Gh.t===1){fire(Gh.wy);}if(rage&&Gh.t===22){fire(clamp(P.y+(Math.random()<.5?-26:26),Y0,Y1));}if(Gh.t>(rage?32:12))toRecover(30);}
  else if(Gh.st==='slashW'){if(Gh.t>22){Gh.st='slash';Gh.t=0;beep(500,120,.15,.06,'sawtooth');if(!P.dead&&Math.abs(dx)<88&&Math.abs(dy)<18&&dx*Gh.face>-10){hurt(28,Gh.face);P.kb=Gh.face*6;}g.fx.push({k:'arc',x:Gh.x,y:Gh.y,face:Gh.face,t:10});}}
  else if(Gh.st==='slash'){if(Gh.t>10)toRecover(30);}
  else if(Gh.st==='chargeW'){const T=enr?20:Gh.second?24:50;turnTo(Gh,P.x-Gh.x,8);Gh.y+=(P.y-Gh.y)*.12;if(Gh.t%6===0)g.parts.push({x:Gh.x-Gh.face*16,y:Gh.y-2,vx:-Gh.face*rnd(.5,1.5),vy:-rnd(.2,1),life:16,c:'#6a6078'});if(Gh.t>T){Gh.st='charge';Gh.t=0;beep(90,200,.4,.07,'sawtooth');}}
  else if(Gh.st==='charge'){Gh.x+=Gh.face*9;if(!P.dead&&P.inv<=0&&Math.abs(P.x-Gh.x)<32&&Math.abs(P.y-Gh.y)<18&&P.z<30){hurt(42,Gh.face);P.kb=Gh.face*12;P.stunT=40;g.shake=16;puff(P.x,P.y-40,'#ffb030',14);beep(70,40,.35,.1,'sawtooth');}/* taran: 42 obrażeń, odrzut i ogłuszenie */
    if(Gh.x<44||Gh.x>596){Gh.x=clamp(Gh.x,44,596);g.shake=18;puff(Gh.x+Gh.face*20,Gh.y-50,'#b8a890',16);beep(60,30,.4,.12,'square');
      if(enr){Gh.face*=-1;Gh.st='stun';Gh.t=0;}else if(rage&&!Gh.second){Gh.second=1;Gh.face*=-1;Gh.st='chargeW';Gh.t=0;}else{Gh.st='stun';Gh.t=0;say(Gh,'@#%&!',60);}}}
  else if(Gh.st==='stun'){if(Gh.t>(enr?16:rage?75:95)){if(enr){Gh.st='chargeW';Gh.t=0;Gh.second=0;}else toRecover(20);}}
  else if(Gh.st==='kick'){if(Gh.t<20)turnTo(Gh,dx,6);if(Gh.t===26){g.cans.push({x:Gh.x+Gh.face*30,y:clamp(P.y,Y0,Y1),vx:Gh.face*4.6,hp:4,rot:0});beep(180,90,.2,.07,'square');}if(Gh.t>40)toRecover(25);}
  else if(Gh.st==='recover'){if(Gh.t>Gh.rec){Gh.st='walk';Gh.t=0;}}
  Gh.y=clamp(Gh.y,Y0,Y1);
  for(const c of g.cans){c.x+=c.vx;c.rot+=c.vx*.1;if(!P.dead&&P.inv<=0&&Math.abs(c.x-P.x)<14&&Math.abs(c.y-P.y)<10&&P.z<24){hurt(18,Math.sign(c.vx));c.hp=0;puff(c.x,c.y-10,'#9aa0b0',10);}}
  g.cans=g.cans.filter(c=>c.hp>0&&c.x>-30&&c.x<W+30);}
/* trafienia gracza w bossów; zwraca true, jeśli coś trafiono */
function bossHitTest(x,y,hz,d,dir){if(!g.bs)return false;const B=g.bs;
  for(const c of g.cans){if(Math.abs(c.y-y)<12&&Math.abs(c.x-x)<12&&hz<26){c.hp-=d;puff(x,y-hz,'#c8c0d8',3);if(c.hp<=0){puff(c.x,c.y-10,'#9aa0b0',10);for(let i=0;i<2;i++)g.items.push({k:'zlotowka',x:c.x+rnd(-8,8),y:clamp(c.y+rnd(-5,5),Y0,Y1),z:10,vz:rnd(2,3),t:0});}return true;}}
  const tgt=B.st==='p1'?g.lm:B.st==='p2'?g.gr:null;if(!tgt||tgt.hp<=0)return false;const isL=tgt===g.lm,w=isL?14:24,hh=isL?70:104,dep=isL?14:20;
  if(Math.abs(tgt.y-y)<dep&&Math.abs(tgt.x-x)<w&&hz>tgt.z-6&&hz<tgt.z+hh){if(isL&&tgt.st==='dash'){return false;}
    const mult=(isL?(tgt.st==='reload'?2:1):(tgt.st==='stun'?1.5:1))*(g.ultT>0&&g.hero==='m'?2:1),dd=d*mult;tgt.hp-=dd;addUlt(dd*.45);tgt.flash=4;tgt.hitT=10;puff(x,y-hz,mult>1?'#ffe066':'#ffe9a0',mult>1?6:3);beep(mult>1?1200:820,300,.04,.03);g.dn.push({x:tgt.x,y:tgt.y-hh-4,t:30,v:dd});return true;}
  return false;}
/* ---- rysowanie placeholderów ---- */
/* poziomy broni na ulicy: rozrzut idzie W GŁĄB (dy = przesunięcie pasa, vy = rozjeżdżanie się po głębokości) */
function shotPattern(k,wl,h){const d=h.dmg;
  if(k==='b'){if(wl===1)return[{dmg:d}];if(wl===2)return[{dmg:d,dy:-6},{dmg:d,dy:6}];return[{dmg:d},{dmg:d,vy:-.55},{dmg:d,vy:.55}];}
  if(k==='m'){if(wl>=3)return[{dmg:d+1.2,sc:1.45,tol:20,pierce:true}];return[{dmg:d,pierce:true}];}
  if(wl===1)return[{dmg:d}];if(wl===2)return[{dmg:d+1,sc:1.4,tol:16}];return[{dmg:d+.5,sc:1.2},{dmg:d+.5,sc:1.2,vy:-.35},{dmg:d+.5,sc:1.2,vy:.35}];}
/* KURIER BARTO EXPRESS — łódzki odpowiednik kapsuły z Contry: przejeżdża hulajnogą przez ulicę na losowej głębokości, zestrzelony gubi dopałkę */
function kurUpdate(){const P=g.P;if(g.scene!=='street'||g.done||g.trans>0)return;
  if(!g.kur){if(--g.kurT>0)return;const fromL=Math.random()<.5,dir=fromL?1:-1;
    g.kur={x:fromL?g.camX-50:g.camX+W+50,y:rnd(Y0+8,Y1-8),dir,vx:2.2*dir,hp:3,flash:0,t:0,down:0,rz:0,rvz:0};
    beep(660,650,.1,.05,'square');setTimeout(()=>beep(660,650,.1,.05,'square'),160);
    if(!g.kurN){msg('ROBOT BARTO EXPRESS!|zestrzel go — wiezie dopałkę',150);}g.kurN=(g.kurN||0)+1;return;}
  const K=g.kur;K.t++;if(K.flash>0)K.flash--;
  if(!K.down){K.x+=K.vx;K.y+=Math.sin(K.t/14)*.25;K.y=clamp(K.y,Y0,Y1);
    if((K.dir>0&&K.x>g.camX+W+70)||(K.dir<0&&K.x<g.camX-70)){g.kur=null;g.kurT=Math.round(rnd(1300,1900));}}
  else{K.down++;K.vx*=.8;K.x+=K.vx;if(K.down>110){g.kur=null;g.kurT=Math.round(rnd(1300,1900));}}}
function kurHit(K,d,x,hz){K.hp-=d;K.flash=4;puff(x,K.y-hz,'#ffd040',4);
  if(K.hp<=0){K.down=1;addUlt(4);K.rvz=4.5;puff(K.x,K.y-30,'#ff5ad0',14);beep(500,90,.35,.06,'sawtooth');g.kills++;
    g.items.push({k:'dopalka',x:K.x,y:K.y,z:24,vz:4,t:0});for(let i=0;i<2;i++)g.items.push({k:'zlotowka',x:K.x+rnd(-14,14),y:clamp(K.y+rnd(-6,6),Y0,Y1),z:16,vz:rnd(2,4),t:0});}}
function drawKur(K){/* robocik dostawczy Barto Express (SpriteCook) */if(K.down>80&&(K.down>>2)&1)return;shadow(K.x-g.camX,K.y,18,0);
  if(K.down)bFrame('rb_break',Math.min(BSM.rb_break.n-1,K.down>>2),K.x-g.camX,K.y,K.dir,{});
  else bFrame('rb_drive',K.t>>2,K.x-g.camX,K.y,K.dir,{flash:!!K.flash});}
function R(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
/* sprite'y bossów (SpriteCook): paski klatek, kotwica = stopy */
const BSP={};for(const k in A.belt.sp.img)BSP[k]=img(A.belt.sp.img[k]);const BSM=A.belt.sp.meta;
function bFrame(n,i,x,y,face,o){const M=BSM[n],im=BSP[n];if(!im||!im.complete)return;i=((i%M.n)+M.n)%M.n;o=o||{};ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);
  if(o.rot){ctx.translate(0,-M.ay/2);ctx.rotate(o.rot);ctx.translate(0,M.ay/2);}if(o.sy)ctx.scale(1,o.sy);if(o.flash)ctx.filter='brightness(3)';if(o.a!==undefined)ctx.globalAlpha=o.a;
  ctx.drawImage(im,i*M.w,0,M.w,M.h,-M.ax,-M.ay,M.w,M.h);ctx.restore();}
let LMTRAIL=null;function lmTrail(){if(LMTRAIL)return LMTRAIL;const M=BSM.lm_run,im=BSP.lm_run;if(!im.complete)return null;const c=document.createElement('canvas');c.width=M.w;c.height=M.h;const x=c.getContext('2d');
  x.drawImage(im,3*M.w,0,M.w,M.h,0,0,M.w,M.h);x.globalCompositeOperation='source-in';x.fillStyle='#7ef0ff';x.fillRect(0,0,M.w,M.h);return LMTRAIL=c;}
function stT(e,st){if(e._st!==st){e._st=st;e._at=0;}else e._at++;if(e.hitT>0)e.hitT--;return e._at;}
function drawLady(L){if(!L.vis)return;if(L.tp>0&&(L.tp&1))return;shadow(L.x,L.y,13,L.z);const st=L.st,at=stT(L,st);if(st==='dash')return;const x=L.x,y=L.y-L.z,f=L.face,o={flash:!!(L.flash&1)};
  if(st==='run'||st==='intro')bFrame('lm_run',g.t>>2,x,y,f,o);
  else if(st==='limp')bFrame('lm_run',g.t>>3,x,y,f,o);
  else if(st==='flip'){const k=Math.min(.999,L.t/34);bFrame('lm_flip',1+k*5|0,x,y,f,o);}
  else if(st==='flipshot')bFrame('lm_shoot',3+Math.min(4,L.t>>2),x,y,f,o);
  else if(st==='aim')bFrame('lm_shoot',L.lock&&L.t%40>12?3:2,x,y,f,o);
  else if(st==='kneel')bFrame('lm_kneel',Math.min(7,at>>2),x,y,f,o);
  else if(L.hitT>0&&st==='idle')bFrame('lm_hit',10-L.hitT>>1,x,y,f,o);
  else if(st==='reload'){bFrame('lm_reload',0,x,y-(L.hitT>0?2:Math.abs(Math.sin(g.t*.12))),f,o);/* poza przeładowania + spadające magazynki */
    if(at===6||at===40){g.parts.push({x:L.x+f*10,y:L.y-40,vx:f*rnd(.3,1),vy:-1.2,life:26,c:'#2a2a34'});g.parts.push({x:L.x+f*10,y:L.y-39,vx:f*rnd(.3,1),vy:-1.2,life:26,c:'#7ef0ff'});beep(500,480,.03,.03,'square');}
    if(at===60)beep(900,1200,.05,.03,'square');}
  else bFrame('lm_idle',g.t>>3,x,y,f,o);}
function drawGhost(Gh){if(!Gh.vis)return;const x=Gh.x,y=Gh.y-(Gh.z||0),f=Gh.face,st=Gh.st,t=Gh.t,at=stT(Gh,st),o={flash:!!(Gh.flash&1)};shadow(Gh.x,Gh.y,24,Gh.z||0);
  if(st==='fall'){bFrame('gr_slash',3,x,y,f,o);return;}
  if(st==='pump'||st==='slashW'||st==='slash'||st==='waveW'||st==='wave')Gh.la=st==='pump'?'pump':'slash';
  if(st==='scream'){const B=g.bs,j=B&&B.t>12&&B.t<150?(Math.random()*2-1)|0:0;bFrame('gr_scream',0,x+j,y,f,o);return;}
  if(st==='down'){bFrame('gr_down',Math.min(7,at>>2),x,y,f,o);return;}
  if(Gh.hitT>0&&(st==='walk'||st==='recover'))bFrame('gr_stun',1+(10-Gh.hitT>>2),x,y,f,o);
  else if(st==='walk')bFrame('gr_walk',(Gh.wd||0)/2.4|0,x,y,f,o);
  else if(st==='watch')bFrame('gr_idle',g.t/9|0,x,y,f,o);
  else if(st==='kick')bFrame('gr_kick',Math.min(7,t*8/40|0),x,y,f,o);
  else if(st==='pump')bFrame('gr_pump',t<20?0:1,x,y,f,o);
  else if(st==='slashW')bFrame('gr_slash',Math.min(5,t*6/22|0),x,y,f,o);
  else if(st==='waveW'){bFrame('gr_slash',Math.min(5,t*6/24|0),x,y,f,o);if(t>14&&(t>>1)&1){const gx=Math.round(x-f*14),gy=Math.round(y-112);ctx.fillStyle='#fff';ctx.fillRect(gx-1,gy-5,2,10);ctx.fillRect(gx-5,gy-1,10,2);ctx.fillStyle='#ff8a9a';ctx.fillRect(gx-1,gy-1,2,2);}}
  else if(st==='wave'){/* fala wylatuje dokładnie w klatce cięcia (6); w furii szybki ponowny zamach i drugie cięcie */const k=t<4?6:t<12?7:t<16?4:t<21?5:t<25?6:7;bFrame('gr_slash',k,x,y,f,o);}
  else if(st==='slash')bFrame('gr_slash',t<4?6:7,x,y,f,o);
  else if(st==='chargeW')bFrame('gr_charge',0,x+(Math.random()*2-1),y,f,o);
  else if(st==='charge')bFrame('gr_charge',g.t>>1,x,y,f,o);
  else if(st==='stun')bFrame('gr_stun',g.t>>3,x,y,f,o);
  else if(st==='recover'){const a=Gh.la==='slash'?'gr_slash':'gr_pump',k=Math.min(7,(a==='gr_slash'?6:2)+(t/4|0));bFrame(a,k,x,y,f,o);}
  else bFrame('gr_idle',g.t/9|0,x,y,f,o);
  const hy=y-100;
  if(Gh.raged){ctx.fillStyle='#4a4a4a';const cx=Math.round(x+f*6);ctx.fillRect(cx,hy+6,1,9);ctx.fillRect(cx+f,hy+14,3*f,1);ctx.fillRect(cx-f*5,hy+12,1,6);}
  if(st==='stun')for(let i=0;i<3;i++){const a=g.t/8+i*2.1;R(x+Math.cos(a)*16-1,hy-10+Math.sin(a)*4,3,3,'#ffe066');}}
function lmReticle(){const L=g.lm;if(!(L&&L.st==='aim'&&g.bs&&g.bs.st==='p1'))return;const lk=L.lock;if(lk&&!((g.t>>1)&1))return;
  const x=Math.round(L.rx),y=Math.round(L.ry-30),c=lk?'#ff3a5a':'#7ef0ff',r=lk?12:16;
  const ring=(col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-r-4,y);ctx.lineTo(x-r+4,y);ctx.moveTo(x+r-4,y);ctx.lineTo(x+r+4,y);ctx.moveTo(x,y-r-4);ctx.lineTo(x,y-r+4);ctx.moveTo(x,y+r-4);ctx.lineTo(x,y+r+4);ctx.stroke();};
  ring('#000',4);ring(c,2);ctx.fillStyle=c;ctx.fillRect(x-1,y-1,2,2);ctx.lineWidth=1;}
function drawBossFx(){const Pp=g.P;if(Pp.stunT>0)for(let i=0;i<3;i++){const a=g.t/7+i*2.1;R(Pp.x-g.camX+Math.cos(a)*12-1,Pp.y-Pp.z-82+Math.sin(a)*3,3,3,'#ffe066');}
lmReticle();
  hfxDraw(g,g.camX,0);/* iskry trafień jak w głównej grze */
  for(const f of g.fx){if(f.k==='mflash'){const x=Math.round(f.x-g.camX),y=Math.round(f.y-f.hz);ctx.fillStyle='#fff';ctx.fillRect(x-2,y-2,5,5);ctx.fillStyle='rgba(126,240,255,.7)';ctx.fillRect(x-4,y-1,9,3);ctx.fillRect(x-1,y-4,3,9);continue;}
    if(f.k==='tracer'){ctx.strokeStyle='rgba(220,255,255,'+(f.t/8)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x+f.face*32,f.y-53);ctx.lineTo(f.rx,f.ry-30);ctx.stroke();ctx.lineWidth=1;}
    else if(f.k==='cone'){ctx.fillStyle='rgba(255,200,120,'+(f.t/14)+')';for(let i=0;i<26;i++){const r=rnd(20,190),wd=(10+r*(f.rage?.32:.22));ctx.fillRect(Math.round(f.x+f.face*(30+r)),Math.round(f.y-50+rnd(-wd,wd)*.5),3,2);}
      ctx.fillStyle='rgba(255,180,80,'+(f.t/24)+')';ctx.beginPath();ctx.moveTo(f.x+f.face*40,f.y-50);ctx.lineTo(f.x+f.face*230,f.y-50-30);ctx.lineTo(f.x+f.face*230,f.y-50+30);ctx.fill();}
    else if(f.k==='arc'){ctx.strokeStyle='rgba(230,230,255,'+(f.t/10)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x+f.face*20,f.y-56,48,f.face>0?-1.2:Math.PI-1.2+2.4- 2.4,f.face>0?1.1:Math.PI+1.2);ctx.stroke();ctx.lineWidth=1;}
    else if(f.k==='ghostimg'){const tc=lmTrail();ctx.globalAlpha=f.t/20;if(tc){ctx.save();ctx.translate(Math.round(f.x),Math.round(f.y));ctx.scale(f.face||1,1);ctx.drawImage(tc,-BSM.lm_run.ax,-BSM.lm_run.ay);ctx.restore();}ctx.globalAlpha=1;}}}
function drawCan(c){shadow(c.x,c.y,8,0);ctx.save();ctx.translate(Math.round(c.x),Math.round(c.y-9));ctx.rotate(c.rot);R(-8,-9,16,18,'#8a90a0');R(-8,-9,16,3,'#5a6070');R(-8,6,16,3,'#5a6070');R(-2,-5,4,10,'#6a7080');ctx.restore();}
/* dymek 1:1 z głównej gry (draw.js) */
function bubble(text,x,y,shape,col,fs){fs=fs||10;ctx.font=fs+'px "Wujas Pixel",monospace';const tw=ctx.measureText(text).width;const w=tw+(fs<10?20:28),h=fs<10?26:34;let bx=Math.round(Math.min(W-w-6,Math.max(6,x-w/2))),by=Math.round(y-h);
  ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.beginPath();
  if(shape==='burst'||shape==='spike'){const cx=bx+w/2,cy=by+h/2,n=shape==='burst'?16:22;for(let i=0;i<=n*2;i++){const a=i/(n*2)*6.283,r=(i%2?1:(shape==='burst'?1.18:1.28));ctx.lineTo(cx+Math.cos(a)*(w/2)*r,cy+Math.sin(a)*(h/2+4)*r);}}
  else{const r=12;ctx.moveTo(bx+r,by);ctx.arcTo(bx+w,by,bx+w,by+h,r);ctx.arcTo(bx+w,by+h,bx,by+h,r);ctx.arcTo(bx,by+h,bx,by,r);ctx.arcTo(bx,by,bx+w,by,r);}
  ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-6,by+h-2);ctx.lineTo(x+4,by+h-2);ctx.lineTo(x-4,by+h+12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(x-5,by+h-5,9,5);
  ctx.translate(bx+w/2,by+h/2);ctx.rotate(-.04);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(text,1,2);ctx.fillStyle='#111';ctx.fillText(text,0,1);
  if(text.endsWith('♥')){const hx=-tw/2+ctx.measureText(text.slice(0,-1)).width+ctx.measureText('♥').width/2;ctx.fillStyle='#e8283c';ctx.fillText('♥',hx,1);}
  ctx.restore();ctx.textBaseline='top';}

/* przeszkody: każdy niezniszczony rekwizyt ma „stopę” (prostokąt na ziemi); po osiach, żeby dało się ślizgać wzdłuż */
function blocked(x,y,z){if(g.scene!=='street')return false;for(const o of g.br){if(o.dead)continue;const im=PR[o.k],hw=(im.width||30)/2-3,hd=7;if(z>(im.height||40)*.7)continue;if(Math.abs(x-o.x)<hw+6&&Math.abs(y-o.y)<hd+3)return true;}return false;}
/* rekwizyty (kosze, automaty, śmieci) blokują tylko gracza — wróg potrafił utknąć na kupce śmieci i fala stała */
function moveBody(b,dx,dy,z){const pl=b===g.P;if(dx&&!(pl&&blocked(b.x+dx,b.y,z)))b.x+=dx;if(dy&&!(pl&&blocked(b.x,b.y+dy,z)))b.y+=dy;}
function hitEn(e,d,x,y,hz,dir){const T=ET[e.k];
  if(e.k==='kark'&&e.hp>0&&dir===-e.face&&hz<60&&e.st!=='bash'){e.clang=6;puff(x,y-hz,'#ffe066',4);beep(1500,900,.05,.03,'square');return;}/* drzwi jak tarcza: od przodu i nisko — nic */e.hp-=d*(g.ultT>0&&g.hero==='m'?2:1);e.flash=4;e.x+=dir*(e.k==='rat'?6:1.5);if(e.k==='rat')e.back=Math.max(e.back||0,10);puff(x,y-hz,'#ffe9a0',3);beep(820,300,.04,.03);g.dn.push({x:e.x,y:e.y-T.h-4,t:30,v:d});if(e.hp<=0)kill(e);}
function kill(e,tram){const T=ET[e.k];e.flash=6;g.kills++;g.st.kills++;g.streak++;if(g.streak%STREAK_N===0&&!g.quip&&!g.P.dead&&SQUIPS[g.hero])g.quip={txt:pickQ(SQUIPS[g.hero],'s'),t0:g.t-50};addUlt(T.ult||5);puff(e.x,e.y-T.h/2,tram?'#ff5ad0':'#7ef0ff',tram?20:10);beep(tram?160:600,80,.18,.05,'sawtooth');
  for(let i=0;i<T.coins;i++)g.items.push({k:'zlotowka',x:e.x+rnd(-10,10),y:clamp(e.y+rnd(-6,6),Y0,Y1),z:16,vz:rnd(2,4),t:0});if(tram)msg('ROZJECHANY!',40);}
function hurt(d,dir,tram){/* P.stunT ustawiane przez taran Ghosta */const P=g.P;if(P.inv>0&&!tram||P.dead||g.cut||(!tram&&g.ultT>0&&(g.hero==='m'||g.hero==='l')))return;d*=(g.hero==='m'?.8:1);if(g.over>0){const a_=Math.min(g.over,d);g.over-=a_;d-=a_;}P.hp-=d;g.st.dmg+=d;g.dmgFlash=10;g.streak=0;P.taunt=0;P.inv=60;P.hitT=14;P.kb=(dir||-P.face)*(tram?16:2.5);S.hurt();puff(P.x,P.y-40,'#ff5a5a',8);
  if(P.hp<=0){P.hp=0;P.dead=1;P.deathT=0;P.hitT=0;g.lives--;g.st.deaths++;g.deaths++;g.shake=12;g.wl=Math.max(1,g.wl-1);puff(P.x,P.y-30,'#ff5a5a',20);}}
/* ---------- rysowanie ---------- */
/* mini pixel-font 5 px (ostry w każdym rozmiarze) do tabliczek ulic na mapie */
const PF={A:['010','101','111','101','101'],B:['110','101','110','101','110'],C:['011','100','100','100','011'],E:['111','100','110','100','111'],G:['011','100','101','101','011'],
  I:['111','010','010','010','111'],K:['101','110','100','110','101'],L:['100','100','100','100','111'],'Ł':['100','110','100','100','111'],M:['10001','11011','10101','10001','10001'],
  N:['1001','1101','1011','1001','1001'],O:['010','101','101','101','010'],P:['110','101','110','100','100'],R:['110','101','110','101','101'],S:['011','100','010','001','110'],
  T:['111','010','010','010','010'],U:['101','101','101','101','111'],W:['10001','10001','10101','11011','10001'],Y:['101','101','010','010','010'],'.':['0','0','0','0','1'],' ':['00','00','00','00','00']};
Object.assign(PF,{D:['110','101','101','101','110'],F:['111','100','110','100','100'],H:['101','101','111','101','101'],J:['001','001','001','101','010'],
  Q:['010','101','101','110','011'],V:['101','101','101','101','010'],X:['101','101','010','101','101'],Z:['111','001','010','100','111'],
  '0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['110','001','010','100','111'],'3':['110','001','010','001','110'],'4':['101','101','111','001','001'],
  '5':['111','100','110','001','110'],'6':['011','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','110'],
  /* ogonki: 6 wierszy — pierwszy rysowany piksel wyżej (kreska), ostatni piksel niżej (ogonek) */
  'Ą':['010','101','111','101','101','001'],'Ę':['111','100','110','100','111','001'],
  'Ć':['001','011','100','100','100','011'],'Ń':['0010','1001','1101','1011','1001','1001'],'Ó':['001','010','101','101','101','010'],'Ś':['001','011','100','010','001','110'],
  'Ź':['001','111','001','010','100','111'],'Ż':['010','111','001','010','100','111'],
  '!':['1','1','1','0','1'],'?':['110','001','010','000','010'],'-':['000','000','111','000','000'],':':['0','1','0','1','0'],',':['0','0','0','1','1'],"'":['1','1','0','0','0'],'/':['001','001','010','100','100']});
const PF_TAIL={'Ą':1,'Ę':1};/* 6-wierszowe z ogonkiem w dół; pozostałe 6-wierszowe mają kreskę u góry */
function pfW(t){let w=0;for(const ch of t)w+=(PF[ch]||PF[' '])[0].length+1;return w-1;}
function pfDraw(t,x,y,c){ctx.fillStyle=c;for(const ch of t){const G=PF[ch]||PF[' '],o=G.length>5&&!PF_TAIL[ch]?-1:0;for(let r=0;r<G.length;r++)for(let k=0;k<G[r].length;k++)if(G[r][k]==='1')ctx.fillRect(x+k,y+r+o,1,1);x+=G[0].length+1;}}
function wallPlate(x,y,t){t=t.replace('UL. ','UL.');const w=pfW(t)+8;x=Math.round(x);y=Math.round(y);/* „UL.” sklejone z nazwą — bez odstępu */
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(x+1,y+1,w,11);ctx.fillStyle='#1d4fa8';ctx.fillRect(x,y,w,11);ctx.fillStyle='#e8eef8';
  ctx.fillRect(x+1,y+1,w-2,1);ctx.fillRect(x+1,y+9,w-2,1);ctx.fillRect(x+1,y+1,1,9);ctx.fillRect(x+w-2,y+1,1,9);pfDraw(t,x+4,y+3,'#fff');}
function bg(){ctx.fillStyle='#0c0a24';ctx.fillRect(0,0,W,H);if(g.scene==='alley'){if(ALLEY.complete)ctx.drawImage(ALLEY,0,0);
    /* neon knajpy w ramce nad drzwiami (ramka lekko przekrzywiona) */
    const T='KLUB DE WOLAJ';ctx.save();ctx.translate(295,75);ctx.rotate(-.032);ctx.font='8px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
    [...T].forEach((ch,i)=>{const off=(i-(T.length-1)/2)*8,flick=i===10&&(g.t%170<20&&(g.t>>1)&1);ctx.globalAlpha=flick?.15:(g.t%330<3?.5:1);
      ctx.shadowColor='#ff3ad0';ctx.shadowBlur=7;ctx.fillStyle='#ff4ad8';ctx.fillText(ch,off,0);ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.globalAlpha*=.6;ctx.fillText(ch,off,0);});
    ctx.restore();wallPlate(334,112,'UL. PIWNA');if(g.bs&&g.bs.door){ctx.fillStyle='#0a0810';ctx.fillRect(266,118,48,112);if(g.bs.door===1){ctx.fillStyle='rgba(255,170,80,.22)';ctx.fillRect(266,118,48,112);}}return;}
  if(FAR.complete){const w=FAR.width,o=-Math.floor(((g.camX*.25)%w+w)%w);for(let x=o;x<W;x+=w)ctx.drawImage(FAR,x,-70);}
  if(PAN.every(i=>i.complete)){const tot=PAN.length*640,p=((g.camX*.85)%tot+tot)%tot;let i=Math.floor(p/640),x=-(p%640);for(;x<W;x+=640,i=(i+1)%PAN.length)ctx.drawImage(PAN[i],Math.round(x),ST-274);}
  /* napisy w pustych ramkach wbudowanych w tło (współrzędne warstwy budynków, paralaksa .85) */
  for(const [wx,wy,bw,bh,t,c,sq] of BOXTXT){const x=Math.round(wx-g.camX*.85);if(x<-bw||x>W)continue;const L=t.split('|');ctx.save();ctx.font='8px "Wujas Pixel",monospace';ctx.textAlign='left';ctx.textBaseline='middle';
    const fl=g.t%410<4,big=L.every(l=>ctx.measureText(l).width<=bw-4)||sq,lh=big?8:6;
    L.forEach((l,i)=>{const cy=wy+bh/2+(i-(L.length-1)/2)*lh;ctx.globalAlpha=fl&&i===0?.3:1;
      if(big){const tw=ctx.measureText(l).width,sx=Math.min(1,(bw-6)/tw),lx=Math.round(x+(bw-tw*sx)/2),yy=Math.round(cy)+1;ctx.save();ctx.translate(lx,yy);ctx.scale(sx,1);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillText(l,0,1);ctx.fillStyle=c;ctx.fillText(l,0,0);ctx.restore();}
      else{const tw=pfW(l),lx=x+Math.floor((bw-tw)/2),yy=Math.round(cy-2.5);pfDraw(l,lx,yy+1,'rgba(255,255,255,.35)');pfDraw(l,lx,yy,c);}});/* podświetlany kaseton: ciemne litery na jasnym tle */
    ctx.restore();}
  for(const A of ARENAS){const x=A.x*.85+150-g.camX*.85;if(x>-120&&x<W+20)wallPlate(x,156,A.name);}
  for(const [k,wx,y,t,c,br] of SIGNS){const im=NEON[k],x=Math.round(wx-g.camX*.85);if(!im.complete||x<-im.width||x>W)continue;ctx.drawImage(im,x,y);
    if(t){const M=NM[k],[ix,iy,iw,ih]=M.in,cx=x+ix+iw/2,cy=y+iy+ih/2;const L0=k==='vert'?[t]:t.split('|'),big=k!=='vert'&&L0.length===1&&t.length*16<=iw-4&&ih>=17,fs=big?16:8;ctx.save();ctx.font=fs+'px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
      const L=k==='vert'?t.split(''):t.split('|'),lh=9,seed=wx%97;let n=0;
      L.forEach((ln,li)=>{const yy=Math.round(cy+(li-(L.length-1)/2)*lh)+1;[...ln].forEach((ch,ci)=>{const idx=n++,off=(ci-(ln.length-1)/2)*fs,flick=idx===br&&((g.t+seed*7)%140<18&&(g.t>>1)&1);
        ctx.globalAlpha=flick?.18:((g.t+seed)%400<3?.5:1);ctx.shadowColor=c;ctx.shadowBlur=6;ctx.fillStyle=c;ctx.fillText(ch,Math.round(cx+off),yy);ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.globalAlpha*=.55;ctx.fillText(ch,Math.round(cx+off),yy);});});
      ctx.restore();}}
  /* ulica (pas z grafiki, powtarzany) */
  if(STREET.complete&&STREET.width){const w=STREET.width,o=-Math.floor(((g.camX)%w+w)%w);for(let x=o;x<W;x+=w)ctx.drawImage(STREET,x,ST);}
  /* ostrzeżenie tramwaju */
  const tr=g.tram;if(tr&&tr.st==='warn'&&(tr.t>>3)&1){ctx.fillStyle='rgba(255,40,80,.28)';ctx.fillRect(0,TR0-6,W,TR1-TR0+12);}
}
function shadow(x,y,w,z){ctx.fillStyle='rgba(0,0,0,'+(.45-Math.min(.25,z/200))+')';ctx.beginPath();ctx.ellipse(Math.round(x),Math.round(y)+1,w*(1-Math.min(.4,z/160)),4,0,0,6.3);ctx.fill();}
function drawHero(){const P=g.P;if(g.cut)return;const x=Math.round(P.x-g.camX),y=Math.round(P.y-P.z);shadow(P.x-g.camX,P.y,15,P.z);
  /* śmierć, docinka i mignięcie po trafieniu — tak samo jak w głównej grze */
  if(P.dead){const im=HS[g.hero].die,fw=128,fr=Math.min(7,Math.floor((P.deathT||0)/8));if(im.complete){ctx.save();ctx.translate(x,y);ctx.scale(P.face,1);ctx.drawImage(im,fr*fw,0,fw,96,-(fw/2-4),-95,fw,96);ctx.restore();}return;}
  if(P.taunt>0){drawTaunt(g,{x,y,face:P.face,taunt:P.taunt});return;}
  if(P.inv>0&&P.hitT<=0&&(P.inv>>2)&1)return;const im=HS[g.hero][P.anim];if(!im.complete)return;
  ctx.save();ctx.translate(x,y);ctx.scale(P.face,1);if(g.ultT>0&&g.hero==='m')ctx.globalAlpha=.4;if(P.hitT>0&&(P.hitT>>1)&1)ctx.filter='brightness(1.8) sepia(1) hue-rotate(-30deg) saturate(4)';
  ctx.drawImage(im,P.fr*FW,0,FW,FW,-(FW/2-4),-(FW-1),FW,FW);ctx.restore();}
/* dymki bohatera z głównej gry: tekst na wejście, dobra passa, śmierć (+ czaszka) */
function heroBubbles(){const P=g.P,x=Math.round(P.x-g.camX),y=Math.round(P.y-P.z);
  if(P.dead){const dt=P.deathT||0;if(dt>10&&DQUIPS[g.hero]){const bx=x+P.face*6,by=y-78,s=Math.min(1,(dt-10)/5);ctx.save();ctx.translate(bx,by);ctx.scale(s,s);ctx.translate(-bx,-by);bubble(DQUIPS[g.hero],bx,by,'round',g.h.c,8);ctx.restore();}
    if(dt>44)skullBubble(x-P.face*20,y-30,Math.min(1,(dt-44)/6),g.t);return;}
  if(g.quip&&!g.dlg&&!g.cut){const f={quip:g.quip,P:{x:P.x,y:P.y-P.z,face:P.face,dead:P.dead},camX:g.camX,t:g.t,h:g.h,hero:g.hero};drawQuip(f);if(f.quip===null)g.quip=null;}}
function drawEnemy(e){if(e.k==='swif'){drawSwif(e);return;}if(MOBAI[e.k]){drawMob(e);return;}const T=ET[e.k],atk=e.at>=0&&T.atk,key=atk?T.atk:T.walk,M=A.enemies[key],im=EN[key];shadow(e.x-g.camX,e.y,T.w*.6,0);if(!im.complete)return;
  const f=atk?Math.min(M.n-1,Math.floor(e.at/6)):Math.floor(e.t/(e.k==='rat'?3:6))%M.n;ctx.save();ctx.translate(Math.round(e.x-g.camX),Math.round(e.y));ctx.scale(-e.face,1);
  if(e.hp<=0)ctx.globalAlpha=e.flash/6;if(e.flash&1)ctx.filter='brightness(3)';ctx.drawImage(im,f*M.fw,0,M.fw,M.fh,-M.fw/2,-M.fh+1,M.fw,M.fh);ctx.restore();}
function drawTram(tr){const x=Math.round(tr.x-g.camX),b=TR1+6;if(TRAM.complete)ctx.drawImage(TRAM,x,b-TRAM.height);
  if((g.t>>1)&1){ctx.fillStyle='rgba(126,240,255,.35)';ctx.beginPath();ctx.moveTo(x+6,b-44);ctx.lineTo(x-90,b-70);ctx.lineTo(x-90,b-6);ctx.fill();}}
function draw(){const sh=g.shake>0;if(sh){ctx.save();ctx.translate(Math.round(rnd(-3,3)),Math.round(rnd(-2,2)));}ctx.fillStyle='#000';ctx.fillRect(-8,-8,W+16,H+16);ctx.save();ctx.translate(0,-Math.round(g.tilt||0));bg();const P=g.P,list=[];
  for(const o of g.br)if(!o.dead&&g.scene==='street')list.push([o.y,()=>{const im=PR[o.k];shadow(o.x-g.camX,o.y,im.width*.45,0);ctx.save();if(o.flash&1)ctx.filter='brightness(2.5)';ctx.drawImage(im,Math.round(o.x-g.camX-im.width/2),Math.round(o.y-im.height+2));ctx.restore();}]);
  for(const it of g.items)list.push([it.y,()=>{const im=PU[it.k];if(it.t>700&&(it.t>>2)&1)return;shadow(it.x-g.camX,it.y,7,it.z);const s=it.k==='zlotowka'?.6:.8,bob=it.z>0?0:Math.sin(it.t/8)*2;ctx.drawImage(im,Math.round(it.x-g.camX-im.width*s/2),Math.round(it.y-it.z-im.height*s-4+bob),im.width*s,im.height*s);}]);
  for(const e of g.en)list.push([e.y,()=>drawEnemy(e)]);if(g.kur)list.push([g.kur.y,()=>drawKur(g.kur)]);if(g.scene==='alley'&&g.bs){list.push([g.lm.y,()=>drawLady(g.lm)]);list.push([g.gr.y,()=>drawGhost(g.gr)]);for(const c of g.cans)list.push([c.y,()=>drawCan(c)]);}list.push([P.y,drawHero]);if(g.tram&&g.tram.st==='go')list.push([TR1+4,()=>drawTram(g.tram)]);
  if(g.gren)list.push([g.gren.y,drawGren]);
  const R_=g.prof;if(g.scene==='street'&&R_&&R_.st!=='gone'&&R_.st!=='hidden'){list.push([R_.y,()=>{if(R_.st==='arrive'&&R_.t<16&&(R_.t>>1)&1)return;shadow(R_.x-g.camX,R_.y,14,0);bFrame('prof_idle',g.t>>3,R_.x-g.camX,R_.y,1,{flash:R_.st==='arrive'&&R_.t<16});}]);
    if(R_.st==='summon'||R_.st==='offer')list.push([R_.cy,()=>{if(R_.st==='summon'&&R_.t<20&&(R_.t>>1)&1)return;shadow(R_.cx-g.camX,R_.cy,17,0);bFrame('apteczka',0,R_.cx-g.camX,R_.cy,1,{flash:R_.st==='offer'&&((g.t>>3)&1)===1});}]);}for(const f of g.fires)list.push([f.y-6,()=>drawFire(f)]);
  /* pociski w kolejce głębokości jak postacie (wcześniej zawsze na wierzchu — np. butelka zza tramwaju albo fala Ghosta przed graczem) */
  const bi=(BUL2[g.hero]&&BUL2[g.hero][g.wl-1])||BUL[g.hero];for(const b of g.bul)list.push([b.y+.5,()=>{ctx.save();ctx.translate(Math.round(b.x-g.camX),Math.round(b.y-b.hz));ctx.scale(Math.sign(b.vx),1);if(bi.complete)ctx.drawImage(bi,-bi.width+6,-bi.height/2);ctx.restore();
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(Math.round(b.x-g.camX)-3,Math.round(b.y),6,1);}]);
  for(const b of g.eb)list.push([b.y+.5,()=>{const x=Math.round(b.x-g.camX),y=Math.round(b.y-b.hz);if(b.k==='wave'){/* smuga po ziemi — widać, że fala sunie po bruku */
      const T=b.tr||[],n=T.length;for(let i=1;i<n;i++){const k=i/n,[x0,y0]=T[i-1],[x1,y1]=T[i];
        ctx.strokeStyle='rgba(120,10,30,'+(k*.55)+')';ctx.lineWidth=2+k*7;ctx.beginPath();ctx.moveTo(x0-g.camX,y0);ctx.lineTo(x1-g.camX,y1);ctx.stroke();
        ctx.strokeStyle='rgba(255,70,90,'+(k*.9)+')';ctx.lineWidth=1+k*3;ctx.beginPath();ctx.moveTo(x0-g.camX,y0-1);ctx.lineTo(x1-g.camX,y1-1);ctx.stroke();
        if(k>.6){ctx.strokeStyle='rgba(255,230,235,'+((k-.6)*1.6)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x0-g.camX,y0-1);ctx.lineTo(x1-g.camX,y1-1);ctx.stroke();}}
      ctx.lineWidth=1;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-14,Math.round(b.y),24,2);bFrame('fx_wave',b.t>>2,x+Math.sign(b.vx)*12,y,Math.sign(b.vx),{});return;}
    if(b.k==='bottle'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-3,Math.round(b.y),6,2);if(b.molo){ctx.fillStyle='rgba(255,140,30,.35)';ctx.beginPath();ctx.arc(x,y,9,0,6.3);ctx.fill();ctx.fillStyle=(g.t>>1)&1?'#ffd040':'#ff6a1a';ctx.fillRect(x-2,y-11,4,5);}ctx.save();ctx.translate(x,y);ctx.rotate(b.rot);ctx.fillStyle='#1a1020';ctx.fillRect(-3,-7,6,13);ctx.fillStyle='#7a4a1a';ctx.fillRect(-2,-3,4,8);ctx.fillRect(-1,-6,2,3);ctx.fillStyle='#c89a5a';ctx.fillRect(-1,-2,1,5);ctx.restore();return;}if(b.k==='box'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-5,Math.round(b.y),10,2);ctx.fillStyle='#1a1020';ctx.fillRect(x-6,y-6,12,11);ctx.fillStyle='#ff8a3a';ctx.fillRect(x-5,y-5,10,9);ctx.fillStyle='#c85a1a';ctx.fillRect(x-5,y+1,10,3);ctx.fillStyle='#fff3dc';ctx.fillRect(x-1,y-5,2,9);return;}if(b.k==='lm'){const f=Math.sign(b.vx)||1;ctx.fillStyle='rgba(126,240,255,.35)';ctx.fillRect(f>0?x-14:x+2,y-1,12,2);ctx.fillStyle='#7ef0ff';ctx.fillRect(x-4,y-2,8,4);ctx.fillStyle='#fff';ctx.fillRect(f>0?x:x-3,y-1,3,2);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-3,Math.round(b.y),6,1);return;}/* pociski M: smugowe */
    ctx.fillStyle=b.k==='kan'?'#ffb84a':b.k==='lm'?'#7ef0ff':b.k==='box'?'#ff8a3a':b.k==='neon'?'#ff5ad0':'#9cff5a';ctx.fillRect(x-3,y-2,6,4);ctx.fillStyle='#fff';ctx.fillRect(x-1,y-1,2,2);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-3,Math.round(b.y),6,1);}]);
  list.sort((a,b)=>a[0]-b[0]);for(const [,f] of list)f();
  if(g.ultT>0&&g.hero==='l')drawBeam();
  if(g.scene==='alley'&&g.bs)drawBossFx();
  for(const p of g.parts){ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x-g.camX),Math.round(p.y),2,2);}
  ctx.font='8px "Wujas Pixel",monospace';ctx.textAlign='center';for(const d of g.dn){ctx.fillStyle='#000';ctx.fillText(d.v.toFixed(1),Math.round(d.x-g.camX)+1,Math.round(d.y-(30-d.t)*.6)+1);ctx.fillStyle='#ffe066';ctx.fillText(d.v.toFixed(1),Math.round(d.x-g.camX),Math.round(d.y-(30-d.t)*.6));}
  if(g.scene==='alley'&&g.bs&&g.gr.st==='scream'&&g.bs.t>12&&g.bs.t<175&&!g.dlg){const T='NnNiiIieEeEeEeEe!!!!11',k=Math.min(1,(g.bs.t-12)/10),fs=16;ctx.save();ctx.font=fs+'px "Wujas Pixel",monospace';ctx.textBaseline='middle';ctx.textAlign='left';
    const tw=ctx.measureText(T).width,x0=Math.round(clamp(g.gr.x-tw/2,6,W-tw-6)),y0=Math.round(g.gr.y-112);let xx=x0;ctx.globalAlpha=g.bs.t>160?(175-g.bs.t)/15:1;
    for(const ch of T){const cw=ctx.measureText(ch).width,jx=(Math.random()*3-1.5)|0,jy=(Math.random()*3-1.5)|0,yy=y0+jy-Math.round((1-k)*10);ctx.fillStyle='#000';ctx.fillText(ch,xx+jx+2,yy+2);ctx.fillStyle='#ff2a3a';ctx.fillText(ch,xx+jx+1,yy+1);ctx.fillStyle='#fff4e0';ctx.fillText(ch,xx+jx,yy);xx+=cw;}ctx.restore();}
  if(g.scene==='street'&&R_&&R_.st!=='gone'&&R_.st!=='hidden'){if(R_.st==='offer'&&(g.t>>4)&1){ctx.font='8px "Wujas Pixel",monospace';ctx.textBaseline='alphabetic';{const tx=Math.round(R_.cx-g.camX),ty=Math.round(R_.cy-36);ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText('WEŹ ▼',tx+1,ty+1);ctx.fillStyle='#9aff5a';ctx.fillText('WEŹ ▼',tx,ty);ctx.textAlign='left';}}
    if(R_.bubT>0){const bx=Math.round(R_.x-g.camX),by=Math.round(R_.y-76),a=(R_.bub0||110)-R_.bubT,sc=Math.min(1,a/6)*(R_.bubT<8?R_.bubT/8:1);ctx.save();ctx.translate(bx,by);ctx.scale(sc,sc);ctx.translate(-bx,-by);bubble(R_.bub,bx,by,'round','#9aff5a',8);ctx.restore();}}
  if(g.scene==='alley'&&g.bs){for(const e of [g.lm,g.gr])if(e.vis&&e.bubT>0){const gr=e===g.gr,bx=Math.round(e.x),by=Math.round(e.y-(gr?104:78)-e.z),a=(e.bub0||110)-e.bubT,sc=Math.min(1,a/6)*(e.bubT<8?e.bubT/8:1);ctx.save();ctx.translate(bx,by);ctx.scale(sc,sc);ctx.translate(-bx,-by);bubble(e.bub,bx,by,gr?'burst':'spike',gr?'#ff8a3a':'#ff5ad0',8);ctx.restore();}}
  ctx.restore();if(sh)ctx.restore();if(g.flash>0){ctx.fillStyle='rgba(255,255,255,'+Math.min(1,g.flash/12)+')';ctx.fillRect(0,0,W,H);}heroBubbles();if(g.cut)drawCut();if(g.dlg)drawDlg();else if((g.tilt||0)<2&&!g.cut)hud();}
function txt(s,x,y,c,al,sz){ctx.font=(sz||8)+'px "Wujas Pixel",monospace';ctx.textAlign=al||'left';ctx.fillStyle='#000';ctx.fillText(s,x+1,y+1);ctx.fillStyle=c||'#f2ead8';ctx.fillText(s,x,y);}
/* HUD 1:1 z główną grą (src/draw.js) — font 8px, baseline top, te same pozycje/kolory */
function sh(t,x,y,c,al){ctx.textAlign=al||'left';ctx.fillStyle='#000';ctx.fillText(t,x+1,y+1);ctx.fillStyle=c||'#f2ead8';ctx.fillText(t,x,y);ctx.textAlign='left';}
function shO(t,x,y,c){ctx.textAlign='center';ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(t,x+2,y+2);ctx.fillStyle='#0a0610';
  for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]])ctx.fillText(t,x+dx,y+dy);ctx.fillStyle=c;ctx.fillText(t,x,y);ctx.textAlign='left';}
function bossBar(e,name){if(!e)return;sh(name,W-178,6,'#ff8ad0');ctx.fillStyle='#000';ctx.fillRect(W-178,22,170,7);const hpF=Math.max(0,e.hp/e.max);e.chip=e.chip===undefined?hpF:Math.max(hpF,e.chip-.002);
  ctx.fillStyle='#fff';ctx.fillRect(W-177,23,168*e.chip,5);ctx.fillStyle='#ff4aa0';ctx.fillRect(W-177,23,168*hpF,5);}
function hud(){const P=g.P,h=HERO[g.hero];ctx.save();ctx.font='8px "Wujas Pixel",monospace';ctx.textBaseline='top';
  sh(h.name,8,6,h.c);
  const ow=Math.round(g.over||0);ctx.fillStyle='#000';ctx.fillRect(8,20,104+ow,10);const hf=Math.max(0,P.hp)/100;if(ow){/* nadmiar mocy: złoty odcinek za paskiem */ctx.fillStyle=g.dmgFlash>0&&(g.dmgFlash&2)?'#fff':'#ffc83a';ctx.fillRect(110,22,ow,6);ctx.fillStyle='#fff3b0';ctx.fillRect(110,22,ow,2);const sx=(g.t>>1)%(ow+12)-6;ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(110+Math.max(0,sx),24,Math.max(0,Math.min(3,ow-sx)),4);}ctx.fillStyle=g.dmgFlash>0&&(g.dmgFlash&2)?'#fff':(hf>.5?'#4ade5a':hf>.25?'#ffd040':'#ff3a5a');ctx.fillRect(10,22,Math.round(100*hf),6);
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(10,22,Math.round(100*hf),2);
  for(let i=0;i<g.lives;i++){const x=118+ow+i*11;ctx.fillStyle='#000';ctx.fillRect(x+1,22,9,8);ctx.fillStyle='#ff3a5a';ctx.fillRect(x,21,4,4);ctx.fillRect(x+4,21,4,4);ctx.fillRect(x+1,24,6,3);ctx.fillRect(x+3,27,2,2);}
  if(PU.zlotowka&&PU.zlotowka.complete)ctx.drawImage(PU.zlotowka,8,36);sh('× '+g.coins,28,38,'#ffd040');
  sh('BROŃ',8,56,'#c8c0d8');for(let i=0;i<3;i++){ctx.fillStyle='#000';ctx.fillRect(49+i*9,58,7,9);ctx.fillStyle=i<g.wl?h.c:'#3a3458';ctx.fillRect(48+i*9,57,7,9);}
  sh('ULT',W/2-70,20,'#c8c0d8');ctx.fillStyle='#000';ctx.fillRect(W/2-40,20,120,10);ctx.fillStyle=g.ult>=100&&(g.t>>3)&1?'#fff':h.c;ctx.fillRect(W/2-39,22,Math.round(118*g.ult/100),6);if(g.ultT>0){ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(W/2-39,22,Math.round(118*g.ultT/(g.hero==='m'?240:g.hero==='l'?240:360)),2);}if(g.ult>=100)sh('C!',W/2+86,6,'#fff');
  // prawy górny róg: bossowie jak BRS, a poza areną bossa — nazwa ulicy i fala
  let boss=false;if(g.scene==='alley'&&g.bs){const s=g.bs.st;if(s==='p1'||s==='p1end'){bossBar(g.lm,'LADY M');boss=true;}if(s==='p2'||(s==='end'&&g.gr.hp>-999)){bossBar(g.gr,'GHOST RYPIARZ');boss=true;if(s==='p2'){const left=Math.ceil((ENRAGE_T-g.bs.t)/60);if(left>0){const lw=left<=10;sh('SZAŁ ZA '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'),W-8,32,lw&&(g.t>>3)%2?'#ff4a4a':'#c8b8d8','right');}else if((g.t>>3)%2)sh('SZAŁ!',W-8,32,'#ff3a3a','right');}}}
  if(!boss)sh(g.scene==='alley'?'UL. PIWNA':g.ai<ARENAS.length?(g.lock>=0?ARENAS[g.lock].name:'→ '+ARENAS[g.ai].name)+(g.lock>=0?'  FALA '+Math.min(g.wave+1,ARENAS[g.lock].waves.length)+'/'+ARENAS[g.lock].waves.length:''):'KONIEC ULICY',W-8,6,'#c8c0d8','right');
  if(g.go>0){/* „idź, bo się ściemnia” + duża pikselowa strzałka, która pulsuje w prawo */const on=(g.go>>4)&1,bx=W-46+Math.round(Math.sin(g.t*.25)*4),by=148;
    ctx.font='10px "Wujas Pixel",monospace';if(on){const tw=ctx.measureText('IDŹ, BO SIĘ ŚCIEMNIA').width;shO('IDŹ, BO SIĘ ŚCIEMNIA',W-74-tw/2,by-1,'#ffd040');/* font nie ma kreski nad Ź — dorysowana */const zx=Math.round(W-74-tw/2-tw/2+ctx.measureText('ID').width),zy=Math.round(by-1)-5;ctx.fillStyle='#0a0610';ctx.fillRect(zx+2,zy-1,5,4);ctx.fillStyle='#ffd040';ctx.fillRect(zx+4,zy,2,1);ctx.fillRect(zx+3,zy+1,2,1);}
    const arrow=(dx,dy,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(bx+dx-16,by+dy-5);ctx.lineTo(bx+dx,by+dy-5);ctx.lineTo(bx+dx,by+dy-14);ctx.lineTo(bx+dx+18,by+dy+4);ctx.lineTo(bx+dx,by+dy+22);ctx.lineTo(bx+dx,by+dy+13);ctx.lineTo(bx+dx-16,by+dy+13);ctx.closePath();ctx.fill();};
    arrow(2,2,'rgba(0,0,0,.55)');arrow(0,0,'#0a0610');ctx.save();ctx.translate(bx,by+4);ctx.scale(.8,.78);ctx.translate(-bx,-(by+4));arrow(0,0,on?'#ffd040':'#c89a20');ctx.restore();}
  const tr=g.tram;if(tr&&tr.st==='warn'&&(tr.t>>3)&1){ctx.font='10px "Wujas Pixel",monospace';shO('! TRAMWAJ !',W-90,TR0-18,'#ff3a5a');}
  /* tabliczka z nazwą ulicy (jak łódzkie: niebieska, biała ramka) — wjeżdża przy wejściu na arenę */
  if(g.sign){const S=g.sign;S.t++;if(S.t>170)g.sign=null;else{const a=S.t<12?S.t/12:S.t>150?(170-S.t)/20:1,yy=Math.round(54-(1-a)*20);
    ctx.font='12px "Wujas Pixel",monospace';const tw=Math.ceil(ctx.measureText(S.name).width),bw=tw+28,bx=Math.round(W/2-bw/2);
    ctx.globalAlpha=a;ctx.fillStyle='#000';ctx.fillRect(bx+2,yy+2,bw,34);ctx.fillStyle='#1d4fa8';ctx.fillRect(bx,yy,bw,34);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(bx+3,yy+3,bw-6,28);
    ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='7px "Wujas Pixel",monospace';ctx.fillText('ŁÓDŹ · BAŁUTY',W/2,yy+7);ctx.font='12px "Wujas Pixel",monospace';ctx.fillText(S.name,W/2,yy+17);ctx.textAlign='left';ctx.globalAlpha=1;}}
  if(g.msgT>0){const L=g.msg.split('|');if(L.length>1){ctx.font='12px "Wujas Pixel",monospace';shO(L[0],W/2,98,'#ffd040');ctx.font='8px "Wujas Pixel",monospace';L.slice(1).forEach((l,i)=>shO(l,W/2,116+i*12,'#fff3dc'));}
    else{ctx.font='10px "Wujas Pixel",monospace';shO(L[0],W/2,104,'#ffd040');}}
  ctx.restore();
  if(g.fade>0){ctx.fillStyle='rgba(0,0,0,'+(g.fade/40)+')';ctx.fillRect(0,0,W,H);}
  if(g.trans>0){ctx.fillStyle='rgba(0,0,0,'+(1-g.trans/36)+')';ctx.fillRect(0,0,W,H);}
}
/* DIALOGI — 1:1 z UI głównej gry (drawDialog w src/draw.js): pasek kinowy u góry, ramka z portretem u dołu.
   W trybie ulicy podłoga sięga dołu ekranu, więc na czas rozmowy kamera unosi się o DLG_TILT px — ramka nie zasłania postaci. */
const DLG_TILT=64,POR={};for(const k in A.por)POR[k]=img(A.por[k]);for(const k in A.belt.por)POR[k]=img(A.belt.por[k]);
const DLG_WHO={lm:['LADY M','#7ef0ff'],gr:['GHOST RYPIARZ','#ff6a2a'],pr:['PROF. VON BLIZZMAN','#9aff5a']};
/* Profesor Compendiusz Von Blizzman na końcu ulicy: rozmowa, apteczka (wziąć albo strzelić: pełne HP, broń +1), znika — dopiero wtedy zaułek */
function profUpdate(P){const R=g.prof;if(!R||g.scene!=='street')return;R.t++;if(R.bubT>0)R.bubT--;
  /* koniec ulicy: Profesor teleportuje się na środek, gada, potem przywołuje apteczkę (też teleportem) */
  if(R.st==='hidden'&&g.ai>=ARENAS.length&&g.camX>=END-W+100&&!P.dead&&!g.dlg&&!g.cut){R.st='arrive';R.t=0;tpFx(R.x,R.y);}
  if(R.st==='arrive'&&R.t>45&&!g.dlg&&!g.cut){R.st='talk';const gr={l:'Siema, Nat!',m:'Cześć, Marewik!',b:'O, to ty Badziej.'}[g.hero];
    dlgStart([['pr',gr+' Maaaaam coś dla ciebieeee!'],['pr','Powinno ci pomóc w walce z tymi tam skórkami. Naprawdę obrzydliwe kreatury.']],()=>{R.st='summon';R.t=0;tpFx(R.cx,R.cy);});}
  if(R.st==='summon'&&R.t>30){R.st='offer';msg('APTECZKA PROFESORA|weź ją albo w nią strzel',140);}
  /* odstęp od Profesora; przy apteczce można podejść bliżej, a bez niej dalej nie puszcza */
  if(R.st!=='bye'&&R.st!=='gone'&&g.ai>=ARENAS.length){const lim=R.x-(R.st==='offer'?30:80);if(P.x>lim){P.x=lim;if(R.st==='offer'&&!R.bubT&&P.y<R.cy-16||R.st==='offer'&&!R.bubT&&P.y>R.cy+16)say(R,'Weź apteczkę!',70);}}
  if(R.st==='offer'&&!P.dead&&Math.abs(P.x-R.cx)<24&&Math.abs(P.y-R.cy)<14&&P.z<20)profGive();
  if(R.st==='bye'&&R.t>110){R.st='gone';tpFx(R.x,R.y);g.go=200;}}
function tpFx(x,y){g.flash=Math.max(g.flash,6);puff(x,y-40,'#9aff5a',26);puff(x,y-40,'#fff',12);for(let i=0;i<10;i++)g.parts.push({x:x+rnd(-4,4),y:y-rnd(0,90),vx:rnd(-.3,.3),vy:-rnd(1,3),life:rnd(14,26),c:i%2?'#9aff5a':'#e8fff0'});beep(1800,300,.35,.06,'sine');}
function profGive(){const R=g.prof,P=g.P;R.st='bye';R.t=0;P.hp=100;let t;if(g.wl<3){g.wl++;t='BROŃ POZIOM '+g.wl;}else if(g.over<50){g.over=Math.min(50,g.over+25);t='NADMIAR MOCY +25 HP';}else{g.coins+=10;t='+10 ZŁ';}
  S.pick();puff(R.cx,R.cy-14,'#ff5a5a',14);puff(R.cx,R.cy-14,'#fff',12);msg('APTECZKA!|PEŁNE HP · '+t,100);say(R,'Powodzeeeeeniaaaa!',110);}
function dlgStart(lines,cb){g.dlg={L:lines,i:0,t:0,cb,fl:1};}
function dlgUpdate(){const d=g.dlg;d.t++;const txt=d.L[d.i][1],full=Math.floor(d.t*1.2)>=txt.length;
  if(K.f&&!d.fl&&d.t>6){if(!full)d.t=Math.ceil(txt.length/1.2);else{d.i++;d.t=0;beep(700,900,.04,.03,'square');if(d.i>=d.L.length){const cb=d.cb;g.dlg=null;if(cb)cb();return;}}}d.fl=K.f;}
function wrapText(t,maxW){const w=t.split(' '),out=[];let cur='';for(const x of w){const tr=cur?cur+' '+x:x;if(ctx.measureText(tr).width>maxW&&cur){out.push(cur);cur=x;}else cur=tr;}if(cur)out.push(cur);return out;}
function drawDlg(){const d=g.dlg;if(!d)return;const [who,txt]=d.L[d.i],shown=txt.slice(0,Math.floor(d.t*1.2));
  const hero=HERO[who]?who:null,nm=hero?HERO[who].name:DLG_WHO[who][0],col=hero?HERO[who].c:DLG_WHO[who][1],pk=hero||who;
  ctx.save();ctx.textBaseline='top';ctx.textAlign='left';
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#000';ctx.fillRect(0,0,W,22);
  const bx=14,by=283,bw=W-28,bh=H-289;
  ctx.fillStyle='#0b0a18';ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle='#fff3dc';ctx.lineWidth=2;ctx.strokeRect(bx+1,by+1,bw-2,bh-2);ctx.strokeStyle='#4a3f7a';ctx.strokeRect(bx+5,by+5,bw-10,bh-10);
  const px=bx+10,py=by+9,ps=bh-18;ctx.fillStyle='#1c1830';ctx.fillRect(px,py,ps,ps);ctx.strokeStyle=col;ctx.strokeRect(px-1,py-1,ps+2,ps+2);
  const im=POR[pk];if(im&&im.complete)ctx.drawImage(im,px,py,ps,ps);
  ctx.font='8px "Wujas Pixel",monospace';sh(nm,px+ps+14,by+18,col);
  ctx.font='10px "Wujas Pixel",monospace';wrapText(shown,bw-ps-48).forEach((l,i)=>sh(l,px+ps+14,by+36+i*15,'#fff3dc'));
  if(shown.length>=txt.length&&(g.t>>4)&1){ctx.font='8px "Wujas Pixel",monospace';sh('▶',bx+bw-20,by+bh-14,'#ffd040');}
  ctx.font='7px "Wujas Pixel",monospace';sh((d.i+1)+'/'+d.L.length,bx+bw-40,by+18,'#6a628a');ctx.restore();}
/* ================= ULTY (1:1 z główną grą, dopasowane do ulicy z głębią) =================
   b „Flesz na mordę!”: granat-flesz — wszystko na ekranie dostaje 99 (Kark 10), bossowie −25% HP
   m „No i pyk!”: pstryk — wrogowie na ekranie w pył, bossowie −15%; potem 4 s: podwójne obrażenia + nietykalność
   l „Gińcie parówczaki!”: promień przez cały ekran 4 s, nietykalność; góra/dół przesuwa promień po pasach */
const UI_=UP;const CUTL={b:46,m:56,l:50},BEAM_T=240;
function addUlt(v){if(g.ultT>0||g.cut)return;const was=g.ult;g.ult=Math.min(100,g.ult+v);if(was<100&&g.ult>=100&&!g.ultHint){g.ultHint=1;msg('ULT GOTOWY!|wciśnij C',110);}}
function onScreen(x){return x>g.camX-20&&x<g.camX+W+20;}
/* wróg trafialny dopiero, gdy cały wejdzie na ekran/arenę (wcześniej dało się go wybić, zanim się pokazał) */
function inArena(e){const hw=(ET[e.k].w||30)/2;return e.x-hw>=g.camX&&e.x+hw<=g.camX+W;}
function bossTgt(){const B=g.bs;if(!B)return null;const t=B.st==='p1'?g.lm:B.st==='p2'?g.gr:null;return t&&t.hp>0?t:null;}
function bossDmg(t,d){t.hp-=d;t.flash=6;g.dn.push({x:t.x,y:t.y-(t===g.lm?74:108),t:40,v:Math.round(d)});}
function ultTick(P){if(g.gren)stepGren();if(g.ultT>0){g.ultT--;if(g.hero==='l')beamTick(P);}
  if(g.bs&&(g.bs.st==='p1'||g.bs.st==='p2'))addUlt(.5/60);
  if(K.ult&&!g.ul&&g.ult>=100&&!P.dead&&P.z<=0&&!(P.stunT>0)&&!g.done&&!(g.bs&&!(g.bs.st==='p1'||g.bs.st==='p2'))){g.ult=0;g.cut={t:0};
    if(g.hero==='b')[392,523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>beep(f,f,.09,.06),i*55));else if(g.hero==='m')beep(1200,1600,.08,.05,'sine');else beep(80,400,.6,.06,'sawtooth');}
  g.ul=K.ult;}
function updCut(){const c=g.cut,P=g.P;c.t++;for(const p of g.parts){p.x+=p.vx;p.y+=p.vy;p.life--;}g.parts=g.parts.filter(p=>p.life>0);
  if(g.hero==='b'&&c.t===18){beep(520,200,.12,.08);g.gren={x:P.x+22*P.face,y:P.y,z:44,vx:4.2*P.face,vz:4,t:0};}
  if(g.gren)stepGren();
  if(g.hero==='m'&&c.t===30){beep(2600,1800,.05,.1,'square');snapDust();}
  if(g.hero==='l')g.shake=3;
  if(c.t>=CUTL[g.hero]){g.cut=null;P.inv=Math.max(P.inv,20);g.ultT=g.hero==='m'?240:g.hero==='l'?BEAM_T:0;if(g.hero==='l'){g.beamT=0;g.shake=6;}}}
function stepGren(){const q=g.gren;q.t++;q.x+=q.vx;q.z+=q.vz;q.vz-=.32;q.vx*=.985;if(q.z<=0||q.t>48){g.gren=null;flashBang(q.x,q.y);}}
function drawGren(){const q=g.gren,im=UI_.gr;shadow(q.x-g.camX,q.y,5,q.z);if(im.complete){ctx.save();ctx.translate(Math.round(q.x-g.camX),Math.round(q.y-q.z));ctx.rotate(q.t*.4);ctx.drawImage(im,-im.width/2,-im.height/2);ctx.restore();}}
function flashBang(x,y){g.flash=18;g.shake=12;beep(90,40,.5,.12,'sawtooth');puff(x,y-20,'#fff',24);puff(x,y-20,'#ffd040',16);
  for(const e of g.en)if(e.hp>0&&inArena(e)){e.hp-=e.k==='kark'?10:99;e.flash=6;g.dn.push({x:e.x,y:e.y-ET[e.k].h-4,t:30,v:e.k==='kark'?10:99});if(e.hp<=0)kill(e);}/* Kark za drzwiami: tylko 10 */
  if(g.kur&&!g.kur.down&&onScreen(g.kur.x))kurHit(g.kur,99,g.kur.x,20);
  g.eb=g.eb.filter(b=>!onScreen(b.x));const t=bossTgt();if(t)bossDmg(t,t.max*.25);}
function snapDust(){g.flash=10;g.shake=10;const dust=(x,y,n)=>{for(let i=0;i<n;i++)g.parts.push({x:x+rnd(-10,10),y:y+rnd(-15,15),vx:rnd(.3,1.8),vy:-rnd(0,1.4),life:rnd(30,60),c:['#8a7a6a','#b8a890','#5a4a3a','#d8c8b0'][Math.floor(rnd(0,4))]});};
  for(const e of g.en)if(e.hp>0&&inArena(e)){const T=ET[e.k];dust(e.x,e.y-T.h/2,26);e.hp=0;e.dieT=99;e.flash=0;kill(e);e.flash=0;}
  if(g.kur&&!g.kur.down&&onScreen(g.kur.x))kurHit(g.kur,99,g.kur.x,20);
  g.eb=g.eb.filter(b=>{if(onScreen(b.x)){dust(b.x,b.y-b.hz,4);return false;}return true;});const t=bossTgt();if(t){dust(t.x,t.y-50,40);bossDmg(t,t.max*.15);}}
function beamGeom(P){const M=A.heroes.l.meta.shoot,m=M.muz[0]||[72,64],hz=(FW-1-m[1]),x0=P.x+(m[0]-(FW/2-4))*P.face,x1=P.face>0?g.camX+W+4:g.camX-4;return{x0,x1,y:P.y,hz:hz+(P.z||0),lo:Math.min(x0,x1),hi:Math.max(x0,x1)};}
function beamTick(P){g.beamT=(g.beamT||0)+1;if(g.t%3===0)g.shake=Math.max(g.shake,2);const b=beamGeom(P),tick=g.beamT%4===0,D=16;
  g.eb=g.eb.filter(q=>!(q.k!=='wave'&&q.x>b.lo&&q.x<b.hi&&Math.abs(q.y-b.y)<D&&(puff(q.x,q.y-q.hz,'#ff5ad0',3),true)));
  if(g.kur&&!g.kur.down&&g.kur.x>b.lo&&g.kur.x<b.hi&&Math.abs(g.kur.y-b.y)<D)kurHit(g.kur,99,g.kur.x,20);
  if(!tick)return;
  for(const e of g.en){if(e.hp<=0||!inArena(e)||e.x<b.lo||e.x>b.hi||Math.abs(e.y-b.y)>D)continue;e.hp-=2;e.flash=4;puff(e.x,e.y-b.hz,'#ff5ad0',2);g.dn.push({x:e.x,y:e.y-ET[e.k].h-4,t:20,v:2});if(e.hp<=0)kill(e);}
  const t=bossTgt();if(t&&t.x>b.lo&&t.x<b.hi&&Math.abs(t.y-b.y)<D+6&&!(t===g.lm&&t.st==='dash')){t.hp-=t.max*.25/(BEAM_T/4);t.flash=4;puff(t.x,t.y-b.hz,'#fff',2);}}
function drawBeam(){const P=g.P,b=beamGeom(P),T=g.beamT||0,k=Math.min(1,T/10)*Math.min(1,g.ultT/14);if(k<=0)return;const fl=g.t&1,len=(b.x1-b.x0)*Math.min(1,T/6),x=Math.min(b.x0,b.x0+len)-g.camX,w=Math.abs(len),y=b.y-b.hz;
  ctx.globalAlpha=.3*k;ctx.fillStyle='#ff5ad0';ctx.fillRect(x,Math.round(y-11-fl),w,22+fl*2);ctx.globalAlpha=.85*k;ctx.fillRect(x,Math.round(y-6),w,12);
  ctx.globalAlpha=k;ctx.fillStyle='#fff';ctx.fillRect(x,Math.round(y-2),w,4);ctx.globalAlpha=.35*k;ctx.fillStyle='#ff5ad0';ctx.fillRect(x,Math.round(b.y-2),w,4);ctx.globalAlpha=1;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x0-g.camX,y,7+fl*2,0,6.3);ctx.fill();}
function ultBubble(text,x,y,shape,col){ctx.font='10px "Wujas Pixel",monospace';const tw=ctx.measureText(text).width,w=tw+28,h=34;let bx=Math.round(Math.min(W-w-6,Math.max(6,x-w/2))),by=Math.round(y-h);
  ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.beginPath();
  if(shape!=='round'){const cx=bx+w/2,cy=by+h/2,n=shape==='burst'?16:22;for(let i=0;i<=n*2;i++){const a=i/(n*2)*6.283,r=(i%2?1:(shape==='burst'?1.18:1.28));ctx.lineTo(cx+Math.cos(a)*(w/2)*r,cy+Math.sin(a)*(h/2+4)*r);}}
  else{const r=12;ctx.moveTo(bx+r,by);ctx.arcTo(bx+w,by,bx+w,by+h,r);ctx.arcTo(bx+w,by+h,bx,by+h,r);ctx.arcTo(bx,by+h,bx,by,r);ctx.arcTo(bx,by,bx+w,by,r);}
  ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-6,by+h-2);ctx.lineTo(x+4,by+h-2);ctx.lineTo(x-4,by+h+12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(x-5,by+h-5,9,5);
  ctx.translate(bx+w/2,by+h/2);ctx.rotate(-.04);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(text,1,2);ctx.fillStyle='#111';ctx.fillText(text,0,1);ctx.restore();}
function drawCut(){const c=g.cut,P=g.P,h=HERO[g.hero],cx=Math.round(P.x-g.camX),cy=Math.round(P.y-36-(g.tilt||0));
  ctx.fillStyle='rgba(8,4,16,.6)';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.strokeStyle=h.c;ctx.globalAlpha=.55;ctx.lineWidth=2;for(let i=0;i<28;i++){const a=i/28*6.283+c.t*.02,r1=60+((i*37+c.t*6)%40),r2=r1+90;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);ctx.stroke();}ctx.restore();
  if(g.hero==='l'){ctx.save();ctx.globalAlpha=.35+.15*Math.sin(c.t*.6);ctx.fillStyle='#ff5ad0';ctx.beginPath();ctx.ellipse(cx,cy,34+(c.t%6),46+(c.t%6),0,0,6.3);ctx.fill();ctx.restore();}
  const py=Math.round(P.y-(g.tilt||0));
  if(g.hero==='b'){const im=UI_.bthrow,fw=A.ult.bthrow.fw,f=Math.min(7,Math.floor(c.t/5));if(im.complete){ctx.save();ctx.translate(cx,py);ctx.scale(P.face,1);ctx.drawImage(im,f*fw,0,fw,96,-(fw/2-4),-95,fw,96);ctx.restore();}}
  else{const k=g.hero==='m'?(c.t<30?'m1':'m2'):'l1',U=A.ult[k],im=UI_[k];if(im.complete){ctx.save();ctx.translate(cx,py);ctx.scale(P.face,1);ctx.drawImage(im,-U.ax+(g.hero==='l'?Math.round(Math.random()*2-1):0),-U.h);ctx.restore();}}
  if(g.gren)drawGren();
  const pop=Math.min(1,c.t/5),bx=cx+P.face*6,by=py-80;
  if(c.t>3){ctx.save();ctx.translate(bx,by);ctx.scale(pop,pop);ctx.translate(-bx,-by);
    if(g.hero==='b')ultBubble('FLESZ NA MORDĘ!',bx,by,'burst',h.c);else if(g.hero==='m')ultBubble(c.t<30?'No i…':'No i… pyk!',bx,by,'round',h.c);else ultBubble('GIŃCIE PARÓWCZAKI!',bx,by,'spike',h.c);ctx.restore();}}
/* ogień z mołotowa: płaska plama na pasie, ~7 s (konkretna przeszkoda); parzy co ~0,5 s, kto w niej stoi (skok nad nią = bezpiecznie) */
function fireTick(P){for(const f of g.fires){f.t++;if(f.t%5===0)g.parts.push({x:f.x+rnd(-22,22),y:f.y-rnd(6,30),vx:rnd(-.2,.2),vy:-rnd(.4,1),life:rnd(10,18),c:f.t%10?'#ffb030':'#ffe066'});
  if(!P.dead&&Math.abs(P.x-f.x)<26&&Math.abs(P.y-f.y)<9&&P.z<12&&f.t%30===0&&!(P.inv>0)){hurt(6,Math.sign(P.x-f.x)||1);P.kb=0;}}
  g.fires=g.fires.filter(f=>f.t<f.life);}
function drawFire(f){const a=f.t>f.life-24?(f.life-f.t)/24:Math.min(1,f.t/6);bFrame('fx_fire',f.t>>2,f.x-g.camX,f.y+4,1,{a});}
/* ---------- wpięcie w grę: start, kontynuacja, krok pętli, rysowanie ---------- */
function start(k){reset(k);G_=g;state='play';musPlay('lodz');}
function cont(){const o=g;reset(o.hero);g.coins=o.coins;g.st=o.st;g.st.bossT0=-1;g.st.bossEnd=-1;g.cpDone=o.cpDone;g.cp2Done=o.cp2Done;g.quip=null;
  if(o.cp2Done){g.ai=ARENAS.length;g.trans=36;g.fade=0;msg('DRUGIE PODEJŚCIE DO LADY M!',100);}
  else if(o.cpDone){g.ai=2;g.camX=ARENAS[2].x-420;g.P.x=g.camX+120;msg('WRACAMY DO AKCJI!',100);}else msg('WRACAMY DO AKCJI!',100);
  G_=g;state='play';musPlay('lodz');}
function tick(){if(state==='pause'){if(I.pp)state='play';return;}
  if(state==='win'||state==='over'){g.t++;for(const p of g.parts){p.x+=p.vx;p.y+=p.vy;p.life--;}g.parts=g.parts.filter(p=>p.life>0);return;}
  if(state!=='play')return;if(I.pp){state='pause';return;}update();}
return {start,cont,tick,draw,get g(){return g},spawn,ARENAS};
})();

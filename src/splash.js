'use strict';
/* Plansza startowa „NACIŚNIJ COKOLWIEK” + logo Wujasoft Games z dżinglem.
   Wszystko rysowane w kodzie (bez plików graficznych i dźwiękowych):
   - godło: pikselowe logo discorda WUJASOWO (ring + wąs),
   - napis WUJASOFT z własnej czcionki blokowej + GAMES czcionką gry,
   - dżingiel na syntezatorze 8-bit (puls 25%/50%, trójkąt, szum) w stylu NES.
   Plansza z napisem jest potrzebna, bo przeglądarka nie pozwala grać dźwięku przed pierwszym kliknięciem / klawiszem;
   przy okazji muzyka menu startuje od razu na ekranie tytułowym. Każdy klawisz / klik / przycisk pada pomija logo. */

/* ---------- grafika (natywne piksele, skalowane x4 przy rysowaniu) ---------- */
const SPL_SC=4;
const SPL_GLYPH={
  W:['XX....XX','XX....XX','XX....XX','XX....XX','XX.XX.XX','XX.XX.XX','XXXXXXXX','XXXXXXXX','XXX..XXX','XX....XX'],
  U:['XX....XX','XX....XX','XX....XX','XX....XX','XX....XX','XX....XX','XX....XX','XXX..XXX','XXXXXXXX','.XXXXXX.'],
  J:['..XXXXX','....XX.','....XX.','....XX.','....XX.','....XX.','XX..XX.','XX..XX.','XXXXXX.','.XXXX..'],
  A:['..XXXX..','.XXXXXX.','XXX..XXX','XX....XX','XX....XX','XXXXXXXX','XXXXXXXX','XX....XX','XX....XX','XX....XX'],
  S:['.XXXXXX.','XXXXXXXX','XX......','XXX.....','.XXXXX..','..XXXXX.','.....XXX','......XX','XXXXXXXX','.XXXXXX.'],
  O:['.XXXXXX.','XXXXXXXX','XX....XX','XX....XX','XX....XX','XX....XX','XX....XX','XX....XX','XXXXXXXX','.XXXXXX.'],
  F:['XXXXXXXX','XXXXXXXX','XX......','XX......','XXXXXX..','XXXXXX..','XX......','XX......','XX......','XX......'],
  T:['XXXXXXXX','XXXXXXXX','...XX...','...XX...','...XX...','...XX...','...XX...','...XX...','...XX...','...XX...']};
const SPL_ROWC=['#ffffff','#ffffff','#ffe6a8','#ffd070','#ffc640','#ffb424','#f9a20f','#f9a20f','#d07800','#d07800'];
const SPL_INK='#1c2226';
function splCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* rysuje maskę znak po znaku (+ kontur 1 px i cień 1 px) */
function splGlyph(ch){const g=SPL_GLYPH[ch],w=g[0].length,h=g.length,c=splCanvas(w+3,h+3),x=c.getContext('2d');
  const on=(i,j)=>j>=0&&j<h&&i>=0&&i<w&&g[j][i]==='X';
  x.fillStyle=SPL_INK;for(let j=-1;j<=h+1;j++)for(let i=-1;i<=w+1;i++){let n=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(on(i+dx,j+dy)||on(i+dx-1,j+dy-1))n=true;if(n)x.fillRect(i+1,j+1,1,1);}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(on(i,j)){x.fillStyle=SPL_ROWC[j];x.fillRect(i+1,j+1,1,1);}
  return c;}
/* godło 32x32: pikselowa wersja logo discorda WUJASOWO — biały ring, pomarańczowy łuk u góry, wąs w środku.
   Kształty liczone geometrycznie z nadpróbkowaniem 4x4 (czyste piksele bez rozmycia); up=1 — wąs podskakuje o piksel */
const SPL_MUS=[[-.87,-.10],[-.64,-.01],[-.20,-.31],[0,-.24],[.20,-.31],[.64,-.01],[.87,-.10],[.78,.20],[.47,.33],[0,.07],[-.47,.33],[-.78,.20]];
function splInPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
function splEmblem(up){const N=32,R=15.6,cx=16,cy=16,c=splCanvas(N,N),x=c.getContext('2d');
  const cov=(i,j,f)=>{let n=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(f((i+(a+.5)/4-cx)/R,(j+(b+.5)/4-cy)/R))n++;return n>=8;};
  const ring=(u,v)=>{const r=Math.hypot(u,v);return r<=1&&r>=.70;};
  const ang=(u,v)=>Math.atan2(v,u)*180/Math.PI;
  const arc=(u,v)=>ring(u,v)&&ang(u,v)>-128&&ang(u,v)<-52;
  const gap=(u,v)=>{const a=ang(u,v);return (a>-134&&a<=-128)||(a>=-52&&a<-46);};
  const mus=(u,v)=>splInPoly(u,v+(up?1/R:0),SPL_MUS);
  const M=[];for(let j=0;j<N;j++){M[j]=[];for(let i=0;i<N;i++)M[j][i]=cov(i,j,mus);}
  const px=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1);};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    if(cov(i,j,ring)&&!cov(i,j,gap)){const isA=cov(i,j,arc);const sh=(i-cx)+(j-cy)>14;
      px(i,j,isA?(j<cy-12?'#ffc640':'#f9a20f'):(sh?'#c9c9cf':'#eeeef2'));}
    let o=false;if(!M[j][i])for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const r=M[j+dy];if(r&&r[i+dx])o=true;}
    if(o)px(i,j,'#1c2226');}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(M[j][i]){const top=!(M[j-1]&&M[j-1][i]);px(i,j,top?'#ffc640':(M[j+1]&&M[j+1][i])?'#f9a20f':'#d07800');}
  if(!up){px(8,5,'#ffffff');px(7,6,'#ffffff');}
  return c;}
let SPL_G=null;
function splBuild(){if(SPL_G)return SPL_G;const word='WUJASOFT',gl=[...word].map(splGlyph);let x=0;const pos=gl.map(g=>{const p=x;x+=g.width-2;return p;});
  SPL_G={gl,pos,ww:x+2,em:[splEmblem(0),splEmblem(1)]};return SPL_G;}

/* ---------- dżingiel ---------- */
let SPL_PW=null;
function splPulse(a,duty){const N=64,re=new Float32Array(N),im=new Float32Array(N);
  /* fala prostokątna o wypełnieniu duty (szereg Fouriera) */
  for(let n=1;n<N;n++){re[n]=(2/(n*Math.PI))*Math.sin(n*Math.PI*duty);im[n]=0;}
  return a.createPeriodicWave(re,im);}
/* gra cały dżingiel na kontekście a (prawdziwym albo Offline do podglądu), od czasu t0, do węzła out */
function splJingle(a,out,t0){
  const p25=splPulse(a,.25),p50=splPulse(a,.5),p12=splPulse(a,.125);
  const hz=n=>440*Math.pow(2,(n-69)/12);
  const note=(wave,m,t,d,v,o={})=>{const os=a.createOscillator(),g=a.createGain();
    if(typeof wave==='string')os.type=wave;else os.setPeriodicWave(wave);
    const f=hz(m);os.frequency.setValueAtTime(o.from?hz(o.from):f,t);if(o.from)os.frequency.exponentialRampToValueAtTime(f,t+(o.glide||.05));
    if(o.vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+o.vib);l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+d+.1);}
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(v*(o.sus||.55),t+Math.min(d*.5,.12));
    g.gain.setValueAtTime(v*(o.sus||.55),t+d);g.gain.exponentialRampToValueAtTime(.0001,t+d+(o.rel||.06));
    os.connect(g);g.connect(out);os.start(t);os.stop(t+d+(o.rel||.06)+.05);};
  const nz=(t,d,v,f0,f1,hp)=>{const n=Math.floor(a.sampleRate*(d+.02)),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);let s=1;
    for(let i=0;i<n;i++){s=(s*1103515245+12345)&0x7fffffff;c[i]=((s>>16)&1)?1:-1;}/* szum „NES”: bity z prostego generatora */
    const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=b;f.type=hp?'highpass':'lowpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+d);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(f);f.connect(g);g.connect(out);src.start(t);src.stop(t+d+.03);};
  const T=t0;
  /* 0.55: godło uderza o ziemię — bęben + szum */
  note('triangle',48,T+.55,.16,.9,{from:60,glide:.12,rel:.05,sus:.8});nz(T+.55,.22,.45,3000,200);
  /* 0.60–1.23: litery W U J A S O F T — arpeggio w górę, bas trójkątem, hi-hat */
  const L=[72,76,79,84,76,79,84,88];
  L.forEach((m,i)=>{const t=T+.6+i*.09;note(p25,m,t,.07,.32,{rel:.04});note(p12,m+12,t+.045,.035,.1,{rel:.03});nz(t,.03,.12,7000,0,true);});
  [36,43,36,43].forEach((m,i)=>note('triangle',m,T+.6+i*.18,.15,.55,{sus:.9,rel:.03}));
  /* 1.32: przedtakt */
  [79,81,83].forEach((m,i)=>note(p25,m,T+1.32+i*.045,.04,.3,{rel:.02}));
  /* 1.45: GAMES — akord C-dur, długa nuta z vibrato, crash */
  note(p50,84,T+1.45,.85,.34,{vib:.3,sus:.7,rel:.35});
  note(p25,76,T+1.45,.8,.2,{sus:.7,rel:.3});note(p25,79,T+1.45,.8,.2,{sus:.7,rel:.3});
  note(p12,96,T+1.45,.06,.12,{rel:.05});note(p12,91,T+1.5,.06,.1,{rel:.05});note(p12,88,T+1.55,.06,.08,{rel:.05});
  note('triangle',36,T+1.45,.9,.75,{sus:.85,rel:.3});note('triangle',24,T+1.45,.12,.6,{rel:.05});
  nz(T+1.45,.9,.3,9000,1500);
  /* 2.00–2.30: wąs drga — trzy „boingi” */
  [0,.15,.3].forEach((d,i)=>note('triangle',67+i*5,T+2+d,.06,.4,{from:55+i*5,glide:.05,rel:.03}));
}
function splPlay(){if(!ac)return;musInit();const g=ac.createGain();g.gain.value=.65;g.connect(musVolN||ac.destination);splJingle(ac,g,ac.currentTime+.03);}

/* ---------- przebieg ---------- */
const SPL_LEN=3.35;
let splT0=0,splSkipOk=false;window.__splT=null;
function splTime(){return window.__splT!=null?window.__splT:(performance.now()-splT0)/1000;}
function showBoot(){state='boot';splT0=performance.now();splBuild();}
function startSplash(){if(state!=='boot')return;state='splash';splT0=performance.now();splPlay();}
function endSplash(){if(state!=='splash')return;showTitle();}
function splashKey(){if(state==='boot')startSplash();else if(state==='splash'&&splTime()>.25)endSplash();}
addEventListener('pointerdown',()=>{if(state==='boot'||state==='splash'){au();splashKey();}});

const easeBounce=x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375;};
function drawLogo(){
  const g=splBuild();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  if(state==='boot'){if(window.__splT==null&&(I.jp||I.pp||I.xp))startSplash();
    const t=splTime();ctx.globalAlpha=.18;ctx.drawImage(g.em[0],W/2-32,H/2-90,64,64);ctx.globalAlpha=1;
    if(Math.floor(t*1.6)%2===0){ctx.font='16px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.textBaseline='top';
      ctx.fillStyle=SPL_INK;ctx.fillText('NACIŚNIJ COKOLWIEK',W/2+2,H/2+12);ctx.fillStyle='#fff3dc';ctx.fillText('NACIŚNIJ COKOLWIEK',W/2,H/2+10);}
    ctx.textAlign='left';return;}
  const t=splTime();if(window.__splT==null&&t>.25&&(I.jp||I.pp||I.xp)){endSplash();return;}
  if(t>=SPL_LEN&&window.__splT==null){endSplash();return;}
  const S=SPL_SC,emW=g.em[0].width*S,emX=Math.round(W/2-emW/2),emY=44,wmW=g.ww*S,wmX=Math.round(W/2-wmW/2),wmY=emY+emW+14;
  /* trzęsienie po uderzeniu */
  let sx=0,sy=0;if(t>.55&&t<.7){const k=(.7-t)/.15;sy=Math.round(Math.sin(t*90)*5*k);sx=Math.round(Math.cos(t*70)*2*k);}
  ctx.setTransform(1,0,0,1,sx,sy);
  /* godło: spada z odbiciem */
  const fall=Math.min(1,t/.55),y=t<.55?Math.round(-emW+(emY+emW)*(t/.55)*(t/.55)):emY-Math.round(Math.max(0,Math.sin(Math.min(1,(t-.55)/.25)*Math.PI))*10*(t<.8?1:0));
  const up=(t>2&&t<2.07)||(t>2.15&&t<2.22)||(t>2.3&&t<2.37)?1:0;
  ctx.drawImage(g.em[up],emX,t<.55?y:y,emW,emW);
  if(fall>=1&&t<.75){ctx.fillStyle='rgba(255,243,220,'+(1-(t-.55)/.2)*.5+')';for(let k=0;k<6;k++){const r=(t-.55)*260;ctx.fillRect(Math.round(W/2+Math.cos(k*1.05)*r*1.4)-2,Math.round(emY+emW+Math.sin(k*1.05)*r*.25)-2,4,4);}}
  /* litery */
  g.gl.forEach((gc,i)=>{const t0=.6+i*.09;if(t<t0)return;const k=Math.min(1,(t-t0)/.12);const dy=Math.round((1-k)*-14+(k<1?0:0));
    ctx.drawImage(gc,wmX+g.pos[i]*S,wmY+dy-(k>=1&&t-t0<.18?S:0),gc.width*S,gc.height*S);});
  /* błysk światła po napisie */
  if(t>1.5&&t<2){const k=(t-1.5)/.5,wm=splCanvas(g.ww+2,14),x=wm.getContext('2d');g.gl.forEach((gc,i)=>x.drawImage(gc,g.pos[i],0));
    x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.9)';const bx=Math.round(-12+k*(g.ww+24));
    x.beginPath();x.moveTo(bx,0);x.lineTo(bx+4,0);x.lineTo(bx-2,14);x.lineTo(bx-6,14);x.fill();ctx.drawImage(wm,wmX,wmY,wm.width*S,wm.height*S);}
  /* GAMES */
  if(t>=1.45){const k=Math.min(1,(t-1.45)/.18),gy=wmY+14*S+10,sp=24,tx=W/2-sp*2;
    ctx.font='16px "Wujas Pixel",monospace';ctx.textAlign='center';ctx.textBaseline='top';
    const bw=Math.round(k*92);ctx.fillStyle='#f9a20f';ctx.fillRect(Math.round(W/2-70-bw),gy+6,bw,4);ctx.fillRect(Math.round(W/2+70),gy+6,bw,4);
    ctx.fillStyle=SPL_INK;ctx.fillRect(Math.round(W/2-70-bw),gy+10,bw,2);ctx.fillRect(Math.round(W/2+70),gy+10,bw,2);
    [...'GAMES'].forEach((c,i)=>{ctx.fillStyle=SPL_INK;ctx.fillText(c,tx+i*sp+2,gy+2);ctx.fillStyle='#eeeef2';ctx.fillText(c,tx+i*sp,gy);});ctx.textAlign='left';}
  ctx.setTransform(1,0,0,1,0,0);
  /* biały flesz na GAMES i wygaszenie na końcu */
  if(t>=1.45&&t<1.55){ctx.fillStyle='rgba(255,255,255,'+(.55*(1-(t-1.45)/.1))+')';ctx.fillRect(0,0,W,H);}
  if(t>2.95){ctx.fillStyle='rgba(0,0,0,'+Math.min(1,(t-2.95)/.4)+')';ctx.fillRect(0,0,W,H);}
}

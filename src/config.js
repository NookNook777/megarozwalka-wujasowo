'use strict';
/* Ładowanie grafik, typy wrogów, rozstawienie wrogów, statystyki bohaterów */
const W=640,H=360,G=280,FW=A.FW,GRAV=0.34;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
const img=s=>{const i=new Image();i.src=s;return i;};
const IM={far:img(A.far),NW:Object.fromEntries(Object.entries(A.nawalon).map(([k,v])=>[k,img(v)])),LZ:Object.fromEntries(Object.entries(A.lodz).map(([k,v])=>[k,img(v)])),FM:Object.fromEntries(Object.entries(A.farma).map(([k,v])=>[k,img(v)])),wall:img(A.wall),wall2:img(A.wall2),wall3:img(A.wall3),tiles:img(A.tiles),plat:img(A.plat),boss:img(A.boss)};
const PR={};for(const k in A.props)PR[k]=img(A.props[k]);
const PF={};for(const k in A.propsF)PF[k]=img(A.propsF[k]);
const PL={};for(const k in A.propsL)PL[k]=img(A.propsL[k]);
const PN={};for(const k in A.propsN)PN[k]=img(A.propsN[k]);
/* duże eksplozje (Sorceress): paski 8 klatek; fw/fh = rozmiar klatki, column stoi na ziemi */
const XB={};for(const k in A.xb)XB[k]=img(A.xb[k]);const XBM={fire:{fw:90,fh:96},column:{fw:78,fh:112,ground:1},debris:{fw:82,fh:96}};
const PROFI=img(A.belt.sp.img.prof_idle);/* Profesor (z New Łódź City) przylatuje też po BRS-ie */
const PU={};for(const k in A.pu)PU[k]=img(A.pu[k]);
const HS={};for(const k in A.heroes){HS[k]={};for(const n of ['idle','run','jump','shoot','up','down','hit','die','victory','climb'])if(A.heroes[k][n])HS[k][n]=img(A.heroes[k][n]);}
const BUL={};for(const k in A.bul)BUL[k]=img(A.bul[k]);
/* pociski z Sorceress: osobny sprajt na każdy poziom broni + błysk z lufy i iskra trafienia */
const BUL2={},BFX={};for(const k in A.bul2){BUL2[k]=A.bul2[k].map(img);BFX[k]={flash:img(A.bfx[k].flash),hit:img(A.bfx[k].hit)};}
const UP={};for(const k in A.ult)UP[k]=img(A.ult[k].img);
const EN={};for(const k in A.enemies)EN[k]=img(A.enemies[k].img);
const BA={};for(const k in A.bossA)BA[k]=img(A.bossA[k].img);
const ET={rat:{walk:'szczur_run',hp:1.5,w:26,h:34,coins:1,ult:3,cd:10},robol:{walk:'robol_walk',atk:'robol_spit',hp:4,w:22,h:62,coins:2,ult:5,cd:10},
  barrel:{walk:'beczka_hop',hp:3,w:26,h:40,coins:2,ult:5,cd:15},kan:{walk:'kanalarz_walk',atk:'kanalarz_shoot',hp:14,w:36,h:78,coins:5,ult:12,cd:15}};
const SPAWN=[['rat',3450],['rat',3520],['barrel',3820],['barrel',3990,200],['barrel',4100],['rat',4150],['robol',4480,204],['barrel',4620],['barrel',4720],['rat',4800],['kan',5450],['robol',5600,196],['rat',5650],['robol',5800,146],['kan',5900],['rat',6200],['rat',6260],['robol',6420],['barrel',6520,196],['kan',6650],['rat',6700],['rat',6740],['robol',6780],['rat',450],['robol',700],['barrel',1100],['rat',1150],['rat',1300],['robol',1450],['barrel',1580],['kan',1980],['rat',2060],['rat',2200],['robol',2350],['barrel',2520],['kan',2790],['rat',2850]];
/* teksty na wejście (jak w Overwatchu) — losowane na starcie mapy */
const QUIPS={b:['ŁUTUTUTUTU!','Walę ich na dziurę!','Szybciej bo się ściemnia!'],
 l:['Siema placki!','Jazda z nimi!','Dawać na środek, paruwy!'],
 m:['Najpierw obowiązki, potem kawusia...','Znów nie mogę spać...','To wina Blizza, ale nie moja.']};
/* teksty przy śmierci */
const DQUIPS={m:'Chyba za mało kawusi...',b:'Ja już się nażyłem, pierdolę',l:'No co za placki...'};
/* teksty zwycięstwa po pokonaniu bossa */
/* ostatnie słowa BRS-a, zanim go rozniesie */
const BRS_BYE={b:'Badziejku, na następnych zawodach cię pokonam!',l:'Ciotka, na następnych zawodach cię pokonam!',m:'Wuja, na następnych zawodach cię pokonam!'};
/* Profesor po walce z BRS-em */
/* Profesor po walce z BRS-em. Łysa i Badziejek mówią do niego „Blizzu”, Marewik „Towarzyszu Profesorzu” (celowo).
   PROF_OUTRO[mapa][postać] — mapa jak w dlgLines ('' = Piwnica); brak wpisu = PROF_OUTRO_DEF */
const PROF_OUTRO_END=[['pr','Niestety nie. Sama kupa złomu i ani śladu po nim.'],['pr','Musimy być w gotowości. Nowe niebezpieczeństwa już na nas czyhają!'],['pr','Chodź za mną! Następna misja czeeeeka!']];
const PROF_OUTRO_DEF={
 l:[['pr','Siema, Nat! Brawooo! Agent B.R.S rozniesiony w drobny mak!'],['hero','Blizzu, a jest gdzieś ciało tego placka?'],...PROF_OUTRO_END],
 m:[['pr','Cześć, Marewik! Brawooo! Agent B.R.S rozniesiony w drobny mak!'],['hero','Towarzyszu Profesorzu, a jest gdzieś ciało tego placka?'],...PROF_OUTRO_END],
 b:[['pr','O, to ty Badziej. Brawooo! Agent B.R.S rozniesiony w drobny mak!'],['hero','Blizzu, a jest gdzieś ciało tego placka?'],...PROF_OUTRO_END]};
/* Nawalon (wieżowiec): rozmowa z Profesorem po Prezesie (tekst od Tomka, v0.52.0) */
const PROF_OUTRO_NAWA={
 b:[['pr','Dobra robota, Badziejku. Prezes to była wyjątkowo wredna skórka. Zasłużył na bęcki.'],['hero','Czy... Czy to znaczy, że mogę zostać nowym prezesem tej fundacji?!'],['pr','Nie wiem. To już musisz zapytać Nat.'],['hero','Już lecę składać sybi. ♪ Badziej jest faaaaaajny, Badziej jest dobryyyyy, lalala... ♪']],
 l:[['pr','Dobra robota, Nat. Prezes to była wyjątkowo wredna skórka. Zasłużył na bęcki.'],['hero','To prawda. Menda jedna. I płacił mało. Co teraz?'],['pr','Badziejek mówił, że będzie startował na nowego prezesa.'],['hero','CO?! Po moim trupie. Idę robić do Biedry.']],
 m:[['pr','Dobra robota, Marewik. Prezes to była wyjątkowo wredna skórka. Zasłużył na bęcki.'],['hero','Wyjątkowo szkaradna kreatura. W ogóle to co teraz?'],['pr','Kolejna misja, żołnierzu. Masz inne plany?'],['hero','Nie wiem. Potrzebuję wakacji. Ma być daleko, ciepło i tanio. Masz coś?'],['pr','Znam pewną farmę. Wchodzisz w to?'],['hero','Chyba kojarzę lokację. Twarde, niepodważalne, zdecydowane i definitywne "raczej nie".']]};
const PROF_OUTRO={nawalon:PROF_OUTRO_NAWA,'':{
 b:[['hero','Ej, Blizzu. Gdzie długas? Mieliśmy się doić w Frotnite.'],['pr','Wsiąknął gdzieś. Niestety ciała nie znaleziono. Tylko te resztki.'],['hero','Czaję. Eee... A moge se ten złom wziąć? Sprzedam se i bede miał na nowy kąkuter. Trza mi na procek.'],['pr','A bierz se wszystko. Tylko pamiętaj, że to nie koniec. Nowa misja czeka.'],['hero','Tajest, magister!']]}};
const WQUIPS={m:'To jest nasz plej!',b:'Pan Paaaweł, kurrrwaaaa!',l:'I won do spawna, placku!'};
/* teksty przy dobrej passie (8 zabitych z rzędu bez obrażeń) */
const SQUIPS={b:['Ale jestem męski!','Skilla nie kupisz...','Ajm from Polend, kurrwaa!','Ale jestem sleeeeeej! ♥'],
 m:['Sie gra, sie ma...','Warolant to myyyy!','I cyk, do zgłoszenia...','Ale jestem sleeeeeej! ♥'],
 l:['Który następny?!','Sklej dziurę...','To chyba ten łyk talentu...','Ale jestem sleeeeeej! ♥']};const STREAK_N=8;
/* balans bossa: v0.43.1 — było 160 HP i ×3 za głowę (dobry gracz kładł go w ~9 s) */
/* HP B.R.S-a: w Piwnicy (pierwsza mapa) łagodniej, na Farmie i w Nawalonie jak dotąd */
const BOSS_HP_PIWNICA=360,BOSS_HP=480,HEAD_MUL=2;function bossHP(){return (FARMA||NAWA)?BOSS_HP:BOSS_HP_PIWNICA;}
/* moździerz (tylne ramię) w Piwnicy: mniej HP i dłuższe okno na trafienie po strzale */
function baHP(){return (FARMA||NAWA)?45:36;}function baVul(){return (FARMA||NAWA)?70:95;}
const HEROES={
 b:{name:'BADZIEJEK',weap:'Karabinek seryjny',c:'#ffd040',c2:'#5a4410',stats:[4,3,5],ult:'Flesz na mordę!',cd:6,spd:9,dmg:1.3,snd:[1100,380,'square']},
 m:{name:'MAREWIK',weap:'Ciężki karabin z taśmą',c:'#ff8a3a',c2:'#4a2410',stats:[3,5,3],ult:'No i pyk!',cd:10,spd:9.5,dmg:2,snd:[700,160,'square']},
 l:{name:'ŁYSA',weap:'Minigun plazmowy',c:'#ff5ad0',c2:'#4a1040',stats:[3,4,2],ult:'Gińcie parówczaki!',cd:9,spd:7.2,dmg:1.5,snd:[520,140,'sawtooth']}};
const ORDER=['b','m','l'];

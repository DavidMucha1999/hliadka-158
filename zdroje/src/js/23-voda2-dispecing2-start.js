function w2Spawn(w,sh,sFrom,sTo,smug){const v=wGenVessel(0,smug);v.s=sFrom+Math.random()*(sTo-sFrom);v.off=v.big?(Math.random()-.5)*20:(Math.random()-.5)*w.at(v.s).hw*1.1;v.dir=Math.random()<.5?1:-1;v.ms=v.kmh/3.6;const[x,y]=w2Pos(w,v.s,v.off);v.x=x;v.y=y;v.hd=0;v.ph=Math.random()*6;return v}function w2VesUpd(w,sh,v,dt){if(v.stop||v.halt&&v.ms<.1){v.ms=0;return}if(v.halt)v.ms=Math.max(0,v.ms-dt*3);const p=w.at(v.s);let tgt=v.off;if(v.t==="jet"){tgt=Math.sin(sh.min*3+v.ph)*p.hw*.5}if(v.fleeing){tgt=Math.sin(sh.min*6+v.ph)*p.hw*.4;v.ms=Math.min(v.ms+dt*4,13.5);v.dir=1}if(v.zoneRun){v.ms=Math.min(v.ms+dt*2,6);v.dir=-1;if(v.s<w.dam.s0-250){v.zoneRun=false;v.left=true}}v.off+=(tgt-v.off)*Math.min(1,dt*.6);v.off=clamp(v.off,-(p.hw-12),p.hw-12);v.s+=v.dir*v.ms*dt;const[x,y,q]=w2Pos(w,v.s,v.off);v.hd=Math.atan2(q.ty*v.dir,q.tx*v.dir);v.x=x;v.y=y}{const s0=startWater;startWater=function(){if(!use3D()||!g3Avail())return s0.apply(this,arguments);const L2=curLoc(),w=w2World(L2);W2.w=w;const m=w.marinas[0],st=w.at(m.s+60);mkShift(L2,{water:true,w2:{t:0,fuel:100,dmg:0,eng:false,sir:false,light:false,tow:null,cam:"chase",mis:null,offer:null,misT:25,done:0,fail:0,log:[],horn:0,cannon:0,msg:null,last:{}},wcam:0,boat:{x:st.x+st.nx*m.side*(st.hw*.32),y:st.y+st.ny*m.side*(st.hw*.32),a:Math.atan2(st.ty,st.tx),v:0,th:0,rud:0},ves:[],resc:null,chase:null,spawnT:1,evT:1e9,smT:1e9,rescued:0,winsp:0,crash:0,wake:[],tgt:null});const sh=S.shift;for(let i=0;i<14;i++)sh.ves.push(w2Spawn(w,sh,200,W2LEN-400));show("water");renderWater();renderHUD();wLoopStart()}}{const z0=wZoneLim;wZoneLim=function(x){const sh=S.shift;if(sh&&sh.w2&&W2.w){const v=W2.cur;const s=v&&v.s!=null?v.s:W2.w.near(x,sh.boat.y).s;return W2.w.zone(s)}return z0.apply(this,arguments)}}{const i0=wInspect;wInspect=function(v){W2.cur=v;return i0.apply(this,arguments)}}{const u0=wUpdate;wUpdate=function(dt){const sh=S.shift;if(!sh||!sh.w2)return u0.apply(this,arguments);const w=W2.w||w2World(curLoc()),b=sh.boat,Z=sh.w2,K=typeof KEYS!=="undefined"?KEYS:{},N=lightState().night,now=performance.now()/1e3;sh.min+=dt;Z.t+=dt;const up=K["w"]||K["arrowup"],dn=K["s"]||K["arrowdown"],lf=K["a"]||K["arrowleft"],rt=K["d"]||K["arrowright"];if(!Z.eng){if((K["r"]||K["shift"])&&Z.fuel>0){Z.engT=(Z.engT||0)+dt;if(Z.engT>.8){Z.eng=true;Z.engT=0;SFX.play("click");toast("Motor beží.")}}else Z.engT=0}if(Z.eng&&Z.fuel<=0){Z.eng=false;toast("Došlo palivo! Natankuj v prístave.")}if(Z.eng){if(up)b.th=Math.min(1,b.th+dt*1.1);else if(dn)b.th=Math.max(-.45,b.th-dt*1.4);else b.th*=Math.max(0,1-dt*1.6)}else b.th*=Math.max(0,1-dt*3);if(lf)b.rud=Math.max(-1,b.rud-dt*3.2);else if(rt)b.rud=Math.min(1,b.rud+dt*3.2);else b.rud*=Math.max(0,1-dt*5);const towK=Z.tow?.42:1,acc=b.th*6.2*towK*(1-Z.dmg/160),drag=.022*b.v*Math.abs(b.v)+.12*b.v;b.v+=(acc-drag)*dt;if(Math.abs(b.v)<.02&&!b.th)b.v=0;if(Z.tow&&b.v>5.2)b.v=5.2;b.a+=b.rud*(.3+1.15*Math.min(1,Math.abs(b.v)/8))*dt*(b.v>=0?1:-.6);const q=w.near(b.x,b.y),inR=Math.abs(q.d)<q.hw,cur=inR?(.45+(sh.wx==="rain"||sh.wx==="storm"?.5:0))*(1-Math.abs(q.d)/q.hw*.6):0;{const zl=w.zone(q.s);if(Z._zone!==zl){if(Z._zone!=null&&Z.eng)radio("Vstupuješ do zóny "+zl+" km/h.");Z._zone=zl}}const fx=Math.cos(b.a),fy=Math.sin(b.a);b.x+=fx*b.v*dt+q.p.tx*cur*dt;b.y+=fy*b.v*dt+q.p.ty*cur*dt;{const pts=[[b.x+fx*5,b.y+fy*5],[b.x-fx*4.5,b.y-fy*4.5],[b.x-fy*1.7,b.y+fx*1.7],[b.x+fy*1.7,b.y-fx*1.7]];let hit=false;for(const[px,py]of pts){if(w.ter(px,py)>-.25){hit=true;const qq=w.near(px,py),sg=Math.sign(qq.d)||1;b.x-=qq.p.nx*sg*2.2*dt*8;b.y-=qq.p.ny*sg*2.2*dt*8}}if(hit){const sp=Math.abs(b.v);if(sp>2.2){const hard=sp>7,d=hard?Math.min(22,sp*1.4):Math.min(4,sp);Z.dmg=Math.min(100,Z.dmg+d);if(hard)sh.crash++;if(now-(Z.last.crash||0)>1.5){Z.last.crash=now;SFX.play(hard?"crash":"click");toast(hard?`Náraz do brehu. Poškodenie +${Math.round(d)} %.`:`Škrtol si breh. Spomaľ pri móle.`);if(hard)S.save.rep=Math.max(0,S.save.rep-1)}}b.v*=sp>7?.25:.55}}Z.fuel=Math.max(0,Z.fuel-Math.abs(b.th)*dt*.11*(Z.eng?1:0));const mNear=w.marinas.find(m=>Math.hypot(m.dx-b.x,m.dy-b.y)<28);Z.atDock=!!mNear;if(mNear&&Math.abs(b.v)<1){if(Z.fuel<100){Z.fuel=Math.min(100,Z.fuel+dt*14);Z.refuel=true}else Z.refuel=false;if(Z.dmg>0)Z.dmg=Math.max(0,Z.dmg-dt*6)}else Z.refuel=false;if(K["b"]&&now-(Z.last.b||0)>.4){Z.last.b=now;Z.sir=!Z.sir;if(Z.sir)sirenStart();else sirenStop()}if(K["t"]&&now-(Z.last.t||0)>.4){Z.last.t=now;Z.light=!Z.light;toast(Z.light?"Reflektor zapnutý.":"Reflektor vypnutý.")}if(K["h"]&&now-(Z.last.h||0)>1.2){Z.last.h=now;Z.horn=now;SFX.play("over");w2Horn(w,sh)}if(K["c"]&&now-(Z.last.c||0)>.4){Z.last.c=now;Z.cam=Z.cam==="chase"?"bow":Z.cam==="bow"?"top":"chase";toast("Kamera: "+{chase:"za člnom",bow:"z kormidla",top:"zhora"}[Z.cam])}if(K["m"]&&now-(Z.last.m||0)>.4){Z.last.m=now;Z.bigmap=!Z.bigmap}if(Math.abs(b.v)>4&&Math.random()<.7)sh.wake.push({x:b.x-fx*5,y:b.y-fy*5,t:0,s:Math.abs(b.v)});for(const wk of sh.wake)wk.t+=dt;sh.wake=sh.wake.filter(wk=>wk.t<3.5);for(const v of sh.ves){w2VesUpd(w,sh,v,dt);const d=Math.hypot(v.x-b.x,v.y-b.y);const ahead=(v.x-b.x)*fx+(v.y-b.y)*fy>0;if(!v.big&&d<130&&ahead&&!v.stop&&!v.done){const lim=w.zone(v.s),spd=Math.round(v.ms*3.6);if(!v.measured||v._mz!==lim||spd>(v.measured||0)+8){v._mz=lim;v.measured=spd;const o=spd-lim;if(o>10&&!v.issues.includes("speed1")&&!v.issues.includes("speed2"))v.issues.push(o>25?"speed2":"speed1");if(N>.5&&!v.lights&&!v.issues.includes("lights"))v.issues.push("lights");const over=o>10||(N>.5&&!v.lights);if(over&&v._hail!==lim){v._hail=lim;v.flag=true;SFX.play("over");toast(`${WVT[v.t].n}: ${spd} km/h v zóne ${lim} km/h${N>.5&&!v.lights?" · bez svetiel":""}. Zastav ho (priblíž sa, E).`)}else if(!over)SFX.play("radar");if(v.t==="smug"&&!v.fleeing&&!Z.mis){v.fleeing=true;v.mis=true;Z.offer=null;Z.mis={t:"pasovanie",ph:"go",t0:sh.min,lim:200,data:{},v,need:6,acc:0};SFX.play("bad");radio("Rýchly čln bez svetiel uniká k hranici. Zapni majáky a drž sa pri ňom.","bolo-msg")}}}const L3=W2L3[v.t]||6,BW={mot:2.4,jet:1.1,sail:2.8,kay:.6,cargo:7.5,trip:6.5,smug:2.6}[v.t]||2.2,hxH=Math.cos(v.hd),hyH=Math.sin(v.hd),dxH=b.x-v.x,dyH=b.y-v.y,alH=dxH*hxH+dyH*hyH,sdH=Math.abs(-dxH*hyH+dyH*hxH);if(!v.hit&&Math.abs(alH)<L3/2+3.4&&sdH<BW/2+1.35&&Math.abs(b.v)>3){v.hit=true;b.v*=-.3;Z.dmg=Math.min(100,Z.dmg+(v.big?22:9));sh.crash++;S.save.rep=Math.max(0,S.save.rep-(v.big?4:3));persist();SFX.play("crash");toast(v.big?"Narazil si do veľkej lode! Reputácia −4.":"Zrážka s plavidlom! Reputácia −3.");setTimeout(()=>{v.hit=false},3e3)}if(v.big&&v.ms>1.2){const hx=Math.cos(v.hd),hy=Math.sin(v.hd),dx=b.x-v.x,dy=b.y-v.y,along=dx*hx+dy*hy,side=Math.abs(dx*-hy+dy*hx);if(along>L3/2-1&&along<L3/2+7&&side<BW/2+2&&now-(Z.last.yield||0)>14){Z.last.yield=now;Z.dmg=Math.min(100,Z.dmg+4);b.v*=.65;radio("Veľká loď má prednosť. Uhni jej z dráhy.");toast("Skrížil si cestu veľkej lode.");SFX.play("over")}}if(v.halt&&!v.stop&&d>140&&!v.flag)v.halt=false}sh.ves=sh.ves.filter(v=>v.stop||v.gone?!v.gone:(v.flag||v.mis||Math.abs(v.s-q.s)<1500)&&v.s>20&&v.s<W2LEN-30);while(sh.ves.filter(v=>!v.stop).length<13){const side=Math.random()<.5?-1:1;sh.ves.push(w2Spawn(w,sh,clamp(q.s+side*700,100,W2LEN-200),clamp(q.s+side*1300,100,W2LEN-200)))}w2Mis(w,sh,dt,now);if(Z.dmg>=100){Z.dmg=100;Z.eng=false;if(!Z.wreck){Z.wreck=true;award(0,-10,false,"water");statsMistake("Voda: zničený čln");toast("Čln je zničený. Odtiahli vás do prístavu – služba sa končí.");setTimeout(()=>{cancelAnimationFrame(wRaf);sirenStop();endShift()},2500)}}if(Math.floor(sh.min)!==sh.hm){sh.hm=Math.floor(sh.min);renderHUD()}if(sh.min>=480){cancelAnimationFrame(wRaf);sirenStop();endShift()}}}function w2Horn(w,sh){const b=sh.boat;for(const v of sh.ves){if(Math.hypot(v.x-b.x,v.y-b.y)<120&&v.zone){if(v.stubborn&&(v.horns=(v.horns||0)+1)<2){toast("Rybár máva, že nepočuje. Zatrúb ešte raz alebo ho skontroluj.");continue}v.zone=false;v.zoneRun=true;v.halt=false;toast("Rybári zdvihli kotvu a odchádzajú zo zakázanej zóny.")}}}const W2MT={kontrola:{n:"Kontrola nahláseného plavidla",ic:"🚤",xp:60},zachrana:{n:"Záchrana topiaceho sa",ic:"🆘",xp:95},pasovanie:{n:"Prenasledovanie pašeráka",ic:"🚨",xp:120},vlek:{n:"Vlečenie pokazeného člna",ic:"🪢",xp:80},poziar:{n:"Požiar na lodi",ic:"🔥",xp:130},zona:{n:"Rybári v zakázanej zóne",ic:"⛔",xp:55},noc:{n:"Nočné pátranie po člne bez svetiel",ic:"🔦",xp:90},hladina:{n:"Plávajúca prekážka",ic:"🪵",xp:50}};function w2NewMis(w,sh){const Z=sh.w2,b=sh.boat,q=w.near(b.x,b.y),N=lightState().night,L2=curLoc();const pool=["kontrola","zachrana","vlek","hladina","zona",L2.smug||Math.random()<.4?"pasovanie":"kontrola",Math.random()<.5?"poziar":"zachrana",N>.4?"noc":"kontrola"].filter(t2=>!(t2===(Z.lastT||"")));const t=pick(pool),M={t,ph:"go",t0:sh.min,lim:0,data:{}};const far=(a,bn)=>{const s=clamp(q.s+(Math.random()<.5?-1:1)*(a+Math.random()*(bn-a)),150,W2LEN-350),p=w.at(s);return{s,x:p.x+p.nx*(Math.random()-.5)*p.hw*.8,y:p.y+p.ny*(Math.random()-.5)*p.hw*.8}};if(t==="kontrola"){const cand=sh.ves.filter(v2=>!v2.big&&!v2.done&&!v2.stop&&Math.abs(v2.s-q.s)>250&&Math.abs(v2.s-q.s)<1100);const v=cand[0]||w2Spawn(w,sh,clamp(q.s+400,100,W2LEN-200),clamp(q.s+900,100,W2LEN-200));if(!cand[0])sh.ves.push(v);if(!v.issues.length)v.issues.push(pick(["nolic","alc","vests","regexp"]));v.mis=true;M.v=v;M.data.why=pick(["nezaplatený prístavný poplatok a podozrenie na alkohol","svedkovia hlásia nebezpečnú jazdu","čln bez registračnej značky","hlásenie o deťoch bez viest"]);M.lim=240}else if(t==="zachrana"){const p=far(300,900);M.sw={x:p.x,y:p.y,t:0};M.lim=170;M.data.kind=pick(L2.swim?["plavec","dieťa na nafukovačke","plavec v kŕči"]:["muž spadol z mosta","prevrátený kajakár","plavkyňa unášaná prúdom"])}else if(t==="pasovanie"){const v=w2Spawn(w,sh,clamp(q.s+250,100,W2LEN-600),clamp(q.s+350,100,W2LEN-600),true);v.dir=1;v.ms=9;v.mis=true;sh.ves.push(v);M.v=v;M.need=6;M.acc=0;M.lim=200}else if(t==="vlek"){const p=far(300,800),v=w2Spawn(w,sh,p.s,p.s+1);v.t="mot";v.ms=0;v.halt=true;v.stop=true;v.broken=true;v.issues=[];v.done=true;v.mis=true;sh.ves.push(v);M.v=v;M.m=w.marinas.reduce((a,m)=>Math.abs(m.s-p.s)<Math.abs(a.s-p.s)?m:a);M.lim=330}else if(t==="poziar"){const p=far(350,900),v=w2Spawn(w,sh,p.s,p.s+1);v.t="mot";v.col="#23262c";v.ms=0;v.halt=true;v.stop=true;v.fire=1;v.done=true;v.mis=true;v.pax=2;sh.ves.push(v);M.v=v;M.ext=0;M.saved=0;M.m=w.marinas.reduce((a,m)=>Math.abs(m.s-p.s)<Math.abs(a.s-p.s)?m:a);M.lim=300}else if(t==="zona"){const vs=[];for(let i=0;i<2;i++){const v=w2Spawn(w,sh,w.dam.s0+40+i*60,w.dam.s0+60+i*60);v.t=i?"kay":"mot";v.ms=0;v.halt=true;v.zone=true;v.stubborn=Math.random()<.4;v.mis=true;v.issues=[];sh.ves.push(v);vs.push(v)}M.vs=vs;M.lim=260}else if(t==="noc"){const p=far(300,700),v=w2Spawn(w,sh,p.s,p.s+1);v.lights=false;v.dark=true;v.ms=2.5;v.mis=true;v.issues.push("lights");sh.ves.push(v);M.v=v;M.lim=260}else{const p=far(250,700);M.hz={x:p.x,y:p.y};M.data.kind=pick(["plávajúci kmeň","olejová škvrna","utrhnutá bója","prevrátený čln bez posádky"]);M.lim=200}Z.lastT=t;return M}function w2MisTgt(M){if(!M)return null;if(M.ph==="deliver"&&M.m)return{x:M.m.dx,y:M.m.dy,n:M.m.n};if(M.v)return{x:M.v.x,y:M.v.y};if(M.sw)return{x:M.sw.x,y:M.sw.y};if(M.hz)return{x:M.hz.x,y:M.hz.y};if(M.vs){const v=M.vs.find(v2=>v2.zone);return v?{x:v.x,y:v.y}:null}return null}function w2Brief(M){const T=W2MT[M.t],st=w2Steps(M);openModal(`<div class="ev"><div class="ev-ic">${T.ic}</div><div><p class="eyebrow">Operačné stredisko · nová úloha</p><h3 class="ev-t">${T.n}</h3></div></div><p>${esc(w2Intro(M))}</p><div class="h17-br"><p class="eyebrow">Presný postup a klávesy</p><ol>${st.map(s=>`<li>${s}</li>`).join("")}</ol></div><p class="muted" style="font-size:.8rem">Časový limit ${Math.round(M.lim/60)} min. Cieľ máš na minimape a šípkou na obrazovke.</p><div class="tc-ctl"><button class="btn primary" id="w2-ok">Prijať úlohu</button><button class="btn ghost" id="w2-no">Odmietnuť</button></div>`);$("#w2-ok").onclick=()=>{closeModal();const sh=S.shift;sh.w2.mis=M;sh.w2.offer=null;M.t0=sh.min;radio(`Rozumiem, ideme na to. ${T.n}.`);SFX.play("radio")};$("#w2-no").onclick=()=>{closeModal();const sh=S.shift;sh.w2.offer=null;sh.w2.misT=45;w2Cleanup(sh,M);award(0,-2,false,"water");toast("Úlohu si odmietol. Reputácia −2.")};$("#w2-ok").focus()}function w2Intro(M){const D=M.data;return{kontrola:`Operačné: skontroluj plavidlo, dôvod: ${D.why}. Čln je označený na minimape.`,zachrana:`Operačné: ${D.kind} v rieke! Osoba sa drží na hladine, prúd ju unáša. Doplávaj k nej, vytiahni ju na palubu a odvez na breh.`,pasovanie:"Operačné: radar hlási rýchly čln bez svetiel, ktorý uniká k hranici. Zapni majáky a drž sa pri ňom, kým nezastaví.",vlek:"Operačné: motorový čln s pokazeným motorom unáša prúd. Vezmi ho do vleku a pomaly odtiahni do prístavu.",poziar:"Operačné: na člne vypukol požiar, na palube sú dve osoby. Uhas ho vodným delom z bezpečnej vzdialenosti a potom zachráň posádku.",zona:"Operačné: rybári kotvia v zakázanej zóne pri hrádzi. Vyzvi ich klaksónom, aby zónu opustili. Ak neposlúchnu, skontroluj ich a ulož pokutu.",noc:"Operačné: v úseku sa pohybuje čln bez navigačných svetiel. Zapni reflektor, nájdi ho a skontroluj.",hladina:`Operačné: ${D.kind} v plavebnej dráhe. Označ miesto bójou a nahlás to operačnému.`}[M.t]}const K2=k=>{if(document.documentElement.classList.contains("mob")){const m={"E":"STOP","B":"MAJÁKY","R":"ŠTART","Shift":"ŠTART","M":"MAPA","W A S D":"joystick","Medzerník":"POMOC","N":"LANO / BÓJA","F":"DELO","H":"KLAKSÓN","T":"REFLEKTOR","1":"NAHLÁSIŤ","Q W E R":"tlačidlá rozhodnutia"};return`<b class="mob-key">${m[k]||k}</b>`}return`<kbd>${k}</kbd>`};function w2Steps(M){const E=K2("E"),B=K2("B"),SP=K2("Medzerník"),Nn=K2("N"),F3=K2("F"),H2=K2("H"),T=K2("T");return{kontrola:[`Doplávaj k označenému člnu (${K2("W A S D")}).`,`Do 60 m stlač ${E} – vyzveš ho zastaviť.`,`Spomaľ pod 15 km/h, do 25 m stlač ${E} – kontrola.`,"V kontrole použi doklady, vesty, dychovú skúšku a rozhodni (Q W E R)."],zachrana:[`Doplávaj k osobe vo vode, k 12 m spomaľ pod 10 km/h.`,`Podrž ${SP} 3 s – vytiahneš ju na palubu.`,"Odvez ju do najbližšieho prístavu (cieľ na minimape) a zastav pri móle."],pasovanie:[`Zapni majáky ${B}.`,"Doháňaj čln, drž sa do 35 m od neho 6 sekúnd.",`Keď zastaví, do 25 m stlač ${E} a sprav prehliadku člna.`],vlek:["Doplávaj k pokazenému člnu, spomaľ pod 8 km/h.",`Do 15 m stlač ${Nn} – pripojíš vlečné lano.`,"Pomaly (max. 18 km/h) ho odtiahni do prístavu.",`Pri móle stlač ${Nn} – odpojíš lano.`],poziar:["Doplávaj k horiacemu člnu, drž sa 15 – 40 m od neho.",`Podrž ${F3} – vodné delo, kým oheň nezhasne.`,`Potom sa priblíž a podrž ${SP} – vezmeš posádku na palubu.`,"Odvez ich do prístavu."],zona:["Doplávaj k rybárom pri žltých bójach.",`Do 120 m zatrúb ${H2}.`,`Ak neodídu ani po druhom zatrúbení, stlač ${E} a ulož pokutu.`],noc:[`Zapni reflektor ${T} a plávaj po úseku.`,"Čln bez svetiel uvidíš iba v kuželi reflektora do 120 m.",`Vyzvi ho ${E} a skontroluj ${E}.`],hladina:["Doplávaj k prekážke (cieľ na minimape).",`Do 25 m stlač ${Nn} – vyhodíš výstražnú bóju.`,`Stlač ${K2("1")} – nahlásiš to operačnému.`]}[M.t]}function w2Cleanup(sh,M){if(!M)return;if(M.v){M.v.mis=false;if(M.v.broken||M.v.fire||M.v.dark&&!M.v.done)M.v.gone=true}if(M.vs)M.vs.forEach(v=>{v.mis=false;v.zone=false;v.gone=true});sh.w2.tow=null;sh.w2.pax=0}function w2Done(sh,M,ok,msg){const Z=sh.w2,T=W2MT[M.t];if(ok){Z.done++;const bonus=Math.max(0,Math.round((M.lim-(sh.min-M.t0))/M.lim*30));const xp=award(T.xp+bonus,4,true,"water");S.save.stats.wmis=(S.save.stats.wmis||0)+1;SFX.play("fanfare");toast(`✅ ${T.n}: splnené. +${xp} XP${bonus?` (bonus za čas +${bonus})`:""}`);Z.log.push([clockStr(sh.min),T.n+" – splnené"])}else{Z.fail++;award(0,-8,false,"water");statsMistake("Voda: "+T.n+" – "+(msg||"nesplnené"));SFX.play("bad");toast(`❌ ${T.n}: ${msg||"nesplnené"}. Reputácia −8.`);Z.log.push([clockStr(sh.min),T.n+" – nesplnené"])}w2Cleanup(sh,M);Z.mis=null;Z.misT=40+Math.random()*50;persist()}function w2Mis(w,sh,dt,now){const Z=sh.w2,b=sh.boat,K=typeof KEYS!=="undefined"?KEYS:{},M=Z.mis,fx=Math.cos(b.a),fy=Math.sin(b.a),kmh=Math.abs(b.v)*3.6;if(!M){if(!Z.offer&&Z.eng){Z.misT-=dt;if(Z.misT<=0){const M0=w2NewMis(w,sh);M0.t0=sh.min;Z.mis=M0;Z.offer=null;SFX.play("radio");radio(w2Intro(M0),"bolo-msg")}}return}if(sh.min-M.t0>M.lim){w2Done(sh,M,false,"vypršal čas");return}const tg=w2MisTgt(M),d=tg?Math.hypot(tg.x-b.x,tg.y-b.y):1e9;M.d=d;const press=k=>{if(K[k]&&now-(Z.last["k"+k]||0)>.5){Z.last["k"+k]=now;return true}return false};if(M.t==="kontrola"||M.t==="noc"){const v=M.v;if(M.t==="noc"&&M.ph==="go"){const dx=v.x-b.x,dy=v.y-b.y,dd=Math.hypot(dx,dy),ang=Math.acos(clamp((dx*fx+dy*fy)/(dd||1),-1,1));v.seen=Z.light&&dd<120&&ang<.45;if(v.seen){M.ph="stop";radio("Mám ho v reflektore! Čln bez svetiel priamo pred nami.");SFX.play("good")}}else if(M.ph==="go"&&d<60)M.ph="stop";if(M.ph==="stop"&&!v.halt&&d<60&&press("e")){v.halt=true;try{const Zb=S.shift&&S.shift.w2;if(Zb&&!Zb.sir){Zb.sir=true;sirenStart()}}catch(_){}radio("Vodná polícia! Zastavte plavidlo a vypnite motor.");SFX.play("over");M.ph="insp"}if(M.ph==="insp"&&!v.done&&d<25&&kmh<15&&press("e")){v.stop=true;wInspect(v)}if(v.done){w2Done(sh,M,true)}if(v.s>W2LEN-60||v.s<30){w2Done(sh,M,false,"plavidlo opustilo úsek")}}else if(M.t==="zachrana"){const sw=M.sw;const q=w.near(sw.x,sw.y);sw.x+=q.p.tx*.5*dt;sw.y+=q.p.ty*.5*dt;sw.t+=dt;if(M.ph==="go"){if(d<12&&kmh>11&&now-(Z.last.danger||0)>3){Z.last.danger=now;toast("Príliš rýchlo pri osobe vo vode! Spomaľ.");award(0,-2,false,"water")}if(d<12&&kmh<=10){M.ph="pull";M.hold=0}}else if(M.ph==="pull"){if(d>14||kmh>10){M.ph="go";M.hold=0}else if(K[" "]){M.hold+=dt;if(M.hold>=3){M.ph="deliver";Z.pax=1;M.m=w.marinas.reduce((a,m)=>Math.hypot(m.dx-b.x,m.dy-b.y)<Math.hypot(a.dx-b.x,a.dy-b.y)?m:a);if(w.beach&&Math.hypot(w.beach.x-b.x,w.beach.y-b.y)<Math.hypot(M.m.dx-b.x,M.m.dy-b.y))M.m={dx:w.beach.x,dy:w.beach.y,n:"pláž – záchranári"};sh.rescued++;S.save.stats.rescue=(S.save.stats.rescue||0)+1;SFX.play("good");radio("Osoba je na palube, je podchladená. Vezieme ju na breh.")}}else M.hold=Math.max(0,M.hold-dt)}else if(M.ph==="deliver"){if(d<30&&kmh<8){w2Done(sh,M,true)}}}else if(M.t==="pasovanie"){const v=M.v;if(M.ph==="go"){if(!Z.sir&&d<120&&now-(Z.last.sirw||0)>6){Z.last.sirw=now;toast("Zapni majáky (B), inak ťa čln ignoruje.")}if(Z.sir&&d<35){M.acc+=dt;if(M.acc>=M.need){v.fleeing=false;v.halt=true;v.stop=true;v.ms=0;M.ph="insp";SFX.play("good");radio("Čln zastavil! Sprav prehliadku.")}}else M.acc=Math.max(0,M.acc-dt*.6)}else if(M.ph==="insp"&&!v.done&&d<25&&kmh<15&&press("e"))wInspect(v);if(v.done)w2Done(sh,M,true);if(v.s>W2LEN-60)w2Done(sh,M,false,"pašerák unikol cez hranicu")}else if(M.t==="vlek"){const v=M.v;if(M.ph==="go"){const q=w.near(v.x,v.y);v.x+=q.p.tx*.4*dt;v.y+=q.p.ty*.4*dt;v.s=q.s;if(d<15&&kmh<8&&press("n")){M.ph="deliver";Z.tow=v;SFX.play("click");radio("Lano pripojené. Ťahaj pomaly, max. 18 km/h.")}else if(d<15&&kmh>=8&&now-(Z.last.tw||0)>3){Z.last.tw=now;toast("Spomaľ pod 8 km/h, inak lano nepripojíš.")}}else if(M.ph==="deliver"){const tx=b.x-fx*11,ty=b.y-fy*11;v.x+=(tx-v.x)*Math.min(1,dt*2.5);v.y+=(ty-v.y)*Math.min(1,dt*2.5);v.hd=Math.atan2(b.y-v.y,b.x-v.x);v.s=w.near(v.x,v.y).s;if(kmh>19&&now-(Z.last.tw||0)>3){Z.last.tw=now;toast("Príliš rýchlo! Vlečený čln naberá vodu.");Z.dmg=Math.min(100,Z.dmg+3)}if(d<40&&kmh<6&&press("n")){Z.tow=null;v.gone=true;w2Done(sh,M,true)}}}else if(M.t==="poziar"){const v=M.v;if(M.ph==="go"){if(d<40)M.ph="hasit"}if(M.ph==="hasit"){if(d<10&&now-(Z.last.fire||0)>2.5){Z.last.fire=now;Z.dmg=Math.min(100,Z.dmg+4);toast("Príliš blízko ohňa! Poškodenie člna.")}Z.cannon=K["f"]&&d<42&&d>8?1:0;if(Z.cannon){M.ext+=dt;v.fire=Math.max(0,1-M.ext/11);if(M.ext>=11){v.fire=0;M.ph="rescue";SFX.play("good");radio("Oheň je uhasený. Teraz posádka – priblíž sa a podrž medzerník.")}}}else if(M.ph==="rescue"){Z.cannon=0;if(d<12&&kmh<10&&K[" "]){M.hold=(M.hold||0)+dt;if(M.hold>=2.5){M.hold=0;M.saved++;Z.pax=M.saved;SFX.play("click");toast(`Osoba ${M.saved}/2 na palube.`);if(M.saved>=2){M.ph="deliver";v.gone=true;radio("Obe osoby sú na palube. Vezieme ich do prístavu.")}}}else M.hold=0}else if(M.ph==="deliver"){if(d<30&&kmh<8)w2Done(sh,M,true)}}else if(M.t==="zona"){const left=M.vs.filter(v=>v.zone);if(!left.length){w2Done(sh,M,true)}else{const v=left[0];if(M.ph==="go"&&d<80)M.ph="horn";if(v.stubborn&&(v.horns||0)>=2){M.ph="insp";if(d<25&&kmh<15&&press("e")&&!v.done){v.issues=["zonefine"];WISS.zonefine=WISS.zonefine||[1,"Kotvenie v zakázanej zóne vodného diela"];v.stop=true;wInspect(v)}if(v.done){v.zone=false;v.gone=true}}}}else if(M.t==="hladina"){if(M.ph==="go"&&d<25&&press("n")){M.ph="report";M.buoy={x:M.hz.x,y:M.hz.y};SFX.play("click");toast("Výstražná bója vyhodená. Nahlás to operačnému (1).")}else if(M.ph==="report"&&press("1")){radio(`Hliadka operačnému: ${M.data.kind} označený bójou v plavebnej dráhe, žiadam vyslať správu plavby.`);w2Done(sh,M,true)}}}function w2Now(sh){const Z=sh.w2,M=Z.mis,b=sh.boat,kmh=Math.round(Math.abs(b.v)*3.6);if(!Z.eng)return[`Podrž ${K2("R")}${document.documentElement.classList.contains("mob")?"":" (alebo "+K2("Shift")+")"} – naštartuješ motor.`,"r",2];if(Z.fuel<12&&!Z.refuel)return[`Palivo ${Math.round(Z.fuel)} %. Doplávaj do prístavu (kotva na minimape) a zastav pri móle.`,null,2];if(!M&&Math.abs(b.v)<.6&&(Z.t||0)<22)return[`W dopredu, od móla. Potom sa rýchlosť člnov meria sama.`,"w",2];if(!M){if(Z.offer)return["Operačné má pre teba úlohu – pozri hlásenie.",null,1];const near=sh.ves.filter(v=>v.flag&&!v.done).sort((p2,q)=>Math.hypot(p2.x-b.x,p2.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y))[0];if(near){const d2=Math.round(Math.hypot(near.x-b.x,near.y-b.y));if(!near.halt)return[`${WVT[near.t].n} prekročil rýchlosť (${d2} m). Priblíž sa do 60 m a stlač ${K2("E")} – výzva na zastavenie.`,"e",d2<60?2:1];if(d2>25||kmh>15)return[`Čln zastavuje. Spomaľ pod 15 km/h a priblíž sa do 25 m (teraz ${d2} m).`,null,1];return[`Stlač ${K2("E")} – kontrola plavidla.`,"e",2]}return[`Hliadkuj. Rýchlosť sa meria sama do 130 m pred tebou. Blízky čln zastavíš tlačidlom ${K2("E")} alebo ťuknutím na čln.`,null,0]}const d=Math.round(M.d||0),T=W2MT[M.t],p=M.ph,go=`Plávaj k cieľu (${d} m, šípka na obrazovke).`;const S_={kontrola:{go:[go,null,0],stop:[`Do 60 m stlač ${K2("E")} – výzva na zastavenie (${d} m).`,"e",d<60?2:1],insp:[d>25||kmh>15?`Čln zastavuje. Spomaľ pod 15 km/h, choď do 25 m (${d} m, ${kmh} km/h).`:`Stlač ${K2("E")} – kontrola plavidla.`,d<=25&&kmh<=15?"e":null,d<=25?2:1]},noc:{go:[Z.light?`Hľadaj čln bez svetiel v kuželi reflektora (do 120 m).`:`Zapni reflektor ${K2("T")} a hľadaj čln bez svetiel.`,Z.light?null:"t",Z.light?0:2],stop:[`Do 60 m stlač ${K2("E")} – výzva na zastavenie (${d} m).`,"e",2],insp:[d>25||kmh>15?`Spomaľ pod 15 km/h a choď do 25 m (${d} m).`:`Stlač ${K2("E")} – kontrola.`,d<=25&&kmh<=15?"e":null,2]},zachrana:{go:[d<12?`Si pri osobe. Spomaľ pod 10 km/h (${kmh} km/h).`:`${go} K 12 m spomaľ pod 10 km/h.`,null,d<30?1:0],pull:[`Podrž ${K2("Medzerník")} – vyťahuješ osobu (${Math.round((M.hold||0)/3*100)} %).`," ",2],deliver:[d<30?`Zastav pri móle (pod 8 km/h, ${kmh} km/h).`:`Odvez osobu: ${M.m&&M.m.n||"prístav"} (${d} m).`,null,d<60?1:0]},pasovanie:{go:[!Z.sir?`Zapni majáky ${K2("B")}!`:d>35?`Doháňaj čln, drž sa do 35 m (${d} m).`:`Drž sa pri ňom: ${Math.round(M.acc/M.need*100)} %`,!Z.sir?"b":null,2],insp:[d>25||kmh>15?`Čln stojí. Spomaľ a choď do 25 m (${d} m).`:`Stlač ${K2("E")} – prehliadka člna.`,d<=25&&kmh<=15?"e":null,2]},vlek:{go:[d<15?kmh<8?`Stlač ${K2("N")} – pripojíš lano.`:`Spomaľ pod 8 km/h (${kmh} km/h).`:go,d<15&&kmh<8?"n":null,d<15?2:0],deliver:[d<40?kmh<6?`Stlač ${K2("N")} – odpojíš lano pri móle.`:`Spomaľ pod 6 km/h (${kmh} km/h).`:`Ťahaj do prístavu ${M.m&&M.m.n||""} (${d} m), max. 18 km/h${kmh>18?" – PRÍLIŠ RÝCHLO":""}.`,d<40&&kmh<6?"n":null,d<40?2:kmh>18?2:0]},poziar:{go:[go,null,0],hasit:[d<8?"PRÍLIŠ BLÍZKO! Cúvni na 15 – 40 m.":d>42?`Priblíž sa na 15 – 40 m (${d} m).`:`Podrž ${K2("F")} – vodné delo (${Math.round(M.ext/11*100)} %).`,d>=8&&d<=42?"f":null,2],rescue:[d>12||kmh>10?`Priblíž sa k člnu pod 10 km/h (${d} m).`:`Podrž ${K2("Medzerník")} – berieš osobu na palubu (${M.saved}/2).`,d<=12&&kmh<=10?" ":null,2],deliver:[d<30?`Zastav pri móle (${kmh} km/h).`:`Odvez posádku do prístavu (${d} m).`,null,d<60?1:0]},zona:{go:[go,null,0],horn:[`Zatrúb ${K2("H")} do 120 m od rybárov (${d} m).`,"h",d<120?2:1],insp:[d>25||kmh>15?`Rybár neposlúcha. Spomaľ a choď do 25 m (${d} m).`:`Stlač ${K2("E")} – kontrola a pokuta za zónu.`,d<=25&&kmh<=15?"e":null,2]},hladina:{go:[d<25?`Stlač ${K2("N")} – vyhodíš bóju.`:go,d<25?"n":null,d<25?2:0],report:[`Stlač ${K2("1")} – nahlás prekážku operačnému.`,"1",2]}};const r=(S_[M.t]||{})[p]||[go,null,0];return r}{const c0=wCam;wCam=function(){const sh=S.shift;if(!sh||!sh.w2)return c0.apply(this,arguments);const b=sh.boat,Z=sh.w2,t=performance.now()/1e3,sp=Math.min(1,Math.abs(b.v)/14),wind=sh.wx==="rain"||sh.wx==="storm"?1.6:sh.wx==="cloudy"?1:.6,bob=Math.sin(t*1.5)*.12*wind+sp*(Math.sin(t*6.8)*.14+Math.sin(t*10.3)*.07);sh._bob=bob;const fx=Math.cos(b.a),fy=Math.sin(b.a);let eye,tgt,fov=.95;if(Z.cam==="bow"){eye=[b.x+fx*1.2,2.4+bob*.8,b.y+fy*1.2];const cy=W2.cy*.6;tgt=[b.x+Math.cos(b.a+cy)*30,2.1+bob*.6,b.y+Math.sin(b.a+cy)*30];fov=1.05}else if(Z.cam==="top"){eye=[b.x-fx*40,95,b.y-fy*40];tgt=[b.x+fx*30,0,b.y+fy*30];fov=.9}else{const a=b.a+W2.cy,D=(13+sp*4)*W2.cz,H2=4.2+sp*.8;eye=[b.x-Math.cos(a)*D,H2+bob*.5,b.y-Math.sin(a)*D];tgt=[b.x+Math.cos(a)*10,1.4+bob*.3,b.y+Math.sin(a)*10]}return{eye,tgt,fov,sp,mode:Z.cam}}}{const d0=wDraw;wDraw=function(){const sh=S.shift;if(!sh||!sh.w2)return d0.apply(this,arguments);const cv2=$("#w-cv");if(!cv2)return;const d=gfxD(),w=cv2.clientWidth,h=cv2.clientHeight;if(!w||!h)return;g3Env(false);const L2=curLoc(),WW=W2.w||w2World(L2),SC=w2Build(L2),C=wCam(),now=performance.now()/1e3,N=G3.N||0,b=sh.boat,Z=sh.w2,fl=flashState(),M=Z.mis;sh.cam=C;const extra=[{m:SC.wat,M:M4.tr(0,0,0),uo:[now*.5,0],noSh:true,water:true},{m:SC.ter,M:M4.tr(0,0,0),noRef:true},{m:SC.dec,M:M4.tr(0,0,0)},...SC.st],ga=[],Lt=[],persons=[];const yawOf=a=>Math.atan2(-Math.cos(a),-Math.sin(a)),bobV=v=>Math.sin(now*1.6+v.ph*5)*.08;for(const v of sh.ves){if(v.gone||Math.hypot(v.x-C.eye[0],v.y-C.eye[2])>700)continue;if(v.dark&&!v.seen&&N>.3&&!Z.light)continue;const BMv=M4.trs(v.x,bobV(v),v.y,yawOf(v.hd));extra.push({m:wBoatGeo(v.t,v.col),M:BMv});if(v.pax&&!v.fire)extra.push({m:wPeople(v),M:BMv});const L3=W2L3[v.t]||6;if(v.ms>2){const bx=v.x-Math.cos(v.hd)*L3/2,by=v.y-Math.sin(v.hd)*L3/2;for(let i=0;i<4;i++)ga.push(bx-Math.cos(v.hd)*i*1.6+(Math.random()-.5),.1,by-Math.sin(v.hd)*i*1.6+(Math.random()-.5),1,1,1,.3-i*.06,1+i*.3)}if(N>.4&&v.lights!==false){const lx=-Math.sin(v.hd),ly=Math.cos(v.hd);ga.push(v.x+lx*1,1.2,v.y+ly*1,1,.1,.1,.9,.5);ga.push(v.x-lx*1,1.2,v.y-ly*1,.1,1,.2,.9,.5);if(v.big)ga.push(v.x,9,v.y,1,.95,.8,.8,.8)}if(v.fire>0){for(let i=0;i<7;i++){const k=Math.random();ga.push(v.x+(Math.random()-.5)*2.5,1.2+k*3*v.fire,v.y+(Math.random()-.5)*2.5,1,.35+k*.3,.05,(.8-k*.6)*v.fire,2.2+k*2)}Lt.push({d:-v.y,x:v.x,y:2.5,rng:40,c:[2.4*v.fire,1.1*v.fire,.2]})}if(v.fleeing)ga.push(v.x,2,v.y,1,.3,.1,.5+.4*Math.sin(now*6),2)}if(M&&M.sw&&M.ph!=="deliver"){if(!G3.w2sw){const G=new Geo;g3Ring(G,0,0,.45,.75,.05,16,g3L("#ff7a1a"),2);G.blob(0,.25,0,.22,.25,.22,g3L("#e8c0a0"),0,2);G.limb([0,.1,0],[.3,.9,0],.06,.05,4,g3L("#e8c0a0"),0);G3.w2sw=g3Up(G)}extra.push({m:G3.w2sw,M:M4.trs(M.sw.x,Math.sin(now*5)*.1,M.sw.y,now*.5)});ga.push(M.sw.x,.8,M.sw.y,1,.3,.2,.4+.4*Math.abs(Math.sin(now*4)),2.6)}if(M&&M.hz){if(!G3.w2hz){const G=new Geo;G.limb([-4,.1,0],[4,.2,.3],.35,.3,7,g3L("#5a4a36"),0);G.blob(0,.05,0,5,.1,4,g3L("#1a1c1e"),19,3);G3.w2hz=g3Up(G)}extra.push({m:G3.w2hz,M:M4.trs(M.hz.x,0,M.hz.y,now*.1)});if(M.buoy){if(!G3.w2bu){const G=new Geo;G.cyl(0,0,-.3,1.4,.5,.35,8,g3L("#f2c230"),1);G.box(-.3,.3,1.4,2,-.06,.06,g3L("#c8161d"),12);G3.w2bu=g3Up(G)}extra.push({m:G3.w2bu,M:M4.trs(M.buoy.x,Math.sin(now*2)*.1,M.buoy.y,0)});ga.push(M.buoy.x,2,M.buoy.y,1,.8,.1,(now*2|0)%2?.9:.2,2)}}const turn=W2.pa==null?0:(b.a-W2.pa+Math.PI*3)%(Math.PI*2)-Math.PI;W2.pa=b.a;W2.roll=(W2.roll||0)+(clamp(turn*22*Math.min(1,Math.abs(b.v)/8),-.25,.25)-(W2.roll||0))*.1;const pitch=-Math.min(.09,Math.max(0,b.v)*.008)+(b.th<0?.03:0),rl=W2.roll,cr=Math.cos(rl),sr=Math.sin(rl),cp=Math.cos(pitch),spp=Math.sin(pitch);const BM=M4.mul(M4.trs(b.x,sh._bob||0,b.y,yawOf(b.a)),M4.mul([cr,sr,0,0,-sr,cr,0,0,0,0,1,0,0,0,0,1],[1,0,0,0,0,cp,spp,0,0,-spp,cp,0,0,0,0,1]));extra.push({m:wBoatGeo("police","#eef1f4"),M:BM,fl:[Z.sir&&fl.l?1:0,Z.sir&&fl.r?1:0,0]});persons.push({look:g3OffLook(S.save),x:b.x-Math.cos(b.a)*.6,y:1+(sh._bob||0),z:b.y-Math.sin(b.a)*.6,yaw:-b.a-Math.PI/2,walk:null,pose:null});if(Z.pax){for(let i=0;i<Z.pax;i++)persons.push({look:g3CivLook({face:genFace(i?"m":"f"),sex:i?"m":"f",first:"x"}),x:b.x+Math.cos(b.a)*-2.5+Math.sin(b.a)*(i?1:-1)*.7,y:1+(sh._bob||0),z:b.y+Math.sin(b.a)*-2.5-Math.cos(b.a)*(i?1:-1)*.7,yaw:-b.a+Math.PI/2,walk:null,pose:"hands"})}const fx=Math.cos(b.a),fy=Math.sin(b.a);if(Math.abs(b.v)>3){const k=Math.min(1,Math.abs(b.v)/13);for(const sd of[-1,1])ga.push(b.x+fx*4.5-fy*sd*1.4,.15,b.y+fy*4.5+fx*sd*1.4,1,1,1,.5*k,1.4);ga.push(b.x+fx*5.2,.2,b.y+fy*5.2,1,1,1,.55*k,1.6);for(let i=0;i<8;i++)ga.push(b.x-fx*(5+i*1.6)+(Math.random()-.5)*2,.1,b.y-fy*(5+i*1.6)+(Math.random()-.5)*2,1,1,1,.4-i*.04,1+i*.25)}for(const wk of sh.wake){const k=wk.t/3.5;ga.push(wk.x,.05,wk.y,1,1,1,.22*(1-k),1.5+k*5)}if(Z.sir&&(fl.l||fl.r))ga.push(b.x,3,b.y,...fl.l?[.2,.4,1]:[1,.15,.1],.9,2.2);if(Z.tow){const v=Z.tow;extra.push(g3Rope([b.x-fx*4.8,1.1,b.y-fy*4.8],[v.x+Math.cos(v.hd)*3.4,.9,v.y+Math.sin(v.hd)*3.4],.03,"#1b1d21"))}if(Z.cannon){for(let i=0;i<14;i++){const k=i/14,tg=M&&M.v?M.v:null,tx=tg?tg.x:b.x+fx*25,ty=tg?tg.y:b.y+fy*25;ga.push(b.x+fx*4+(tx-b.x-fx*4)*k+(Math.random()-.5)*1.5,2+Math.sin(k*Math.PI)*6-k*1.5,b.y+fy*4+(ty-b.y-fy*4)*k+(Math.random()-.5)*1.5,.8,.9,1,.55*(1-k*.5),1.2+k*2)}}if(N>.3||sh.wx==="fog"){Lt.push({d:-(b.y+fy*18),x:b.x+fx*18,y:3,rng:34,c:[2.2*Math.max(N,.4),2.1*Math.max(N,.4),1.8*Math.max(N,.4)]});if(Z.light){Lt.push({d:-(b.y+fy*60),x:b.x+fx*60,y:4,rng:90,c:[3.6,3.5,3]});for(let k=1;k<10;k++){const t=k*9;ga.push(b.x+fx*t+(Math.random()-.5)*k*.8,2+k*.15,b.y+fy*t+(Math.random()-.5)*k*.8,1,.95,.85,.25*(1-k/11),2+k*.9)}}}if(N>.3&&SC.lamps){for(let s=Math.floor(WW.near(b.x,b.y).s/34)*34-170;s<WW.near(b.x,b.y).s+300;s+=34)for(const sd of[-1,1]){const p=WW.at(clamp(s,20,W2LEN-20)),x=p.x+p.nx*sd*(p.hw+5),y=p.y+p.ny*sd*(p.hw+5);ga.push(x,WW.ter(x,y)+6.4,y,1,.85,.55,N*.8,1.6)}}const R={custom:true,w2refl:true,env:Object.assign({},G3,{fogD:(G3.fogD||.002)*(sh.wx==="fog"?.5:.8)}),shc:[b.x,0,b.y],shr:70,pw:Math.round(w*d),ph:Math.round(h*d),w,h,eye:C.eye,tgt:C.tgt,fov:C.fov,S0:0,bend:false,zmax:500,lights:Lt.slice(0,8),vehicles:[],persons,extra,glows:ga,dt:.016,pv:Math.abs(b.v)*.1,pcen:[C.eye[0],9,C.eye[2]],mb:Math.min(.5,Math.abs(b.v)/40)};g3Render(R);const F3=g3To2D(cv2);if(!F3)return;const g2=F3.g;w2Overlay(g2,w,h,sh,WW,C,now,N);w2Map(sh,WW);if(now-(W2.last||0)>.25){W2.last=now;w2Hud(sh,WW)}}}function w2Overlay(g2,w,h,sh,WW,C,now,N){const b=sh.boat,Z=sh.w2,M=Z.mis;g2.save();for(const v of sh.ves){if(v.gone||v.big&&!v.mis)continue;if(v.dark&&!v.seen&&N>.3)continue;const d=Math.hypot(v.x-b.x,v.y-b.y);if(d>220)continue;const P=g3Proj(-v.y,v.x,2.6);if(P.z<=0||P.x<0||P.x>w)continue;const t=v.mis?"◆ CIEĽ · "+WVT[v.t].n:v.__tgt?"▼ "+WVT[v.t].n+(v.__st?" · "+v.__st:""):v.flag&&!v.done?`${WVT[v.t].n} · ${v.measured} km/h · ${v.halt?(v.ms>.1?"ZASTAVUJE":"STOJÍ"):"ZASTAV"+(document.documentElement.classList.contains("mob")?"":" (E)")}`:v.measured?`${WVT[v.t].n} · ${v.measured} km/h`:v.fire?"🔥 POŽIAR":v.broken?"⚠ POKAZENÝ ČLN":v.zone?"⛔ V ZÓNE":null;if(!t)continue;g2.font=`700 11px ${MONO}`;const tw=g2.measureText(t).width+12;g2.fillStyle=v.__tgt?(v.__bg||"rgba(255,178,31,.92)"):v.mis||v.flag&&!v.done?"rgba(255,178,31,.92)":"rgba(14,24,40,.8)";rrect(g2,P.x-tw/2,P.y-20,tw,17,6);g2.fill();g2.fillStyle=v.__tgt||v.mis||v.flag&&!v.done?"#1d2126":"#fff";g2.textAlign="center";g2.textBaseline="middle";g2.fillText(t,P.x,P.y-11)}const tg=M?w2MisTgt(M):Z.fuel<12?{x:WW.marinas[0].dx,y:WW.marinas[0].dy}:null;if(tg){const P=g3Proj(-tg.y,tg.x,4),d=Math.round(Math.hypot(tg.x-b.x,tg.y-b.y));if(P.z>0&&P.x>20&&P.x<w-20&&P.y>20&&P.y<h-20){g2.fillStyle="#ffb21f";g2.beginPath();g2.moveTo(P.x,P.y);g2.lineTo(P.x-9,P.y-16);g2.lineTo(P.x+9,P.y-16);g2.closePath();g2.fill();g2.font=`700 11px ${MONO}`;g2.textAlign="center";g2.textBaseline="bottom";g2.fillText(d+" m",P.x,P.y-19)}else{const ang=Math.atan2(tg.y-b.y,tg.x-b.x)-(b.a+W2.cy),cx=w/2,cy=h*.5,r=Math.min(w,h)*.38;const sx=cx+Math.sin(ang)*r,sy=cy-Math.cos(ang)*r*.7;g2.save();g2.translate(sx,sy);g2.rotate(ang);g2.fillStyle="#ffb21f";g2.beginPath();g2.moveTo(0,-18);g2.lineTo(12,6);g2.lineTo(-12,6);g2.closePath();g2.fill();g2.restore();g2.font=`700 11px ${MONO}`;g2.fillStyle="#ffb21f";g2.textAlign="center";g2.fillText(d+" m",sx,sy+22)}}if(Z.light&&(N>.2||sh.wx==="fog")){const P=g3Proj(-(b.y+Math.sin(b.a)*45),b.x+Math.cos(b.a)*45,1);if(P.z>0){const gr=g2.createRadialGradient(P.x,P.y,0,P.x,P.y,P.sc*70);gr.addColorStop(0,"rgba(255,245,210,.22)");gr.addColorStop(1,"rgba(255,245,210,0)");g2.fillStyle=gr;g2.fillRect(0,0,w,h)}}if(sh.wx==="rain"||sh.wx==="storm"){g2.strokeStyle="rgba(200,215,235,.2)";g2.lineWidth=1;g2.beginPath();for(let i=0;i<48;i++){const x=(i*113+now*60)%w,y=(i*71+now*240*(1+i%3*.2))%h;g2.moveTo(x,y);g2.lineTo(x-3,y+11)}g2.stroke()}if(sh.wx==="snow"){g2.fillStyle="rgba(255,255,255,.55)";for(let i=0;i<60;i++){const x=(i*97+now*20+Math.sin(now+i)*8)%w,y=(i*53+now*45)%h;g2.fillRect(x,y,2,2)}}if(M&&M.v&&M.v.fire>0){const v=M.v;for(let i=0;i<10;i++){const t=(now*.3+i/10)%1,P=g3Proj(-(v.y+t*6),v.x+Math.sin(now+i)*t*3,2+t*14);if(P.z<=0)continue;const r=(1+t*6)*P.sc,a=(1-t)*.35*v.fire;const gr=g2.createRadialGradient(P.x,P.y,0,P.x,P.y,r);gr.addColorStop(0,`rgba(40,40,44,${a})`);gr.addColorStop(1,"rgba(40,40,44,0)");g2.fillStyle=gr;g2.beginPath();g2.arc(P.x,P.y,r,0,6.283);g2.fill()}}g2.restore()}function w2Map(sh,WW){const c=$("#w2-map");if(!c)return;const Z=sh.w2,big=Z.bigmap,W3=big?Math.min(620,c.parentElement.clientWidth-40):230,H2=big?240:140;if(c.width!==W3||c.height!==H2){c.width=W3;c.height=H2}c.classList.toggle("big",!!big);const g2=c.getContext("2d"),b=sh.boat,span=big?W2LEN+400:1400,cx=big?W2LEN/2:b.x,cy=big?1e3:b.y,k=W3/span,X=x=>(x-cx)*k+W3/2,Yy=y=>H2/2+(y-cy)*k;g2.fillStyle="rgba(8,14,24,.9)";g2.fillRect(0,0,W3,H2);g2.fillStyle="#1d4a6a";g2.beginPath();for(let i=0;i<WW.N;i++){const p=WW.C[i];const x=p.x+p.nx*p.hw,y=p.y+p.ny*p.hw;i?g2.lineTo(X(x),Yy(y)):g2.moveTo(X(x),Yy(y))}for(let i=WW.N-1;i>=0;i--){const p=WW.C[i];g2.lineTo(X(p.x-p.nx*p.hw),Yy(p.y-p.ny*p.hw))}g2.closePath();g2.fill();for(const z of WW.zones){const p=WW.at(z[0]);g2.fillStyle=z[2]<=15?"#ff8a4a":z[2]<=25?"#ffd23f":"#7dffb0";g2.font=`700 ${big?11:9}px ${MONO}`;g2.textAlign="center";g2.fillText(z[2],X(p.x),Yy(p.y-p.hw*1.6))}for(const bs of WW.bridges){const p=WW.at(bs);g2.strokeStyle="#c4cad1";g2.lineWidth=2;g2.beginPath();g2.moveTo(X(p.x+p.nx*(p.hw+20)),Yy(p.y+p.ny*(p.hw+20)));g2.lineTo(X(p.x-p.nx*(p.hw+20)),Yy(p.y-p.ny*(p.hw+20)));g2.stroke()}for(const m of WW.marinas){g2.fillStyle="#ffd23f";g2.font=`${big?14:11}px sans-serif`;g2.textAlign="center";g2.fillText("⚓",X(m.dx),Yy(m.dy)+4)}{const p=WW.at(WW.dam.s0);g2.strokeStyle="#f2c230";g2.setLineDash([3,3]);g2.beginPath();g2.moveTo(X(p.x+p.nx*p.hw),Yy(p.y+p.ny*p.hw));g2.lineTo(X(p.x-p.nx*p.hw),Yy(p.y-p.ny*p.hw));g2.stroke();g2.setLineDash([])}for(const v of sh.ves){if(v.gone||v.dark&&!v.seen&&(G3.N||0)>.3)continue;g2.fillStyle=v.mis?"#ffb21f":v.flag&&!v.done?"#ff5a4a":v.big?"#9aa1a9":"#dfe6ec";g2.beginPath();g2.arc(X(v.x),Yy(v.y),v.mis?3.5:v.big?3:2,0,6.283);g2.fill()}const tg=Z.mis?w2MisTgt(Z.mis):null;if(tg){const pu=.5+.5*Math.sin(performance.now()/200);g2.strokeStyle=`rgba(255,178,31,${.4+.6*pu})`;g2.lineWidth=2;g2.beginPath();g2.arc(X(tg.x),Yy(tg.y),5+pu*4,0,6.283);g2.stroke()}g2.save();g2.translate(X(b.x),Yy(b.y));g2.rotate(b.a);g2.fillStyle="#4f8cff";g2.beginPath();g2.moveTo(7,0);g2.lineTo(-5,-4);g2.lineTo(-5,4);g2.closePath();g2.fill();g2.restore();g2.fillStyle="rgba(255,255,255,.55)";g2.font=`9px ${MONO}`;g2.textAlign="left";g2.fillText(big?"M zavrie mapu":"M veľká mapa",4,H2-4)}function w2Hud(sh,WW){const el=$("#w2-hud");if(!el)return;try{w2Hud0(sh,WW,el)}catch(e){if(!W2._he){W2._he=1;console.warn("w2hud",e)}}}function w2Hud0(sh,WW,el){const Z=sh.w2,b=sh.boat,M=Z.mis,kmh=Math.round(Math.abs(b.v)*3.6),q=WW.near(b.x,b.y),lim=WW.zone(q.s),hd=(-b.a*180/Math.PI%360+360)%360,over=kmh>lim+5,[txt,key,urg]=w2Now(sh),T=M?W2MT[M.t]:null,left=M?Math.max(0,Math.ceil(M.lim-(sh.min-M.t0))):0,st=M?w2Steps(M):null,phI=M?{go:0,stop:1,insp:2,pull:1,deliver:2,hasit:1,rescue:2,horn:1,report:1}[M.ph]??0:0;el.innerHTML=`<div class="w2-st"><div class="w2-row"><b class="${over?"bad":""}">${kmh}</b><span>km/h</span><em>zóna ${lim}</em></div><div class="w2-row sm"><span>${Z.eng?"MOTOR":'<b class="bad">MOTOR VYP</b>'}</span><span>PAL <b class="${Z.fuel<15?"bad":""}">${Math.round(Z.fuel)} %</b></span><span>POŠK <b class="${Z.dmg>60?"bad":Z.dmg>30?"warn":""}">${Math.round(Z.dmg)} %</b></span><span>${Math.round(hd)}°</span></div><div class="w2-row sm">${Z.sir?'<b class="warn">MAJÁKY</b>':""}${Z.light?"<b>REFLEKTOR</b>":""}${Z.refuel?'<b class="ok">TANKOVANIE</b>':""}${Z.tow?'<b class="warn">VLEK</b>':""}${Z.pax?`<b>OSOBY ${Z.pax}</b>`:""}</div></div>
   ${M?`<div class="w2-mis"><div class="h17-h"><span>${T.ic} ${T.n}</span><span class="${left<40?"bad":""}">${Math.floor(left/60)}:${pad(left%60)}</span></div><ol class="w2-steps">${st.map((s,i)=>`<li class="${i<phI?"done":i===phI?"cur":""}">${s}</li>`).join("")}</ol></div>`:""}
   <div id="w2-co" class="${urg===2?"act":urg===1?"urg":""}"><div class="h17-h"><span>${M?T.n:"Hliadka"}</span><span>${clockStr(sh.min)}</span></div><p class="h17-n">${txt}</p></div>
   <div class="w2-keys"><kbd>W S</kbd> plyn · <kbd>A D</kbd> kormidlo · <kbd>E</kbd> zastaviť čln · <kbd>B</kbd> majáky · <kbd>M</kbd> mapa · myš otáča kameru</div>`;if(urg===2&&key&&Z.lastKey!==txt){Z.lastKey=txt;try{SFX.play("click")}catch(e){}}document.querySelectorAll(".mh-clock").forEach(e=>e.textContent=clockStr(sh.min))}{const r0=renderWater;renderWater=function(){const sh=S.shift;if(!sh||!sh.w2)return r0.apply(this,arguments);const el=$("#scr-water"),L2=curLoc();el.innerHTML=modeHead("Vodná polícia · "+L2.name,[["Úsek",L2.sub,""],["Úlohy",`${sh.w2.done}`,`nesplnené ${sh.w2.fail}`,false,"w2-cnt"]],"w-end")+`<div class="card w-c w2"><canvas id="w-cv" class="w-cv"></canvas><div id="w2-hud"></div><canvas id="w2-map"></canvas></div>`;$("#w-end").onclick=()=>modeEndAsk();const cv2=$("#w-cv");cv2.addEventListener("mousedown",e=>{if(e.button!==0)return;W2.drag={x:e.clientX,cy:W2.cy,moved:false}});window.addEventListener("mousemove",e=>{if(!W2.drag)return;const dx=e.clientX-W2.drag.x;if(Math.abs(dx)>3)W2.drag.moved=true;W2.cy=W2.drag.cy-dx*.006*(S.save.mouseK||1)});window.addEventListener("mouseup",()=>{W2.moved=!!(W2.drag&&W2.drag.moved);W2.drag=null});cv2.addEventListener("wheel",e=>{e.preventDefault();W2.cz=clamp(W2.cz+(e.deltaY>0?.12:-.12),.6,2.2)},{passive:false});cv2.addEventListener("dblclick",()=>{W2.cy=0});cv2.addEventListener("click",e=>{const sh2=S.shift;if(!sh2||!sh2.w2||W2.moved){W2.moved=false;return}const r=cv2.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;const list=sh2.ves.filter(v=>!v.gone&&!v.big).map(v=>({x:v.x,z:v.y,y:1.5,v}));const it=g3Pick(list,mx,my,34);if(!it)return;const v=it.v,b2=sh2.boat,d=Math.hypot(v.x-b2.x,v.y-b2.y),kmh=Math.abs(b2.v)*3.6,Z2=sh2.w2;if(Z2.mis&&(Z2.mis.v||Z2.mis.vs)&&Z2.mis.v!==v){toast(WVT[v.t].n+" · "+Math.round(d)+" m");return}if(v.fleeing){toast("Čln uniká. Zapni majáky a drž sa pri ňom.");return}if(v.done){toast("Toto plavidlo si už kontroloval.");return}if(!v.halt){if(d<60){v.halt=true;try{const Zb=S.shift&&S.shift.w2;if(Zb&&!Zb.sir){Zb.sir=true;sirenStart()}}catch(_){}radio("Vodná polícia! Zastavte plavidlo.");SFX.play("over")}else toast(WVT[v.t].n+" je "+Math.round(d)+" m ďaleko. Priblíž sa do 60 m.")}else if(d>25)toast("Priblíž sa do 25 m (teraz "+Math.round(d)+" m).");else if(kmh>15)toast("Spomaľ pod 15 km/h.");else{v.stop=true;wInspect(v)}});w2Hud(sh,W2.w||w2World(L2))}}window.addEventListener("keydown",e=>{const sh=S.shift;if(!sh||!sh.w2||S.screen!=="water"||modalOpen()||e.repeat)return;const k=e.key.toLowerCase();if(k!=="e")return;const Z=sh.w2,b=sh.boat,M=Z.mis;if(M&&(M.v||M.vs))return;const kmh=Math.abs(b.v)*3.6;const near=sh.ves.filter(v2=>!v2.big&&!v2.done&&!v2.gone).map(v2=>[Math.hypot(v2.x-b.x,v2.y-b.y),v2]).sort((p,q)=>p[0]-q[0])[0];if(!near){toast("V blízkosti nie je plavidlo na kontrolu.");return}const[d,v]=near;if(!v.halt){if(d<60){v.halt=true;try{const Zb=S.shift&&S.shift.w2;if(Zb&&!Zb.sir){Zb.sir=true;sirenStart()}}catch(_){}radio("Vodná polícia! Zastavte plavidlo.");SFX.play("over")}else toast(`Plavidlo je ${Math.round(d)} m ďaleko. Priblíž sa do 60 m.`);return}if(d>25){toast(`Priblíž sa do 25 m (teraz ${Math.round(d)} m).`);return}if(kmh>15){toast("Spomaľ pod 15 km/h.");return}v.stop=true;wInspect(v)});const D2={last:{},iv:0};const D2Q=[["where","Kde presne ste?","adresa"],["what","Čo presne sa deje?","situácia"],["inj","Je niekto zranený?","zranení"],["weap","Má niekto zbraň?","zbraň"]];const D2ST={free:["voľná","ok"],enroute:["na ceste","info"],busy:["na mieste","warn"],return:["vracia sa","muted"]};function d2Eta(u,c){try{const L2=curLoc(),p=dRoute(L2,u.x,u.y,c.x,c.y);let len=0,px=u.x,py=u.y;for(const q of p){len+=Math.hypot(q[0]-px,q[1]-py);px=q[0];py=q[1]}const sp=DUNIT[u.type].sp*1.3*(c.asked&&c.asked.where?1:.6);return Math.max(1,Math.round(len/sp))}catch(e){return Math.max(1,Math.round(Math.hypot(u.x-c.x,u.y-c.y)/(DUNIT[u.type].sp*1.3)))}}function d2Rec(c){const sh=S.shift;if(!c||c.state!=="inc")return null;const I=sh.incs.find(i=>i.c===c);if(!I||I.done)return null;const weap=c.asked.weap&&c.weap,dogN=c.cls.t==="nezv"||c.cls.t==="vlam"&&c.asked.what&&/vnútri|počujem/.test(c.Q.what||""),need=weap?"uou":dogN?"dog":null;const free=sh.units.filter(u=>u.st==="free");if(!free.length)return{none:true};const sorted=free.map(u=>({u,eta:d2Eta(u,c)})).sort((a,b)=>a.eta-b.eta);const sp=need?sorted.find(x=>x.u.type===need):null;const gen=sorted.find(x=>x.u.type==="car"||x.u.type==="moto")||sorted[0];return{need,sp,gen,why:weap?"volajúci spomenul zbraň → zásahová jednotka":dogN?c.cls.t==="nezv"?"nezvestná osoba → psovod nájde stopu":"páchateľ je ešte vnútri → psovod":null}}function d2Coach(){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),ring=sh.calls.filter(x=>x.state==="ring").sort((a,b)=>a.at-b.at),K=k=>`<kbd>${k}</kbd>`;if(c&&c.state==="ring")return[`Zvoní hovor #${c.id}. Zdvihni ho ${K("Medzerník")} alebo ${K("Enter")}.`,2];if(c&&c.state==="talk"){const a=c.asked;if(!a.where)return[`Najprv zisti presnú adresu ${K("1")}. Bez nej jednotky na mieste hľadajú a prídu neskôr.`,2];if(!a.what)return[`Opýtaj sa, čo presne sa deje ${K("2")} – podľa toho určíš druh udalosti.`,2];if(!a.inj)return[`Zisti, či je niekto zranený ${K("3")} – rozhoduje o záchranke a priorite.`,2];if(!a.weap&&(c.f.t==="lupez"||c.f.t==="nasilie"||c.f.t==="vlam"||!c.f.t))return[`Opýtaj sa na zbraň ${K("4")} – so zbraňou treba zásahovú jednotku.`,1];if(!c.f.t)return["Vyber druh udalosti podľa toho, čo volajúci povedal. Ak je to zjavný žart alebo omyl, vyber Žart / omyl.",2];if(c.f.t==="zart")return[`Ukonči hovor ako žart / omyl ${K("Enter")}. Pozor: ak bol skutočný, nikto nepomôže.`,2];if(!c.f.p)return["Vyber prioritu: zranení, zbraň alebo čin, ktorý práve prebieha = P1 · bez zranení, ale naliehavé = P2 · už sa stalo, nikto neohrozený, hluk = P3.",2];const inj=a.inj&&c.inj,fire=/dym|horí|oheň|dymí/i.test((c.Q.what||"")+(c.open||""));return[`${inj&&!c.f.ems?"Volajúci hlásil zranených → zaškrtni záchranku. ":""}${fire&&!c.f.fire?"Spomína oheň alebo dym → zaškrtni hasičov. ":""}Potom <b>Vytvoriť udalosť</b> ${K("Enter")}.`,2]}if(c&&c.state==="inc"){const I=sh.incs.find(i=>i.c===c);if(I&&!I.done){if(!I.units.length){const r=d2Rec(c);if(!r||r.none)return["Žiadna jednotka nie je voľná. Počkaj, kým sa niektorá vráti, alebo rieš ďalší hovor.",1];const pick22=r.sp||r.gen;return[`Vyšli jednotku ${K("Enter")}. Odporúčam <b>${pick22.u.name}</b> (${pick22.eta} min)${r.why?` – ${r.why}`:""}${r.need&&!r.sp?` – ${DUNIT[r.need].n.toLowerCase()} nie je voľná, pošli najbližšiu hliadku`:""}.`,2]}const en=I.units.map(id=>sh.units.find(u=>u.id===id)).filter(Boolean);const et=en.filter(u=>u.st==="enroute").map(u=>d2Eta(u,c));if(ring.length)return[`Jednotka je na ceste${et.length?` (${Math.min(...et)} min)`:""}. Zvoní ďalší hovor #${ring[0].id} – zdvihni ho ${K("Medzerník")}.`,2];return[`${en.map(u=>u.name).join(", ")} ${en.length>1?"sú":"je"} ${et.length?`na ceste, príjazd o ~${Math.min(...et)} min`:"na mieste"}. Udalosť sa uzavrie sama. Môžeš riešiť ďalšie hovory.`,0]}}if(ring.length)return[`Zvoní hovor #${ring[0].id}${ring.length>1?` (+${ring.length-1} ďalší)`:""}. Klikni naň vľavo alebo stlač ${K("Medzerník")}.`,2];const open=sh.calls.filter(x=>x.state!=="done");if(open.length)return[`Máš ${open.length} rozpracovan${open.length===1?"ý hovor":"é hovory"} – vyber ho vľavo a dokonči.`,1];return["Linka je pokojná. Čakaj na hovor, sleduj jednotky na mape.",0]}function d2Primary(){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),ring=sh.calls.filter(x=>x.state==="ring").sort((a,b)=>a.at-b.at);if(c&&c.state==="ring"){d2Pick(c);return}if(c&&c.state==="talk"){if(c.f.t==="zart"){d2Prank(c);return}if(c.f.t&&c.f.p){d2Make(c);return}toast("Najprv vyber druh udalosti a prioritu.");return}if(c&&c.state==="inc"){const I=sh.incs.find(i=>i.c===c);if(I&&!I.done&&!I.units.length){const r=d2Rec(c);if(r&&!r.none){dSend(I,(r.sp||r.gen).u);return}}}if(ring.length){sh.sel=ring[0].id;d2Pick(ring[0]);return}}function d2Pick(c){if(c.state!=="ring")return;c.state="talk";c.f={};c.log.push({w:"of",t:"Linka 158, polícia, počúvam."});c.log.push({w:"dr",t:c.open});SFX.play("radio");try{SFX.say(c.open,c.caller.sex)}catch(e){}renderDisp()}function d2Ask(c,k){if(c.state!=="talk"||c.asked[k])return;const sh=S.shift,q=D2Q.find(x=>x[0]===k);c.asked[k]=true;c.log.push({w:"of",t:q[1]});c.log.push({w:"dr",t:c.Q[k]});try{SFX.say(c.Q[k],c.caller.sex)}catch(e){}sh.min+=.5;renderDisp()}function d2Prank(c){const sh=S.shift;c.state="done";const ok=c.t==="zart";sh.dDone++;if(ok){award(10,1,true,"disp");dFeed(`✅ Hovor #${c.id} správne vyhodnotený ako ${c.prank==="mistake"?"omyl":"zneužitie linky"}.`,"ok")}else{sh.dMiss++;award(0,-10,false,"disp");dFeed(`❌ Hovor #${c.id} bol skutočný (${DTYPES[c.t]})! Nikto nepomohol.`,"bad");statsMistake("Dispečing: skutočný hovor označený ako žart")}SFX.play(ok?"good":"bad");sh.sel=null;renderDisp()}function d2Make(c){const sh=S.shift;if(!c.f.t||!c.f.p)return;c.cls={t:c.f.t,p:c.f.p,ems:!!c.f.ems,fire:!!c.f.fire};c.state="inc";const I={id:c.id,c,units:[],done:false,arr:null};sh.incs.push(I);c.log.push({w:"of",t:"Hliadka je na ceste, zostaňte na mieste."});SFX.play("paper");renderDisp()}function d2Queue(){const sh=S.shift,open=sh.calls.filter(x=>x.state!=="done").sort((a,b)=>{const o={ring:0,talk:1,inc:2};return o[a.state]-o[b.state]||a.at-b.at});if(!open.length)return'<p class="muted d2-empty">Žiadne hovory. Linka je pokojná.</p>';return open.map(x=>{const I=x.state==="inc"?sh.incs.find(i=>i.c===x):null,sla=I?DSLA[x.cls.p]:0,st=x.state==="ring"?"ring":x.state==="talk"?"talk":I&&I.units.length?I.arr?"onsite":"enroute":"open";const tt=x.state==="ring"?`<span class="d2-t ring" data-d2t="${x.id}">zloží o ${Math.max(0,Math.ceil(14-(sh.min-x.at)))} s</span>`:I?`<span class="d2-t" data-d2t="${x.id}">${Math.floor(sh.min-x.at)}/${sla} min</span>`:`<span class="d2-t" data-d2t="${x.id}">${Math.floor(sh.min-x.at)} min</span>`;return`<button class="d2-call ${st}${x.id===sh.sel?" on":""}" data-call="${x.id}"><span class="d2-ic">${x.state==="ring"?"📞":x.state==="talk"?"🎧":{open:"⏳",enroute:"🚨",onsite:"📍"}[st]}</span><span class="d2-cb"><b>#${x.id} ${x.state==="ring"?"Prichádzajúci hovor":x.state==="talk"?"Prebieha hovor":DTYPES[x.cls.t]}</b><small>${x.state==="inc"?`<i class="p${x.cls.p}">P${x.cls.p}</i> ${esc(x.asked.where?x.d:"adresa neznáma")} · ${{open:"čaká na jednotku",enroute:"jednotka na ceste",onsite:"jednotka na mieste"}[st]}`:x.state==="talk"?"rozhovor s volajúcim":"zdvihni!"}</small>${I?`<i class="d2-bar"><i style="width:${Math.min(100,(sh.min-x.at)/sla*100)}%" class="${sh.min-x.at>sla?"over":""}"></i></i>`:""}</span>${tt}</button>`}).join("")}function d2Panel(){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel);const steps=n=>`<div class="d2-steps">${["Zdvihni","Zisti","Zaraď","Vyšli"].map((s,i)=>`<span class="${i<n?"done":i===n?"cur":""}"><i>${i+1}</i>${s}</span>`).join("")}</div>`;if(!c)return`${steps(-1)}<div class="d2-hint"><h3>Ako pracuje operátor</h3><ol><li><b>Zdvihni</b> zvoniaci hovor (Medzerník). Nezdvihnutý hovor po 14 s zloží.</li><li><b>Zisti</b> od volajúceho adresu, čo sa deje, zranených a zbraň (klávesy 1 – 4).</li><li><b>Zaraď</b> udalosť: druh, prioritu, záchranku a hasičov. Žart alebo omyl ukonči bez výjazdu.</li><li><b>Vyšli</b> jednotku: zásahová jednotka na zbraň, psovod na hľadanie, inak najbližšia hliadka. Sleduj limit príjazdu podľa priority (P1 10 min, P2 25 min, P3 60 min).</li></ol></div>`;const cp=c.caller||c.p,head=`<div class="d2-caller"><div class="d-av">${faceSVG(cp.face,"#1a2a44")}</div><div><b>${esc(cp.first)} ${esc(cp.last)}</b><small>hovor #${c.id} · ${esc(c.d)} · ${c.state==="ring"?"zvoní":c.state==="talk"?"na linke":"udalosť #"+c.id}</small></div></div>`;if(c.state==="ring")return`${steps(0)}${head}<div class="d2-ring"><h3>Zvoní telefón…</h3><button class="btn primary big" id="d-pick">📞 Zdvihnúť hovor <kbd>Medzerník</kbd></button></div>`;const log=`<div class="d2-log">${c.log.map(l=>`<div class="ln ${l.w==="of"?"of":"dr"}"><span class="w">${l.w==="of"?"Ty":"Volajúc"+(cp.sex==="f"?"a":"i")}</span>${esc(l.t)}</div>`).join("")}</div>`;if(c.state==="talk"){const a=c.asked,n=D2Q.filter(q=>a[q[0]]).length;const facts=[a.where?`<span class="ok">adresa: ${esc(c.addr)}</span>`:'<span class="bad">adresa neznáma</span>',a.inj?`<span class="${c.inj?"warn":"ok"}">${c.inj?"zranení áno":"bez zranení"}</span>`:"",a.weap?`<span class="${c.weap?"bad":"ok"}">${c.weap?"ZBRAŇ":"bez zbrane"}</span>`:""].filter(Boolean).join("");return`${steps(c.f.t&&c.f.p?3:n>=2?2:1)}${head}${log}<div class="d2-facts">${facts||'<span class="muted">zatiaľ nič nezistené</span>'}</div>
   <p class="eyebrow">Otázky volajúcemu</p><div class="d2-qs">${D2Q.map(([k,q,n2],i)=>`<button class="btn${a[k]?" done":""}" data-q="${k}" ${a[k]?"disabled":""}><kbd>${i+1}</kbd>${q}${a[k]?" ✓":""}</button>`).join("")}</div>
   <p class="eyebrow">Druh udalosti</p><div class="d2-types">${Object.entries(DTYPES).map(([k,n2])=>`<button class="btn${c.f.t===k?" on":""}${k==="zart"?" zart":""}" data-ty="${k}">${n2}</button>`).join("")}</div>
   ${c.f.t&&c.f.t!=="zart"?`<p class="eyebrow">Priorita</p><div class="d2-pr">${[[1,"P1 · okamžite","zranení, zbraň, práve prebieha · limit 10 min"],[2,"P2 · naliehavé","bez zranených, ale treba rýchlo · limit 25 min"],[3,"P3 · bežné","už sa stalo, nikto nie je ohrozený · limit 60 min"]].map(([p,n2,s])=>`<button class="btn p${p}${c.f.p===p?" on":""}" data-pr="${p}"><b>${n2}</b><small>${s}</small></button>`).join("")}</div>
   <div class="d2-ck"><label><input type="checkbox" id="d-ems" ${c.f.ems?"checked":""}> 🚑 Záchranka <small>ak sú zranení</small></label><label><input type="checkbox" id="d-fire" ${c.f.fire?"checked":""}> 🚒 Hasiči <small>ak horí alebo sa dymí</small></label></div>`:""}
   <div class="d2-act">${c.f.t==="zart"?'<button class="btn primary big" id="d-prank">Ukončiť hovor ako žart / omyl <kbd>Enter</kbd></button>':`<button class="btn primary big" id="d-make" ${c.f.t&&c.f.p?"":"disabled"}>Vytvoriť udalosť <kbd>Enter</kbd></button>`}</div>`}const I=sh.incs.find(i=>i.c===c),r=I&&!I.done?d2Rec(c):null,units=I?I.units.map(id=>sh.units.find(u=>u.id===id)).filter(Boolean):[],snap=I?dSnap(I):null;return`${steps(I&&I.units.length?4:3)}${head}<div class="d2-inc"><div class="d2-incl"><b>${DTYPES[c.cls.t]}</b> <i class="p${c.cls.p}">P${c.cls.p}</i>${c.cls.ems?" · 🚑":""}${c.cls.fire?" · 🚒":""}<br><small>${c.asked.where?esc(c.addr):'<span class="bad">presná adresa neznáma – jednotky budú hľadať</span>'}</small>${I&&I.done?'<p class="ok">Udalosť uzavretá.</p>':units.length?`<p class="muted">Vyslané: ${units.map(u=>`${u.name} (${D2ST[u.st][0]}${u.st==="enroute"?", "+d2Eta(u,c)+" min":""})`).join(", ")}</p>`:r&&!r.none?`<p class="d2-rec">Odporúčam: <b>${(r.sp||r.gen).u.name}</b> · ${(r.sp||r.gen).eta} min${r.why?`<br><small>${r.why}</small>`:""}</p>`:'<p class="bad">Žiadna voľná jednotka.</p>'}</div>${snap?`<div class="d2-cam"><img src="${snap}" alt=""><span><em>● LIVE</em> CAM ${String(11+c.id*7%40).padStart(2,"0")}</span></div>`:""}</div>
   ${I&&!I.done&&!units.length?`<div class="d2-act"><button class="btn primary big" id="d-near" ${r&&!r.none?"":"disabled"}>Vyslať ${r&&!r.none?(r.sp||r.gen).u.name:"jednotku"} <kbd>Enter</kbd></button><span class="muted">alebo klikni na inú voľnú jednotku v zozname</span></div>`:""}${log}`}function d2Units(){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),I=c&&c.state==="inc"?sh.incs.find(i=>i.c===c):null,can=I&&!I.done,r=can&&!I.units.length?d2Rec(c):null,recId=r&&!r.none?(r.sp||r.gen).u.id:null;return sh.units.map(u=>{const[st,cls]=D2ST[u.st],eta=can&&u.st==="free"?d2Eta(u,c):null,tgt=u.inc?sh.incs.find(i=>i.id===u.inc):null;return`<div class="d2-u ${u.st}${u.id===recId?" rec":""}"><span class="d2-ic">${DUNIT[u.type].ic}</span><span class="d2-ub"><b>${u.name}</b><small class="${cls}">${st}${tgt?" · #"+tgt.c.id+" "+DTYPES[tgt.c.cls.t]:""}${eta!=null?` · ${eta} min k udalosti`:""}</small></span>${can&&u.st==="free"?`<button class="btn sm" data-unit="${u.id}">${u.id===recId?"★ Vyslať":"Vyslať"}</button>`:""}</div>`}).join("")}function d2Set(id,html){const el=document.getElementById(id);if(!el)return false;if(D2.last[id]===html)return false;D2.last[id]=html;el.innerHTML=html;return true}function d2Bind(){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),el=$("#scr-disp");el.querySelectorAll("[data-call]").forEach(b=>b.onclick=()=>{sh.sel=+b.dataset.call;SFX.play("click");renderDisp()});const pk=$("#d-pick");if(pk)pk.onclick=()=>c&&d2Pick(c);el.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>c&&d2Ask(c,b.dataset.q));el.querySelectorAll("[data-ty]").forEach(b=>b.onclick=()=>{if(!c)return;c.f.t=b.dataset.ty;renderDisp()});el.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>{if(!c)return;c.f.p=+b.dataset.pr;renderDisp()});const em2=$("#d-ems");if(em2)em2.onchange=e=>{c.f.ems=e.target.checked;renderDisp()};const fi=$("#d-fire");if(fi)fi.onchange=e=>{c.f.fire=e.target.checked;renderDisp()};const pr=$("#d-prank");if(pr)pr.onclick=()=>c&&d2Prank(c);const mk=$("#d-make");if(mk)mk.onclick=()=>c&&d2Make(c);const nr=$("#d-near");if(nr)nr.onclick=()=>{const I=sh.incs.find(i=>i.c===c),r=d2Rec(c);if(I&&r&&!r.none)dSend(I,(r.sp||r.gen).u)};el.querySelectorAll("[data-unit]").forEach(b=>b.onclick=()=>{const I=c&&c.state==="inc"?sh.incs.find(i=>i.c===c):null;if(I&&!I.done)dSend(I,sh.units.find(u=>u.id===b.dataset.unit));else toast("Najprv vyber udalosť vľavo.")});const tg=$("#d-mtog");if(tg)tg.onclick=()=>{sh.map2d=!sh.map2d;tg.textContent=sh.map2d?"🗺 3D mesto":"📡 2D radar"};const fe=$("#d2-feedtog");if(fe)fe.onclick=()=>{sh.d2feed=!sh.d2feed;renderDisp()}}renderDisp=function(first){const sh=S.shift,el=$("#scr-disp");if(!el||!sh||!sh.disp)return;const c=sh.calls.find(x=>x.id===sh.sel),open=sh.calls.filter(x=>x.state!=="done"),ring=open.filter(x=>x.state==="ring").length,incs=sh.incs.filter(i=>!i.done),fr=sh.units.filter(u=>u.st==="free").length;if(!$("#d2-root")){D2.last={};el.innerHTML=`<div id="d2-head"></div><div class="d2-grid" id="d2-root"><div class="d2-col d2-left"><div class="card"><p class="eyebrow">Hovory a udalosti</p><div id="d2-q" class="d2-q"></div></div><div class="card"><p class="eyebrow">Jednotky <span id="d2-ufree"></span></p><div id="d2-units" class="d2-units"></div></div></div><div class="d2-col d2-mid"><div id="d2-coach" class="d2-coach"></div><div class="card d2-panelc" id="d2-panel"></div></div><div class="d2-col d2-right"><div class="card d-mapc mon"><canvas id="d-map" class="d-map"></canvas>${use3D()?'<button class="btn d-mtog" id="d-mtog">📡 2D radar</button>':""}<div class="d-legend"><span>🚓 hliadka</span><span>🏍️ motorka</span><span>🐕 psovod</span><span>🛡️ zásahovka</span><span class="lg-r">● udalosť</span></div></div><div class="card"><p class="eyebrow d2-fh">Denník strediska <button class="btn ghost sm" id="d2-feedtog">rozbaliť</button></p><div id="d2-feed" class="d2-feed"></div></div></div></div>`;const cv2=$("#d-map");cv2.onclick=e=>{const r=cv2.getBoundingClientRect(),W3=cv2.clientWidth,H2=cv2.clientHeight,s=Math.min(W3/1e3,H2/560),ox=(W3-1e3*s)/2,oy=(H2-560*s)/2,mx=(e.clientX-r.left-ox)/s,my=(e.clientY-r.top-oy)/s;const I=sh.incs.find(i=>!i.done&&Math.hypot(i.c.x-mx,i.c.y-my)<22);if(I){sh.sel=I.c.id;renderDisp();return}const cc=sh.calls.find(x=>x.id===sh.sel),u=sh.units.find(u2=>Math.hypot(u2.x-mx,u2.y-my)<18);if(u&&cc&&cc.state==="inc"){const I2=sh.incs.find(i=>i.c===cc);if(I2&&!I2.done&&u.st==="free")dSend(I2,u)}}}d2Set("d2-head",modeHead("Operačné stredisko · linka 158",[["Zvoní",ring,"hovorov",ring>=2],["Otvorené udalosti",incs.length,incs.filter(i=>!i.units.length).length+" bez jednotky"],["Voľné jednotky",fr,"z "+sh.units.length],["Vybavené",sh.dDone,"zmeškané "+sh.dMiss]],"d-end"));$("#d-end").onclick=()=>modeEndAsk("Otvorené udalosti prevezme nočná zmena.");const[ct,urg]=d2Coach();d2Set("d2-coach",`<div class="h17-h"><span>Čo teraz</span><span>${clockStr(sh.min)}</span></div><p class="h17-n">${ct}</p>`);$("#d2-coach").className="d2-coach"+(urg===2?" act":urg===1?" urg":"");d2Set("d2-q",d2Queue());d2Set("d2-panel",d2Panel());d2Set("d2-units",d2Units());d2Set("d2-ufree",`<b>${fr}</b>/${sh.units.length} voľné`);const fl=sh.feed.slice().reverse(),n=sh.d2feed?40:5;d2Set("d2-feed",fl.slice(0,n).map(f=>`<div class="df ${f.cls||""}">${esc(f.t)}</div>`).join("")||'<span class="muted">zatiaľ nič</span>');const ft=$("#d2-feedtog");if(ft)ft.textContent=sh.d2feed?"zbaliť":"rozbaliť";d2Bind();const lg=$("#d2-panel .d2-log");if(lg)lg.scrollTop=lg.scrollHeight};{const f0=dFeed;dFeed=function(){const r=f0.apply(this,arguments);try{if(S.shift&&S.shift.disp&&$("#d2-feed")){const sh=S.shift,fl=sh.feed.slice().reverse(),n=sh.d2feed?40:5;d2Set("d2-feed",fl.slice(0,n).map(f=>`<div class="df ${f.cls||""}">${esc(f.t)}</div>`).join(""))}}catch(e){}return r}}setInterval(()=>{try{const sh=S.shift;if(!sh||!sh.disp||S.screen!=="disp")return;document.querySelectorAll("[data-d2t]").forEach(e=>{const x=sh.calls.find(c=>c.id===+e.dataset.d2t);if(!x)return;if(x.state==="ring")e.textContent=`zloží o ${Math.max(0,Math.ceil(14-(sh.min-x.at)))} s`;else if(x.state==="inc")e.textContent=`${Math.floor(sh.min-x.at)}/${DSLA[x.cls.p]} min`;else e.textContent=`${Math.floor(sh.min-x.at)} min`});const[ct,urg]=d2Coach();if(d2Set("d2-coach",`<div class="h17-h"><span>Čo teraz</span><span>${clockStr(sh.min)}</span></div><p class="h17-n">${ct}</p>`))$("#d2-coach").className="d2-coach"+(urg===2?" act":urg===1?" urg":"")}catch(e){}},1e3);window.addEventListener("keydown",e=>{if(S.screen!=="disp"||!S.shift||!S.shift.disp||modalOpen())return;const t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"))return;if(e.key==="Enter"){e.preventDefault();d2Primary()}else if(e.key===" "){const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel);if(!c||c.state!=="ring"){const ring=sh.calls.filter(x=>x.state==="ring").sort((a,b)=>a.at-b.at)[0];if(ring){e.preventDefault();e.stopImmediatePropagation();sh.sel=ring.id;d2Pick(ring)}}}else if(e.key==="Escape"){S.shift.sel=null;renderDisp()}else if(/^[1-4]$/.test(e.key)){const c=S.shift.calls.find(x=>x.id===S.shift.sel);if(c&&c.state==="talk"){e.stopImmediatePropagation();d2Ask(c,D2Q[+e.key-1][0])}}else if(e.key==="Tab"){e.preventDefault();const sh=S.shift,open=sh.calls.filter(x=>x.state!=="done");if(!open.length)return;const i=open.findIndex(x=>x.id===sh.sel);sh.sel=open[(i+1)%open.length].id;renderDisp()}},true);function normSave(){const s=S.save;if(!s.stats)s.stats=defaultSave().stats;if(!s.week)s.week=defaultSave().week;if(!s.sex)s.sex="m";if(!s.face)s.face=officerFace(s.sex);if(s.rank>=1&&!s.partner)s.partner=makePartner(s.rank>=8?2:s.rank>=5?1:0);if(s.partner)mateTrait();if(!MODES.find(m=>m.id===s.mode&&m.min<=s.rank))s.mode="patrol";for(const m of MODES){const k=mKey(m.id),L2=mList(m.id);if(!L2.find(x=>x.id===s[k]&&x.min<=s.rank))s[k]=(L2.find(x=>x.min<=s.rank)||L2[0]).id}}function start(data){S.save=data&&data.save?data.save:loadSave();try{SFX.on=localStorage.getItem(KEY+"-snd")!=="0"}catch(e){}if(!S.save.stats)S.save.stats=defaultSave().stats;if(!S.save.week)S.save.week=defaultSave().week;if(!S.save.sex)S.save.sex="m";if(!S.save.face)S.save.face=officerFace(S.save.sex);normSave();persist();renderMenu();show("menu")}try{if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>({save:S.save}))}catch(e){}
{try{
if(S.save&&!S.save.partner){S.save.partner=makePartner(0);S.save.partner.skill=.38;S.save.partner.rank=0;persist()}
if(S.save&&(S.save.stats.shifts||0)===0&&typeof h21S==="function"){h21S().auto=false;persist()}
playIntro=function(){};
if(typeof G3!=="undefined")G3.autoOff=true;
if(typeof h19Mult==="function")h19Mult=function(){return 1};
const h158First=()=>S.save&&(S.save.stats.shifts||0)===0;
const h158Driving=()=>["patrol","moto","civil"].includes(S.save.mode||"patrol");
function h158FixIncidents(){const s=S.save;if(!s||!s.world||!h158First()||(s.rank||0)>0)return;const w=s.world;if(!Array.isArray(w.inc))return;const keys=["nehoda","parkovanie","kradez"];let n=0,ch=0;w.inc.forEach(inc=>{if(!inc||inc.st!=="open")return;const k=keys[n%3];n++;if(inc.m==="patrol"&&inc.loc==="obec"&&inc.k===k)return;const T=H9INC.find(t=>t.k===k);if(!T)return;inc.k=k;inc.m="patrol";inc.loc="obec";inc.pri=T.pri;ch++});if(ch)persist()}
function h158TidySet(){const root=document.querySelector('[data-pane="set"]');if(!root)return;const seen=new Set();root.querySelectorAll(".card").forEach(card=>{const h=card.querySelector(":scope > h3, h3");if(!h)return;const t=h.textContent.replace(/\s+/g," ").trim();if(/Rovnováha odmien/.test(t)||seen.has(t))card.hidden=true;else seen.add(t)})}
const _gen158=genCase;genCase=function(car){const c=_gen158.apply(this,arguments);try{const job=car&&car._script;if(!job)return c;car._script=null;const lim=limitFor(car);if(job==="clean"){c.viol=[];c.alc=0;c.stolen=false;c.wanted=false;c.drug=null;c.hid=null;c.notes=[]}else if(job==="speed"){let spd=car.mkmh||car.kmh,o=overOf(spd,lim);if(o<=0){spd=lim+(isMph()?14:22);car.mkmh=spd;car.kmh=spd;car.cur=spd;o=overOf(spd,lim)}c.viol=[{id:"speed",sev:speedSev(o),t:`Prekročenie rýchlosti o ${o} ${U()}`}];c.speed={m:spd,t:spd-tolerance(spd),o};c.alc=0;c.stolen=false;c.wanted=false;c.drug=null;c.hid=null}else if(job==="docs"){c.viol=[];c.alc=0;c.stolen=false;c.wanted=false;c.drug=null;c.hid=null;c.op.valid=addDays(TODAY,-40);c.viol.push({id:"opExpired",sev:1,t:`Doklad totožnosti po platnosti (od ${fmt(c.op.valid)})`})}c.sev=c.viol.reduce((a,v)=>Math.max(a,v.sev),0)}catch(e){console.warn("h158case",e)}return c};
const _flee158=fleeChance;fleeChance=function(c,car){if(car&&car._lesson)return 0;return _flee158.apply(this,arguments)};
const _spawn158=spawn;spawn=function(lane){const n=cars.length;const r=_spawn158.apply(this,arguments);try{const sh=S.shift;if(!sh||!sh._scriptQ||!sh._scriptQ.length||cars.length<=n)return r;const car=cars[cars.length-1];if(!car||car.police||car.kind!=="car")return r;const job=sh._scriptQ.shift();car._script=job;car._lesson=job;const lim=limitFor(car);car.kmh=job==="speed"?lim+(isMph()?14:22):Math.max(20,lim-6);car.cur=car.kmh}catch(e){console.warn("h158spawn",e)}return r};
let h158IncN=0;const _inc158=h9IncNew;h9IncNew=function(w,fk,floc){if(h158First()&&(S.save.rank||0)===0&&!fk){fk=["nehoda","parkovanie","kradez"][h158IncN++%3];floc="obec"}return _inc158.apply(this,arguments)};
const _after158=afterStop;afterStop=function(){const r=_after158.apply(this,arguments);try{const sh=S.shift;if(sh&&sh._lesson&&!sh._lessonDone&&sh.stops>=3){sh._lessonDone=1;sh.boloAt=sh.min+10;setHint("Tri kontroly sú za tebou. Ďalej ide bežná premávka a čoskoro príde hlásenie o odcudzenom aute.")}}catch(e){}return r};
const prevStart=startShift;startShift=function(){try{if(h158First()){S.save.tut=S.save.tut||{};S.save.tut[S.save.mode||"patrol"]=true;if(typeof h21S==="function")h21S().auto=false;if(typeof h12U==="function"){const u=h12U();u.seen=u.seen||{};u.seen[S.save.mode||"patrol"]=1}}}catch(e){}return prevStart.apply(this,arguments)};
for(const k of ["_go","_r"]){Object.defineProperty(startShift,k,{get(){return prevStart[k]},set(v){prevStart[k]=v},configurable:true})}
const goFinal=startShift._go;startShift._go=function(){const s=S.save;const first=h158First();const patrol=first&&(s.mode||"patrol")==="patrol"&&(s.rank||0)===0;if(patrol)s.loc="obec";if(!s.partner){s.partner=makePartner(0);s.partner.skill=.38;s.partner.rank=0}if(first&&h158Driving()&&!seasonEv._h158){const season0=seasonEv;seasonEv=function(){if((S.save&&S.save.stats&&S.save.stats.shifts||0)===0&&!(S.shift&&S.shift._h158wx))return null;return season0.apply(this,arguments)};seasonEv._h158=1}const r=goFinal.apply(this,arguments);if(first){const ld=document.getElementById("h16-ld");if(ld)ld.remove();if(typeof H16!=="undefined")H16.el=null}const apply=()=>{const sh=S.shift;if(!sh)return false;try{if(first&&h158Driving()){sh._h158wx=1;sh.wx="clear";const l=curLoc();const tp=l&&l.temp||[8,16];sh.temp=Math.round(clamp((tp[0]+tp[1])/2,8,16));const C0=CTRY[l.ct]||{n:"",lht:false};const el=document.getElementById("p-chips");if(el)el.innerHTML='<span class="chip"><span class="ccode">'+l.ct+"</span> "+C0.n+'</span><span class="chip">Počasie: <b>'+WEATHER.clear.n+"</b>, "+sh.temp+' °C</span><span class="chip">'+(C0.lht?"Jazda vľavo":"Jazda vpravo")+" · "+U()+"</span>";const toastEl=document.getElementById("toast");if(toastEl)toastEl.hidden=true;try{SFX.ambient(null)}catch(e){}}if(patrol&&!sh._lesson){sh._scriptQ=["clean","speed","docs"];sh._lesson=1;sh.boloAt=420;setHint("Jasný deň v Pezinku. Zastav tri osobné autá: prvé pusť, druhé ide príliš rýchlo, tretie má doklad po platnosti. Doklady si vyžiadaj. Sadzobník je na F2. Kolega v aute ti poradí.");if(s.partner)try{radio(s.partner.first+": Jasný deň. Prvé auto pusť, druhé pôjde rýchlo, tretie má doklad po platnosti.","mate-msg")}catch(e){}}}catch(e){console.warn("h158go",e)}return true};if(!apply()){let n=0;const tick=()=>{if(!apply()&&++n<50)setTimeout(tick,40)};setTimeout(tick,40)}return r};
let h158Open=null;
function h158Desk(){
  const s=S.save;if(!s)return;
  const menu=document.getElementById("scr-menu");if(!menu||menu.hidden)return;
  if(!s.partner&&typeof makePartner==="function"){s.partner=makePartner(0);s.partner.skill=.38;s.partner.rank=0;try{persist()}catch(e){}}
  if(!h158Desk._inc){h158Desk._inc=1;try{const before=JSON.stringify((s.world&&s.world.inc)||[]);h158FixIncidents();const after=JSON.stringify((s.world&&s.world.inc)||[]);if(before!==after){h158Desk._inc=0;renderMenu();return}}catch(e){}}
  document.body.classList.add("h158-desk");
  document.body.classList.toggle("h158-vet",(s.stats&&s.stats.shifts||0)>0);
  const go=document.getElementById("btn-start");
  if(go&&(s.stats&&s.stats.shifts||0)>0){
    const hist=s.hist||[],cm=s.mode||"patrol",h=hist.slice().reverse().find(x=>(x.m||"patrol")===cm);
    let sub="Enter";
    if(!h){try{if(typeof curLoc==="function"){const L0=curLoc();if(L0&&L0.name)sub=L0.name+(L0.sub?" · "+L0.sub:"")}}catch(e){}}
    if(h){
      let place="";
      try{const list=(h.m&&h.m!=="patrol"&&typeof mList==="function")?mList(h.m):LOCS;const L=list&&list.find(x=>x.id===h.loc);if(L)place=L.name}catch(e){}
      const acc=h.n?Math.round(100*h.ok/h.n):0;
      sub="Naposledy: "+[place,(h.n||0)+" kontrol",acc+" %",(h.xp||0)+" XP"].filter(Boolean).join(" · ");
    }
    go.innerHTML="Pokračovať<small>"+sub+"</small>";
  }
  const w=s.world,wx=(typeof H9WXN!=="undefined"&&w&&H9WXN[w.wx])?H9WXN[w.wx][1]:"";
  const mate=s.partner?((s.partner.sex==="f"?"Kolegyňa ":"Kolega ")+(typeof mateTitle==="function"?mateTitle(s.partner):(s.partner.first||""))):"";
  let brief=menu.querySelector(".h158-brief");
  if(!brief){brief=document.createElement("p");brief.className="h158-brief";const launch=menu.querySelector(".mm-launch");if(launch)launch.before(brief)}
  if(brief){const nice=wx?wx.charAt(0).toUpperCase()+wx.slice(1):"";brief.textContent=[nice,mate].filter(Boolean).join(" · ")}
  const chip=menu.querySelector(".h9-chip");if(chip){chip.onclick=null;chip.removeAttribute("data-tab-go2")}
  const name=document.getElementById("inp-name");if(name&&(s.stats.shifts||0)>0)name.readOnly=true;
  const side=menu.querySelector(".mm-side");
  if(side){
    let slot=side.querySelector(".h158-calls");
    if(!slot){slot=document.createElement("div");slot.className="h158-calls";const life=side.querySelector(".mm-life");if(life)life.after(slot);else side.appendChild(slot)}
    const incs=menu.querySelector('[data-pane="hub"] .h9-incs');
    const card=incs&&incs.closest(".card");
    if(card)slot.replaceChildren(card);
    [...side.querySelectorAll(".mm-life > div")].forEach(d=>{if(/žiadne/.test(d.textContent||""))d.hidden=true});
    const shop=side.querySelector(".mm-shop");if(shop)shop.classList.remove("primary");
    const story=side.querySelector(".mm-story");if(story&&!/Aktívny prípad/.test(story.textContent||""))story.hidden=true;
    const slots=side.querySelector(".mm-slots");
    if(slots&&!(slots.previousElementSibling&&slots.previousElementSibling.classList.contains("h158-prof"))){
      const b=document.createElement("button");b.type="button";b.className="btn ghost h158-prof";
      b.textContent="Profil "+(typeof SLOT!=="undefined"?SLOT:1)+" · "+(s.name||"Novák");
      b.onclick=()=>slots.classList.toggle("open");slots.before(b);
    }
  }
  menu.querySelectorAll(".card").forEach(card=>{
    if(card.closest(".h158-calls,.mm-ofc,.mm-life,.mm-show"))return;
    const text=(card.innerText||"").replace(/\s+/g," ").trim();
    if(text.length<180&&/Zatiaľ (bez záznamov|žiadne správy|žiadne údaje|prázdna|bez chýb|žiadne odslúžené)/.test(text)&&!card.querySelector("button:not([disabled]), canvas, img"))card.hidden=true;
  });
  const nav=menu.querySelector(".mm-tabs");
  if(nav){
    const keep=new Set(["hub","loc","car","career","info","set"]);
    if((s.rank||0)>=4)keep.add("spec");
    const extra=[...nav.querySelectorAll(".mm-tab")].filter(b=>b.dataset.tab&&!keep.has(b.dataset.tab));
    extra.forEach(b=>b.classList.add("h158-extra"));
    if(!nav.querySelector(".h158-more")){
      const more=document.createElement("button");more.type="button";more.className="mm-tab h158-more";more.textContent="Viac";
      more.onclick=e=>{e.preventDefault();e.stopPropagation();nav.classList.toggle("h158-open")};nav.appendChild(more);
    }
    if(h158Open&&extra.some(b=>b.dataset.tab===h158Open))nav.classList.add("h158-open");
    if(!nav.dataset.h158){
      nav.dataset.h158="1";
      nav.addEventListener("click",e=>{const b=e.target.closest(".mm-tab");if(!b||b.classList.contains("h158-more"))return;h158Open=b.dataset.tab||h158Open},true);
    }
  }
  if(!h158Open)menu.querySelectorAll(".mm-pane,.mm-tab").forEach(el=>{if(!el.classList.contains("h158-more"))el.classList.remove("on")});
}
const _show158=show;show=function(id){const r=_show158.apply(this,arguments);document.body.classList.toggle("h158-desk",id==="menu");return r};
const _menu158=renderMenu;renderMenu=function(){try{h158FixIncidents()}catch(e){}const r=_menu158.apply(this,arguments);try{h158TidySet();h158Desk();setTimeout(h158TidySet,0);setTimeout(h158Desk,0)}catch(e){}return r};
const _read158=showReading;showReading=function(c){try{if(c&&c._lesson==="speed"){const lim=limitFor(c),spd=lim+(isMph()?14:22);c.kmh=spd;c.cur=spd;c.mkmh=spd}else if(c&&(c._lesson==="clean"||c._lesson==="docs")){const spd=Math.max(20,limitFor(c)-6);c.kmh=spd;c.cur=spd;c.mkmh=spd}}catch(e){}return _read158.apply(this,arguments)};
const _ch158=chRender;chRender=function(dt){const r=_ch158.apply(this,arguments);try{const c2=$("#chase"),c3=$("#chase3d");if(c2&&c3&&use3D()){c2.style.visibility="hidden";c3.hidden=false;c3.style.visibility="visible"}}catch(e){}return r};
}catch(e){console.warn("h158fix",e)}}

{try{
function h158Leave(){
  if(typeof cars==="undefined"||!S.stop)return;
  const list=cars.filter(c=>c.measured&&!c.stopping&&!c.fleeing&&!c.police&&!c._script);
  if(!list.length)return;
  const c=list[Math.floor(Math.random()*list.length)],i=cars.indexOf(c);
  if(i>=0)cars.splice(i,1);
  S.stop.log.push({w:"sy",t:"Kým kontroluješ, #"+c.id+" ("+c.mkmh+" "+U()+") prejde a odíde."});
  try{renderLog()}catch(err){}
}
[["actLust",actLust],["actDych",actDych],["actObh",actObh]].forEach(([n,fn])=>{
  const prev=fn;
  const wrapped=function(){const already=S.stop&&S.stop.used[n==="actLust"?"lust":n==="actDych"?"dych":"obh"];const r=prev.apply(this,arguments);if(!already)h158Leave();return r};
  if(n==="actLust")actLust=wrapped;else if(n==="actDych")actDych=wrapped;else actObh=wrapped;
});
const _open158b=openStop;
openStop=function(car){
  const r=_open158b.apply(this,arguments);
  const sh=S.shift,c=S.stop;
  if(sh&&car&&car.plate){
    sh._plates=sh._plates||[];
    if(!sh._plates.some(p=>p.plate===car.plate))sh._plates.push({plate:car.plate,color:car.color,colorName:car.colorName,mk:car.mk,spec:car.spec,kind:car.kind});
    if(sh._plates.length>8)sh._plates.shift();
  }
  if(c&&S.save&&S.save.partner&&!c._h158mate){
    c._h158mate=1;
    const over=c.speed&&c.speed.o>0;
    c.log.push({w:"mt",t:over?("Radar ho má o "+c.speed.o+" "+U()+" nad limitom. Doklady si vypýtaj, zvyšok uvidíš pri okne."):"Rýchlosť je v limite. Pozri doklady a ako sedí za volantom."});
    try{renderLog()}catch(err){}
  }
  return r;
};
const _mate158=mateLine;
mateLine=function(cls){
  const c=S.stop;
  if(!c)return _mate158.apply(this,arguments);
  const miss=c.viol&&c.viol.some(v=>v.hidden==="lust")&&!c.used.lust?"lustráciu":c.viol&&c.viol.some(v=>v.hidden==="obh")&&!c.used.obh?"obhliadku":c.alc>0&&!c.alcLegal&&!c.used.dych?"dychovú skúšku":"";
  const head=cls==="ok"?"Rozhodnutie sedí.":"Tu by som šiel inak.";
  return miss?head+" Uniklo ti jedno: "+miss+".":head+(cls==="ok"?" Nič podstatné ti neuniklo.":" Zápis povie, čo si prehliadol.");
};
const _sp158b=spawn;
spawn=function(lane){
  const n0=cars.length;
  const r=_sp158b.apply(this,arguments);
  const sh=S.shift,c=cars.length>n0?cars[cars.length-1]:null;
  if(sh&&c&&c.kind==="car"&&!c._script&&!c.police&&!c.bolo&&sh._plates&&sh._plates.length&&Math.random()<.22){
    const old=sh._plates[Math.floor(Math.random()*sh._plates.length)];
    if(old&&old.kind==="car"&&old.plate!==c.plate){c.plate=old.plate;c.color=old.color;c.colorName=old.colorName;c.mk=old.mk;c.spec=old.spec;c._return=1}
  }
  return r;
};
const _ls158=lightState;
lightState=function(){
  const L=_ls158();
  const sh=S.shift;if(!sh||!L)return L;
  const wx=sh.wx;
  if(L.h>=6&&L.h<8){L.night=Math.min(L.night,Math.max(0,(L.h-6)/3));L.warm=Math.max(L.warm,.72)}
  else if((wx==="clear"||wx==="heat"||wx==="cloudy")&&L.h>=8&&L.h<11)L.warm=Math.max(L.warm,.62);
  if(wx==="rain"||wx==="snow"||wx==="fog")L.night=Math.min(1,L.night+.12);
  if(L.h>=21||L.h<5)L.night=Math.max(L.night,.72);
  return L;
};
const _pr158=patrolRender;
patrolRender=function(dt){
  const r=_pr158.apply(this,arguments);
  try{
    if(S.shift&&WEATHER[S.shift.wx]&&WEATHER[S.shift.wx].wet&&ctx&&W&&H){
      ctx.save();ctx.globalAlpha=.13;
      const g=ctx.createLinearGradient(0,H*.55,0,H*.92);
      g.addColorStop(0,"rgba(200,214,224,0)");g.addColorStop(.5,"rgba(226,234,240,1)");g.addColorStop(1,"rgba(200,214,224,0)");
      ctx.fillStyle=g;ctx.fillRect(0,H*.5,W,H*.42);ctx.restore();
    }
  }catch(err){}
  return r;
};
}catch(e){console.warn("h158road",e)}}

{try{
const _fi158=hFlInit;
hFlInit=function(sh){
  const r=_fi158.apply(this,arguments);
  try{
    if(sh&&sh.trn&&sh.misT>=9000&&!sh._h158fly){
      sh._h158fly=1;sh.trn=null;S.save.hFlown=1;sh.misT=6;
      if(sh.fl)sh.fl.assist=true;
      persist();
      radio("Klikni do krajiny, kam letíš. Kameru prepneš C, cieľ pravým klikom, mapu M.");
    }
  }catch(err){}
  return r;
};
const _pp158=hPatrolPts;
hPatrolPts=function(){
  const r=_pp158.apply(this,arguments);
  try{
    const sh=S.shift;
    if(sh&&sh.pp&&sh.pp.length&&!sh._ppTag){
      sh._ppTag=1;
      const tag=["Dym","Pri vode","Hľadané auto"];
      sh.pp.forEach((pt,i)=>{if(pt)pt.n=tag[i]+" · "+pt.n});
    }
  }catch(err){}
  return r;
};
const _rh158=renderHeli;
renderHeli=function(){
  const r=_rh158.apply(this,arguments);
  try{
    const hp=document.querySelector("#scr-heli .w-help"),sh=S.shift;
    if(!hp||!sh)return r;
    let html="<kbd>Klik</kbd> kam letíš · <kbd>C</kbd> kamera · <kbd>pravý klik</kbd> identifikovať · <kbd>M</kbd> mapa";
    html+=sh.trn?' · <button class="btn ghost sm" id="h-skip" type="button">Preskočiť výcvik</button>':' · <button class="btn ghost sm" id="h158-trn" type="button">Výcvik</button>';
    hp.innerHTML=html;
    const end=document.createElement("button");
    end.type="button";end.className="btn ghost sm";end.textContent="Ukončiť službu";
    end.onclick=e=>{e.preventDefault();e.stopPropagation();h158EndAsk()};
    hp.appendChild(end);
    h158EndBtn();
    const sk=document.getElementById("h-skip");
    if(sk)sk.onclick=()=>{sh.trn=null;S.save.hFlown=1;persist();sh.misT=8;toast("Výcvik preskočený.");renderHeli()};
    const tr=document.getElementById("h158-trn");
    if(tr)tr.onclick=()=>{sh.trn={i:0,t:0,x0:0,y0:0,h0:0};sh.mis=null;sh.misT=9999;radio("Výcvikový let. "+HTRN[0][0]+". "+HTRN[0][1]);renderHeli()};
  }catch(err){}
  return r;
};
const _nm158=hNewMission;
hNewMission=function(){
  const r=_nm158.apply(this,arguments);
  try{
    const sh=S.shift,M=sh&&sh.offer,fled=S.save&&S.save._fled;
    if(M&&fled&&(M.t==="car"||M.t==="truck")&&M.c&&!M._linked){
      M._linked=1;
      M.c.plate=fled.plate;
      if(fled.col&&M.c.col)M.c.col[0]=fled.col;
      M.desc=((fled.col?fled.col+" ":"")+(M.c.kind||"auto")).trim();
      M.det="EČV "+fled.plate+" · ušlo pozemnej hliadke";
      M.ind=["EČV "+fled.plate,fled.col?"farba: "+fled.col:""].filter(Boolean);
      S.save._fled=null;persist();
    }
  }catch(err){}
  return r;
};
const _sf158=showFlee;
showFlee=function(c){
  try{if(c&&c.plate&&S.save){S.save._fled={plate:c.plate,col:c.colorName||""};persist()}}catch(err){}
  return _sf158.apply(this,arguments);
};
const _spAir=spawn;
spawn=function(lane){
  const n0=cars.length;
  const r=_spAir.apply(this,arguments);
  try{
    const ap=S.save&&S.save._airPlate,sh=S.shift,c=cars.length>n0?cars[cars.length-1]:null;
    if(ap&&sh&&c&&c.kind==="car"&&!c._script&&!c.police&&!sh._airUsed){sh._airUsed=1;c.plate=ap.plate}
  }catch(err){}
  return r;
};
const _rc158=hRecCond;
hRecCond=function(sh,o){
  let k=_rc158.apply(this,arguments);
  try{
    if(sh&&sh.wx==="fog")k*=.5;
    if(sh&&(sh.wx==="rain"||sh.wx==="storm")&&sh.mis&&sh.mis.t==="river")k*=.65;
  }catch(err){}
  return k;
};
const _ip158=hIdentPanel;
hIdentPanel=function(o,best){
  const r=_ip158.apply(this,arguments);
  try{
    const M=S.shift&&S.shift.mis;
    if(M&&o&&!M._idLine){
      M._idLine=1;
      const rec=o.rec||0;
      const line=rec<50?"V zábere niečo je, farbu ešte nečítam. Podiď nižšie.":(o.kind?"Vidím "+((o.col&&o.col[0])||"vozidlo")+". Porovnaj so zadaním.":"Vidím osobu. Porovnaj oblečenie.");
      h7Comm("Operátor",line,"POSÁDKA");
    }
    const y=document.getElementById("hi-y");
    if(y&&!y._h158){
      y._h158=1;
      const prev=y.onclick;
      y.onclick=function(){
        const wrong=M&&M.tgt&&o!==M.tgt;
        const res=prev&&prev.apply(this,arguments);
        try{
          if(!M)return res;
          let line="Cieľ sedí. Drž ho v zábere.";
          if(wrong){
            const tg=M.tgt;
            if(o.kind&&tg&&tg.col&&o.col&&o.col[0]!==tg.col[0])line="Farba nesedí.";
            else if(o.kind&&tg&&!!o.rack!==!!tg.rack)line="Strešný box nesedí.";
            else if(o.kind)line="Evidenčné číslo nesedí.";
            else if(o.jack&&tg&&tg.jack&&o.jack[0]!==tg.jack[0])line="Oblečenie nesedí.";
            else line="Toto nie je hľadaná osoba.";
          }
          h7Comm("Operátor",line,"POSÁDKA");
        }catch(err){}
        return res;
      };
    }
  }catch(err){}
  return r;
};
const _rd158=radio;
radio=function(m,cls){
  const r=_rd158.apply(this,arguments);
  try{
    if(!(S.shift&&S.shift.heli)||typeof m!=="string"||m.indexOf("Rozumiem, letíme")!==0)return r;
    const M=S.shift.mis;
    if(!M||M._crew)return r;
    M._crew=1;
    const ac=h7AC();
    if(["lost","river","ice"].indexOf(M.t)>=0&&!ac.winch)h7Comm("Stredisko",ac.n+" nemá navijak. Záchranu len navedieš po zemi.","STREDISKO");
    else if(["lost","river","ice"].indexOf(M.t)>=0)h7Comm("Operátor","Keď ju nájdeš, vis medzi 10 a 48 metrami a stlač N.","POSÁDKA");
    else if(M.t==="fire"||M.t==="bigfire")h7Comm("Hasiči","Naveď nás na ohnisko, čas beží.","HASIČI");
    else if(M.t==="medevac")h7Comm("Záchranka","Pristaň do 70 metrov a počkaj na nosidlá.","ZÁCHRANKA");
    else if(M.t==="crowd"){const tl=M.title||"";h7Comm("Hliadky",tl.indexOf("rybár")>=0?"Krúž 80–260 m nad jazerom a hlás, čo loďky robia (4).":tl.indexOf("Koncert")>=0?"Krúž 80–260 m okolo štadióna a hlás, čo dav robí (4).":"Krúž nad námestím a povedz, ktorý východ uzavrieť.","HLIADKY")}
    else if(M.det)h7Comm("Stredisko",M.det,"STREDISKO");
  }catch(err){}
  return r;
};
const _hw158=hWin;
hWin=function(msg){
  const M=S.shift&&S.shift.mis;
  const r=_hw158.apply(this,arguments);
  try{
    if(!M||!S.save)return r;
    const car=M.c&&M.c.plate?M.c:(M.tgt&&M.tgt.plate?M.tgt:null);
    if(car){S.save._airPlate={plate:car.plate};persist()}
    h7Comm("Stredisko",M.wrong?"Splnené, ale "+M.wrong+"× si potvrdil zlý cieľ.":(car?"Číslo sedí. Zapíšem ho na cestu.":"Čas aj postup sedia."),"STREDISKO");
  }catch(err){}
  return r;
};
const _cr158=hCrash;
hCrash=function(msg){
  const r=_cr158.apply(this,arguments);
  try{
    if(S.shift){S.shift._hold=(S.shift.min||0)+4;h7Comm("Mechanik","Stroj je na ploche, kým ho nepozriem.","POSÁDKA")}
  }catch(err){}
  return r;
};
function h158Heli(dt){
  const sh=S.shift,fl=sh.fl,M=sh.mis;
  if(sh._hold&&sh.min<sh._hold){fl.eng=false;fl.rpm=Math.max(0,fl.rpm-.2);fl.gnd=true;fl.pad=true;if(typeof hPadH==="function")fl.y=hPadH();return}
  if(!fl.gnd&&fl.eng)sh.fuel=Math.max(0,sh.fuel-dt*.045);
  if(sh.fuel<42&&!sh._fuelSaid&&!fl.gnd){sh._fuelSaid=1;h7Comm("Stredisko","Palivo klesá. Po misii späť na základňu.","STREDISKO")}
  if(sh.fuel>80)sh._fuelSaid=0;
  const ac=typeof h7AC==="function"?h7AC():null;
  if(ac&&sh.wind&&!fl.gnd){
    const wob=ac.winch?(ac.sc>1.05?0.08:0.28):0.65;
    sh.hp.x+=sh.wind.x*wob*dt;
    sh.hp.y+=sh.wind.y*wob*dt;
  }
  if(sh.thermal&&!sh._thSaid){sh._thSaid=1;h7Comm("Operátor","Termo nájde teplo. Farbu v ňom neuvidíš.","POSÁDKA")}
  const N=(typeof G3!=="undefined"&&G3.N)||0;
  if(N>.45&&fl.light!==false&&!sh._spotSaid){sh._spotSaid=1;h7Comm("Operátor","Svetlomet svieti pod tebou.","POSÁDKA")}
  if(M&&!sh.trn&&fl.cam==="chase"&&!M._belly){
    const p=M.tgt||M.area||M.site;
    if(p&&Math.hypot((p.x||0)-sh.hp.x,(p.y||0)-sh.hp.y)<520&&!fl.gnd){M._belly=1;fl.cam="belly";toast("Podvesná kamera so zoomom – koliesko približuje. Späť za vrtuľník: kláves C alebo „✕ Zrušiť zoom“ v paneli hore. Esc uvoľní myš.")}
  }
  if(M&&M.t==="river"&&(sh.wx==="rain"||sh.wx==="storm")&&!M._rain){M._rain=1;h7Comm("Záchranka","Dážď skracuje visenie. Rozhodni sa rýchlo.","ZÁCHRANKA")}
}
function h158EndAsk(){
  if(typeof modeEndAsk!=="function"||!S.shift)return;
  const M=S.shift.mis;
  modeEndAsk(M?"Rozpracovaná misia sa preruší. Dostaneš hlásenie a výplatu.":"Dostaneš hlásenie o výkone služby a výplatu.");
}
function h158EndBtn(){
  if(S.screen!=="heli")return;
  const cv=document.getElementById("h-cv"),box=cv&&cv.parentElement;
  if(!box||box.querySelector(".h158-end"))return;
  const b=document.createElement("button");
  b.type="button";b.className="btn ghost h158-end";b.textContent="Ukončiť službu";
  b.onclick=e=>{e.preventDefault();e.stopPropagation();h158EndAsk()};
  box.appendChild(b);
}
const _ap158=h15Apply;
h15Apply=function(){
  const r=_ap158.apply(this,arguments);
  try{h158EndBtn()}catch(err){}
  return r;
};
const _hu158=hUpdate;
hUpdate=function(dt){
  const r=_hu158.apply(this,arguments);
  try{if(S.screen==="heli"&&S.shift&&S.shift.heli&&S.shift.fl)h158Heli(dt)}catch(err){}
  return r;
};
}catch(e){console.warn("h158heli",e)}}

{try{
function h158Box(){
  const cv=document.getElementById("h-cv");
  return cv&&cv.parentElement;
}
function h158Verb(sh){
  const M=sh.mis,fl=sh.fl||{};
  if(!M)return "Hliadka. Ďalšie hlásenie príde v rádiu.";
  const title=M.title||"";
  if(M.t==="escort"||M.phase==="escort"){
    const L=M.lead||(M.cyc&&M.cyc.riders&&M.cyc.riders[0]);
    const d=L?Math.hypot(L.x-sh.hp.x,L.y-sh.hp.y):0;
    const ag=sh.cam?sh.cam.alt:0;
    return "Vzdialenosť "+Math.round(d)+" m · výška "+Math.round(ag)+" m. Pás je 150–450 m a 80–250 m."+(typeof M.sw==="string"&&M.sw?" "+M.sw:"");
  }
  if(M.t==="drone"&&M.stage>=2&&M.phase!=="track")return "Dron je potvrdený. Nájdite operátora a overte ho pravým klikom.";
  if(title.indexOf("rybár")>=0)return M.ev?"Na jazere sa niečo deje. Hlás 4.":"Krúž 80–260 m nad jazerom, výška nad 50 m. Udalosť hlás 4.";
  if(title.indexOf("Koncert")>=0)return M.ev?"Na štadióne sa niečo deje. Hlás 4.":"Krúž 80–260 m okolo štadióna. Udalosť hlás 4.";
  if(M.t==="crowd")return M.ev?"V dave sa niečo deje. Hlás 4.":"Krúž 80–260 m nad námestím. Udalosť hlás 4.";
  if(["lost","river","ice"].indexOf(M.t)>=0&&M.phase==="track"){
    const ac=typeof h7AC==="function"?h7AC():null;
    if(!ac||!ac.winch)return M._footT>0?"Záchranári idú pešo · "+Math.ceil(M._footT)+" s.":"Tento stroj nemá navijak. Zavolaj záchranárov pešo.";
    const tg=M.tgt,T=typeof hTer==="function"?hTer():null;
    const ag=tg&&T?fl.y-T(tg.x,tg.y):0;
    const ok=ag>=10&&ag<=48;
    return "Navijak N. Nad osobou si "+Math.round(ag)+" m, pás je 10–48 m."+(ok?" Si v páse.":" Si mimo pásu.");
  }
  if((M.t==="car"||M.t==="truck")&&M.phase==="track"){
    const flow=M._flowUntil&&performance.now()<M._flowUntil;
    const bar="Postup "+Math.round(M.prog||0)+" %. ";
    if(M.ev&&M.ev.k==="L")return bar+"Auto odbočuje vľavo. Hlás 1.";
    if(M.ev&&M.ev.k==="R")return bar+"Auto odbočuje vpravo. Hlás 2.";
    if(M.ev&&M.ev.k==="S")return bar+"Auto ide rovno. Hlás 3.";
    if(M.ev&&M.ev.k==="B")return bar+"Vodič zastavil alebo vystúpil. Hlás 4.";
    if(M._rbHint&&!M.rb)return bar+"Zátaras pri "+M._rbHint.name+", auto tam bude o "+Math.max(1,Math.ceil(M._rbHint.eta))+" s. Potvrď 5.";
    if(flow)return bar+"Hliadky idú podľa hlásenia. Drž auto v zábere.";
    return bar+"Krúženie samo zadržanie nedokončí. Odbočenie hlás 1–3, zátaras pred autom je 5.";
  }
  if(M.phase==="search")return "Hľadaj cieľ. Pravý klik ho overí. Termokamera je T, svetlomet J.";
  if(M.phase==="scan")return typeof M.sw==="string"&&M.sw?M.sw:"Drž pozíciu, kým stredisko dostane obraz.";
  if(M.phase==="fly")return "Leť k oblasti. Klik do krajiny ťa tam vezme.";
  if(M.phase==="load")return "Si na zemi. Počkaj, kým naložia pacienta.";
  if(M.phase==="deliver")return "Pacient je na palube. Pristaň na streche nemocnice.";
  return M.sw||M.title||"";
}
function h158Ui(){
  if(S.screen!=="heli"||!S.shift)return;
  const box=h158Box();
  if(!box)return;
  let v=box.querySelector(".h158-verb");
  if(!v){v=document.createElement("div");v.className="h158-verb";box.appendChild(v)}
  v.textContent=h158Verb(S.shift);
  const M=S.shift.mis,ac=typeof h7AC==="function"?h7AC():null;
  const show=M&&["lost","river","ice"].indexOf(M.t)>=0&&M.phase==="track"&&ac&&!ac.winch;
  let b=box.querySelector(".h158-rescue");
  if(!show){if(b)b.remove();return}
  if(!b){
    b=document.createElement("button");
    b.type="button";b.className="btn ghost h158-rescue";
    b.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      const m=S.shift&&S.shift.mis;
      if(!m||m._footT>0)return;
      m._footGo=1;m._footT=22;
      if(typeof h7Comm==="function")h7Comm("Záchranka","Ideme pešo, vydrž nad nimi.","ZÁCHRANKA");
    };
    box.appendChild(b);
  }
  b.disabled=!!(M._footT>0);
  b.textContent=M._footT>0?"Záchranári na ceste · "+Math.ceil(M._footT)+" s":"Volať záchranárov pešo";
}
function h158BadId(M,o,wrong){
  if(!wrong||!M||!S.shift||S.shift.mis!==M)return;
  M._miss=(M._miss||0)+1;
  const sh=S.shift,now=performance.now();
  const u=(sh.cars||[]).find(c=>c.unit&&!(c._h158until>now));
  if(u&&o){u._h158until=now+20000;u._h158spot={x:o.x,y:o.y};u.goal=u._h158spot}
  if(M.c&&M.c!==o){M.c.flee=true;M.c.v=(M.c.v||6)+3;M.c.x+=Math.cos(M.c.a||0)*36;M.c.y+=Math.sin(M.c.a||0)*36}
  if(M.p&&M.p!==o){M.p.run=true;M.p.vx=(Math.random()-.5)*6;M.p.vy=(Math.random()-.5)*6}
  if(M._miss>=2)hFail("Druhá zlá identifikácia. Pozemný tím stratil stopu a cieľ je preč.");
  else if(typeof h7Comm==="function")h7Comm("Hliadky","Ideme k tomu, čo si označil. Skutočný cieľ medzitým odišiel.","HLIADKY");
}
const _muPlay=hMisUpdate;
hMisUpdate=function(dt,M,agl,spd,air,fl){
  const sh=S.shift,p0=M&&M.prog||0,ev0=M&&M.ev,evT=ev0&&ev0.t;
  if(M&&sh){
    const flow=M._flowUntil&&performance.now()<M._flowUntil;
    const car=(M.t==="car"||M.t==="truck")&&M.phase==="track"&&M.tgt===M.c&&!flow;
    const ac0=typeof h7AC==="function"?h7AC():null;
    const foot=["lost","river","ice"].indexOf(M.t)>=0&&M.phase==="track"&&ac0&&!ac0.winch;
    M._stall=car||foot?1:0;
  }
  let r;
  try{r=_muPlay.apply(this,arguments)}finally{if(M)M._stall=0}
  try{
    if(!sh||!M||sh.mis!==M)return r;
    const now=performance.now();
    const car=(M.t==="car"||M.t==="truck")&&M.phase==="track"&&M.tgt===M.c;
    const flow=M._flowUntil&&now<M._flowUntil;
    if(car&&!flow){if(M.prog>p0)M.prog=p0}
    const ac=typeof h7AC==="function"?h7AC():null;
    if(["lost","river","ice"].indexOf(M.t)>=0&&M.phase==="track"&&ac&&!ac.winch){if(M.prog>p0)M.prog=p0}
    if(ev0&&!M.ev&&evT<=(dt||0)+0.05&&!(M._hitEv&&now-M._hitEv<800)){
      M.wrong=(M.wrong||0)+1;
      if(!M._missSaid||now-M._missSaid>8000){M._missSaid=now;if(typeof h7Comm==="function")h7Comm("Stredisko","Odbočenie si neohlásil. Hliadka ostala na zlej ceste.","STREDISKO")}
    }
    if(M.ev&&M.ev.txt){
      const square={"niekto odpálil pyrotechniku":1,"skupina sa pobila pri fontáne":1,"dav sa presúva na Hlavnú ulicu":1};
      if(square[M.ev.txt]&&(M.title||"").indexOf("rybár")>=0)M.ev.txt=["loďka bez vesty mieri do rákosia","niekto ťahá sieť pri brehu","dve loďky sa stretli na vode"][Math.floor(Math.random()*3)];
      else if(square[M.ev.txt]&&(M.title||"").indexOf("Koncert")>=0)M.ev.txt=["dav tlačí na vstup","skupina sa tlačí k plotu","časť ľudí odchádza k parkovisku"][Math.floor(Math.random()*3)];
    }
    const tnow=performance.now();
    for(const u of sh.cars||[])if(u.unit&&u._h158until>tnow&&u._h158spot)u.goal=u._h158spot;
  }catch(err){}
  return r;
};
const _repPlay=hReport;
hReport=function(k){
  const M=S.shift&&S.shift.mis,ev=M&&M.ev;
  const ok=!!(ev&&(k==="1"&&ev.k==="L"||k==="2"&&ev.k==="R"||k==="3"&&ev.k==="S"||k==="4"&&ev.k==="B"));
  const r=_repPlay.apply(this,arguments);
  try{
    if(!M||!S.shift||S.shift.mis!==M||!ev||k==="5")return r;
    if(ok){M._hitEv=performance.now();M._flowUntil=performance.now()+12000;M.prog=Math.min(100,(M.prog||0)+20)}
    else{M.wrong=(M.wrong||0)+1;if(typeof h7Comm==="function")h7Comm("Stredisko","Hlásenie nesedí, hliadka išla inam.","STREDISKO")}
  }catch(err){}
  return r;
};
const _rbPlay=hRoadblock;
hRoadblock=function(){
  const sh=S.shift,M=sh&&sh.mis;
  try{
    if(M&&M.c&&M.tgt===M.c&&M.phase==="track"&&M.c.nx!=null&&sh.W&&sh.W.net){
      const c=M.c,W3=sh.W,{N,E}=W3.net,e=E[c.nx];
      const endCur=c.dir>0?E[c.e].b:E[c.e].a,ni=e.a===endCur?e.b:e.a,n=N[ni];
      const remC=E[c.e].len-c.t+e.len,etaC=remC/Math.max(12,c.v||8);
      const now=performance.now();
      if(!(M._rbArm&&now-M._rbArm<8000)){
        const name=hPlaceNear(W3,n.x,n.y);
        if(etaC<4){
          if(M._rbMissN!==ni){M._rbMissN=ni;M.wrong=(M.wrong||0)+1;radio("Križovatku pri "+name+" auto už míňa. Zátaras by ostal za ním.");if(typeof h7Comm==="function")h7Comm("Hliadky","Sme pozadu, zátaras by auto nechytil.","HLIADKY")}
          return;
        }
        M._rbArm=now;M._rbHint={name:name,eta:etaC,x:n.x,y:n.y};
        toast("Ďalšia križovatka je pri "+name+". Auto tam bude o "+Math.ceil(etaC)+" s. Stlač 5 znova a hliadka vyrazí.");
        return;
      }
      M._rbArm=0;M._rbHint=null;
    }
  }catch(err){}
  return _rbPlay.apply(this,arguments);
};
const _arPlay=hArrest;
hArrest=function(M,msg){if(M&&M._stall)return;if(M)M._rbWin=1;return _arPlay.apply(this,arguments)};
const _ipPlay=hIdentPanel;
hIdentPanel=function(o,best){
  const r=_ipPlay.apply(this,arguments);
  try{
    const y=document.getElementById("hi-y");
    if(y&&!y._h158b){
      y._h158b=1;
      const prev=y.onclick;
      y.onclick=function(){
        const M=S.shift&&S.shift.mis,wrong=!!(M&&M.tgt&&o!==M.tgt);
        const res=prev&&prev.apply(this,arguments);
        try{h158BadId(M,o,wrong)}catch(err){}
        return res;
      };
    }
  }catch(err){}
  return r;
};
const _crPlay=hCrash;
hCrash=function(msg){
  const assist=!!(S.shift&&S.shift.fl&&S.shift.fl.assist);
  const r=_crPlay.apply(this,arguments);
  try{
    if(assist&&S.save&&S.shift){
      S.save.rep=Math.min(100,(S.save.rep||0)+5);
      S.shift.min=Math.max(0,S.shift.min-12);
      persist();
      document.querySelectorAll(".gains").forEach(g=>{if(g.textContent&&g.textContent.indexOf("20")>=0)g.innerHTML='<span class="n">−3 reputácia · −8 min</span>'});
      if(typeof h7Comm==="function")h7Comm("Stredisko","Asistent stlmil náraz. Misia padla, na stroji je menšia škoda.","STREDISKO");
    }
  }catch(err){}
  return r;
};
const _huPlay=hUpdate;
hUpdate=function(dt){
  const r=_huPlay.apply(this,arguments);
  try{
    const sh=S.shift,M=sh&&sh.mis;
    if(S.screen==="heli"&&sh&&sh.heli){
      if(M&&M._footT>0){
        M._footT-=dt;
        if(M._footT<=0){M._footT=0;M._footGo=0;hWin("Záchranári došli pešo a osobu našli. Trvalo to dlhšie než s navijakom.")}
      }
      h158Ui();
    }
  }catch(err){}
  return r;
};
}catch(e){console.warn("h158play",e)}}

{try{
function h158MaxSave(){
  const s=defaultSave();
  s.name="Test";
  s.rank=RANKS.length-1;
  s.xp=RANKS[s.rank].xp;
  s.rep=100;
  s.cash=250000;
  s.earned=250000;
  s.home=HOMES.length-1;
  s.items=ALLITEMS().map(i=>i.id);
  s.garage=SHOP.garage.map(c=>({id:c.id,color:"#1a2744"}));
  s.car=SHOP.garage[SHOP.garage.length-1].id;
  s.cert={shoot:true,drive:true,law:true,sim:true};
  s.acadBest={shoot:100,drive:.32,law:10,sim:100};
  s.skills={};
  Object.keys(SKILLS).forEach(k=>{s.skills[k]=3});
  s.medals=MEDALS.map(m=>m.id);
  s.stats={stops:120,correct:110,fines:80,arrests:30,shifts:12,best:800,chases:12,bribesRefused:5,bribesTaken:0,border:60,city:60,solved:6,disp:40,rescue:8,heli:12,crowdClean:2,civil:20};
  s.week={shifts:1,stops:0,correct:0,arrests:0,chases:0,bribes:0,complaints:0};
  s.hist=[{d:new Date().toISOString().slice(0,10),m:"patrol",loc:"obec",n:10,ok:10,xp:200,a:1}];
  s.copIdx=COPS.length-1;
  s.hFlown=1;
  s.h7={ac:"mid",owned:{light:1,mid:1,heavy:1},base:"A",bases:{A:1,B:1},liv:"blue",sk:{},rec:{}};
  s.hel={wear:0,up:{cam:2,tank:2,light:2}};
  s.base={};
  BASEUP.forEach(u=>{s.base[u[0]]=true});
  s.flat={items:HOMEIT.map(i=>i[0]),fam:"partner",pet:"dog",mood:90,fatigue:5,stress:5,msg:null};
  s._h158test=1;
  return s;
}
let h158Slot=0;
for(let i=2;i<=5;i++){
  let cur=null;
  try{cur=JSON.parse(localStorage.getItem(slotKey(i)))}catch(err){}
  if(cur&&cur._h158test){h158Slot=i;break}
  if(!cur&&!h158Slot)h158Slot=i;
}
let h158Just=false;
if(h158Slot){
  let cur=null;
  try{cur=JSON.parse(localStorage.getItem(slotKey(h158Slot)))}catch(err){}
  if(!cur||!cur._h158test){
    localStorage.setItem(slotKey(h158Slot),JSON.stringify(h158MaxSave()));
    h158Just=true;
  }
  if(!localStorage.getItem("h158-opened-test")){
    localStorage.setItem("h158-opened-test","1");
    localStorage.setItem("h158slot",String(h158Slot));
    SLOT=h158Slot;
    KEY=slotKey(h158Slot);
    h158Just=true;
  }
}
const _stTest=start;
start=function(data){
  const r=_stTest.apply(this,arguments);
  try{
    if(h158Just&&S.save&&S.save._h158test)toast("Testovací profil: plukovník Test. Režimy, autá, vylepšenia a certifikáty sú odomknuté.");
  }catch(err){}
  return r;
};
}catch(e){console.warn("h158test",e)}}

{try{
function h158Heard(c){
  const a=c.asked||{},Q=c.Q||{};
  const blob=a.what?((Q.what||"")+" "+(c.open||"")):"";
  const fire=!!(a.what&&(/dym|horí|oheň|dymí|hori/i.test(blob)||(c.fire&&!c._fog)));
  return {weap:!!(a.weap&&c.weap),inj:!!(a.inj&&c.inj),fire,where:!!a.where,what:!!a.what};
}
function h158Pri(c){
  const h=h158Heard(c);
  if(h.weap||h.inj||h.fire)return 1;
  const t=(c.f&&c.f.t)||c.t;
  if(t==="kradez"||t==="hluk")return 3;
  return 2;
}
function h158Types(c){
  const near={nehoda:["hluk","poziar"],lupez:["nasilie","kradez"],vlam:["kradez","nasilie"],nasilie:["hluk","lupez"],hluk:["nasilie","nehoda"],nezv:["hluk","kradez"],kradez:["vlam","hluk"],poziar:["nehoda","hluk"],zart:["hluk","nasilie"]};
  const list=[];
  const push=k=>{if(k&&k!=="zart"&&DTYPES[k]&&list.indexOf(k)<0&&list.length<3)list.push(k)};
  if(c.t!=="zart"&&!c._fog)push(c.t);
  (near[c.t]||[]).forEach(push);
  if(!list.length)push(c.t==="zart"?"hluk":c.t);
  list.sort((a,b)=>((c.id*13+a.charCodeAt(0))%9)-((c.id*13+b.charCodeAt(0))%9));
  return list;
}
function h158Foot(c){
  const sh=S.shift;
  const I=c&&sh.incs&&sh.incs.find(i=>i.c===c);
  const t=I&&I._h158line?I._h158line:(sh.feed&&sh.feed.length?sh.feed[sh.feed.length-1].t:"");
  return t?'<p class="h158-line">'+esc(t)+"</p>":"";
}
function h158Head(c){
  const cp=c.caller||c.p;
  const said=(c.log||[]).filter(l=>l.w==="dr");
  const last=said.length?said[said.length-1].t:"";
  const where=c.asked&&c.asked.where?esc(c.addr):"adresa zatiaľ neznáma";
  const say=c.state==="ring"||!last?"":'<p class="d2-say">'+esc(last)+"</p>";
  return '<div class="d2-caller"><div class="d-av">'+faceSVG(cp.face,"#1a2a44")+'</div><div><b>'+esc(cp.first)+" "+esc(cp.last)+"</b><small>hovor #"+c.id+" · "+where+"</small></div></div>"+say;
}
function h158Facts(c){
  const a=c.asked||{},h=h158Heard(c),bits=[];
  if(a.where)bits.push('<span class="ok">'+esc(c.addr)+"</span>");
  if(a.inj)bits.push('<span class="'+(c.inj?"warn":"ok")+'">'+(c.inj?"zranení":"bez zranení")+"</span>");
  if(a.weap)bits.push('<span class="'+(c.weap?"bad":"ok")+'">'+(c.weap?"zbraň":"bez zbrane")+"</span>");
  if(h.fire)bits.push('<span class="warn">oheň alebo dym</span>');
  return bits.length?'<div class="d2-facts">'+bits.join("")+"</div>":"";
}
d2Queue=function(){
  const sh=S.shift,open=sh.calls.filter(x=>x.state!=="done").sort((a,b)=>{const o={ring:0,talk:1,inc:2};return o[a.state]-o[b.state]||a.at-b.at});
  if(!open.length)return '<p class="muted d2-empty">Žiadne hovory. Linka je pokojná.</p>';
  return open.map(x=>{
    const I=x.state==="inc"?sh.incs.find(i=>i.c===x):null;
    const st=x.state==="ring"?"ring":x.state==="talk"?"talk":I&&I.units.length?I.arr?"onsite":"enroute":"open";
    const sla=I?DSLA[x.cls.p]:0;
    const tt=x.state==="ring"?'<span class="d2-t ring" data-d2t="'+x.id+'">zloží o '+Math.max(0,Math.ceil(14-(sh.min-x.at)))+" s</span>":I?'<span class="d2-t" data-d2t="'+x.id+'">'+Math.floor(sh.min-x.at)+"/"+sla+" min</span>":'<span class="d2-t" data-d2t="'+x.id+'">hovor</span>';
    const title=x.state==="ring"?"#"+x.id+" Zvoní":x.state==="talk"?"#"+x.id+" Na linke":"#"+x.id+" "+DTYPES[x.cls.t];
    const ic=x.state==="ring"?"📞":x.state==="talk"?"🎧":"📋";
    return '<button class="d2-call '+st+(x.id===sh.sel?" on":"")+'" data-call="'+x.id+'"><span class="d2-ic">'+ic+'</span><span class="d2-cb"><b>'+title+"</b></span>"+tt+"</button>";
  }).join("");
};
d2Coach=function(){
  const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),ring=sh.calls.filter(x=>x.state==="ring").sort((a,b)=>a.at-b.at),K=k=>"<kbd>"+k+"</kbd>";
  if(c&&c.state==="ring")return ["Zvoní hovor #"+c.id+". Zdvihni ho "+K("Medzerník")+".",2];
  if(c&&c.state==="talk"){
    const a=c.asked||{};
    if(!a.where)return ["Zisti adresu "+K("1")+". Ostatné zvonenia počkajú, kým tento hovor nedokončíš.",2];
    if(!a.what)return ["Opýtaj sa, čo sa deje "+K("2")+".",2];
    if(!a.inj)return ["Opýtaj sa na zranených "+K("3")+".",2];
    if(!a.weap)return ["Opýtaj sa na zbraň "+K("4")+".",2];
    if(!c.f||!c.f.t)return ["Vyber druh podľa poslednej vety. Ak to nesedí, ukonči hovor ako žart.",2];
    if(c.f.t==="zart")return ["Ukonči hovor ako žart "+K("Enter")+". Auto nevyrazí.",2];
    if(!c.f.p)c.f.p=h158Pri(c);
    const h=h158Heard(c);
    if(h.inj&&!c.f.ems)return ["Volajúci hlásil zranených. Záchranku môžeš zaškrtnúť. Vytvor udalosť "+K("Enter")+".",2];
    if(h.fire&&!c.f.fire)return ["Spomína oheň alebo dym. Hasičov môžeš zaškrtnúť. Vytvor udalosť "+K("Enter")+".",2];
    return ["Vytvor udalosť "+K("Enter")+". Priorita podľa hovoru je P"+c.f.p+".",2];
  }
  if(c&&c.state==="inc"){
    const I=sh.incs.find(i=>i.c===c);
    if(I&&!I.done&&!I.units.length){
      const r=d2Rec(c);
      if(!r||r.none)return ["Žiadna jednotka nie je voľná. Počkaj, kým sa niektorá vráti.",1];
      const pick=r.sp||r.gen;
      return ["Vyšli "+pick.u.name+" ("+pick.eta+" min) "+K("Enter")+". Inú jednotku vyber na mape.",2];
    }
    if(ring.length)return ["Jednotka ide. Zvoní #"+ring[0].id+".",1];
    return ["Jednotka je na ceste. Keď dorazí, udalosť sa uzavrie.",0];
  }
  if(ring.length)return ["Zvoní #"+ring[0].id+". Zdvihni ho "+K("Medzerník")+".",2];
  return ["Linka je pokojná.",0];
};
d2Panel=function(){
  const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel);
  const steps=n=>'<div class="d2-steps">'+["Zdvihni","Zisti","Zaraď","Vyšli"].map((s,i)=>'<span class="'+(i<n?"done":i===n?"cur":"")+'"><i>'+(i+1)+"</i>"+s+"</span>").join("")+"</div>";
  if(!c)return steps(-1)+'<div class="d2-hint"><h3>Jeden hovor na stole</h3><ol><li><b>Zdvihni</b> zvoniaci hovor. Kým ho držíš, ostatné zvonenia čakajú.</li><li><b>Zisti</b> adresu, čo sa deje, zranených a zbraň.</li><li><b>Zaraď</b> podľa toho, čo si počul. Žart ukonči bez auta.</li><li><b>Vyšli</b> jednotku. Zbraň chce zásahovú jednotku, hľadanie psovoda.</li></ol></div>'+h158Foot(null);
  if(!c.f)c.f={};
  const head=h158Head(c),foot=h158Foot(c);
  if(c.state==="ring")return steps(0)+head+'<div class="d2-ring"><h3>Zvoní telefón…</h3><button class="btn primary big" id="d-pick">Zdvihnúť hovor <kbd>Medzerník</kbd></button></div>'+foot;
  if(c.state==="talk"){
    const asked=D2Q.filter(q=>c.asked&&c.asked[q[0]]).length;
    const facts=h158Facts(c);
    if(asked<4){
      const qs=D2Q.map((q,i)=>{const on=c.asked&&c.asked[q[0]];return '<button class="btn'+(on?" done":"")+'" data-q="'+q[0]+'"'+(on?" disabled":"")+'><kbd>'+(i+1)+"</kbd>"+q[1]+(on?" ✓":"")+"</button>"}).join("");
      return steps(1)+head+facts+'<p class="eyebrow">Otázky volajúcemu</p><div class="d2-qs">'+qs+"</div>"+foot;
    }
    if(c.f.t&&c.f.t!=="zart"&&!c.f.p)c.f.p=h158Pri(c);
    let body=facts+'<p class="eyebrow">Druh udalosti</p><div class="d2-types">'+h158Types(c).map(k=>'<button class="btn'+(c.f.t===k?" on":"")+'" data-ty="'+k+'">'+DTYPES[k]+"</button>").join("")+'</div><div class="d2-act"><button class="btn" id="d-prank">Ukončiť ako žart, bez výjazdu</button></div>';
    if(c.f.t&&c.f.t!=="zart"){
      const pri=h158Pri(c),h=h158Heard(c);
      const lab=[[1,"P1 · okamžite","zbraň, zranení alebo oheň · limit 10 min"],[2,"P2 · naliehavé","práve prebieha, nikto nie je zranený · limit 25 min"],[3,"P3 · bežné","už sa stalo alebo hluk · limit 60 min"]];
      body+='<p class="eyebrow">Priorita</p><div class="d2-pr">'+lab.map(p=>'<button class="btn p'+p[0]+(c.f.p===p[0]?" on":"")+(p[0]===pri?" rec":"")+'" data-pr="'+p[0]+'"><b>'+p[1]+"</b><small>"+(p[0]===pri?"podľa hovoru · ":"")+p[2]+"</small></button>").join("")+"</div>";
      let ck="";
      if(h.inj)ck+='<label><input type="checkbox" id="d-ems"'+(c.f.ems?" checked":"")+"> 🚑 Záchranka</label>";
      if(h.fire)ck+='<label><input type="checkbox" id="d-fire"'+(c.f.fire?" checked":"")+"> 🚒 Hasiči</label>";
      if(ck)body+='<div class="d2-ck">'+ck+"</div>";
      body+='<div class="d2-act"><button class="btn primary big" id="d-make">Vytvoriť udalosť <kbd>Enter</kbd></button></div>';
    }
    return steps(2)+head+body+foot;
  }
  /* hovor sa skoncil bez vytvorenia udalosti (volajuci zlozil, zart) - nema zaradenie c.cls */
  if(!c.cls){
    const why=c.hung?"Volajúci zložil skôr, než si hovor zdvihol.":c.t==="zart"||c.state==="done"?"Hovor bol ukončený bez vytvorenia udalosti.":"Hovor zatiaľ nie je zaradený.";
    setTimeout(()=>{const b=document.getElementById("d2-back");if(b)b.onclick=()=>{S.shift.sel=null;renderDisp()}},0);
    return steps(-1)+head+'<div class="d2-hint"><h3>Hovor ukončený</h3><p class="muted">'+why+'</p><div class="d2-act"><button class="btn primary" id="d2-back">Späť na linku</button></div></div>'+foot;
  }
  const I=sh.incs.find(i=>i.c===c),r=I&&!I.done?d2Rec(c):null,units=I?I.units.map(id=>sh.units.find(u=>u.id===id)).filter(Boolean):[];
  let body='<div class="d2-inc"><div class="d2-incl"><b>'+DTYPES[c.cls.t]+'</b> <i class="p'+c.cls.p+'">P'+c.cls.p+"</i>"+(c.cls.ems?" · 🚑":"")+(c.cls.fire?" · 🚒":"")+"<br><small>"+(c.asked&&c.asked.where?esc(c.addr):'<span class="bad">presná adresa neznáma</span>')+"</small>";
  if(I&&I.done)body+='<p class="ok">Udalosť uzavretá.</p>';
  else if(units.length)body+='<p class="muted">'+units.map(u=>esc(u.name)+" · "+D2ST[u.st][0]).join(", ")+"</p>";
  else if(r&&!r.none){const pick=r.sp||r.gen;body+='<p class="d2-rec"><b>'+esc(pick.u.name)+"</b> · "+pick.eta+" min"+(r.why?"<br><small>"+r.why+"</small>":"")+"</p>";}
  else body+='<p class="bad">Žiadna voľná jednotka.</p>';
  body+="</div></div>";
  if(I&&!I.done&&!units.length){const pick=r&&!r.none?r.sp||r.gen:null;body+='<div class="d2-act"><button class="btn primary big" id="d-near"'+(pick?"":" disabled")+">Vyslať "+(pick?esc(pick.u.name):"jednotku")+" <kbd>Enter</kbd></button></div>";}
  else if(I&&!I.done&&I._backup&&!I._backupSent){const bu=sh.units.find(u=>u.type===I._backup&&u.st==="free");if(bu)body+='<div class="d2-act"><button class="btn primary big" id="d-back">Poslať '+esc(bu.name)+"</button></div>";}
  return steps(units.length?4:3)+head+body+foot;
};
const _h158Ask=d2Ask;
d2Ask=function(c,k){
  try{const sh=S.shift;if(sh&&c&&c.state==="talk"&&c.asked&&!c.asked[k]){for(const x of sh.calls)if(x.state==="ring")x.at+=.5}}catch(e){}
  return _h158Ask.apply(this,arguments);
};
const _h158Up=dUpdate;
dUpdate=function(dt){
  let d=dt||0;
  try{
    const sh=S.shift;
    if(sh&&sh.disp&&sh.calls&&sh.calls.some(c=>c.state==="talk")){
      d*=0.15;
      for(const c of sh.calls)if(c.state==="ring")c.at+=d;
      if(sh.nextCall<=sh.min+d)sh.nextCall=sh.min+d+8;
    }
  }catch(e){}
  const r=_h158Up.call(this,d);
  try{h158AfterTick()}catch(e){}
  return r;
};
const _h158Mk=d2Make;
d2Make=function(c){
  if(!c||!c.f)return;
  if(c.f.t==="zart")return d2Prank(c);
  if(c.f.t&&!c.f.p)c.f.p=h158Pri(c);
  if(c.f.t)c.at=S.shift.min;
  return _h158Mk.apply(this,arguments);
};
const _h158Pr=d2Primary;
d2Primary=function(){
  const sh=S.shift,c=sh&&sh.calls.find(x=>x.id===sh.sel);
  if(c&&c.state==="talk"){
    c.f=c.f||{};c.asked=c.asked||{};
    const left=D2Q.find(q=>!c.asked[q[0]]);
    if(left){d2Ask(c,left[0]);return}
    if(!c.f.t){toast("Vyber druh podľa toho, čo volajúci povedal.");return}
    if(c.f.t==="zart"){d2Prank(c);return}
    d2Make(c);return;
  }
  return _h158Pr.apply(this,arguments);
};
let h158Send=null;
const _h158Send=dSend;
dSend=function(I,u){
  try{
    if(I&&u&&I.units&&I.units.length){
      if(!(I._backup&&u.type===I._backup&&!I._backupSent)){toast("Na miesto už ide hliadka.");return}
      I._backupSent=1;
    }
    if(I&&u&&I.c&&I.c.cls){
      const c=I.c,sh=S.shift,h=h158Heard(c),pri=h158Pri(c),eta=d2Eta(u,c),sla=DSLA[c.cls.p]||25,bits=[];
      const typeOk=c.cls.t===c.t||!!(c._fog&&h158Types(c).indexOf(c.cls.t)>=0);
      bits.push("Ide "+u.name+", príjazd "+eta+" min, limit P"+c.cls.p+" je "+sla+" min.");
      if(!c.asked.where)bits.push("Bez presnej adresy budú na mieste hľadať.");
      if(!typeOk)bits.push(c.t==="zart"?"Volanie bol žart. Hliadka vyrazila zbytočne.":"Zaradil si to ako "+DTYPES[c.cls.t]+", volajúci hlásil "+DTYPES[c.t]+".");
      if(c.cls.p!==pri)bits.push("Podľa hovoru je to P"+pri+".");
      if(!c.asked.weap&&c.weap)bits.push("Na zbraň si sa neopýtal.");
      else if(h.weap&&u.type!=="uou"&&sh.units.some(x=>x!==u&&x.type==="uou"&&x.st==="free"))bits.push("So zbraňou mala ísť zásahová jednotka.");
      if(!c.asked.inj&&c.inj)bits.push("Na zranených si sa neopýtal.");
      else if(h.inj&&!c.cls.ems)bits.push("Chýba záchranka.");
      else if(!h.inj&&c.cls.ems)bits.push("Záchranka je zbytočná.");
      if(h.fire&&!c.cls.fire)bits.push("Chýbajú hasiči.");
      else if(!h.fire&&c.cls.fire)bits.push("Hasiči sú zbytoční.");
      const dog=c.cls.t==="nezv"||(c.cls.t==="vlam"&&c.asked.what&&/vnútri|počujem/.test((c.Q&&c.Q.what)||""));
      if(dog&&u.type!=="dog"&&sh.units.some(x=>x!==u&&x.type==="dog"&&x.st==="free"))bits.push("Mal ísť psovod.");
      let unitOk=true;
      if(h.weap&&u.type!=="uou"&&sh.units.some(x=>x!==u&&x.type==="uou"&&x.st==="free"))unitOk=false;
      if(dog&&u.type!=="dog"&&sh.units.some(x=>x!==u&&x.type==="dog"&&x.st==="free"))unitOk=false;
      I._unitOk=unitOk;
      I._h158line=bits.join(" ");
      h158Send=I._h158line;
    }
  }catch(e){console.warn("h158disp",e)}
  return _h158Send.apply(this,arguments);
};
const _h158Feed=dFeed;
dFeed=function(){
  const args=Array.from(arguments);
  try{
    if(typeof args[0]==="string"&&h158Send&&args[0].indexOf("vyslaná")>=0){args[0]=h158Send;h158Send=null}
    if(typeof args[0]==="string"&&args[0].indexOf("je na mieste:")>=0)args[0]=args[0].replace(/je na mieste:.*/,"je na mieste.");
    if(typeof args[0]==="string"&&args[0].indexOf("nikto neprišiel")>=0)args[0]=args[0].replace(/ \([^)]*\)/,"");
  }catch(e){}
  return _h158Feed.apply(this,args);
};
dResolve=function(I){
  const sh=S.shift,c=I.c,cl=c.cls||{};
  if(I.done)return;
  I.done=true;c.state="done";sh.dDone++;
  if(c.t==="zart"){award(0,-8,false,"disp");dFeed("❌ #"+c.id+" uzavretá. Volanie bol žart, hliadka vyrazila zbytočne.","bad");statsMistake("Dispečing: zbytočný výjazd na žart");return}
  const h=h158Heard(c),pri=h158Pri(c);
  let pts=0,max=0;
  const add=(ok,w,bad)=>{max+=w;if(ok)pts+=w;else if(bad)statsMistake("Dispečing: "+bad)};
  const typeOk=cl.t===c.t||!!(c._fog&&h158Types(c).indexOf(cl.t)>=0);
  add(typeOk,3,typeOk?null:"zlý druh");
  add(+cl.p===pri,2,+cl.p===pri?null:"zlá priorita");
  if(!c.asked.weap&&c.weap)add(false,2,"neopýtal si sa na zbraň");
  else if(h.weap)add(I._unitOk!==false,2,I._unitOk!==false?null:"chýbala zásahová jednotka");
  if(!c.asked.inj&&c.inj)add(false,1.5,"neopýtal si sa na zranených");
  else add(!!cl.ems===!!h.inj,1.5,!!cl.ems===!!h.inj?null:h.inj?"chýbala záchranka":"zbytočná záchranka");
  if(h.fire||cl.fire)add(!!cl.fire===!!h.fire,1.5,!!cl.fire===!!h.fire?null:h.fire?"chýbali hasiči":"zbytoční hasiči");
  const dog=cl.t==="nezv"||(cl.t==="vlam"&&c.asked.what&&/vnútri|počujem/.test((c.Q&&c.Q.what)||""));
  if(dog)add(I._unitOk!==false,1.5,I._unitOk!==false?null:"chýbal psovod");
  const rt=(I.arr||sh.min)-c.at,sla=DSLA[cl.p]||DSLA[pri]||25;
  add(rt<=sla,2,rt<=sla?null:"neskorý príjazd");
  const ratio=max?pts/max:1,ok=ratio>=.75;
  award(10+ratio*30,ok?2:ratio>=.5?0:-4,ok,"disp");
  dFeed((ok?"✅ ":"⚠️ ")+"#"+c.id+" uzavretá."+(rt>sla?" Príjazd trval "+Math.round(rt)+" min, limit bol "+sla+".":""),ok?"ok":"bad");
};
const _h158Rd=renderDisp;
renderDisp=function(){
  try{
    const sh0=S.shift;
    if(sh0&&sh0.disp&&sh0.calls){
      const cur=sh0.calls.find(x=>x.id===sh0.sel&&x.state!=="done");
      if(!cur){
        const nxt=sh0.calls.filter(x=>x.state!=="done").sort((a,b)=>{const o={ring:0,talk:1,inc:2};return o[a.state]-o[b.state]||a.at-b.at})[0];
        if(nxt)sh0.sel=nxt.id;
      }
    }
  }catch(e){}
  const r=_h158Rd.apply(this,arguments);
  try{
    const el=$("#scr-disp"),sh=S.shift;
    if(el&&sh){
      const c=sh.calls.find(x=>x.id===sh.sel);
      el.classList.toggle("h158-map",!!(c&&c.state==="inc"));
      el.classList.toggle("h158-talk",!!(c&&c.state==="talk"));
      const back=$("#d-back");
      if(back)back.onclick=()=>{
        const c2=sh.calls.find(x=>x.id===sh.sel),I=c2&&sh.incs.find(i=>i.c===c2);
        const u=I&&sh.units.find(x=>x.type===I._backup&&x.st==="free");
        if(I&&u)dSend(I,u);
      };
    }
  }catch(e){console.warn("h158disp",e)}
  return r;
};
const H158BA={"Staré Mesto":["Obchodná","Špitálska","Pribinova"],"Nové Mesto":["Vajnorská","Trnavská cesta"],"Ružinov":["Ružinovská","Bajkalská","Mlynské nivy"],"Petržalka":["Romanova","Rusovská cesta"],"Karlova Ves":["Karloveská"],"Dúbravka":["Agátová","Saratoská"],"Rača":["Račianska","Pekná cesta"],"Vrakuňa":["Hradská"]};
const H158KE={"Staré Mesto":["Hlavná","Komenského","Štúrova"],"Sever":["Watsonova"],"Sídlisko KVP":["Trieda KVP"],"Terasa":["Popradská"],"Juh":["Južná trieda","Moldavská cesta"],"Západ":["Trieda SNP"],"Dargovských hrdinov":["Kurská"]};
const H158OPEN={nehoda:["Haló, na ceste je zle a ľudia kričia.","Prosím vás, príďte na križovatku, niečo sa stalo."],lupez:["Pomoc, v predajni je chaos a ľudia utekajú!","Rýchlo, niekto tu na niekoho kričí."],vlam:["Počujem buchot a bojím sa vyjsť von.","U susedov sa niečo deje, neviem čo."],nasilie:["Prosím, príďte, je tu krik.","(plač) Potrebujem, aby niekto prišiel."],hluk:["Nedá sa tu spať, pod oknami je rušno.","Neviem, či je to pre vás, ale je tu hluk."],nezv:["Hľadám človeka, prosím príďte.","Stratil sa mi niekto blízky."],kradez:["Chcem nahlásiť, že mi niečo vzali.","Už je po tom, ale niečo mi zmizlo."],poziar:["Cítim dym a ľudia vychádzajú von.","Niečo sa tam dymí, príďte sa pozrieť."]};
const _h158Gen=dGenCall;
dGenCall=function(){
  const c=_h158Gen.apply(this,arguments);
  try{
    const id=(curLoc()||{}).id,book=id==="d_ke"?H158KE:H158BA,list=book[c.d];
    if(list&&list.length){
      const street=list[Math.floor(Math.random()*list.length)];
      c.addr=street+" "+(2+Math.floor(Math.random()*118))+", "+c.d;
      if(c.Q&&c.Q.where&&c.Q.where.indexOf(c.d)>=0){
        const tail=(c.Q.where.match(/, pri [^.]+\./)||["."])[0];
        c.Q.where=c.addr+tail;
      }
    }
    const bag=H158OPEN[c.t];
    if(bag){
      c.open=bag[Math.floor(Math.random()*bag.length)];
      if(Math.random()<0.34){c._fog=1;if(c.Q)c.Q.what="Neviem to presne pomenovať. Vidím zmätok a ľudí, ktorí na seba kričia."}
    }
  }catch(e){}
  return c;
};
d2Units=function(){
  const sh=S.shift,c=sh.calls.find(x=>x.id===sh.sel),I=c&&c.state==="inc"?sh.incs.find(i=>i.c===c):null,can=I&&!I.done&&!I.units.length,r=can?d2Rec(c):null,recId=r&&!r.none?(r.sp||r.gen).u.id:null;
  return sh.units.map(u=>{
    const st=D2ST[u.st],eta=can&&u.st==="free"?d2Eta(u,c):null,tgt=u.inc?sh.incs.find(i=>i.id===u.inc):null;
    return '<div class="d2-u '+u.st+(u.id===recId?" rec":"")+'"><span class="d2-ic">'+DUNIT[u.type].ic+'</span><span class="d2-ub"><b>'+esc(u.name)+'</b><small class="'+st[1]+'">'+st[0]+(tgt?" · #"+tgt.c.id:"")+(eta!=null?" · "+eta+" min":"")+"</small></span></div>";
  }).join("");
};
function h158AfterTick(){
  const sh=S.shift;
  if(!sh||!sh.disp)return;
  let redraw=false;
  for(const u of sh.units){
    if(u.st==="busy"){if(!u._h158cap){u._h158cap=1;u.busyT=6+Math.random()*6}}
    else u._h158cap=0;
  }
  for(const I of sh.incs){
    if(I.done||I._askedBackup||!I.arr||!I.units.length)continue;
    I._askedBackup=1;
    const c=I.c,h=h158Heard(c),sent=I.units.map(id=>sh.units.find(u=>u.id===id)).filter(Boolean);
    const dog=c.cls&&(c.cls.t==="nezv"||(c.cls.t==="vlam"&&c.asked&&c.asked.what&&/vnútri|počujem/.test((c.Q&&c.Q.what)||"")));
    let need=null;
    if(h.weap&&!sent.some(u=>u.type==="uou"))need="uou";
    else if(dog&&!sent.some(u=>u.type==="dog"))need="dog";
    if(!need||!sh.units.some(u=>u.type===need&&u.st==="free"))continue;
    I._backup=need;
    const line=need==="uou"?"Sme na mieste. Na scénu treba zásahovú jednotku.":"Sme na mieste. Treba psovoda.";
    I._h158line=line;
    dFeed(line);
    redraw=true;
  }
  if(redraw)renderDisp();
}
function h158EndNotes(sh){
  const feed=(sh.feed||[]).map(f=>f.t||"");
  const hung=feed.filter(t=>t.indexOf("nikto nezdvihol")>=0).length+(sh.calls||[]).filter(c=>c.state==="ring"||c.state==="talk").length;
  const late=feed.filter(t=>t.indexOf("Príjazd trval")>=0);
  const bad=feed.filter(t=>/zásahová jednotka|Mal ísť psovod|Zaradil si to|Podľa hovoru je to|zbytočne|Chýba záchranka|Chýbajú hasiči|Na zbraň si sa|Na zranených si sa/.test(t));
  return [hung?"Nezdvihnuté hovory: "+hung+".":"Všetky hovory si zdvihol.",late.length?late[late.length-1].replace(/^\d\d:\d\d\s*/,""):"Žiadny výjazd neprekročil limit.",bad.length?bad[bad.length-1].replace(/^\d\d:\d\d\s*/,""):"Jednotky sedeli s tým, čo si počul."];
}
const _h158End=endShift2D;
endShift2D=function(){
  const notes=S.shift&&S.shift.disp?h158EndNotes(S.shift):null;
  const r=_h158End.apply(this,arguments);
  try{
    if(notes){
      const root=document.querySelector("#scr-summary .sum");
      if(root){
        const box=document.createElement("div");
        box.className="card h158-endnotes";
        box.innerHTML=notes.map(x=>"<p>"+esc(x)+"</p>").join("");
        root.appendChild(box);
      }
    }
  }catch(e){}
  return r;
};
const _h158Map=dDrawRadar;
dDrawRadar=function(){
  const r=_h158Map.apply(this,arguments);
  try{
    const cv=$("#d-map");if(!cv)return r;
    const F=fitCanvas(cv);if(!F)return r;
    const sh=S.shift;if(!sh||!sh.disp)return r;
    const c=sh.calls.find(x=>x.id===sh.sel);
    const I=c&&c.state==="inc"?sh.incs.find(i=>i.c===c):null;
    if(!I||I.done)return r;
    const s=Math.min(F.w/1000,F.h/560),ox=(F.w-1000*s)/2,oy=(F.h-560*s)/2,g=F.g;
    g.save();g.translate(ox,oy);g.scale(s,s);
    const street=(c.addr||"").split(",")[0];
    g.font="700 13px "+(typeof COND==="string"?COND:"sans-serif");
    g.textAlign="center";
    const tw=g.measureText(street).width+12;
    g.fillStyle="rgba(6,14,26,.88)";
    g.fillRect(c.x-tw/2,c.y+14,tw,18);
    g.fillStyle="#f7f9fc";
    g.fillText(street,c.x,c.y+27);
    if(!I.units.length){
      const rec=d2Rec(c),pick=rec&&!rec.none?rec.sp||rec.gen:null;
      if(pick){
        const path=dRoute(curLoc(),pick.u.x,pick.u.y,c.x,c.y)||[];
        g.beginPath();g.moveTo(pick.u.x,pick.u.y);
        path.forEach(p=>g.lineTo(p[0],p[1]));
        g.lineTo(c.x,c.y);
        g.strokeStyle="rgba(60,203,140,.95)";g.lineWidth=3;g.setLineDash([10,7]);g.stroke();g.setLineDash([]);
      }
    }
    g.restore();
  }catch(e){}
  return r;
};
}catch(e){console.warn("h158disp",e)}}


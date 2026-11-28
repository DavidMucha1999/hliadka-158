/*<hgl-snd>*/{
const HR={on:false,n:{}};
/* rotor: slucka udov listov (4 listy, ~22 Hz pri plnych otackach) – nizke "vump" + kratke plesknutie */
const hrRotorBuf=a=>{const sr=a.sampleRate,fB=22,P=Math.round(sr/fB),K=16,len=P*K,b=a.createBuffer(1,len,sr),o=b.getChannelData(0);let lp=0,rum=0;
  for(let k=0;k<K;k++){const s0=k*P+Math.round((Math.random()-.5)*P*.04),bl=k%4,amp=[1,.86,.95,.8][bl]*(.92+Math.random()*.16),ph=Math.random()*6.28;
    for(let i=0;i<P*1.6&&s0+i<len;i++){if(s0+i<0)continue;const t=i/sr;
      const thump=Math.exp(-t/.034)*Math.sin(6.2832*58*t+ph*.1)*.9,crack=(Math.random()*2-1)*Math.exp(-t/.0065)*.55;
      o[s0+i]+=amp*(thump+crack)}}
  for(let i=0;i<len;i++){rum=rum*.985+(Math.random()*2-1)*.015;lp=lp*.6+o[i]*.4;o[i]=lp+rum*1.4}
  let m=0;for(let i=0;i<len;i++)m=Math.max(m,Math.abs(o[i]));for(let i=0;i<len;i++)o[i]/=m||1;return b};
const hrInit=()=>{const a=SFX.ac&&SFX.ac();if(!a||HR.on)return;try{const N=HR.n,sr=a.sampleRate;
  const nb=a.createBuffer(1,sr*2,sr),c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;
  const noise=()=>{const s=a.createBufferSource();s.buffer=nb;s.loop=true;s.start();return s};
  N.out=a.createGain();N.out.gain.value=0;N.comp=a.createDynamicsCompressor();N.comp.threshold.value=-18;N.comp.ratio.value=3;N.out.connect(N.comp);N.comp.connect(a.destination);
  /* rotor */
  N.rs=a.createBufferSource();N.rs.buffer=hrRotorBuf(a);N.rs.loop=true;N.rs.playbackRate.value=.3;N.rs.start();
  N.rlp=a.createBiquadFilter();N.rlp.type="lowpass";N.rlp.frequency.value=1800;N.rlp.Q.value=.5;N.rg=a.createGain();N.rg.gain.value=0;
  N.rs.connect(N.rlp);N.rlp.connect(N.rg);N.rg.connect(N.out);
  /* plesknutie listov pri klesani (BVI) – vyssie pasmo toho isteho rotora */
  N.bf=a.createBiquadFilter();N.bf.type="bandpass";N.bf.frequency.value=1400;N.bf.Q.value=.9;N.bg=a.createGain();N.bg.gain.value=0;N.rs.connect(N.bf);N.bf.connect(N.bg);N.bg.connect(N.out);
  /* turbina: sum s pasmom podla otacok + jemne pisknutie */
  N.ts=noise();N.tf=a.createBiquadFilter();N.tf.type="bandpass";N.tf.frequency.value=900;N.tf.Q.value=4;N.tg=a.createGain();N.tg.gain.value=0;N.ts.connect(N.tf);N.tf.connect(N.tg);N.tg.connect(N.out);
  N.wo=a.createOscillator();N.wo.type="sine";N.wo.frequency.value=800;N.wog=a.createGain();N.wog.gain.value=0;N.wo.connect(N.wog);N.wog.connect(N.out);N.wo.start();
  /* prevodovka: nizky hukot */
  N.go=a.createOscillator();N.go.type="triangle";N.go.frequency.value=40;N.gog=a.createGain();N.gog.gain.value=0;N.go.connect(N.gog);N.gog.connect(N.out);N.go.start();
  /* prudenie vzduchu */
  N.as=noise();N.af=a.createBiquadFilter();N.af.type="bandpass";N.af.frequency.value=600;N.af.Q.value=.6;N.ag=a.createGain();N.ag.gain.value=0;N.as.connect(N.af);N.af.connect(N.ag);N.ag.connect(N.out);
  HR.on=true}catch(e){console.warn("hr",e)}};
HR.mute=()=>{if(!HR.on)return;const a=SFX.ctx;try{HR.n.out.gain.setTargetAtTime(0,a.currentTime,.15)}catch(e){}};
HR.tick=sh=>{if(!HR.on)hrInit();if(!HR.on)return;const N=HR.n,a=SFX.ctx,t=a.currentTime,fl=sh.fl,hp=sh.hp,sp=Math.hypot(hp.vx,hp.vy),ck=fl.cam==="cockpit",rp=fl.rpm||0,pw=fl.pwr||0,
  set=(p,v,k)=>{if(isFinite(v))p.setTargetAtTime(v,t,k||.1)};
  set(N.out.gain,.9,.2);
  const vmax=HF.VMAX||70,vs=Math.min(1,sp/vmax),desc=fl.gnd?0:clamp((-(fl.vz||0)-1.5)/4,0,1)*clamp(1-Math.abs(vs-.35)*2.2,0,1);
  /* rotor: otacky = rychlost slucky, vykon a klesanie = hlasitost a ostrost */
  set(N.rs.playbackRate,Math.max(.05,.18+.82*rp)*(1+pw*.03),.25);
  set(N.rlp.frequency,ck?520+pw*180:1300+pw*900+desc*900);
  set(N.rg.gain,rp*rp*(ck?.33:.5)*(.72+pw*.38));
  set(N.bg.gain,desc*rp*(ck?.08:.22));
  /* turbina */
  set(N.tf.frequency,500+rp*1500+pw*300);set(N.tg.gain,(ck?.05:.03)*Math.min(1,rp*1.4));
  set(N.wo.frequency,900+rp*1900+pw*120);set(N.wog.gain,(ck?.0042:.0022)*rp);
  /* prevodovka */
  set(N.go.frequency,22+rp*58);set(N.gog.gain,(ck?.06:.035)*rp);
  /* vzduch */
  set(N.af.frequency,350+vs*1100);set(N.ag.gain,Math.pow(vs,1.4)*(ck?.05:.11))};
{const t0=h7SndTick;h7SndTick=function(sh){t0(sh);try{const on=SFX.on&&S.screen==="heli"&&sh&&sh.fl&&!modalOpen();if(on)HR.tick(sh);else HR.mute()}catch(e){}}}
setInterval(()=>{if(!HR.on)return;const sh=S.shift;if(!(SFX.on&&S.screen==="heli"&&sh&&sh.heli&&sh.fl&&!modalOpen()))HR.mute()},300);
window.__hr=HR;
}/*</hgl-snd>*/
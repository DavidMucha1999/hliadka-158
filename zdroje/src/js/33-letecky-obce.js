/*<hgl-obce>*/
window.__hUrban=(W3,G,GL,T)=>{const B=W3.bld||[];for(const p of W3.places||[]){if(p.k!=="city"&&p.k!=="vil")continue;
 const ds=B.map(b=>Math.hypot((b.x0+b.x1)/2-p.x,(b.z0+b.z1)/2-p.y)).filter(v=>v<(p.k==="city"?(W3.city&&W3.city.r||700)+200:420)).sort((a,b)=>a-b);
 if(ds.length<4)continue;const r0=ds[Math.floor(ds.length*.9)]+(p.k==="city"?50:38),R=seeded((p.x*3+p.y*7)|0),ph=[R()*6.28,R()*6.28,R()*6.28];
 const rad=a=>r0*(1+.07*Math.sin(3*a+ph[0])+.05*Math.sin(5*a+ph[1])+.03*Math.sin(8*a+ph[2])),ns=Math.max(36,Math.round(r0/14)),nr=Math.max(3,Math.round(r0/45));
 for(let k=0;k<ns;k++){const a0=k/ns*6.2832,a1=(k+1)/ns*6.2832,e0=rad(a0),e1=rad(a1);
  for(let j=0;j<nr;j++){const t0=j/nr,t1=(j+1)/nr,P=(a,e,t)=>{const x=p.x+Math.cos(a)*e*t,z=p.y+Math.sin(a)*e*t;return[x,T(x,z)+.01,z]};
   const A=P(a0,e0,t0),Bq=P(a1,e1,t0),C=P(a1,e1,t1),D=P(a0,e0,t1),cx=(A[0]+C[0])/2,cz=(A[2]+C[2])/2,col=p.k==="city"?[1,1,1]:[.5,.5,.5];
   G(cx,cz).quad(A,D,C,Bq,col,37);GL(cx,cz).quad(A,D,C,Bq,col,37)}}}
 /* zahrady a ovocne stromy pri rodinnych domoch */
 if(!hLo()){const R=seeded(4242),SE=SEASON,tc=SE==="autumn"?["#8a6a24","#a8842c","#6a5a22","#4a6a2c"]:SE==="winter"?["#6a5e52","#5e544a"]:SE==="spring"?["#e8d8e0","#5a8a3a","#f0e6ea"]:["#3f6a2e","#4f7a34","#355a2a"],tr=g3L("#4a3a2a");
  for(const b of B){if(b.k!=="res"||b.h>12||b.nodraw)continue;const fw=b.x1-b.x0,fd=b.z1-b.z0;if(fw>24||fd>24)continue;
   const cx0=(b.x0+b.x1)/2,cz0=(b.z0+b.z1)/2,hw=fw/2,hd=fd/2,ry=b.ang!=null?Math.atan2(-Math.cos(b.ang),-Math.sin(b.ang)):0,c=Math.cos(ry),s=Math.sin(ry),Wp=(x,z)=>[cx0+c*x+s*z,cz0-s*x+c*z];
   const dep=7+R()*7,s0=Math.floor(R()*4);let L=null;
   for(let t=0;t<4&&!L;t++){const sd=(s0+t)%4;let lx0=-hw-1,lx1=hw+1,lz0=-hd-1,lz1=hd+1;if(sd===0)lx1=hw+dep;else if(sd===1)lx0=-hw-dep;else if(sd===2)lz1=hd+dep;else lz0=-hd-dep;
    const m=Wp((lx0+lx1)/2+(sd===0?dep/2:sd===1?-dep/2:0),(lz0+lz1)/2+(sd===2?dep/2:sd===3?-dep/2:0));if(!hRoadNear(W3,m[0],m[1],3)&&!hIsWaterW(W3,m[0],m[1]))L=[lx0,lx1,lz0,lz1,sd]}
   if(!L)continue;const[lx0,lx1,lz0,lz1,sd]=L,y=T(cx0,cz0)+.02,beds=R()<.35,col=beds?g3L(R()<.5?"#4a3626":"#5a4630"):g3L(R()<.5?"#3e5a26":"#4a6a2c");
   const P=(x,z)=>{const w=Wp(x,z);return[w[0],y,w[1]]};G(cx0,cz0).quad(P(lx0,lz0),P(lx0,lz1),P(lx1,lz1),P(lx1,lz0),col,34);
   const nt=R()<.75?1+Math.floor(R()*2):0;for(let k=0;k<nt;k++){const lx=sd===0?hw+2+R()*(dep-3):sd===1?-hw-2-R()*(dep-3):lx0+1.5+R()*(lx1-lx0-3),lz=sd===2?hd+2+R()*(dep-3):sd===3?-hd-2-R()*(dep-3):lz0+1.5+R()*(lz1-lz0-3),w=Wp(lx,lz),tx=w[0],tz=w[1];
    if(hRoadNear(W3,tx,tz,2.5))continue;const ty=T(tx,tz),s2=2+R()*1.6,g=G(tx,tz);g.cyl(tx,tz,ty,ty+s2*.7,.16,.12,4,tr,0);g.blob(tx,ty+s2*1.15,tz,s2*.75,s2*.62,s2*.75,g3L(tc[Math.floor(R()*tc.length)]),28,k)}}
 /* stromy vo vnutroblokoch a parkoch mesta */
 const C=W3.city;if(C){const R2=seeded(777),SE=SEASON,tc2=SE==="autumn"?["#9a6a22","#b8862a","#7a4a1a","#4a6a2c","#c9a032"]:SE==="winter"?["#6a5e52","#5e544a"]:["#3f6a2e","#4f7a34","#355a2a","#5e8a3a"],tr2=g3L("#4a3a2a");
  const sp=W3.spec||{},st=sp.stadium,sq=sp.square,free=(x,z,r)=>!(st&&Math.abs(x-st.x)<92&&Math.abs(z-st.y)<76)&&!(sq&&x>sq.x0-6&&x<sq.x1+6&&z>sq.z0-6&&z<sq.z1+6)&&!hRoadNear(W3,x,z,r)&&!hIsWaterW(W3,x,z)&&!hBldAt(x,z)&&!hBldAt(x+r,z)&&!hBldAt(x-r,z)&&!hBldAt(x,z+r)&&!hBldAt(x,z-r);
  if(sq){const tr3=g3L("#4a3a2a");for(const[x0,z0,x1,z1]of[[sq.x0+4,sq.z0+4,sq.x1-4,sq.z0+4],[sq.x0+4,sq.z1-4,sq.x1-4,sq.z1-4],[sq.x0+4,sq.z0+4,sq.x0+4,sq.z1-4],[sq.x1-4,sq.z0+4,sq.x1-4,sq.z1-4]]){const L=Math.hypot(x1-x0,z1-z0),n=Math.floor(L/9);for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/Math.max(1,n),z=z0+(z1-z0)*k/Math.max(1,n);if(hBldAt(x,z)||hRoadNear(W3,x,z,2))continue;const y=T(x,z),s2=2.8+R2()*.8,g=G(x,z);g.cyl(x,z,y,y+s2*.9,.18,.14,4,tr3,0);g.blob(x,y+s2*1.35,z,s2*.7,s2*.72,s2*.7,g3L(tc2[Math.floor(R2()*tc2.length)]),28,k)}}}
  const nc=Math.round(C.r*C.r/1500);for(let i=0;i<nc;i++){const a=R2()*6.2832,d=Math.sqrt(R2())*C.r*1.05,cx=C.x+Math.cos(a)*d,cz=C.y+Math.sin(a)*d;if(!free(cx,cz,6))continue;const nt=4+Math.floor(R2()*6);
   for(let k=0;k<nt;k++){const x=cx+(R2()-.5)*26,z=cz+(R2()-.5)*26;if(!free(x,z,3.5))continue;const y=T(x,z),s2=2.6+R2()*2.4,g=G(x,z);g.cyl(x,z,y,y+s2*.75,.2,.15,4,tr2,0);g.blob(x,y+s2*1.25,z,s2*.8,s2*.7,s2*.8,g3L(tc2[Math.floor(R2()*tc2.length)]),28,k)}}}}};
/*</hgl-obce>*/
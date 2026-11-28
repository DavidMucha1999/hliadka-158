/*<hgl-les>*/
window.__hCanopy=(W3,f,mc,G,GL,T)=>{try{
 const R=seeded((Math.floor(f[0]*7+f[1]*13)|0)+101),p0=R()*6.28,p1=R()*6.28,p2=R()*6.28;
 const rEdge=a=>f[2]*(.9+.06*Math.sin(3*a+p0)+.04*Math.sin(5*a+p1)+.025*Math.sin(9*a+p2));
 const nzz=(x,z)=>.5+.25*Math.sin(x*.045+p0)*Math.cos(z*.05+p1)+.25*Math.sin((x+z)*.021+p2);
 const build=(get,cell,road)=>{const x0=f[0]-f[2],z0=f[1]-f[2],nn=Math.ceil(2*f[2]/cell)+2,H=new Float32Array(nn*nn);
  for(let j=0;j<nn;j++)for(let i=0;i<nn;i++){const x=x0+i*cell,z=z0+j*cell,dx=x-f[0],dz=z-f[1],dd=Math.hypot(dx,dz),re=rEdge(Math.atan2(dz,dx));let h=-1;
   if(dd<re&&!hIsWaterW(W3,x,z)){const k=Math.min(1,(re-dd)/(cell*1.2+6));
    /* priechod pre cestu: na ceste nic, vedla nej nizsi okraj */
    const rn=hRoadNear(W3,x,z,road)?0:hRoadNear(W3,x,z,road+cell*.8)?.55:1;
    if(rn>0)h=(8.5+4*nzz(x,z))*(.45+.55*k)*rn*(W3.mtn?1.15:1)}
   H[j*nn+i]=h}
  for(let j=0;j<nn-1;j++)for(let i=0;i<nn-1;i++){const a=H[j*nn+i],b=H[j*nn+i+1],c=H[(j+1)*nn+i+1],e=H[(j+1)*nn+i];if(a<0&&b<0&&c<0&&e<0)continue;
   const P=(ii,jj,h)=>{const x=x0+ii*cell,z=z0+jj*cell;return[x,T(x,z)+(h<0?-.8:h),z]};
   const xm=x0+(i+.5)*cell,zm=z0+(j+.5)*cell,hm=(Math.max(a,0)+Math.max(b,0)+Math.max(c,0)+Math.max(e,0))/4,v=.86+.26*nzz(xm*2.3,zm*2.3);
   const col=[mc[0]*v*(.8+.02*hm),mc[1]*v*(.8+.02*hm),mc[2]*v*(.8+.02*hm)];
   get(xm,zm).quad(P(i,j,a),P(i,j+1,e),P(i+1,j+1,c),P(i+1,j,b),col,33)}};
 if(!hLo())build(G,12,4);build(GL,36,6)}catch(e){console.warn("canopy",e)}};
/*</hgl-les>*/
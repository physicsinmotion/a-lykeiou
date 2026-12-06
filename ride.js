/* ride.js — «Go for a ride»: βόλτα με το όχημά σου (φορτώνεται μόνο όταν πατηθεί το κουμπί) */
(function(){
"use strict";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrapPi=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const sgn=x=>x<0?-1:1;
/* ============ ΠΙΣΤΑ ============ */
const W=7,N=720;
function makeTrack(){
  const S=.85,c=[[0,0],[120,-10],[200,50],[210,140],[140,200],[60,170],[-20,210],[-100,170],[-110,80],[-60,30]].map(p=>[p[0]*S,p[1]*S]),n=c.length,raw=[];
  for(let i=0;i<n;i++){const p0=c[(i+n-1)%n],p1=c[i],p2=c[(i+1)%n],p3=c[(i+2)%n];for(let t=0;t<1;t+=.01){const t2=t*t,t3=t2*t;raw.push([0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3)))}}
  let L=0;const cum=[0];for(let i=1;i<=raw.length;i++){L+=Math.hypot(raw[i%raw.length][0]-raw[i-1][0],raw[i%raw.length][1]-raw[i-1][1]);cum.push(L)}
  const pts=[];let j=0;for(let i=0;i<N;i++){const d=i/N*L;while(cum[j+1]<d)j++;const f=(d-cum[j])/(cum[j+1]-cum[j]),a=raw[j],b=raw[(j+1)%raw.length];pts.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
  const tan=pts.map((p,i)=>{const q=pts[(i+1)%N],o=pts[(i+N-1)%N],dx=q[0]-o[0],dz=q[1]-o[1],m=Math.hypot(dx,dz);return[dx/m,dz/m]});
  const nrm=tan.map(t=>[t[1],-t[0]]),SP=L/N,K=8;
  const curv=tan.map((t,i)=>{const u=tan[(i+K)%N];return wrapPi(Math.atan2(u[0],u[1])-Math.atan2(t[0],t[1]))/(K*SP)});
  const wallL=new Uint8Array(N),wallR=new Uint8Array(N);
  for(let i=0;i<N;i++){if(Math.abs(curv[i])>.011){for(let d=-14;d<=14;d++){const q=(i+d+N)%N;curv[i]>0?wallL[q]=1:wallR[q]=1}}}
  /* ευθεία για το τούνελ */
  let bi=Math.floor(N*.34),bs=1e9;for(let a=Math.floor(N*.3);a<N*.8;a+=4){let s=0;for(let d=0;d<64;d++)s+=Math.abs(curv[(a+d)%N]);if(s<bs){bs=s;bi=a}}
  return{pts,tan,nrm,N,W,L,SP,curv,wallL,wallR,tun:[bi,bi+64]};
}
/* ============ ΦΥΣΙΚΗ (καθαρή, δοκιμάζεται και στο node) ============ */
function newState(T){const q=N-6;return{x:T.pts[q][0],z:T.pts[q][1],y:0,h:Math.atan2(T.tan[q][0],T.tan[q][1]),vx:0,vz:0,steer:0,idx:q,prog:q-N,t:0,started:false,done:false,off:false,top:0,spin:0,pitch:0,roll:0,slip:0,lat:0,hit:0,aL:0,vF:0,skid:false,lastIdx:q,nitro:0,boost:false,driftD:0}}
function step(s,inp,dt,T){
  const{pts,tan,nrm}=T;let ev=null;
  if(!s.started&&inp.gas>0&&inp.go)s.started=true;
  if(s.started&&!s.done)s.t+=dt;
  const road=!s.off,boost=!!(inp.nitro&&inp.go&&s.nitro>0),vmax=(road?44:15)+(boost?(road?14:6):0);s.boost=boost;
  s.steer+=(inp.steer-s.steer)*Math.min(1,dt*10);
  const sp0=Math.hypot(s.vx,s.vz);
  let vFo=s.vx*Math.sin(s.h)+s.vz*Math.cos(s.h);
  s.h+=s.steer*2.05*clamp(vFo/7,-1,1)/(1+Math.abs(vFo)/21)*(road?1:.75)*dt;
  const sn=Math.sin(s.h),cs=Math.cos(s.h);
  let vF=s.vx*sn+s.vz*cs,vL=s.vx*cs-s.vz*sn;
  if(inp.go){
    if(inp.gas>0)vF+=inp.gas*25*(1-Math.max(0,vF)/vmax)*dt;
    if(inp.brake>0){if(vF>.8)vF-=inp.brake*40*dt;else vF-=inp.brake*7*dt}
  }
  if(boost){vF+=18*(1-Math.max(0,vF)/vmax)*dt;s.nitro=Math.max(0,s.nitro-dt*.34)}
  vF-=vF*(road?.035:.9)*dt;if(Math.abs(vF)>.01)vF-=sgn(vF)*Math.min(Math.abs(vF),1.1*dt);
  vF-=Math.abs(s.steer)*vF*Math.abs(vF)*.0022*dt;
  vF=clamp(vF,-8,vmax+8);
  const hard=inp.brake>.5&&vF>16,grip=road?(hard?3.4:6.8):2.1;
  vL*=Math.exp(-grip*dt);
  s.aL+=((vF-vFo)/dt-s.aL)*Math.min(1,dt*8);
  s.vx=sn*vF+cs*vL;s.vz=cs*vF-sn*vL;s.vF=vF;s.lat=vL;
  s.x+=s.vx*dt;s.z+=s.vz*dt;
  const sp=Math.hypot(s.vx,s.vz);s.top=Math.max(s.top,sp);s.spin+=vF*dt/.42;
  /* πλησιέστερο σημείο */
  let best=1e9,bi=s.idx;for(let d=-40;d<=40;d++){const i=(s.idx+d+N)%N,dx=pts[i][0]-s.x,dz=pts[i][1]-s.z,q=dx*dx+dz*dz;if(q<best){best=q;bi=i}}
  let dd=bi-s.idx;if(dd>N/2)dd-=N;if(dd<-N/2)dd+=N;s.idx=bi;s.prog+=dd;
  const px=s.x-pts[bi][0],pz=s.z-pts[bi][1],d=px*nrm[bi][0]+pz*nrm[bi][1],ad=Math.abs(d);
  s.off=ad>W+1.5;
  /* τοίχοι / προστατευτικά */
  const inT=bi>=T.tun[0]&&bi<=T.tun[1],wl=W+2.7,w1=inT?W+1.9:wl;
  if((d>w1&&(T.wallR[bi]||inT))||(d<-w1&&(T.wallL[bi]||inT))){
    const sd=d>0?1:-1,nx=nrm[bi][0]*sd,nz=nrm[bi][1]*sd,vn=s.vx*nx+s.vz*nz;
    s.x-=nx*(ad-w1);s.z-=nz*(ad-w1);
    if(vn>0){s.vx-=1.3*vn*nx;s.vz-=1.3*vn*nz;s.vx*=.88;s.vz*=.88;s.hit=clamp(vn/14,.15,1);ev="wall";
      const hh=Math.atan2(s.vx,s.vz);if(sp>3)s.h+=wrapPi(hh-s.h)*.25}
  }
  if(ad>W+38){s.x=pts[bi][0];s.z=pts[bi][1];s.h=Math.atan2(tan[bi][0],tan[bi][1]);s.vx=s.vz=0;ev="reset"}
  s.hit=Math.max(0,s.hit-dt*2.2);
  s.skid=road?(Math.abs(vL)>1.8||(hard&&inp.brake>.5)):false;
  s.slip=Math.abs(vL);if(s.skid&&inp.go){s.driftD+=Math.abs(vF)*dt;if(!boost)s.nitro=Math.min(1,s.nitro+dt*.3*clamp(s.slip/4,.5,1.5))}
  if(!s.done&&s.started&&s.prog>=N){s.done=true;ev="finish"}
  return ev;
}
function autoInput(s,T,fr){
  const{pts}=T,look=Math.floor(8+Math.max(0,s.vF)*.55),tg=pts[(s.idx+look)%N];
  const err=wrapPi(Math.atan2(tg[0]-s.x,tg[1]-s.z)-s.h),sj=pts[(s.idx+Math.floor(s.vF*1.3)+12)%N];
  const sharp=Math.abs(wrapPi(Math.atan2(sj[0]-s.x,sj[1]-s.z)-s.h));
  let gas=1,br=0;if(sharp>(fr||.5)&&s.vF>20){gas=0;br=.6}
  return{steer:clamp(err*2.6,-1,1),gas,brake:br,go:true};
}
const Core={makeTrack,newState,step,autoInput,N,W};
if(typeof module!=="undefined")module.exports=Core;
if(typeof window==="undefined"||typeof document==="undefined")return;
window.RIDE_CORE=Core;

/* ============ ΚΟΣΜΟΣ (γεωμετρία) ============ */
function rnd(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function buildWorld(T,G){
  const{pts,tan,nrm,SP,wallL,wallR,tun}=T,R=rnd(20261206),parts=[];let g=new G.Geo();
  const push=()=>{if(g.i.length)parts.push({g});g=new G.Geo()},chk=()=>{if(g.p.length/3>56000)push()};
  const ribbon=(a,b,y,k,colf,uvf,i0,i1)=>{const o=g.p.length/3;for(let i=i0;i<=i1;i++){const j=((i%N)+N)%N,P=pts[j],Nr=nrm[j],c=colf?colf(i):[1,1,1],v=uvf?uvf(i):0;
      g.v([P[0]+Nr[0]*a,y,P[1]+Nr[1]*a],[0,1,0],c,k,[0,v]);g.v([P[0]+Nr[0]*b,y,P[1]+Nr[1]*b],[0,1,0],c,k,[1,v])}
    for(let i=0;i<i1-i0;i++){const q=o+i*2;g.i.push(q,q+1,q+2,q+1,q+3,q+2)}};
  /* οδόστρωμα (δύο κομμάτια για να μην ξεπερνάμε τα 65k) */
  ribbon(-W,W,0,21,null,i=>i*SP,0,N);
  /* κράσπεδα */
  const curb=i=>(Math.floor(i/4)%2)?[.95,.95,.95]:[.86,.12,.18];
  ribbon(W,W+1.4,.012,20,curb,null,0,N);ribbon(-W-1.4,-W,.012,20,curb,null,0,N);
  /* έδαφος */
  {const q=[[-2500,-.06,-2500],[2500,-.06,-2500],[2500,-.06,2500],[-2500,-.06,2500]],o=g.p.length/3;q.forEach(p=>g.v(p,[0,1,0],[0,0,0],22,[0,0]));g.i.push(o,o+2,o+1,o,o+3,o+2)}
  push();
  /* προστατευτικά */
  const wall=(side,i0,i1)=>{const o=g.p.length/3,off=side*(W+2.9);let n=0;
    for(let i=i0;i<=i1;i++){const j=((i%N)+N)%N,P=pts[j],Nr=nrm[j],top=(Math.floor(i/6)%2)?[.95,.95,.95]:[.86,.12,.18];
      g.v([P[0]+Nr[0]*off,0,P[1]+Nr[1]*off],[-Nr[0]*side,0,-Nr[1]*side],[.35,.36,.4],20,[0,0]);g.v([P[0]+Nr[0]*off,.55,P[1]+Nr[1]*off],[-Nr[0]*side,0,-Nr[1]*side],top,20,[0,0]);
      g.v([P[0]+Nr[0]*off,.55,P[1]+Nr[1]*off],[-Nr[0]*side,0,-Nr[1]*side],[.78,.8,.84],20,[0,0]);g.v([P[0]+Nr[0]*off,1.0,P[1]+Nr[1]*off],[-Nr[0]*side,0,-Nr[1]*side],[.8,.82,.86],20,[0,0]);n++}
    for(let i=0;i<n-1;i++){const q=o+i*4;[0,2].forEach(k=>g.i.push(q+k,q+k+1,q+k+4,q+k+1,q+k+5,q+k+4))}};
  [[wallL,-1],[wallR,1]].forEach(([arr,side])=>{let a=-1;for(let i=0;i<=N;i++){const on=i<N&&arr[i]&&!(i>=tun[0]-4&&i<=tun[1]+4);if(on&&a<0)a=i;if(!on&&a>=0){if(i-1>a)wall(side,a,i-1);a=-1}}});
  chk();
  /* τούνελ */
  {const Rr=W+2.4,H0=2.2,K=12,o=g.p.length/3;
    for(let i=tun[0];i<=tun[1];i++){const j=i%N,P=pts[j],Nr=nrm[j];
      for(let a=0;a<=K;a++){const t=a/K*Math.PI,x=Math.cos(t)*Rr,y=H0+Math.sin(t)*(Rr*.62);const col=a%2?[.5,.5,.54]:[.56,.56,.6];g.v([P[0]+Nr[0]*x,y,P[1]+Nr[1]*x],[-Nr[0]*Math.cos(t),-Math.sin(t),-Nr[1]*Math.cos(t)],col,20,[0,0])}}
    const m=tun[1]-tun[0];for(let i=0;i<m;i++)for(let a=0;a<K;a++){const q=o+i*(K+1)+a;g.i.push(q,q+1,q+K+1,q+1,q+K+2,q+K+1)}
    /* πλευρικοί τοίχοι κάτω από την αψίδα + λάμπες */
    [-1,1].forEach(sd=>{const o2=g.p.length/3;for(let i=tun[0];i<=tun[1];i++){const j=i%N,P=pts[j],Nr=nrm[j];g.v([P[0]+Nr[0]*Rr*sd,0,P[1]+Nr[1]*Rr*sd],[-Nr[0]*sd,0,-Nr[1]*sd],[.4,.4,.44],20,[0,0]);g.v([P[0]+Nr[0]*Rr*sd,H0,P[1]+Nr[1]*Rr*sd],[-Nr[0]*sd,0,-Nr[1]*sd],[.52,.52,.56],20,[0,0])}
      for(let i=0;i<m;i++){const q=o2+i*2;g.i.push(q,q+1,q+2,q+1,q+3,q+2)}});
    for(let i=tun[0]+3;i<tun[1];i+=10){const j=i%N,P=pts[j],Nr=nrm[j];[-1,1].forEach(sd=>G.box(g,P[0]+Nr[0]*sd*5.2,H0+Rr*.62*.9,P[1]+Nr[1]*sd*5.2,1.2,.12,.5,[1,.96,.8],4))}
    /* πύλες */
    [tun[0],tun[1]].forEach(i=>{const j=i%N,P=pts[j],Nr=nrm[j],T0=tan[j];[-1,1].forEach(sd=>G.box(g,P[0]+Nr[0]*sd*(Rr+1.2),3.4,P[1]+Nr[1]*sd*(Rr+1.2),2.2,6.8,2.2,[.42,.42,.46],20));G.box(g,P[0],H0+Rr*.62+1.1,P[1],Rr*2+4,1.6,2.2,[.86,.12,.18],20)})}
  push();
  /* εκκίνηση: γραμμή, αψίδα, εξέδρα */
  {const P=pts[0],T0=tan[0],Nr=nrm[0];
    for(let a=0;a<14;a++)for(let b=0;b<3;b++){const u=-W+a,v=(b-1)*.8,c=(a+b)%2?[.95,.95,.95]:[.05,.05,.06];
      const q=(uu,vv)=>[P[0]+Nr[0]*uu+T0[0]*vv,.02,P[1]+Nr[1]*uu+T0[1]*vv],o=g.p.length/3;[q(u,v-.4),q(u+1,v-.4),q(u+1,v+.4),q(u,v+.4)].forEach(p=>g.v(p,[0,1,0],c,20,[0,0]));g.i.push(o,o+2,o+1,o,o+3,o+2)}
    [-1,1].forEach(sd=>G.box(g,P[0]+Nr[0]*sd*(W+1.8),3.6,P[1]+Nr[1]*sd*(W+1.8),.8,7.2,.8,[.85,.86,.9],20));
    for(let a=0;a<18;a++)G.box(g,P[0]+Nr[0]*(-W-1.2+a*(2*W+2.4)/17),7.4,P[1]+Nr[1]*(-W-1.2+a*(2*W+2.4)/17),(2*W+2.4)/17+.02,1.6,.5,a%2?[.95,.95,.95]:[.86,.12,.18],20);
    /* εξέδρα θεατών */
    const base=[P[0]+Nr[0]*(W+16)+T0[0]*18,P[1]+Nr[1]*(W+16)+T0[1]*18];
    for(let row=0;row<4;row++)for(let k=0;k<26;k++){const t=-22+k*1.6,c=[.2+R()*.8,.2+R()*.8,.2+R()*.8];
      G.box(g,P[0]+Nr[0]*(W+14+row*1.7)+T0[0]*t,1+row*.9,P[1]+Nr[1]*(W+14+row*1.7)+T0[1]*t,.7,.7,.7,c,20)}
    for(let row=0;row<4;row++)for(let k=0;k<2;k++)G.box(g,P[0]+Nr[0]*(W+14+row*1.7)+T0[0]*3,.4+row*.9,P[1]+Nr[1]*(W+14+row*1.7)+T0[1]*3,1.2,.8+row*.9,42,[.55,.56,.6],20);
    chk()}
  /* πινακίδες στις στροφές */
  for(let i=0;i<N;i+=1){if(Math.abs(T.curv[i])>.016&&Math.abs(T.curv[(i+N-6)%N])<.016&&Math.abs(T.curv[(i+N-20)%N])<.016){const j=(i+N-30)%N,P=pts[j],Nr=nrm[j],sd=T.curv[i]>0?-1:1;
    for(let q=0;q<3;q++){const jj=(j+q*3)%N,Pq=pts[jj],Nq=nrm[jj];G.box(g,Pq[0]+Nq[0]*sd*(W+4.6),1.5,Pq[1]+Nq[1]*sd*(W+4.6),.25,2.4,.25,[.3,.3,.32],20);G.box(g,Pq[0]+Nq[0]*sd*(W+4.5),2.3,Pq[1]+Nq[1]*sd*(W+4.5),.3,1.4,1.4,q%2?[.08,.08,.1]:[1,.78,.1],20)}}}
  push();
  /* δέντρα */
  const nearTrack=(x,z,r)=>{for(let i=0;i<N;i+=2){const dx=pts[i][0]-x,dz=pts[i][1]-z;if(dx*dx+dz*dz<r*r)return true}return false};
  let bx0=1e9,bx1=-1e9,bz0=1e9,bz1=-1e9;pts.forEach(p=>{bx0=Math.min(bx0,p[0]);bx1=Math.max(bx1,p[0]);bz0=Math.min(bz0,p[1]);bz1=Math.max(bz1,p[1])});
  let cnt=0,tries=0;while(cnt<260&&tries<6000){tries++;const x=bx0-90+R()*(bx1-bx0+180),z=bz0-90+R()*(bz1-bz0+180);
    if(nearTrack(x,z,W+9+R()*8)||Math.hypot(x-pts[0][0],z-pts[0][1])<45)continue;cnt++;
    const s=.8+R()*1.1,gc=[.1+R()*.08,.34+R()*.18,.12+R()*.06];
    if(R()<.65){G.cyl(g,[x,0,z],[x,2*s,z],.3*s,.38*s,[.36,.24,.14],20,6);G.cyl(g,[x,1.6*s,z],[x,5.2*s,z],2.1*s,.05,gc,20,7);G.cyl(g,[x,3.8*s,z],[x,7.4*s,z],1.5*s,.05,gc.map(v=>v*1.1),20,7)}
    else{G.cyl(g,[x,0,z],[x,2.4*s,z],.28*s,.36*s,[.38,.26,.15],20,6);G.sphere(g,x,3.7*s,z,1.9*s,1.7*s,1.9*s,[gc[0]*1.2,gc[1]*1.15,gc[2]],20,6)}
    chk()}
  /* βράχια */
  for(let k=0;k<50;k++){const x=bx0-70+R()*(bx1-bx0+140),z=bz0-70+R()*(bz1-bz0+140);if(nearTrack(x,z,W+6))continue;const s=.5+R()*1.6;G.sphere(g,x,.3*s,z,1.4*s,.8*s,1.1*s,[.5,.5,.52],20,5)}
  push();
  /* βουνά και σύννεφα */
  const cx=(bx0+bx1)/2,cz=(bz0+bz1)/2;
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2+R()*.2,r=640+R()*180,h=110+R()*170,col=[.36+R()*.12,.42+R()*.1,.5+R()*.1];
    G.cyl(g,[cx+Math.cos(a)*r,-5,cz+Math.sin(a)*r],[cx+Math.cos(a)*r,h,cz+Math.sin(a)*r],120+R()*110,.5,col,19.7,7)}
  for(let i=0;i<14;i++){const a=R()*Math.PI*2,r=120+R()*620,y=140+R()*90,s=26+R()*34;[[0,0,1],[.8,.1,.7],[-.8,0,.8],[.2,.3,.6]].forEach(q=>G.sphere(g,cx+Math.cos(a)*r+q[0]*s,y+q[1]*s*.3,cz+Math.sin(a)*r+q[2]*s*.4,s*q[2],s*.32*q[2],s*q[2]*.8,[1,1,1],19.7,6))}
  push();
  /* ουρανός */
  const sg=new G.Geo();G.sphere(sg,0,0,0,460,460,460,[1,1,1],23,10);parts.push({g:sg,sky:true});
  return parts;
}

/* ============ ΠΑΙΧΝΙΔΙ ============ */
const GOLD=28,SILVER=35;
const fmt=t=>{const q=Math.round(t*10),m=Math.floor(q/600),r=(q-m*600)/10;return m+":"+(r<10?"0":"")+r.toFixed(1)};
let G=null;
function start(opts){
  opts=opts||{};if(G){return}
  const P=opts.profile||{},T=makeTrack();let parts=null;
  const root=document.createElement("div");root.id="rideov";root.innerHTML=`
<style>
#rideov{position:fixed;inset:0;z-index:99999;background:#9dd3f5;touch-action:none;-webkit-user-select:none;user-select:none;font:600 14px system-ui,-apple-system,sans-serif;color:#fff;overflow:hidden}
#rideov .g3c{position:absolute;inset:0;width:100%;height:100%;display:block}
#rideov .hd{position:absolute;pointer-events:none;text-shadow:0 2px 8px rgba(0,0,0,.65)}
#rv-nt{left:max(18px,env(safe-area-inset-left,0px));top:10px;font-size:11px;letter-spacing:.1em;width:220px}
#rv-nt .nbar{height:12px;border-radius:6px;background:rgba(255,255,255,.28);overflow:hidden;margin:3px 0 6px}#rv-nt .nbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3b82ff,#7de3ff)}
#rv-nt.lk .nbar i{background:#888}#rv-dr{font-size:12px;font-weight:700}#rv-tl{font-size:10px;opacity:.9;margin-top:3px;letter-spacing:0;font-variant-numeric:tabular-nums}
#rv-pr{position:relative;width:210px;height:10px;border-radius:5px;background:rgba(255,255,255,.3);margin:7px auto 0}#rv-pr i{display:block;height:100%;width:0;border-radius:5px;background:linear-gradient(90deg,#19e6c1,#ffd34d)}#rv-pr b{position:absolute;right:-16px;top:-7px;font-size:17px}
#rv-dl{left:50%;bottom:10px;transform:translateX(-50%);width:128px;height:128px}
#rv-sl{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 3deg at 50% 54%,rgba(255,255,255,0) 0 5deg,rgba(255,255,255,.34) 5deg 5.7deg);-webkit-mask-image:radial-gradient(circle at 50% 54%,transparent 34%,#000 88%);mask-image:radial-gradient(circle at 50% 54%,transparent 34%,#000 88%)}
#rv-cm{right:calc(max(16px,env(safe-area-inset-right,0px)) + 104px)}#rv-ct{right:calc(max(16px,env(safe-area-inset-right,0px)) + 156px)}
#rv-wh{position:absolute;left:max(40px,calc(env(safe-area-inset-left,0px) + 24px));bottom:30px;width:140px;height:140px;display:none;pointer-events:none}#rv-wh svg{width:100%;height:100%;filter:drop-shadow(0 3px 8px rgba(0,0,0,.5))}
#rv-hn{left:calc(50% - 144px);bottom:20px;width:56px;height:56px;border-radius:50%}#rv-hn span{font-size:24px}
#rv-nb{right:max(144px,calc(env(safe-area-inset-right,0px) + 134px));bottom:140px;width:90px;height:62px;border-color:rgba(90,160,255,.95);background:rgba(60,120,255,.3);display:none}#rv-nb span{font-size:20px}
#rv-tm{left:50%;top:8px;transform:translateX(-50%);text-align:center;font-size:11px;letter-spacing:.12em}
#rv-tm b{display:block;font-size:38px;line-height:1;font-variant-numeric:tabular-nums}
#rv-tm small{display:block;margin-top:2px;font-size:11px;opacity:.85}
#rv-warn{left:50%;top:82px;transform:translateX(-50%);color:#ff6272;font-size:15px;letter-spacing:.12em;opacity:0;transition:opacity .15s}
#rv-warn.on{opacity:1}
#rv-mm{right:max(16px,env(safe-area-inset-right,0px));top:56px;width:92px;height:92px;border-radius:12px;background:rgba(10,16,32,.4);border:1px solid rgba(255,255,255,.2);position:absolute;pointer-events:none}
.rvb{position:absolute;top:10px;border:1px solid rgba(255,255,255,.25);border-radius:999px;background:rgba(10,16,32,.55);color:#fff;font:700 13px system-ui;padding:8px 12px}
#rv-x{right:max(16px,env(safe-area-inset-right,0px))}
#rv-sn{right:calc(max(16px,env(safe-area-inset-right,0px)) + 52px)}
#rv-vg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 52%,rgba(0,0,0,.55) 100%);opacity:0}
#rv-lz{position:absolute;left:0;top:0;bottom:0;width:46%;touch-action:none}
#rv-jb{position:absolute;width:130px;height:130px;margin:-65px 0 0 -65px;border-radius:50%;border:2px solid rgba(255,255,255,.4);background:rgba(255,255,255,.1);display:none}
#rv-jk{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(25,230,193,.9);box-shadow:0 0 18px rgba(25,230,193,.6)}
#rv-jh{position:absolute;left:max(40px,calc(env(safe-area-inset-left,0px) + 24px));bottom:34px;width:130px;height:130px;border-radius:50%;border:2px dashed rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.7);font-size:22px;pointer-events:none}
.rvp{position:absolute;bottom:26px;border-radius:22px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;font-size:13px;letter-spacing:.1em;touch-action:none;border:2px solid rgba(255,255,255,.5);background:rgba(10,16,32,.28)}
.rvp span{font-size:30px}.rvp.on{transform:scale(.96);background:rgba(255,255,255,.35)}
#rv-pg{right:max(20px,calc(env(safe-area-inset-right,0px) + 10px));width:112px;height:150px;border-color:rgba(25,230,193,.95);background:rgba(25,230,193,.25)}
#rv-pb{right:max(144px,calc(env(safe-area-inset-right,0px) + 134px));width:90px;height:104px;border-color:rgba(255,77,94,.9);background:rgba(255,77,94,.22)}
#rv-cd{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:100px;font-weight:900;text-shadow:0 4px 18px rgba(0,0,0,.6);pointer-events:none;opacity:0}
.rvo{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;text-align:center;background:rgba(6,10,22,.7);backdrop-filter:blur(4px);padding:20px;box-sizing:border-box}
.rvo.on{display:flex}.rvo h1{margin:0 0 6px;font-size:32px}.rvo p{margin:4px 0;color:#c4d0e8;max-width:440px;line-height:1.45}
.rvg{margin-top:14px;border:0;border-radius:14px;background:#19e6c1;color:#04251f;font:800 18px system-ui;padding:13px 32px}.rvg.s{background:rgba(255,255,255,.16);color:#fff;margin-left:8px}
.rvbig{font-size:54px;font-weight:800;font-variant-numeric:tabular-nums;margin:4px 0}
</style>
<div id="rv-h" style="position:absolute;inset:0"></div><div id="rv-vg"></div>
<div id="rv-sl"></div>
<div class="hd" id="rv-nt"><div class="nlb" id="rv-nl">⚡ NITRO</div><div class="nbar"><i id="rv-nf"></i></div><div id="rv-dr">DRIFT 0 m</div><div id="rv-tl"></div></div>
<div class="hd" id="rv-tm">ΧΡΟΝΟΣ<b id="rv-t">0:00.0</b><small id="rv-b"></small><div id="rv-pr"><i></i><b>🏁</b></div></div>
<canvas class="hd" id="rv-dl" width="260" height="260"></canvas>
<div class="hd" id="rv-warn">⚠ ΕΚΤΟΣ ΠΙΣΤΑΣ</div><canvas id="rv-mm" width="184" height="184"></canvas>
<button class="rvb" id="rv-x" aria-label="Έξοδος">✕</button><button class="rvb" id="rv-sn" aria-label="Ήχος">🔊</button><button class="rvb" id="rv-cm" aria-label="Κάμερα">🎥</button><button class="rvb" id="rv-ct" aria-label="Χειρισμός">☸</button>
<div id="rv-cd"></div>
<div id="rv-lz"><div id="rv-jb"><div id="rv-jk"></div></div></div><div id="rv-jh">◀ ▶</div>
<div id="rv-wh"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="#fff" stroke-width="9" opacity=".85"/><circle cx="50" cy="50" r="10" fill="#fff" opacity=".9"/><path d="M50 50L14 62M50 50L86 62M50 50V90" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/><rect x="46" y="4" width="8" height="12" rx="3" fill="#19e6c1"/></svg></div>
<div class="rvp" id="rv-hn"><span>📯</span></div><div class="rvp" id="rv-nb"><span>🔵</span>NITRO</div><div class="rvp" id="rv-pb"><span>🛑</span>ΦΡΕΝΟ</div><div class="rvp" id="rv-pg"><span>⚡</span>ΓΚΑΖΙ</div>
<div class="rvo on" id="rv-ld"><h1>🏁 Go for a ride</h1><p id="rv-lt">Φορτώνω την πίστα…</p></div>
<div class="rvo" id="rv-end"><div style="font-size:50px" id="rv-md">🥇</div><h1 id="rv-et">Τερμάτισες!</h1><div class="rvbig" id="rv-ti">0:00.0</div><p id="rv-ei"></p><div><button class="rvg" id="rv-ag">ΞΑΝΑ</button><button class="rvg s" id="rv-ex">Έξοδος</button></div></div>
<div class="rvo" id="rv-rot"><div style="font-size:60px">📱↻</div><h1>Γύρισε το κινητό οριζόντια</h1><p>Η βόλτα παίζεται σε landscape.</p></div>`;
  document.body.appendChild(root);
  const $=id=>root.querySelector("#"+id);
  const S0=newState(T),s=S0,inp={steer:0,gas:0,brake:0,go:false};
  let auto=!!opts.auto,muted=false,camMode=0,ctl=(()=>{try{return localStorage.getItem('pim_ride_ctl')||'joy'}catch(e){return'joy'}})(),raf=0,closed=false,mount=null,bb={x0:-2.1,x1:2.1,z1:.95};
  const cam={e:[0,3,-8],t:[0,1,0],fov:.84};
  const skid={g:new G3.Geo(),dirty:false};const skSeg=[];let lastW=null;
  const puffs=[],drv={parts:[],s,cam,skid,puffs,ghost:null,rs:Math.min(1,1.25/(window.devicePixelRatio||1)+.15),rsMax:1,tick:null};
  drv.rs=clamp(drv.rs,.6,1);
  const best=(()=>{try{return JSON.parse(localStorage.getItem("pim_ride:"+(P.code||"x"))||"null")}catch(e){return null}})();
  let rec=[],recT=0,ghostI=0,bestT=best&&best.t||0;
  $("rv-b").textContent=bestT?"καλύτερος "+fmt(bestT):"στόχος χρυσό ≤ "+fmt(GOLD);

  /* ήχος */
  let ac=null,eo=null,eo2=null,eg=null,tg=null,wg=null,ns=null;
  const audio=()=>{if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();
    const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;eg=ac.createGain();eg.gain.value=0;lp.connect(eg);eg.connect(ac.destination);
    eo=ac.createOscillator();eo.type="sawtooth";eo.connect(lp);eo.start();eo2=ac.createOscillator();eo2.type="square";const g2=ac.createGain();g2.gain.value=.35;eo2.connect(g2);g2.connect(lp);eo2.start();
    const buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    ns=ac.createBufferSource();ns.buffer=buf;ns.loop=true;const bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=1800;bp.Q.value=2.2;tg=ac.createGain();tg.gain.value=0;ns.connect(bp);bp.connect(tg);tg.connect(ac.destination);
    const bp2=ac.createBiquadFilter();bp2.type="lowpass";bp2.frequency.value=600;wg=ac.createGain();wg.gain.value=0;ns.connect(bp2);bp2.connect(wg);wg.connect(ac.destination);ns.start()}catch(e){ac=null}};
  const beep=(f,d)=>{if(!ac||muted)return;try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.12;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}};
  const thump=()=>{if(!ac||muted)return;try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=70;g.gain.value=.3;o.connect(g);g.connect(ac.destination);o.start();o.frequency.exponentialRampToValueAtTime(28,ac.currentTime+.18);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.2);o.stop(ac.currentTime+.22)}catch(e){}};
  const horn=()=>{audio();if(!ac||muted)return;try{[392,523].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type="square";o.frequency.value=f;g.gain.value=.07;o.connect(g);g.connect(ac.destination);o.start();g.gain.setValueAtTime(.07,ac.currentTime+.3);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.42);o.stop(ac.currentTime+.45)});navigator.vibrate&&navigator.vibrate(30)}catch(e){}};
  const gearOf=v=>Math.min(5,Math.floor(v/8.5));
  const sound=()=>{if(!ac||!eo)return;const v=Math.max(0,s.vF),g=gearOf(v),lo=g*8.5,rpm=clamp(.18+(v-lo)/8.5*.78+(inp.gas>0?.06:0),.12,1);s.rpm=rpm;
    const on=running&&!muted;eo.frequency.value=38+rpm*150+(s.boost?30:0);eo2.frequency.value=19+rpm*75;eg.gain.value=on?(.05+.05*(inp.gas>0?1:.4)):0;
    tg.gain.value=on&&s.skid?clamp(s.slip/8,.1,.32)*.5:0;wg.gain.value=on?clamp(v/44,0,1)*.12+(s.off?.06:0):0};

  /* είσοδος */
  const lz=$("rv-lz"),jb=$("rv-jb"),jk=$("rv-jk"),jh=$("rv-jh");let jid=null,ox=0,oy=0;
  const wh=$("rv-wh"),applyCtl=()=>{wh.style.display=ctl==="wheel"?"block":"none";jh.style.display=ctl==="wheel"?"none":"flex";$("rv-ct").textContent=ctl==="wheel"?"🕹":"☸"};applyCtl();
  $("rv-ct").onclick=()=>{ctl=ctl==="wheel"?"joy":"wheel";try{localStorage.setItem("pim_ride_ctl",ctl)}catch(e){}applyCtl()};
  let wc=null;const wheelSteer=e=>{const dx=e.clientX-wc[0],dy=e.clientY-wc[1],m=Math.hypot(dx,dy);if(m<14){inp.steer=0;return}const a=Math.atan2(dx,-dy);inp.steer=clamp(a/1.0,-1,1);wh.firstElementChild.style.transform=`rotate(${inp.steer*95}deg)`};
  lz.addEventListener("pointerdown",e=>{if(jid!==null)return;jid=e.pointerId;lz.setPointerCapture(jid);e.preventDefault();
    if(ctl==="wheel"){const r=wh.getBoundingClientRect();wc=[r.left+r.width/2,r.top+r.height/2];wheelSteer(e);return}
    ox=e.clientX;oy=e.clientY;jb.style.display="block";jb.style.left=ox+"px";jb.style.top=oy+"px";jk.style.transform="translate(0,0)";jh.style.opacity=0});
  lz.addEventListener("pointermove",e=>{if(e.pointerId!==jid)return;if(ctl==="wheel"){wheelSteer(e);return}let dx=e.clientX-ox,dy=e.clientY-oy;const m=Math.hypot(dx,dy);if(m>55){dx*=55/m;dy*=55/m}jk.style.transform=`translate(${dx}px,${dy}px)`;const x=clamp(dx/55*1.15,-1,1);inp.steer=Math.sign(x)*Math.pow(Math.abs(x),1.3)});
  const jup=e=>{if(e.pointerId!==jid)return;jid=null;inp.steer=0;jb.style.display="none";jh.style.opacity=1;wh.firstElementChild.style.transform="rotate(0deg)"};lz.addEventListener("pointerup",jup);lz.addEventListener("pointercancel",jup);
  const pad=(id,k)=>{const el=$(id);el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);inp[k]=1;el.classList.add("on");e.preventDefault()});const off=()=>{inp[k]=0;el.classList.remove("on")};el.addEventListener("pointerup",off);el.addEventListener("pointercancel",off)};
  pad("rv-pg","gas");pad("rv-pb","brake");pad("rv-nb","nitro");
  $("rv-hn").addEventListener("pointerdown",e=>{e.preventDefault();horn()});
  $("rv-cm").onclick=()=>{camMode=(camMode+1)%3;$("rv-cm").textContent=["🎥","🔭","🚘"][camMode]};
  const keys={},kb=()=>{const l=keys.ArrowLeft||keys.a||keys.A,r=keys.ArrowRight||keys.d||keys.D;if(l||r||keys._w)inp.steer=(r?1:0)-(l?1:0);keys._w=!!(l||r);
    if(keys.ArrowUp||keys.w||keys.W)inp.gas=1;else if(!$("rv-pg").classList.contains("on"))inp.gas=0;
    if(keys.ArrowDown||keys.s||keys.S||keys[" "])inp.brake=1;else if(!$("rv-pb").classList.contains("on"))inp.brake=0};
  const kd=e=>{if(e.key==="p"||e.key==="P"){auto=!auto;return}if(e.key==="h"||e.key==="H"){horn();return}if(e.key==="n"||e.key==="N"){inp.nitro=1;return}if(e.key==="c"||e.key==="C"){$("rv-cm").onclick();return}keys[e.key]=true;kb();if(e.key===" "||e.key.startsWith("Arrow"))e.preventDefault()},ku=e=>{keys[e.key]=false;if(e.key==="n"||e.key==="N")inp.nitro=0;kb()};
  addEventListener("keydown",kd);addEventListener("keyup",ku);
  $("rv-sn").onclick=()=>{muted=!muted;$("rv-sn").textContent=muted?"🔇":"🔊"};

  /* κίνηση καμερας + εφέ */
  let camP=null,camH=s.h,shk=0,running=false,gstate="ld",cdT=0,rsAcc=0;const rr=rnd(7);
  const spawnPuff=(x,z,c,a,r)=>{if(puffs.length>=26)puffs.shift();puffs.push({x,y:.25,z,vy:.7+rr()*.8,vx:(rr()-.5)*1.2,vz:(rr()-.5)*1.2,r,gr:1.8+rr()*1.4,a,a0:a,c,life:0,max:.9+rr()*.5})};
  const addSkid=()=>{const wx=bb.x0*.62,hz=Math.max(.7,bb.z1*.82),sn=Math.sin(s.h),cs=Math.cos(s.h);
    const pL=[s.x+sn*wx+cs*hz,s.z+cs*wx-sn*hz],pR=[s.x+sn*wx-cs*hz,s.z+cs*wx+sn*hz];
    if(lastW&&s.skid){[[lastW[0],pL],[lastW[1],pR]].forEach(([a,b])=>{const dx=b[0]-a[0],dz=b[1]-a[1],m=Math.hypot(dx,dz)||1,nx=-dz/m*.18,nz=dx/m*.18;skSeg.push([a[0]-nx,a[1]-nz,a[0]+nx,a[1]+nz,b[0]+nx,b[1]+nz,b[0]-nx,b[1]-nz,clamp(s.slip/6,.35,1)])});if(skSeg.length>2400)skSeg.splice(0,skSeg.length-2400);skid.dirty=true;skid.pend=true}
    lastW=s.skid?[pL,pR]:null};
  const rebuildSkid=()=>{if(!skid.pend)return;skid.pend=false;const g=new G3.Geo();skSeg.forEach(q=>{const o=g.p.length/3;[[0,1],[2,3],[4,5],[6,7]].forEach(([a,b],i)=>g.v([q[a*2],.022,q[a*2+1]],[0,1,0],[0,0,0],24,[q[8],0]));g.i.push(o,o+1,o+2,o,o+2,o+3)});skid.g=g;skid.dirty=true};
  const nitroOK=!!opts.nitro;$("rv-nt").classList.toggle("lk",!nitroOK);$("rv-nl").textContent=nitroOK?"⚡ NITRO":"🔒 NITRO · αξεσουάρ Twin-Turbo";$("rv-nb").style.display=nitroOK?"flex":"none";
  const dl=$("rv-dl"),dx2=dl.getContext("2d");
  const drawDial=()=>{const c=dx2,S=260,cx=130,cy=128,a0=.75*Math.PI,a1=2.25*Math.PI,kmax=180;c.clearRect(0,0,S,S);
    c.fillStyle="rgba(8,14,30,.6)";c.beginPath();c.arc(cx,cy,120,0,7);c.fill();c.lineWidth=4;c.strokeStyle="rgba(255,255,255,.3)";c.stroke();
    const rp=clamp(s.rpm||.15,0,1);c.lineWidth=9;c.lineCap="round";c.strokeStyle=rp>.86?"#ff4d5e":"#19e6c1";c.beginPath();c.arc(cx,cy,109,a0,a0+(a1-a0)*rp);c.stroke();
    c.textAlign="center";c.textBaseline="middle";
    for(let k=0;k<=kmax;k+=20){const a=a0+(a1-a0)*k/kmax,big=k%40===0;c.lineWidth=big?4:2;c.strokeStyle="#fff";c.beginPath();c.moveTo(cx+Math.cos(a)*92,cy+Math.sin(a)*92);c.lineTo(cx+Math.cos(a)*(big?76:83),cy+Math.sin(a)*(big?76:83));c.stroke();
      if(big&&k>0){c.fillStyle="#fff";c.font="700 19px system-ui";c.fillText(k,cx+Math.cos(a)*60,cy+Math.sin(a)*60)}}
    const kmh=clamp(Math.abs(s.vF)*3.6,0,kmax*1.04),an=a0+(a1-a0)*kmh/kmax;
    c.strokeStyle="#ff4d5e";c.lineWidth=5;c.beginPath();c.moveTo(cx-Math.cos(an)*13,cy-Math.sin(an)*13);c.lineTo(cx+Math.cos(an)*86,cy+Math.sin(an)*86);c.stroke();
    c.fillStyle="#fff";c.beginPath();c.arc(cx,cy,8,0,7);c.fill();
    c.font="800 38px system-ui";c.fillText(Math.round(kmh),cx,cy+46);c.font="600 14px system-ui";c.fillStyle="#cfe";c.fillText("km/h  ·  "+(s.vF<-.5?"R":s.vF<.5?"N":(Math.min(5,Math.floor(s.vF/8.5))+1)+"η"),cx,cy+72)};
  const mmC=$("rv-mm"),mx=mmC.getContext("2d"),mmBG=document.createElement("canvas");mmBG.width=mmBG.height=184;
  let mb={x0:1e9,x1:-1e9,z0:1e9,z1:-1e9};T.pts.forEach(p=>{mb.x0=Math.min(mb.x0,p[0]);mb.x1=Math.max(mb.x1,p[0]);mb.z0=Math.min(mb.z0,p[1]);mb.z1=Math.max(mb.z1,p[1])});
  const msc=Math.min(152/(mb.x1-mb.x0),152/(mb.z1-mb.z0)),mof=[16+(152-(mb.x1-mb.x0)*msc)/2,16+(152-(mb.z1-mb.z0)*msc)/2],mp=(x,z)=>[mof[0]+(x-mb.x0)*msc,mof[1]+(z-mb.z0)*msc];
  {const c=mmBG.getContext("2d");c.lineWidth=7;c.lineJoin="round";c.strokeStyle="rgba(255,255,255,.9)";c.beginPath();T.pts.forEach((p,i)=>{const q=mp(p[0],p[1]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.stroke()}

  const finish=()=>{running=false;gstate="end";const t=s.t,med=t<=GOLD?"🥇":t<=SILVER?"🥈":"🥉";let info="Τελική ταχύτητα "+Math.round(s.top*3.6)+" km/h · Drift "+Math.round(s.driftD)+" m"+(s.driftD>=250?" 🌀":"")+" · 🥇 ≤ "+fmt(GOLD)+" · 🥈 ≤ "+fmt(SILVER);
    const nb=!best||t<best.t;if(nb){try{localStorage.setItem("pim_ride:"+(P.code||"x"),JSON.stringify({t,rec:rec.filter((_,i)=>i%1===0),med}))}catch(e){}bestT=t;info="🏆 Νέο ρεκόρ! "+info}
    let xpTxt="";try{if(opts.onFinish){const r=opts.onFinish({t,med,top:s.top,record:nb});if(r)xpTxt=r}}catch(e){}
    $("rv-md").textContent=med;$("rv-ti").textContent=fmt(t);$("rv-ei").innerHTML=info+(xpTxt?"<br><b>"+xpTxt+"</b>":"");$("rv-end").classList.add("on");window.__ride_res={t,top:s.top}};
  const reset=()=>{Object.assign(s,newState(T));inp.go=false;rec=[];recT=0;ghostI=0;skSeg.length=0;skid.g=new G3.Geo();skid.dirty=true;lastW=null;puffs.length=0;camP=null;
    const b=best&&best.rec&&best.rec.length?best:null;drv.ghost=b?{x:b.rec[0][0],y:0,z:b.rec[0][1],h:b.rec[0][2]}:null;
    $("rv-end").classList.remove("on");countdown()};
  const countdown=()=>{gstate="cd";running=false;const el=$("rv-cd");let n=3;el.style.opacity=1;audio();if(ac&&ac.state==="suspended")ac.resume();
    (function tick(){if(closed)return;if(n>0){el.textContent=n;beep(520,.2);n--;setTimeout(tick,700)}else{el.textContent="GO!";beep(880,.4);running=true;inp.go=true;gstate="run";setTimeout(()=>{el.style.opacity=0},600)}})()};
  $("rv-ag").onclick=reset;
  const close=()=>{if(closed)return;closed=true;cancelAnimationFrame(raf);removeEventListener("keydown",kd);removeEventListener("keyup",ku);removeEventListener("resize",resize);try{mount&&mount.destroy()}catch(e){}try{ac&&ac.close()}catch(e){}try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}root.remove();G=null;try{opts.onExit&&opts.onExit()}catch(e){}};
  $("rv-x").onclick=close;$("rv-ex").onclick=close;
  const resize=()=>{$("rv-rot").classList.toggle("on",innerHeight>innerWidth*1.05&&matchMedia("(pointer:coarse)").matches)};addEventListener("resize",resize);resize();
  try{const e=document.documentElement;if(e.requestFullscreen&&!document.fullscreenElement)e.requestFullscreen().then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch(_){}}).catch(()=>{})}catch(_){}

  /* βρόχος παιχνιδιού: σταθερό βήμα φυσικής 1/60 */
  let acc=0;
  drv.tick=dt=>{
    if(!$("rv-rot").classList.contains("on")){
      acc+=dt;let n=0;
      while(acc>=1/60&&n<4){acc-=1/60;n++;
        const i=auto?autoInput(s,T,.5):inp;if(auto)i.go=inp.go;
        const ev=running?step(s,i,1/60,T):step(s,{steer:0,gas:0,brake:0,go:false},1/60,T);
        if(ev==="wall"){shk=Math.max(shk,s.hit);thump();try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}for(let k=0;k<3;k++)spawnPuff(s.x,s.z,[1,.8,.4],.6,.5)}
        if(ev==="finish")finish();
        if(running&&s.started){recT+=1/60;if(recT>=.05){recT-=.05;rec.push([+s.x.toFixed(2),+s.z.toFixed(2),+s.h.toFixed(3)])}}
      }
      if(n>=4)acc=0;
    }
    /* ύψος, κλίση, αναρτήσεις */
    s.pitch+=(clamp(s.aL*.0032,-.07,.07)-s.pitch)*Math.min(1,dt*7);s.roll+=(clamp(-s.lat*.012-s.steer*s.vF*.0016,-.09,.09)-s.roll)*Math.min(1,dt*7);
    s.y=s.off?Math.sin(performance.now()*.05)*.025*clamp(s.vF/12,0,1):0;
    /* κάμερα */
    const sl=Math.atan2(s.lat,Math.max(2,s.vF)),th=s.h-clamp(sl,-.5,.5)*.5;camH+=wrapPi(th-camH)*Math.min(1,dt*(3.5+Math.abs(sl)*3));
    const v=Math.max(0,s.vF),kk=clamp((drv.len||4.2)/4.2,.9,2.4),df=camMode===1?1.6:1,dist=(4.7+v*.03)*kk*df,hgt=(1.75+v*.006)*(.75+.25*kk)*(camMode===1?1.5:1),fx=Math.sin(camH),fz=Math.cos(camH);
    const tgt=[s.x-fx*dist,hgt,s.z-fz*dist];if(!camP)camP=tgt.slice();const k=1-Math.exp(-dt*(8-clamp(v/10,0,3)));camP[0]+=(tgt[0]-camP[0])*k;camP[1]+=(tgt[1]-camP[1])*k;camP[2]+=(tgt[2]-camP[2])*k;
    shk=Math.max(0,shk-dt*2.2);const am=(clamp(v/44,0,1)*.012+(s.off?clamp(v/15,0,1)*.045:0)+shk*.18),tt=performance.now()*.001;
    cam.e=[camP[0]+(Math.sin(tt*37)*am),camP[1]+Math.sin(tt*43)*am,camP[2]+Math.sin(tt*31)*am];
    cam.t=[s.x+Math.sin(camH)*6,.95,s.z+Math.cos(camH)*6];
    if(camMode===2){const L=drv.len||4.2,hx=Math.sin(s.h),hz=Math.cos(s.h);cam.e=[s.x+hx*L*.1+Math.sin(tt*37)*am,(1.05*(.7+.3*kk))+Math.sin(tt*43)*am,s.z+hz*L*.1+Math.sin(tt*31)*am];cam.t=[s.x+hx*30,.85,s.z+hz*30]}
    const tf=(camMode===2?.92:.8)+.3*clamp(v/44,0,1)+(s.boost?.16:0);cam.fov+=(tf-cam.fov)*Math.min(1,dt*3);
    /* σημάδια λάστιχων, καπνός */
    addSkid();rsAcc+=dt;if(rsAcc>.25){rsAcc=0;rebuildSkid()}
    const sn=Math.sin(s.h),cs=Math.cos(s.h);
    if(s.skid&&Math.random()<.7){const hz=Math.max(.7,bb.z1*.82);[-1,1].forEach(q=>spawnPuff(s.x+sn*bb.x0*.62+cs*hz*q,s.z+cs*bb.x0*.62-sn*hz*q,[.82,.82,.84],.42,.7))}
    if(s.off&&v>5&&Math.random()<.6)spawnPuff(s.x+sn*bb.x0*.6,s.z+cs*bb.x0*.6,[.48,.4,.26],.5,.8);
    if(s.boost){const hz=Math.max(.5,bb.z1*.5);[-1,1].forEach(q=>spawnPuff(s.x+sn*bb.x0+cs*hz*q*.6,s.z+cs*bb.x0-sn*hz*q*.6,[.35,.62,1],.8,.55))}
    if(running&&inp.gas>0&&v<4&&Math.random()<.4)spawnPuff(s.x+sn*bb.x0,s.z+cs*bb.x0,[.8,.8,.82],.3,.5);
    for(let i=puffs.length-1;i>=0;i--){const q=puffs[i];q.life+=dt;if(q.life>q.max){puffs.splice(i,1);continue}q.y+=q.vy*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.r+=q.gr*dt;q.a=q.a0*(1-q.life/q.max)}
    /* φάντασμα */
    if(drv.ghost&&best&&best.rec&&best.rec.length&&running&&s.started){const f=s.t/.05,i=Math.min(best.rec.length-1,Math.floor(f)),j=Math.min(best.rec.length-1,i+1),u=f-Math.floor(f),a=best.rec[i],b=best.rec[j];if(s.t>best.t+.5)drv.ghost=null;else drv.ghost={x:a[0]+(b[0]-a[0])*u,y:0,z:a[1]+(b[1]-a[1])*u,h:a[2]+wrapPi(b[2]-a[2])*u}}
    /* HUD */
    $("rv-t").textContent=fmt(s.t);$("rv-warn").classList.toggle("on",s.off&&running);
    $("rv-vg").style.opacity=clamp((v-26)/18,0,1)*.8;$("rv-sl").style.opacity=clamp((v-27)/16,0,1)*.7+(s.boost?.3:0);
    $("rv-pr").firstElementChild.style.width=Math.round(clamp(s.prog/N,0,1)*100)+"%";
    $("rv-nf").style.width=Math.round(s.nitro*100)+"%";$("rv-dr").textContent="DRIFT "+Math.round(s.driftD)+" m";
    $("rv-tl").textContent="u "+Math.abs(s.vF).toFixed(0)+" m/s · α "+s.aL.toFixed(1)+" m/s² · x "+(Math.max(0,s.prog)*T.SP).toFixed(0)+" m";
    drawDial();
    mx.clearRect(0,0,184,184);mx.drawImage(mmBG,0,0);const q=mp(s.x,s.z);mx.fillStyle="#ff4d5e";mx.beginPath();mx.arc(q[0],q[1],7,0,7);mx.fill();
    if(drv.ghost){const g2=mp(drv.ghost.x,drv.ghost.z);mx.fillStyle="rgba(120,200,255,.9)";mx.beginPath();mx.arc(g2[0],g2[1],5,0,7);mx.fill()}
    sound();
  };

  /* φόρτωση κόσμου και οχήματος */
  const go=()=>{
    try{parts=buildWorld(T,G3)}catch(e){$("rv-lt").textContent="Σφάλμα φόρτωσης πίστας";console.error(e);return}
    drv.parts=parts;Object.assign(s,newState(T));
    const sel=opts.sel||{t:"rally",a:[]};
    const mnt=()=>{try{mount=G3.mount($("rv-h"),sel,opts.color||"#d8323a",opts.num||"7",{co:opts.co||null,dr:opts.dr||null,drive:drv,still:1,onReady:b=>{if(b){bb=b;drv.len=b.x1-b.x0}$("rv-ld").classList.remove("on");countdown()}});
      if(!mount){$("rv-lt").textContent="Η συσκευή δεν υποστηρίζει WebGL";return}
      if(G3.GLBT[sel.t]==null){$("rv-ld").classList.remove("on");countdown()}}catch(e){$("rv-lt").textContent="Σφάλμα: "+e;console.error(e)}};
    mnt();if(drv.len)bb={x0:-drv.len/2,x1:drv.len/2,z1:.95*Math.max(.9,drv.len/4.2)};
    const b=best&&best.rec&&best.rec.length?best:null;if(b)drv.ghost={x:b.rec[0][0],y:0,z:b.rec[0][1],h:b.rec[0][2]};
  };
  G={close,state:s,inp,drv,T,setAuto:v=>{auto=v},finish};
  setTimeout(go,30);
  return G;
}
window.RIDE={start,GOLD,SILVER,fmt,get cur(){return G}};
})();

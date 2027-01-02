/* Νέα Τρίγλια, ανοιχτός κόσμος. Βάση: δρόμοι, έδαφος, στερεά, φόρτωση σε κομμάτια, φυσική με άλματα και λούπινγκ */
(()=>{"use strict";
const PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,sgn=x=>x<0?-1:1,wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a},hyp=Math.hypot;
const rnd=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const TX=1024,HS=1024,CS=128;
function makeMap(){const Q=rnd(1922),T=window.TRI,roads=[],dirt=[],coast=z=>-912+16*Math.sin(z/170+1)+6*Math.sin(z/61);
  const res=(P,closed,st)=>{const o=[];let c=0;const n=P.length;for(let i=0;i<(closed?n:n-1);i++){const a=P[i],b=P[(i+1)%n],L=hyp(b[0]-a[0],b[1]-a[1]);while(c<L){const t=c/L;o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);c+=st}c-=L}if(!closed)o.push(P[n-1]);return o};
  const chk=(P,k,closed)=>{for(;k--;){const o=closed?[]:[P[0]],n=P.length;for(let i=0;i<(closed?n:n-1);i++){const a=P[i],b=P[(i+1)%n],L=hyp(b[0]-a[0],b[1]-a[1]),t=Math.min(.25,7/L);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],[b[0]+(a[0]-b[0])*t,b[1]+(a[1]-b[1])*t])}if(!closed)o.push(P[P.length-1]);P=o}return P};
  const tang=(p,closed)=>p.map((_,i)=>{const n=p.length,a=p[closed?(i+n-1)%n:Math.max(0,i-1)],b=p[closed?(i+1)%n:Math.min(n-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
  const mk=(n,hw,P,o)=>{const p=res(chk(P,2),0,3);return Object.assign({n,hw,pts:p,tan:tang(p)},o)};
  const RUR=["Σωζόπολης","Ελαιώνων"];
  T.R.forEach(([n,hw,P])=>roads.push(mk(n,hw,P.map(p=>[cl(p[0],-1020,1020),cl(p[1],-1020,1020)]),{main:hw>4.1,rur:RUR.includes(n)})));T.D.forEach(([n,hw,P])=>dirt.push(mk(n,hw,P,{dirt:1})));
  /* η πίστα: κλειστή γραμμή ανά 3 m */
  const trk=res(chk(T.T,3,1),1,3),trt=tang(trk,1);
  /* πάνω σε δρόμο η πίστα ακολουθεί τον άξονά του */
  for(let r=0;r<2;r++){trk.forEach((p,i)=>{let m=36,b=null;for(const R of roads){const D=(R.hw+1.5)**2;for(let j=0;j<R.pts.length;j++){const q=R.pts[j],d=(q[0]-p[0])**2+(q[1]-p[1])**2;if(d<m&&d<D&&Math.abs(R.tan[j][0]*trt[i][0]+R.tan[j][1]*trt[i][1])>.95){m=d;b=[q,R.tan[j]]}}}if(b){const u=(p[0]-b[0][0])*-b[1][1]+(p[1]-b[0][1])*b[1][0];p[0]+=b[1][1]*u*.9;p[1]-=b[1][0]*u*.9}});for(let k=0;k<4;k++){const c=trk.map(p=>p.slice()),n=c.length;trk.forEach((p,i)=>{const a=c[(i+n-1)%n],b=c[(i+1)%n];p[0]=c[i][0]*.5+(a[0]+b[0])*.25;p[1]=c[i][1]*.5+(a[1]+b[1])*.25})}}
  tang(trk,1).forEach((t,i)=>trt[i]=t);const cv=trt.map((_,i)=>{const n=trt.length,a=trt[(i+n-5)%n],b=trt[(i+5)%n];return Math.abs(wrap(Math.atan2(b[0],b[1])-Math.atan2(a[0],a[1])))}),cvm=cv.map((_,i)=>{let m=0;for(let k=-5;k<=7;k++)m=Math.max(m,cv[(i+k+cv.length)%cv.length]);return m});
  const inV=p=>p[0]<470&&p[0]>-640&&p[1]<745&&p[1]>-940;
  const field=(L,ext,flt)=>{const E=new Float32Array(TX*TX).fill(99),tmp=new Float32Array(TX*TX),Kk=5;L.forEach(R=>{const p=R.pts,n=p.length,mr=R.hw+ext;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;p.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const g=v=>cl(Math.floor((v+HS)/2),0,TX-1),I0=g(x0-mr),I1=g(x1+mr),J0=g(y0-mr),J1=g(y1+mr);for(let j=J0;j<=J1;j++)tmp.fill(1e9,j*TX+I0,j*TX+I1+1);
    for(let s=0;s<n-1;s+=1){const a=p[s],b=p[s+1];if(flt&&!flt(a))continue;const dx=b[0]-a[0],dz=b[1]-a[1],LL=dx*dx+dz*dz||1,i0=g(Math.min(a[0],b[0])-mr),i1=g(Math.max(a[0],b[0])+mr),j0=g(Math.min(a[1],b[1])-mr),j1=g(Math.max(a[1],b[1])+mr);for(let j=j0;j<=j1;j++){const z=(j+.5)*2-HS-a[1];for(let i=i0;i<=i1;i++){const x=(i+.5)*2-HS-a[0],t=cl((x*dx+z*dz)/LL,0,1),u=x-t*dx,w=z-t*dz,d=u*u+w*w,q=j*TX+i;if(d<tmp[q])tmp[q]=d}}}
    for(let j=J0;j<=J1;j++)for(let i=I0;i<=I1;i++){const q=j*TX+i;if(tmp[q]<1e8){const d=Math.sqrt(tmp[q])-R.hw,e=E[q],h=Math.max(Kk-Math.abs(d-e),0)/Kk;E[q]=Math.min(d,e)-h*h*Kk*.25}}});return E};
  const EA=field(roads,22),ED=field(dirt,14),EV=field(roads.filter(R=>!R.rur),36,inV),EM=field(roads.filter(R=>/Μεγάλου|Βίτσι|Σωζόπολης/.test(R.n)),4);
  const HU=[[-751,-942],[-227,-920],[-210,-618],[80,-586],[166,-820],[638,-669],[610,-487],[502,-88],[478,71],[502,240],[240,832],[-227,798],[-375,548],[-427,230],[-495,71],[-552,-191],[-774,-373],[-865,-567],[-865,-874]],inH=(x,z)=>{let c=false;for(let i=0,j=HU.length-1;i<HU.length;j=i++){const a=HU[i],b=HU[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};for(let j=0;j<TX;j++)for(let i=0;i<TX;i++){const q=j*TX+i;if(EV[q]>=34&&inH((i+.5)*2-HS,(j+.5)*2-HS))EV[q]=33}
  const smp=F=>(x,z)=>{const u=cl((x+HS)/2-.5,0,TX-1.001),v=cl((z+HS)/2-.5,0,TX-1.001),i=u|0,j=v|0,a=u-i,b=v-j,q=j*TX+i;return(F[q]*(1-a)+F[q+1]*a)*(1-b)+(F[q+TX]*(1-a)+F[q+TX+1]*a)*b};
  const eA=smp(EA),eD=smp(ED),eV=smp(EV),eAt=(x,z)=>Math.min(eA(x,z),eD(x,z));
  /* στραμμένα ορθογώνια: [κέντρο, μισό πλάτος, μισό μήκος, διεύθυνση μήκους] */
  const obb=(o,x,z,m)=>{const dx=x-o[0],dz=z-o[1],f=o[4];return Math.abs(dx*f[1]-dz*f[0])<o[2]+(m||0)&&Math.abs(dx*f[0]+dz*f[1])<o[3]+(m||0)};
  const SD=[-.214,.977];/* διεύθυνση των δρόμων προς τον νότο */
  const AR={sq:[187,-92,15,32,SD],sqp:[188,-97,20.5,36,SD],pitch:[-345,-281,53,74,[.06,-.998]],pitchp:[-345,-281,47,67,[.06,-.998]],park:[-418,-158,30,34,[0,1]],kl:[-268,-494,40,52,[.5,.87]],west:[-345,-172,44,20,[1,.06]]};
  /* χωράφια: πλέγμα κελιών στραμμένο με τον οικισμό. 0 ελαιώνας, 1 κόκκινο οργωμένο, 2 σιτάρι, 3 χορτάρι, 4 αμπέλι */
  const fc=(x,z)=>{const u=x*.977+z*.214,w=z*.977-x*.214,j=Math.floor(w/128),i=Math.floor((u+(j&1)*47)/96),h=Math.sin(i*127.1+j*311.7)*43758.5,t=h-Math.floor(h);return{t:t<.42?0:t<.62?1:t<.8?2:t<.9?3:4,u:u+(j&1)*47-i*96,w:w-j*128,e:Math.min(u+(j&1)*47-i*96,96-(u+(j&1)*47-i*96),w-j*128,128-(w-j*128))}};
  const sandW=(x,z)=>cl((coast(z)+92+14*Math.sin(z/43)-x)/8,0,1);
  const tex=new Uint8Array(2*TX*TX*4);for(let j=0;j<TX;j++)for(let i=0;i<TX;i++){const q=j*TX+i,a=(j*2*TX+i)*4,b=a+TX*4,x=(i+.5)*2-HS,z=(j+.5)*2-HS,v=EV[q]<34,sd=sandW(x,z),F=fc(x,z),w=cl((coast(z)-x)/60+.45,0,1);let g=v?(Math.sin(x*.05)*Math.sin(z*.043)*.4+.22):F.t===3?.9:F.t===0?.3:F.t===4?.45:.15,so=0,pv=0;
    if(!v&&sd<.1){if(F.e<3)g=.1;else so=F.t===1?1:F.t===2?.5:0}if(obb(AR.pitch,x,z))g=1;if(obb(AR.park,x,z)||obb(AR.kl,x,z))g=.85;if(obb(AR.sqp,x,z)){const dx=x-188,dz=z+97,u=dx*.977+dz*.214,w=dz*.977-dx*.214;pv=w>20||w<-31||Math.abs(u-1)<1.7||Math.abs(w+12)<1.3||hyp(x-184.7,z+86.6)<8.5?1:0;g=pv?.4:.85}if(obb(AR.west,x,z))pv=1;if(z>coast(z)&&sd>.5)so=0;
    tex[a]=cl((EA[q]+12)/32*255,0,255);tex[a+1]=cl(g,0,1)*255;tex[a+2]=x<coast(z)+30?w*255:0;tex[a+3]=pv*255;tex[b]=sd*255;tex[b+1]=so*255;tex[b+2]=cl((ED[q]+12)/32*255,0,255);const ma=EM[q]<3;tex[b+3]=v?(ma?255:170):(ma?85:0)}
  const zone=(x,z)=>{const w=x<coast(z),d=eD(x,z)<.5,sd=sandW(x,z)>.5,v=eV(x,z)<34;return{g:!v&&!sd,w,c:false,sand:sd,dirt:d,v}};
  /* στερεά και κομμάτια */
  const GRD=new Map(),reg=(o,r)=>{for(let x=Math.floor((o.x-r)/32);x<=Math.floor((o.x+r)/32);x++)for(let z=Math.floor((o.z-r)/32);z<=Math.floor((o.z+r)/32);z++){const k=x*9999+z;(GRD.get(k)||GRD.set(k,[]).get(k)).push(o)}};
  const near=(x,z,r)=>{const o=new Set();for(let a=Math.floor((x-r)/32);a<=Math.floor((x+r)/32);a++)for(let b=Math.floor((z-r)/32);b<=Math.floor((z+r)/32);b++)for(const q of GRD.get(a*9999+b)||[])o.add(q);return o};
  const chunks=new Map(),ck=(x,z)=>Math.floor((x+HS)/CS)+","+Math.floor((z+HS)/CS),ch=(x,z)=>{const k=ck(x,z);let c=chunks.get(k);if(!c){const[a,b]=k.split(",").map(Number);chunks.set(k,c={k,x:(a+.5)*CS-HS,z:(b+.5)*CS-HS,b:[],it:[],st:0})}return c};
  const glow=(x,y,z,c,r,a,l)=>{const h=ch(x,z);(h.L=h.L||[]).push({x,y,z,c,r,a,l})};
  const sat=(a,b,m)=>{for(const[q,w]of[[a,b],[b,a]])for(const ax of[[q.f[0],q.f[1]],[q.f[1],-q.f[0]]]){const hf=o=>Math.abs(o.f[0]*ax[0]+o.f[1]*ax[1])*o.hd+Math.abs(o.f[1]*ax[0]-o.f[0]*ax[1])*o.hw;if(Math.abs((q.x-w.x)*ax[0]+(q.z-w.z)*ax[1])>hf(q)+hf(w)+m)return false}return true};
  const gr=new Map(),gk=(x,z)=>Math.floor(x/24)*9999+Math.floor(z/24);roads.forEach((R,ri)=>R.pts.forEach(p=>{const k=gk(p[0],p[1]);(gr.get(k)||gr.set(k,[]).get(k)).push([p[0],p[1],ri,R.hw])}));
  const oth=(x,z,ri)=>{let m=99;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const q of gr.get(gk(x+a*24,z+b*24))||[])if(q[2]!==ri&&roads[q[2]].n!==roads[ri].n)m=Math.min(m,hyp(q[0]-x,q[1]-z)-q[3]);return m};roads.forEach((R,ri)=>{R.jd=R.pts.map(p=>oth(p[0],p[1],ri))});
  /* απόσταση από την πίστα */
  const tg=new Map();trk.forEach((p,i)=>{const k=gk(p[0],p[1]);(tg.get(k)||tg.set(k,[]).get(k)).push(i)});const dT=(x,z)=>{let m=99,b=-1;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)for(const i of tg.get(gk(x+a*24,z+c*24))||[]){const d=hyp(trk[i][0]-x,trk[i][1]-z);if(d<m){m=d;b=i}}return[m,b]},need=(x,z)=>{const[d,i]=dT(x,z);return i<0||d>4.4+Math.min(6,Math.max(0,cvm[i]-.25)*5.5)};
  const all=roads.concat(dirt),nearestRoad=(x,z)=>{let b=null,m=1e9;all.forEach(R=>R.pts.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;b=[p[0]-R.tan[i][1]*R.hw*.4,p[1]+R.tan[i][0]*R.hw*.4,Math.atan2(R.tan[i][0],R.tan[i][1])]}}));return b};
  const M={Q,roads,dirt,trk,trt,tex,eAt,eA,eD,eV,zone,coast,fc,sandW,obb,SD,AR,reg,near,ch,chunks,glow,sat,dT,need,cv,nearestRoad,res,chk,tang,B:960,LMS:[],PLACES:[],DK:[],LP:[],BP:[],dst:()=>1,
    /* ύψος επιφάνειας για σώμα που βρίσκεται σε ύψος y. w = τοιχίο ράμπας μπροστά */
    deck(x,z,y){let h=0,sl=0,D=null,w=null;if(M.free)return[0,0,null,null];for(const d of M.DK){const dx=x-d.x,dz=z-d.z;if(Math.abs(dx)>d.R||Math.abs(dz)>d.R)continue;const u=dx*d.f[1]-dz*d.f[0],l=dx*d.f[0]+dz*d.f[1];if(Math.abs(u)>d.hw)continue;const P=d.p;if(l<P[0][0]||l>P[P.length-1][0])continue;let i=0;while(i<P.length-2&&P[i+1][0]<l)i++;const a=P[i],b=P[i+1],t=(l-a[0])/(b[0]-a[0]),H=a[1]+(b[1]-a[1])*t;if(H<=y+.75){if(H>h){h=H;sl=(b[1]-a[1])/(b[0]-a[0]);D=d;M.du=u}}else if(H<y+2.3&&!d.op)w=[d,u]}return[h,sl,D,w]}};
  return M}

/* ================= ΦΟΡΤΩΣΗ ΣΕ ΚΟΜΜΑΤΙΑ =================
   μακριά: ένα ενιαίο απλό πλέγμα ανά κομμάτι. κοντά: κανονικά σπίτια (πρότυπα) και λεπτομέρειες */
function streamer(M,G,stat){const TP={};let gx=null,q=0;const tpl=(k,l)=>TP[k+(l?"_":"")]||(TP[k+(l?"_":"")]=gx.up(OW.TPL(k,G,l)));
  const lmT={v:0},tickLM=(m,t)=>{const a=m.q.f?m.q.f(t):m.w*t,L=m.L,M=m.M;const c=Math.cos(a),s=Math.sin(a),p=m.p,R=m.ax==="x"?[1,0,0,0,c,s,0,-s,c]:m.ax==="y"?[c,0,-s,0,1,0,s,0,c]:[c,s,0,-s,c,0,0,0,1];for(let j=0;j<3;j++){const x=R[j*3],y=R[j*3+1],z=R[j*3+2];M[j*4]=L[0]*x+L[8]*z;M[j*4+1]=y;M[j*4+2]=L[2]*x+L[10]*z}M[12]=L[12]+L[0]*p[0]+L[8]*p[2];M[13]=p[1];M[14]=L[14]+L[2]*p[0]+L[10]*p[2]};
  const FR=[640,500,370],NR=[165,120,85],LD=[62,42,26],dc=(c,E)=>Math.hypot(c.x-E[0],c.z-E[2]),has=m=>m&&m.n_?m:null;
  const api={sign:OW.SGN.cv,t:0,setQ:v=>{q=v},ready(x){gx=x},
    step(x,z,max){if(stat.tr){stat.show=stat.tr;stat.tr=0}let n=0;const w=[];M.chunks.forEach(c=>{const d=Math.hypot(c.x-x,c.z-z);if(c.st&&d>FR[q]+130){[c.m,c.fm,c.rm].forEach(m=>m&&m.n_&&gx.del(m));c.m=c.fm=c.rm=null;c.st=0;stat.out++}else if(!c.st&&d<FR[q]+30)w.push([d+60,c,0]);else if(c.st===1&&d<NR[q]+75)w.push([d,c,1]);else if(c.st===2&&d>NR[q]+170){c.m.n_&&gx.del(c.m);c.rm&&c.rm.n_&&gx.del(c.rm);c.m=c.rm=null;c.st=1}});w.sort((a,b)=>a[0]-b[0]);
      for(const[,c,m]of w){if(n>=max)break;const t=performance.now();if(!m){const g=new G.Geo();OW.farGeo(g,c,G,M);c.fm=g.i.length?gx.up(g):{n_:0};c.st=1}else{const g=new G.Geo();OW.nearGeo(g,c,G,M);c.m=g.i.length?gx.up(g):{n_:0};{const r=new G.Geo();(c.rt||[]).forEach(o=>OW.IT[o.t](r,o,G));c.rm=r.i.length?gx.up(r):{n_:0}}c.b.forEach(b=>{b.m=tpl(b.k);b.m2=tpl(b.k,1);b.M=b.M||[b.f[1],0,-b.f[0],0,0,1,0,0,b.f[0],0,b.f[1],0,b.x,0,b.z,1]});c.st=2}n++;stat.in++;stat.ms=Math.max(stat.ms*.98,performance.now()-t)}
      if(!n){let b=null,m=1e9;M.LMS.forEach(o=>{if(!o.g)return;const d=Math.hypot(o.x-x,o.z-z);if(!o.m&&d<(o.far||520)+60&&d<m){m=d;b=o}});if(b){b.m=gx.up(b.g);if(b.g2)b.m2=gx.up(b.g2);b.mv.forEach(v=>v.m=gx.up(v.g))}}
      return w.length-n},
    draw(sh,D){const E=api.cam.e,mi=api.mi;if(sh===2){const R=[120,80][D.q]||0;M.chunks.forEach(c=>{if(c.st<2)return;const cd=dc(c,E);if(cd>R+90||!D.vis(c.x,c.z,95))return;if(has(c.m))D.draw(c.m,D.ID);for(const b of c.b)if(Math.hypot(b.x-E[0],b.z-E[2])<R&&D.vis(b.x,b.z,b.r)){D.rich(b.q%61/97);D.draw(b.m2,b.M)}});M.LMS.forEach(o=>{if(o.m&&!(o.st&&(o.st===2)!==!!M.free)&&Math.hypot(o.x-E[0],o.z-E[2])<R+40&&D.vis(o.x,o.z,o.r+8))D.draw(o.m,o.M)});D.rich(0);return}
      if(!sh)stat.dc=0;const lim=[130,70,0][D.q];M.chunks.forEach(c=>{if(!c.st)return;const cd=dc(c,E);if(mi&&cd>230)return;if(!D.vis(c.x,c.z,sh?130:100))return;if(sh&&(cd>lim+95||c.st<2))return;
        if(c.st<2||cd>NR[q]+70||mi){if(sh)return;if(has(c.fm)){D.draw(c.fm,D.ID);stat.dc++;stat.tr+=c.fm.n_/3}return}
        if(has(c.m)){D.draw(c.m,D.ID);if(!sh){stat.dc++;stat.tr+=c.m.n_/3}}
        if(!M.free&&!sh&&has(c.rm))D.draw(c.rm,D.ID);
        for(const b of c.b){if(sh&&Math.hypot(b.x-E[0],b.z-E[2])>lim)continue;if(D.vis(b.x,b.z,sh?b.r+b.h:b.r)){if(!sh)D.rich(b.q%61/97);const m=sh||Math.hypot(b.x-E[0],b.z-E[2])>LD[q]?b.m2:b.m;D.draw(m,b.M);if(!sh){stat.dc++;stat.tr+=m.n_/3}}}});
      D.rich(0);M.LMS.forEach(o=>{if(!o.m||(sh&&o.ns)||(o.st&&(o.st===2)!==!!M.free))return;const d=Math.hypot(o.x-E[0],o.z-E[2]);if(d>(mi?220:(o.far||520)*[1,.85,.65][D.q])||(sh&&d>lim+o.r)||!D.vis(o.x,o.z,(o.vr||o.r)+8))return;{const m=o.m2&&(sh||d>LD[q]*1.3)?o.m2:o.m;D.draw(m,o.M);if(!sh){stat.dc++;stat.tr+=m.n_/3}}o.mv.forEach(v=>{if(!sh)tickLM(v,api.t);D.draw(v.m,v.M);if(!sh)stat.tr+=v.m.n_/3})})},
    tpls:()=>Object.keys(TP).length};
  return api}

/* ================= ΦΥΣΙΚΗ ================= */
const GR=9.81;
function step(s,inp,dt,M){if(s.lp)return loop(s,inp,dt);const e=M.eA(s.x,s.z),z=M.zone(s.x,s.z),up=s.y>.3,road=up||e<.4||(z.v&&!z.g),dr=!up&&e>=.4&&z.dirt;s.surf=up?"ξύλινη ράμπα":e<.4?"άσφαλτος":dr?"χωματόδρομος":z.sand?"άμμος":z.v?"πεζοδρόμιο":"χωράφι";
  const boost=inp.nitro&&s.nitro>0,vmax=(road||dr?s.vm*(dr?.93:1):z.sand?27:24)+(boost?14:0),wet=s.wet||0,hb=inp.hand>0;
  s.steer+=(inp.steer-s.steer)*Math.min(1,dt*(Math.abs(inp.steer)<Math.abs(s.steer)?11:7.5));let sn=Math.sin(s.h),cs=Math.cos(s.h),vF=s.vx*sn+s.vz*cs,vL=s.vx*cs-s.vz*sn;const v0=vF,A=1.25,BR=1.35,K2=1.75,x0=s.x,z0=s.z;
  if(s.air){/* ελεύθερη πτώση: καμία δύναμη από τον δρόμο */s.vy-=GR*dt;s.at+=dt;s.hM=Math.max(s.hM,s.y-s.y0);if(boost)s.nitro=Math.max(0,s.nitro-dt*.34);const sp=hyp(s.vx,s.vz);let tr=s.steer*.35;if(s.aim!=null){const d=wrap(s.aim-Math.atan2(s.vx,s.vz));tr+=cl(d*2.2,-.55,.55)}const a=Math.atan2(s.vx,s.vz)+tr*dt;s.vx=Math.sin(a)*sp;s.vz=Math.cos(a)*sp;s.h+=wrap(a-s.h)*Math.min(1,dt*2.5);s.w*=Math.exp(-3*dt);s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=s.vy*dt;s.vF=sp;s.spin+=sp*dt/.42;s.slip=0;s.be=0;s.skid=false;s.aL*=.95}
  else{let ax=0;if(inp.gas>0)ax+=inp.gas*s.ac*(1-Math.max(0,vF)/vmax);if(inp.brake>0)ax-=vF>.8?inp.brake*(27-7*wet):inp.brake*7;if(hb&&Math.abs(vF)>.5)ax-=sgn(vF)*7;if(boost){ax+=18*(1-Math.max(0,vF)/vmax);s.nitro=Math.max(0,s.nitro-dt*.34)}else s.nitro=Math.min(1,s.nitro+dt*.05);
  ax-=vF*(road?.035:dr?.06:.5);if(Math.abs(vF)>.01)ax-=sgn(vF)*Math.min(Math.abs(vF)/dt,1.1);ax-=GR*(s.sl||0)*.8;
  const mu=(road?1:dr?.8:.6)*(1-.17*wet)*s.gr,sp=Math.abs(vF),hard=inp.brake>.5&&vF>16,push2=(road||dr)&&inp.gas>0&&Math.abs(s.steer)>.5&&vF>12,Df=22*mu,Dr=23.5*mu*s.gb*(hb?.42:push2?.7:hard?.8:1),de=s.steer*.62/(1+sp/15);
  const lo=cl((sp-3)/4,0,1);let wk=de*vF/(A+BR)*1.05;
  if(lo>0){const dv=Math.max(sp,3),af=Math.atan2(vL+A*s.w,dv)-de*sgn(vF),ar=Math.atan2(vL-BR*s.w,dv),F=(D,a)=>-D*Math.sin(1.45*Math.atan(7.5*a)),Ff=F(Df,af)*.5,Fr=F(Dr,ar)*.5;let aL=Ff+Fr,aw=(Ff*A-Fr*BR)/K2;const be=Math.atan2(vL,dv);if(Math.abs(be)>.5)aw+=(be*3.2-s.w*2.2)*Math.min(1,(Math.abs(be)-.5)*2.2);aw-=s.w*.9;vL+=aL*dt;s.w+=aw*dt;s.w=cl(s.w,-2.6,2.6)}
  s.w+=(wk-s.w)*(1-lo)*Math.min(1,dt*14);vL*=Math.exp(-(1-lo)*9*dt);vF+=ax*dt-Math.abs(s.steer)*vF*Math.abs(vF)*.0011*dt;vF=cl(vF,-8,vmax+8);
  /* μπλε βέλη: επιταχυντές */
  for(const b of M.free?[]:M.BP){const dx=s.x-b.x,dz=s.z-b.z;if(Math.abs(dx)<14&&Math.abs(dz)<14&&Math.abs(dx*b.f[0]+dz*b.f[1])<b.l&&Math.abs(dx*b.f[1]-dz*b.f[0])<b.w&&Math.abs(s.y-(b.y||0))<1.2&&vF>4&&sn*b.f[0]+cs*b.f[1]>.6){if(vF<b.v)vF+=46*dt;s.bst=.5}}s.bst=Math.max(0,(s.bst||0)-dt);
  s.aL+=((vF-v0)/dt-s.aL)*Math.min(1,dt*8);s.vx=sn*vF+cs*vL;s.vz=cs*vF-sn*vL;s.h+=s.w*dt;s.vF=vF;s.spin+=(hb?0:vF)*dt/.42;s.x+=s.vx*dt;s.z+=s.vz*dt;s.slip=Math.abs(vL);s.be=Math.atan2(vL,Math.max(3,sp));s.skid=(Math.abs(s.be)>.17&&sp>6)||(hard&&road)||(hb&&sp>4)}
  /* ύψος: πάνω σε ράμπα, στον αέρα ή στο έδαφος */
  {const[h,sl,D,w]=M.deck(s.x,s.z,s.y);if(w&&!s.air&&hyp(s.vx,s.vz)>0){/* πλευρά ράμπας = τοίχος */const d=w[0],side=w[1]<0?-1:1,l=(x0-d.x)*d.f[0]+(z0-d.z)*d.f[1];s.x=x0;s.z=z0;const n=Math.abs((x0-d.x)*d.f[1]-(z0-d.z)*d.f[0])>d.hw?[d.f[1]*side,-d.f[0]*side]:[d.f[0]*(l<0?-1:1),d.f[1]*(l<0?-1:1)],vn=s.vx*n[0]+s.vz*n[1];if(vn<0){s.vx-=1.3*vn*n[0];s.vz-=1.3*vn*n[1];s.hit=Math.max(s.hit,cl(-vn/14,.12,1))}}
    const r=D?sl*(s.vx*D.f[0]+s.vz*D.f[1]):0,dir=D?sl*(Math.sin(s.h)*D.f[0]+Math.cos(s.h)*D.f[1]):0;
    if(s.air){if(s.y<=h){const im=-s.vy+Math.max(0,r);s.y=h;s.air=0;s.sl=dir;s.land={v:im,t:s.at,x:hyp(s.x-s.jx,s.z-s.jz),h:s.hM,u:s.ju};if(im>6)s.hit=Math.max(s.hit,cl((im-10)/26,0,.5));s.vy=r}}
    else{const ny=s.y+s.vy*dt-.5*GR*dt*dt;if(h<ny-.03&&hyp(s.vx,s.vz)>4){s.air=1;s.at=0;s.hM=0;s.y0=s.y;s.jx=s.x;s.jz=s.z;s.ju=hyp(s.vx,s.vz,s.vy);s.y=ny;s.vy-=GR*dt}else{s.vy=D&&h>=s.y-.4?r:0;if(h<s.y-.4&&!D){s.air=1;s.at=0;s.hM=0;s.y0=s.y;s.jx=s.x;s.jz=s.z;s.ju=hyp(s.vx,s.vz);s.vy=0}else s.y=h;s.sl=dir}}
    if(D&&D.rail&&!s.air){const lim=D.hw-1.05,u=M.du;if(Math.abs(u)>lim){const sd=u<0?-1:1,n=[-D.f[1]*sd,D.f[0]*sd],dd=Math.abs(u)-lim;s.x+=n[0]*dd;s.z+=n[1]*dd;const vn=s.vx*n[0]+s.vz*n[1];if(vn<0){s.vx-=1.15*vn*n[0];s.vz-=1.15*vn*n[1];s.w*=.8;if(vn<-2)s.hit=Math.max(s.hit,cl(-vn/16,.05,.6));s.scr=1}}}}
  /* λούπινγκ: είσοδος */
  for(const L of M.free?[]:M.LP){const dx=s.x-L.x,dz=s.z-L.z,l=dx*L.f[0]+dz*L.f[1],u=dx*L.f[1]-dz*L.f[0],l0=(x0-L.x)*L.f[0]+(z0-L.z)*L.f[1];if(l0<0&&l>=0&&Math.abs(u)<L.hw-.4&&!s.air&&s.y<.6){const v=s.vx*L.f[0]+s.vz*L.f[1];if(v>6){s.lp={L,a:0,v,u,v0:v,mn:1e9};s.h=Math.atan2(L.f[0],L.f[1]);return}}}
  /* συγκρούσεις: δύο κύκλοι με όλα τα στερεά γύρω */
  const push=(nx,nz,d,arm)=>{s.x+=nx*d;s.z+=nz*d;const vn=s.vx*nx+s.vz*nz;if(vn<0){s.vx-=1.3*vn*nx;s.vz-=1.3*vn*nz;s.vx*=.9;s.vz*=.9;s.hit=Math.max(s.hit,cl(-vn/14,.12,1));s.hits+=vn<-2?1:0;s.w*=.7;s.h+=cl((nx*Math.cos(s.h)-nz*Math.sin(s.h))*arm*-vn*.012,-.08,.08)}};
  const L=s.hl-.85;for(const o of M.near(s.x,s.z,s.hl+3)){if(o.st&&(o.st===2)!==!!M.free)continue;if(s.y>(o.h==null?o.low?1.9:5:o.h))continue;if(o.y0&&s.y+1.3<o.y0)continue;for(const a of[1,-1]){const cx=s.x+Math.sin(s.h)*L*a,cz=s.z+Math.cos(s.h)*L*a,r=.98;
    if(o.box){const dx=cx-o.x,dz=cz-o.z,u=dx*o.f[1]-dz*o.f[0],w=dx*o.f[0]+dz*o.f[1],pu=cl(u,-o.hw,o.hw),pw=cl(w,-o.hd,o.hd);let nu=u-pu,nw=w-pw,d=hyp(nu,nw);if(d>=r)continue;let dep;if(d>1e-4){nu/=d;nw/=d;dep=r-d}else{const a1=o.hw-Math.abs(u),a2=o.hd-Math.abs(w);if(a1<a2){nu=sgn(u);nw=0;dep=a1+r}else{nu=0;nw=sgn(w);dep=a2+r}}push(nu*o.f[1]+nw*o.f[0],-nu*o.f[0]+nw*o.f[1],dep,a)}
    else{const dx=cx-o.x,dz=cz-o.z,d=hyp(dx,dz),R=o.r+r;if(d<R&&d>1e-4)push(dx/d,dz/d,R-d,a)}}}
  const c=M.coast(s.z)-14;if(s.x<c)push(1,0,c-s.x,0);s.inS=s.x<M.coast(s.z)-1&&s.y<.5;if(s.inS){s.vx*=Math.exp(-1.4*dt);s.vz*=Math.exp(-1.4*dt)}const B=1000;if(s.x>B)push(-1,0,s.x-B,0);if(s.z<-B)push(0,1,-B-s.z,0);if(s.z>B)push(0,-1,s.z-B,0);
  s.hit=Math.max(0,s.hit-dt*2.2)}
/* κατακόρυφη ανακύκλωση: κίνηση σε κύκλο ακτίνας R. Ν/m = u²/R + g·συν(α): αν μηδενιστεί, το αμάξι ξεκολλάει */
function loop(s,inp,dt){const q=s.lp,L=q.L,R=L.R;const sl=Math.sin(q.a);q.v+=(-GR*sl+(inp.gas?3:0)-(inp.brake?5:0)-.03*q.v)*dt;q.a+=q.v/R*dt;const N=q.v*q.v/R+GR*Math.cos(q.a);q.N=N;q.mn=Math.min(q.mn,N);if(q.a<=PI&&q.a+q.v/R*dt>PI)q.vt=q.v;
  const t=cl(q.a/(2*PI),0,1),k=t*t*(3-2*t),al=R*Math.sin(q.a),u=q.u*(1-k*.5)+L.sh*k;s.x=L.x+L.f[0]*al+L.f[1]*u;s.z=L.z+L.f[1]*al-L.f[0]*u;s.y=R*(1-Math.cos(q.a));s.h=Math.atan2(L.f[0],L.f[1]);s.lpA=q.a;s.spin+=q.v*dt/.42;s.vF=q.v;s.vx=L.f[0]*q.v*Math.cos(q.a);s.vz=L.f[1]*q.v*Math.cos(q.a);s.vy=q.v*Math.sin(q.a);s.w=0;s.slip=0;s.be=0;s.skid=false;s.surf="λούπινγκ";s.steer*=.9;
  const end=ok=>{s.lp=null;s.lr={ok,v0:q.v0,vt:q.vt,mn:q.mn,R};s.lpA=0};
  if(q.a>=2*PI){s.y=0;s.vy=0;s.sl=0;s.air=0;end(1)}
  else if(N<0&&q.a>PI/2){s.air=1;s.at=0;s.hM=0;s.y0=s.y;s.jx=s.x;s.jz=s.z;s.ju=q.v;s.flip=q.a;end(0)}
  else if(q.v<.4&&q.a<=PI/2+.3){/* δεν έφτασε: γλιστράει πίσω */s.air=0;s.y=0;s.vy=0;const b=-2;s.x=L.x+L.f[0]*b+L.f[1]*q.u;s.z=L.z+L.f[1]*b-L.f[0]*q.u;s.vx=-L.f[0]*5;s.vz=-L.f[1]*5;s.vF=-5;end(0)}
  s.hit=Math.max(0,s.hit-dt*2.2)}
const newCar=(x,z,h)=>({x,z,h,y:0,vx:0,vz:0,vy:0,vF:0,lat:0,steer:0,spin:0,aL:0,nitro:1,hit:0,hits:0,vm:44,ac:11,gr:1,gb:1,w:0,be:0,wet:0,pitch:0,roll:0,hl:2.1,slip:0,skid:false,surf:"",air:0,at:0,sl:0,hM:0,pd:0,slp:0,flip:0});
window.OW={makeMap,streamer,step,newCar,cl,wrap,rnd};
})();

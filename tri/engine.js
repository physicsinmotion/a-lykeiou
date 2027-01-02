/* Βγαίνει αυτόματα από τη μηχανή του Physics in Motion (ow_build.py) */
const WHST={sedan:"split5","q-rover":"heavy","sedan-sports":"y10","q-sport":"y5","hatchback-sports":"rally",van:"steel",taxi:"cap",police:"cop",suv:"six","suv-luxury":"turbine",truck:"bronze","q-pickup":"bead",jeep:"bead",delivery:"heavy","delivery-flat":"heavy","garbage-truck":"heavyG","q-truck":"heavy",ambulance:"heavyW",firetruck:"heavyR",tractor:"farm","tractor-police":"farm",race:"f1","kart-oobi":"kart","kart-oozi":"kart","go-kart":"kart","golf-cart":"golf","old-truck":"wood",motorcycle:"wire",scooter:"moped"},
 WHRR={split5:.68,y10:.75,y5:.75,rally:.7,steel:.63,cap:.65,cop:.63,six:.64,turbine:.76,bronze:.6,bead:.6,heavy:.63,heavyG:.63,heavyW:.63,heavyR:.63,farm:.6,f1:.64,kart:.56,golf:.56,wood:.7,wire:.76,moped:.62},
 /* τροχοί που ήταν ενσωματωμένοι στο μοντέλο: [x,y,z,ακτίνα,πλάτος] */
 WHBK={scooter:[[-.29,.165,0,.165,.13],[.5,.12,0,.107,.08]],"go-kart":[[-.31,.12,-.28,.112,.145],[-.31,.12,.26,.112,.145],[.39,.09,-.22,.088,.115],[.39,.09,.2,.088,.115]],"golf-cart":[[-.45,.18,.34,.132,.18],[-.4,.13,-.35,.132,.18],[.4,.16,.4,.132,.18],[.49,.14,-.29,.132,.18]],motorcycle:[[-.51,.24,0,.242,.1],[.53,.24,0,.242,.1]],"old-truck":[[-.55,.21,-.37,.197,.1],[-.53,.19,.34,.197,.1],[.69,.23,-.35,.197,.1],[.71,.23,.35,.197,.1]]};
function wheelGeo(Geo,R,W,ty,st,sg,ax,both,cal){const g=new Geo(),h=W/2,PI2=Math.PI*2,Rr=WHRR[st]||.66,TR=st==="farm";
 const mp=(r,u,a)=>{const A=a*h*sg,y=Math.cos(u)*r*R,z=Math.sin(u)*r*R;return ax===0?[A,y,z]:[z,y,A]},nm=(nr,u,na)=>{const l=Math.hypot(nr,na)||1,A=na/l*sg,y=Math.cos(u)*nr/l,z=Math.sin(u)*nr/l;return ax===0?[A,y,z]:[z,y,A]};
 const tri=(P,n,c,k)=>{const o=g.p.length/3;P.forEach((p,i)=>g.v(p,Array.isArray(n[0])?n[i]:n,c,k,[0,0]));g.i.push(o,o+1,o+2);if(P.length>3)g.i.push(o,o+2,o+3)};
 const face=(P,ref,c,k)=>{const a=P[0],b=P[1],d=P[P.length-1],x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n);if(l<1e-12)return;const m=P.reduce((q,p)=>[q[0]+p[0]/P.length,q[1]+p[1]/P.length,q[2]+p[2]/P.length],[0,0,0]),s=(n[0]*(m[0]-ref[0])+n[1]*(m[1]-ref[1])+n[2]*(m[2]-ref[2]))<0?-1:1;tri(P,n.map(v=>v/l*s),c,k)};
 /* περιστροφική επιφάνεια από προφίλ [r,a] */
 const lathe=(pr,c,k,S)=>{S=S||36;for(let j=0;j<pr.length-1;j++){const[r0,a0]=pr[j],[r1,a1]=pr[j+1],nr=-(a1-a0)*h,na=(r1-r0)*R;for(let i=0;i<S;i++){const u=i/S*PI2,v=(i+1)/S*PI2,A=nm(nr,u,na),B=nm(nr,v,na);tri([mp(r0,u,a0),mp(r1,u,a1),mp(r1,v,a1),mp(r0,v,a0)],[A,A,B,B],c,k)}}};
 /* τακούνι πέλματος */
 const blk=(u,du,a0,a1,sk,rb,rt0,rt1,c,cs,tp)=>{const f=(a,s,q)=>u+sk*(a-a0)+s*du*q,b=[mp(rb,f(a0,-1,1),a0),mp(rb,f(a0,1,1),a0),mp(rb,f(a1,1,1),a1),mp(rb,f(a1,-1,1),a1)],e=(a1-a0)*.05,q=tp||.86,t=[mp(rt0,f(a0,-1,q),a0+e),mp(rt0,f(a0,1,q),a0+e),mp(rt1,f(a1,1,q),a1-e),mp(rt1,f(a1,-1,q),a1-e)],o=mp(rb-.05,u+sk*(a1-a0)/2,(a0+a1)/2);
  face(t,o,c,2);[[0,1],[1,2],[2,3],[3,0]].forEach(([i,j])=>face([b[i],b[j],t[j],t[i]],o,cs,2))};
 const disc=(r,u,rad,a,c,k,sx,n)=>{n=n||10;const N=nm(0,u,1),q=[];for(let i=0;i<n;i++){const t=i/n*PI2;q.push([r+Math.cos(t)*rad,u+Math.sin(t)*rad*(sx||1)/r])}const o=g.p.length/3;g.v(mp(r,u,a),N,c,k,[0,0]);q.forEach(([x,y])=>g.v(mp(x,y,a),N,c,k,[0,0]));for(let i=0;i<n;i++)g.i.push(o,o+1+i,o+1+(i+1)%n)};
 const nut=(r,u,rad,a0,a1,c,k,n)=>{n=n||6;disc(r,u,rad,a1,c,k,1,n);const o=mp(r,u,(a0+a1)/2);for(let i=0;i<n;i++){const P=[0,1].map(d=>{const t=(i+d)/n*PI2;return[r+Math.cos(t)*rad,u+Math.sin(t)*rad/r]});face([mp(P[0][0],P[0][1],a0),mp(P[1][0],P[1][1],a0),mp(P[1][0],P[1][1],a1),mp(P[0][0],P[0][1],a1)],o,c.map(v=>v*.7),k)}};
 /* ακτίνα ζάντας: σταθμοί [r, μισό πλάτος, a, γωνία] */
 const spoke=(u,S,th,c,k,cs)=>{const L=S.map(([r,w,a,d])=>{const x=u+(d||0);return[mp(r,x-w/r,a),mp(r,x+w/r,a),mp(r,x-w/r*1.25,a-th),mp(r,x+w/r*1.25,a-th)]});for(let i=0;i<L.length-1;i++){const A=L[i],B=L[i+1],m=(S[i][0]+S[i+1][0])/2,o=mp(m,u+((S[i][3]||0)+(S[i+1][3]||0))/2,(S[i][2]+S[i+1][2])/2-th);face([A[0],A[1],B[1],B[0]],o,c,k);face([A[0],B[0],B[2],A[2]],o,cs||c,k);face([A[1],B[1],B[3],A[3]],o,cs||c,k)}};
 const ring=(n,f)=>{for(let i=0;i<n;i++)f(i/n*PI2,i)};
 if(cal){/* δαγκάνα: δεν γυρίζει μαζί με τη ρόδα */const c=cal;[-.36,-.12,.12].forEach((d,i)=>{const u0=Math.PI/2+d,o=mp(.45,u0+.12,-.1),q=[[.36,u0],[.36,u0+.24],[Rr-.07,u0+.24],[Rr-.07,u0]];face(q.map(p=>mp(p[0],p[1],.3)),o,c,.5);face([mp(.36,u0,.3),mp(.36,u0+.24,.3),mp(.36,u0+.24,-.2),mp(.36,u0,-.2)],o,c.map(v=>v*.7),.5)});[-.36,.36].forEach(d=>face([mp(.36,Math.PI/2+d,.3),mp(Rr-.07,Math.PI/2+d,.3),mp(Rr-.07,Math.PI/2+d,-.2),mp(.36,Math.PI/2+d,-.2)],mp(.45,Math.PI/2,0),c.map(v=>v*.7),.5));return g}
 /* ---- ελαστικό ---- */
 const G0=[.1,.1,.11],SD=[.2,.2,.215],TP=[.33,.33,.35],TS=[.17,.17,.185],off=ty==="off"||TR&&ty!=="slick",dp=TR?(ty==="off"?.13:ty==="slick"?0:.085):ty==="off"?.1:ty==="wet"?.055:ty==="slick"?0:.045,rb=1-dp,mt=st==="wire"||st==="moped",S1=48;
 const sh=ty==="slick"?[[rb-.05,.97],[rb-.012,.9],[rb,.8]]:mt?[[rb-.11,.95],[rb-.05,.76],[rb-.012,.45]]:[[rb-.06,.98],[rb-.018,.9],[rb,.78]],sm=(Rr+rb)/2;
 const side=[[Rr-.012,.8],[Rr+.02,.92],[Rr+.045,.93],[sm-.02,1.03],[sm+.03,1.035]].concat(sh),aAt=r=>{for(let i=0;i<side.length-1;i++)if(r>=side[i][0]&&r<=side[i+1][0])return side[i][1]+(side[i+1][1]-side[i][1])*(r-side[i][0])/((side[i+1][0]-side[i][0])||1);return 1};
 const mir=L=>L.slice().reverse().map(p=>[p[0],-p[1]]);
 lathe(side,SD,2,S1);lathe([sh[2],...(mt?[[rb,0]]:[]),[sh[2][0],-sh[2][1]]],ty==="slick"?[.27,.27,.29]:G0,2,S1);lathe(mir(side),SD,2,S1);
 [1,-1].forEach(m=>{const B=(u,du,a0,a1,sk,r0,r1,tp)=>blk(u,du,a0*m,a1*m,sk*m*m*(m>0?1:-1),rb-.03,r0,r1,TP,TS,tp),HS=PI2/2;
  if(TR){if(dp){const n=ty==="wet"?16:ty==="off"?11:14,sk=ty==="wet"?.34:.46;ring(n,u=>{const q=u+(m<0?PI2/n/2:0);for(let j=0;j<4;j++){const a=-.06+j*.255,b=a+.262;blk(q+sk*a,.052+.012*j,a*m,b*m,sk*m,rb-.04,1-(j===3?.0:0),j===3?.965:1,TP,TS,.72)}/* μύτη στον ώμο */blk(q+sk*.96,.09,.9*m,1.06*m,0,rb-.12,.955,.9,TP,TS,.8)})}else ring(10,u=>disc(.985,u,.012,1.0*m,G0,2))}
  else if(mt){const n=ty==="off"?16:ty==="wet"?26:30;if(ty==="slick")return;ring(n,(u,i)=>{const q=u+(m<0?PI2/n/2:0);if(ty==="off"){B(q,.1,.02,.42,0,1,.985,.8);B(q+PI2/n/2,.1,.5,.95,0,.965,.89,.8)}else{B(q,PI2/n*.36,.06,.42,ty==="wet"?.5:.25,1,.985,.9);B(q+(ty==="wet"?.2:.1),PI2/n*.36,.48,.86,ty==="wet"?.5:.25,.975,.92,.9)}})}
  else if(ty==="off"){const n=Math.max(12,Math.round(15));ring(n,(u,i)=>{const q=u+(m<0?PI2/n/2:0),s=i%2;B(q,.105,.05,.4,.28,1,1,.8);B(q+.2,.09,.44,.7+.06*s,-.22,1,.995,.8);/* ώμος που κατεβαίνει στο πλάι */B(q+.02,.115,.74+.05*s,1.04,0,.992,.95,.84);blk(q+.02,.1,.99*m,1.1*m,0,rb-.1,.93-.02*s,.89-.02*s,TP,TS,.8)})}
  else if(ty==="wet"){const n=26;ring(n,u=>{const w=PI2/n*.36;B(u,w,.1,.4,.42,1,1,.9);B(u+.42*.36,w,.46,.72,.42,1,.998,.9);B(u+.42*.68,w,.78,.98,.2,.994,.95,.9)})}
  else if(ty==="road"){const n=32;ring(n,(u,i)=>{const w=PI2/n;B(u,w*.4,.2,.46,.3,1,1,.93);B(u+w*.5,w*.42,.54,.76,.1,1,.998,.93);B(u+w*.2,w*.4,.8,.985,.04,.994,.95,.93)})}
  else ring(9,u=>[.3,.68].forEach(a=>{/* δείκτες φθοράς */const P=[];for(let i=0;i<8;i++){const t=i/8*PI2;P.push(mp(1.0015,u+Math.sin(t)*.022,a*m+Math.cos(t)*.022*R/h))}const N=nm(1,u,0);tri([P[0],P[1],P[2],P[3]],N,G0,2);tri([P[0],P[3],P[4],P[7]],N,G0,2);tri([P[4],P[5],P[6],P[7]],N,G0,2)}))});
 if(ty==="road"&&!mt&&!TR)lathe([[rb-.02,.12],[1,.1],[1,-.1],[rb-.02,-.12]],TP,2,S1);
 /* γράμματα PiM και γραμμές στο πλάι */
 const LC=ty==="slick"?[1,.8,.1]:ty==="wet"?[.2,.62,1]:ty==="off"?[.93,.93,.9]:[.62,.63,.66],K=ty==="off"||TR?.5:.5,arc=(r0,r1,u0,u1,c)=>{const n=Math.max(2,Math.ceil((u1-u0)/.13));for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n,b=u0+(u1-u0)*(i+1)/n,A=nm(.1,a,1),B=nm(.1,b,1);for(let j=0;j<4;j++){const p=r0+(r1-r0)*j/4,q=r0+(r1-r0)*(j+1)/4;tri([mp(p,a,aAt(p)+.03),mp(q,a,aAt(q)+.03),mp(q,b,aAt(q)+.03),mp(p,b,aAt(p)+.03)],[A,A,B,B],c,K)}}};
 const lo=Rr+.055,hi=Math.min(rb-(TR?.1:off?.115:.075),Rr+.3),H=hi-lo;
 const deco=()=>{if(H>.05&&st!=="wood"&&!mt){[0,Math.PI].forEach(U=>{const s=H*.95/((lo+hi)/2),stk=(x0,y0,x1,y1)=>{const w=.12,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),px=-dy/l*w,py=dx/l*w*.6,n=Math.max(1,Math.round(l*6));for(let j=0;j<n;j++){const p=j/n,q=(j+1)/n,Q=[[x0+dx*p+px,y0+dy*p+py],[x0+dx*q+px,y0+dy*q+py],[x0+dx*q-px,y0+dy*q-py],[x0+dx*p-px,y0+dy*p-py]].map(([x,y])=>{const r=lo+y*H;return mp(r,U+(x-1.65)*s,aAt(r)+.03)});tri(Q,nm(.1,U,1),LC,K)}};
   [[.1,0,.1,1],[.1,.92,.7,.92],[.7,1,.7,.42],[.7,.48,.1,.48],[1.25,0,1.25,.62],[1.25,.84,1.25,1],[1.8,0,1.8,1],[1.8,.95,2.3,.4],[2.3,.4,2.8,.95],[2.8,0,2.8,1]].forEach(q=>stk(...q))});
  if(ty==="slick"||ty==="wet")[0,Math.PI].forEach(U=>arc(hi-H*.28,hi,U+.75,U+Math.PI-.75,LC))}
 if(st==="wood")arc(Rr+.05,rb-(off?.12:.1),0,PI2,ty==="slick"?LC:ty==="wet"?LC:[.93,.91,.85]);
 if(mt&&(ty==="slick"||ty==="wet"))arc(Rr+.05,Rr+.085,0,PI2,LC)};
 /* ---- ζάντα ---- */
 const SV=[.86,.88,.92],DK=[.2,.21,.24],BK=[.09,.09,.1],GD=[.93,.68,.24],CH=[.95,.96,1],BZ=[.72,.47,.26],ST=[.6,.62,.66];
 const rim=()=>{const lip=(c,k)=>lathe([[Rr-.055,.72],[Rr-.045,.88],[Rr-.03,.93],[Rr+.012,.93],[Rr+.02,.86]],c,k,S1),
  well=(c,b)=>{lathe([[Rr-.035,b],[Rr-.055,.75]],c||DK,.5,S1);lathe([[0,b],[Rr-.03,b]],BK,2,24)},
  brake=()=>{lathe([[.14,.02],[.17,.08],[.5,.08],[.5,-.02]],ST,3,S1);ring(20,(u,i)=>disc(i%2?.4:.3,u,.016,.095,BK,2,1,6))},
  hub=(r,a,c,k,n,nr,cc)=>{lathe([[0,a+.03],[r*.42,a+.03],[r*.5,a-.02],[r*.95,a-.02],[r,a-.08],[r,a-.35]],c,k,24);disc(.001,0,r*.38,a+.05,cc||DK,.5,.001,16);lathe([[0,a+.06],[r*.36,a+.06],[r*.4,a+.03]],cc||DK,.5,16);if(n)ring(n,u=>nut(nr||r*.74,u,.026,a-.02,a+.05,CH,3))};
  if(st==="split5"){lip(SV,3);well(DK,-.35);brake();ring(5,u=>[-1,1].forEach(q=>spoke(u,[[.12,.035,.55,q*.24],[.3,.036,.6,q*.13],[Rr-.05,.034,.74,q*.17]],.24,SV,3,DK)));hub(.2,.6,SV,3,5,.145)}
  else if(st==="y10"){lip(DK,3);well(BK,-.5);brake();ring(10,u=>{spoke(u,[[.13,.024,.4],[.42,.021,.55],[Rr-.045,.024,.8]],.2,[.34,.35,.39],3,BK)});hub(.18,.48,DK,3,5,.13,[.85,.1,.1])}
  else if(st==="y5"){lip(CH,3);well(BK,-.45);brake();ring(5,u=>{spoke(u,[[.12,.055,.5],[.36,.045,.62]],.24,BK,.5);[-1,1].forEach(q=>spoke(u,[[.33,.028,.62,0],[Rr-.045,.03,.78,q*.24]],.22,BK,.5));spoke(u,[[.2,.008,.57],[.36,.008,.635]],.01,CH,3)});hub(.17,.56,BK,.5,5,.125,[.95,.8,.1])}
  else if(st==="rally"){const c=[.95,.95,.96];lip(c,.5);well(DK,-.4);brake();ring(8,u=>spoke(u,[[.12,.05,.5],[.35,.038,.62],[Rr-.045,.052,.76]],.26,c,.5,[.7,.71,.74]));hub(.2,.56,c,.5,5,.145,[.85,.12,.12])}
  else if(st==="steel"||st==="cop"){const c=st==="cop"?[.13,.13,.15]:[.7,.72,.76],n=st==="cop"?8:10;lip(st==="cop"?DK:SV,3);well(DK,-.2);lathe([[.0,.5],[.2,.5],[.25,.62],[.34,.62],[.42,.42],[Rr-.05,.34],[Rr-.045,.76]],c,st==="cop"?.5:3,S1);ring(n,u=>disc((.42+Rr-.05)/2,u,.038,.43,BK,2,st==="cop"?1.9:1.2,12));ring(5,u=>nut(.29,u+.3,.026,.6,.7,CH,3));lathe([[0,.78],[.1,.77],[.16,.68],[.18,.5]],CH,3,24)}
  else if(st==="cap"){lip(CH,3);well(DK,0);lathe([[0,.84],[.12,.83],[.17,.74],[.22,.7],[Rr-.12,.62],[Rr-.05,.74]],[.82,.84,.88],3,S1);ring(16,u=>spoke(u,[[.24,.012,.74],[Rr-.12,.022,.68]],.06,CH,3,DK));ring(16,u=>disc(Rr-.1,u+PI2/32,.02,.66,BK,2,1.6,8));disc(.001,0,.09,.86,[.98,.78,.12],.5,.001,16);lathe([[0,.86],[.09,.86]],[.98,.78,.12],.5,16)}
  else if(st==="six"){lip(SV,3);well(DK,-.25);brake();ring(6,u=>{spoke(u,[[.12,.085,.5],[.34,.062,.62],[Rr-.045,.1,.74]],.3,[.26,.27,.3],.5,BK);[-1,1].forEach(q=>spoke(u,[[.2,.01,.57,q*.2],[.36,.009,.635,q*.1],[Rr-.05,.012,.755,q*.12]],.03,CH,3))});hub(.2,.6,DK,3,6,.145,SV)}
  else if(st==="turbine"){lip(CH,3);well(DK,-.35);brake();ring(20,u=>spoke(u,[[.15,.016,.5,0],[.4,.018,.64,.07],[Rr-.045,.022,.8,.2]],.2,CH,3,ST));hub(.19,.56,CH,3,5,.13)}
  else if(st==="bronze"||st==="bead"){const c=st==="bead"?[.15,.16,.18]:BZ,k=st==="bead"?.5:3;well(BK,-.3);brake();lathe([[Rr-.1,.72],[Rr-.09,.9],[Rr+.01,.9],[Rr+.025,.82]],st==="bead"?SV:DK,3,S1);ring(16,u=>nut(Rr-.04,u,.02,.88,.97,st==="bead"?DK:GD,3));if(st==="bead"){lathe([[.18,.45],[.24,.5],[.3,.34],[Rr-.09,.4]],c,k,S1);ring(8,u=>disc((.3+Rr-.09)/2+.005,u,.062,.42,[.03,.03,.035],2,1.15,14))}else ring(6,u=>[-1,1].forEach(q=>spoke(u,[[.12,.04,.45,q*.3],[.34,.034,.52,q*.12],[Rr-.09,.034,.7,q*.2]],.28,c,k,[.42,.27,.15])));hub(.21,.52,c,k,6,.15,DK)}
  else if(st.indexOf("heavy")===0){const c={heavyR:[.8,.12,.1],heavyW:[.93,.94,.95],heavyG:[.85,.8,.35]}[st]||[.75,.77,.8],k=st==="heavy"?3:.5;lip(SV,3);well(DK,-.55);lathe([[.17,.1],[.3,.12],[.36,-.05],[Rr-.12,-.12],[Rr-.055,.05],[Rr-.05,.78]],c,k,S1);ring(8,u=>disc((.36+Rr-.12)/2+.01,u,.04,-.06,BK,2,1.7,12));ring(10,u=>nut(.255,u,.026,.1,.26,CH,3));lathe([[0,.62],[.1,.6],[.13,.52],[.13,.2],[.18,.12]],st==="heavyR"?CH:DK,3,24);ring(8,u=>nut(.085,u,.014,.58,.66,CH,3))}
  else if(st==="farm"){const c=[.96,.76,.14];lip(c,.5);well([.7,.52,.08],-.1);lathe([[.15,.4],[.27,.42],[.33,.22],[Rr-.13,.18],[Rr-.08,.38],[Rr-.055,.8]],c,.5,S1);ring(8,u=>{nut(Rr-.1,u,.026,.25,.42,ST,3);disc(.4,u+PI2/16,.032,.245,BK,2,1.5,12)});ring(8,u=>nut(.215,u,.024,.4,.52,ST,3));lathe([[0,.75],[.08,.73],[.11,.62],[.13,.4]],DK,3,20)}
  else if(st==="f1"){lip(GD,3);well(BK,-.5);brake();ring(12,u=>spoke(u,[[.12,.022,.3],[.38,.018,.52],[Rr-.045,.024,.78]],.2,GD,3,[.45,.32,.1]));lathe([[0,.62],[.05,.62],[.08,.5],[.15,.42],[.16,.1]],DK,3,20);nut(.001,0,.05,.5,.68,[.85,.1,.1],.5,6);lathe([[0,.68],[.05,.68]],[.9,.12,.1],.5,6)}
  else if(st==="kart"){lip(GD,3);well(DK,-.1);lathe([[.12,.4],[.2,.42],[.27,.2],[Rr-.05,.25]],GD,3,30);ring(4,u=>disc(.37,u,.05,.27,BK,2,1.6,12));ring(4,u=>nut(.17,u+.78,.034,.4,.55,CH,3));lathe([[0,.62],[.07,.6],[.1,.4]],DK,3,16)}
  else if(st==="golf"){const c=[.95,.95,.96];lip(c,.5);well(DK,-.1);ring(5,u=>spoke(u,[[.1,.07,.4],[.28,.075,.5],[Rr-.045,.15,.66]],.3,c,.5,[.7,.72,.75]));hub(.19,.48,c,.5,4,.13,[.1,.5,.3])}
  else if(st==="wood"){const w=[.62,.4,.2];lathe([[Rr-.1,.5],[Rr-.09,.8],[Rr+.02,.86]],[.75,.15,.12],.5,S1);lathe([[Rr-.03,-.5],[Rr-.09,.6]],w,2,S1);ring(12,u=>spoke(u,[[.12,.045,.35],[.3,.032,.32],[Rr-.08,.042,.3]],.5,w,.5,[.42,.26,.12]));lathe([[0,.95],[.07,.93],[.11,.8],[.12,.55],[.2,.5],[.21,.2]],CH,3,24);ring(6,u=>nut(.165,u,.02,.5,.6,DK,3))}
  else if(st==="wire"){lathe([[Rr-.07,.3],[Rr-.06,.72],[Rr+.01,.8],[Rr+.015,.7]],CH,3,S1);lathe([[Rr-.03,-.05],[Rr-.07,.35]],ST,3,S1);ring(18,(u,i)=>spoke(u,[[.13,.006,.72,(i%2?1:-1)*.95],[Rr-.06,.006,.12,0]],.05,CH,3));lathe([[.0,1.0],[.05,1.0],[.06,.85],[.13,.8],[.14,.6],[.09,.55],[.09,0]],CH,3,20);lathe([[.17,.5],[.33,.5]],ST,3,30);ring(12,u=>disc(.25,u,.02,.52,BK,2,1,6))}
  else if(st==="moped"){lip(SV,3);well(DK,0);ring(5,u=>spoke(u,[[.12,.06,.5],[.35,.055,.42],[Rr-.045,.1,.66]],.3,SV,3,ST));hub(.17,.56,SV,3,4,.12)}};
 deco();rim();if(both){const s=sg;sg=-s;deco();rim();sg=s}
 return g}
const ARMV=/^q-(sport|pickup|truck)$/,carMdl=(t,a)=>ARMV.test(t)&&(a||[]).indexOf("armor")>=0?t+"-armor":t==="tractor"&&(a||[]).indexOf("blade")>=0?"tractor-shovel":t;
const DRD={h:"short",hc:"#3b2f2f",sk:"#e8b78e",ey:"#4a2f1d",su:"#d8323a",he:0,gl:0};
const GQ=(()=>{const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},N={a:"αυτόματα",0:"πλήρη",1:"μεσαία",2:"ελαφριά"},
 mode=()=>{const m=g("pim_gfx");return m==="0"||m==="1"||m==="2"?m:"a"},
 guess=()=>{const v=(g("pim_gfxA")||"").split("|"),t=+v[1]||0;if((v[0]==="1"||v[0]==="2")&&Date.now()-t<14*864e5)return +v[0];const m=navigator.deviceMemory||8,c=navigator.hardwareConcurrency||8;return m<=2?2:m<=3||(c<=4&&matchMedia("(pointer:coarse)").matches&&/Android/.test(navigator.userAgent))?1:0},
 lv=()=>mode()==="a"?guess():+mode();
 return{mode,lv,auto:()=>mode()==="a",drop:q=>{q=Math.min(2,q);if(q>guess())s("pim_gfxA",q+"|"+Date.now())},set:m=>s("pim_gfx",m),next:()=>{const o=["a","0","1","2"];s("pim_gfx",o[(o.indexOf(mode())+1)%4])},name:()=>N[mode()]+(mode()==="a"?" ("+N[lv()]+")":"")}})();
const G3=(()=>{
const hex=h=>{h=String(h||"#d8323a").replace("#","");return[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)};
/* ---------- γεωμετρία ---------- */
function Geo(){this.p=[];this.n=[];this.c=[];this.k=[];this.t=[];this.i=[]}
Geo.prototype.v=function(p,n,c,k,t){c=c||[0,0,0];this.p.push(p[0],p[1],p[2]);this.n.push(n[0],n[1],n[2]);this.c.push(c[0],c[1],c[2]);this.k.push(k);this.t.push(t?t[0]:0,t?t[1]:0);return this.p.length/3-1};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
/* grid of rings -> smooth surface. rings: array of arrays of points; kf(i,j,pt)->[kind,color] */
function grid(g,R,closed,kf){const nr=R.length,nc=R[0].length,base=g.p.length/3,acc=[];
 for(let i=0;i<nr;i++)for(let j=0;j<nc;j++)acc.push([0,0,0]);
 const id=(i,j)=>i*nc+((j%nc)+nc)%nc;
 for(let i=0;i<nr-1;i++)for(let j=0;j<(closed?nc:nc-1);j++){const a=R[i][j],b=R[i+1][j],c=R[i+1][(j+1)%nc],d=R[i][(j+1)%nc];
  const f=crs(sub(b,a),sub(d,a)),f2=crs(sub(c,b),sub(a,b));[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].forEach(q=>{const t=acc[id(q[0],q[1])];t[0]+=f[0]+f2[0];t[1]+=f[1]+f2[1];t[2]+=f[2]+f2[2]})}
 for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const pt=R[i][j],m=kf(i,j,pt);g.v(pt,nrm(acc[id(i,j)]),m[1],m[0])}
 for(let i=0;i<nr-1;i++)for(let j=0;j<(closed?nc:nc-1);j++){const a=base+id(i,j),b=base+id(i+1,j),c=base+id(i+1,j+1),d=base+id(i,j+1);g.i.push(a,b,c,a,c,d)}}
function box(g,cx,cy,cz,sx,sy,sz,col,k){const h=[sx/2,sy/2,sz/2];
 [[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]].forEach(([a,b,c,s])=>{const n=[0,0,0];n[c]=s;const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,w])=>{const p=[0,0,0];p[a]=u*h[a];p[b]=w*h[b];p[c]=s*h[c];return[p[0]+cx,p[1]+cy,p[2]+cz]});
  const o=g.p.length/3;q.forEach(p=>g.v(p,n,col,k));s>0?g.i.push(o,o+1,o+2,o,o+2,o+3):g.i.push(o,o+2,o+1,o,o+3,o+2)})}
function sphere(g,cx,cy,cz,rx,ry,rz,col,k,seg){seg=seg||12;const R=[];for(let i=0;i<=seg;i++){const th=Math.PI*i/seg,ring=[];for(let j=0;j<seg*2;j++){const ph=Math.PI*j/seg;ring.push([cx+rx*Math.sin(th)*Math.cos(ph),cy+ry*Math.cos(th),cz+rz*Math.sin(th)*Math.sin(ph)])}R.push(ring)}grid(g,R,true,()=>[k,col])}
/* lathe around local z axis (wheel axis) at origin: prof=[[r,z],...] */
function lathe(g,prof,seg,kf){const R=prof.map(([r,z],pi)=>{const ring=[];for(let j=0;j<seg;j++){const a=2*Math.PI*j/seg;ring.push([r*Math.cos(a),r*Math.sin(a),z])}return ring});grid(g,R,true,(i,j)=>kf(i,j))}
function quad(g,p0,p1,p2,p3,n,col,k,uv){const o=g.p.length/3;[p0,p1,p2,p3].forEach((p,i)=>g.v(p,n,col,k,uv?uv[i]:null));g.i.push(o,o+1,o+2,o,o+2,o+3)}
function prism(g,pts2,z0,z1,col,k,place){/* extrude 2D polygon (convex-ish fan) between z0,z1; place maps [x,y,z]->world */
 const P=pts2.map(([x,y])=>[x,y]),n=P.length,cx=P.reduce((s,p)=>s+p[0],0)/n,cy=P.reduce((s,p)=>s+p[1],0)/n;
 [z0,z1].forEach((z,si)=>{const nn=place([0,0,si?1:-1],1);const o=g.p.length/3;g.v(place([cx,cy,z]),nn,col,k);P.forEach(p=>g.v(place([p[0],p[1],z]),nn,col,k));for(let j=0;j<n;j++)g.i.push(o,o+1+j,o+1+(j+1)%n)});
 for(let j=0;j<n;j++){const a=P[j],b=P[(j+1)%n],e=nrm([b[1]-a[1],-(b[0]-a[0]),0]),nn=place(e,1);quad(g,place([a[0],a[1],z0]),place([b[0],b[1],z0]),place([b[0],b[1],z1]),place([a[0],a[1],z1]),nn,col,k)}}
/* ---------- 3D συνοδηγοί (καρτούν, low-poly, ίδιο στυλ με τα οχήματα) ---------- */
function cyl(g,a,b,r0,r1,col,k,seg){seg=seg||10;const d=nrm(sub(b,a)),u=nrm(crs(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),w=crs(d,u),R=[];
 [[a,r0],[b,r1]].forEach(([c,r])=>{const ring=[];for(let j=0;j<seg;j++){const t=2*Math.PI*j/seg,cs=Math.cos(t),sn=Math.sin(t);ring.push([c[0]+r*(u[0]*cs+w[0]*sn),c[1]+r*(u[1]*cs+w[1]*sn),c[2]+r*(u[2]*cs+w[2]*sn)])}R.push(ring)});grid(g,R,true,()=>[k,col])}
/* ---- v186: κράνη και γυαλιά ---- */
function drFlat(g,cy,cz,x,pts,col,k,th){const n=pts.length;[[x+th/2,1],[x-th/2,-1]].forEach(([xx,s])=>{const o=g.p.length/3;g.v([xx,cy,cz],[s,0,0],col,k);pts.forEach(p=>g.v([xx,cy+p[0],cz+p[1]],[s,0,0],col,k));for(let j=0;j<n;j++)g.i.push(o,o+1+j,o+1+(j+1)%n)})}
const drHeart=(sc)=>{const a=[];for(let i=0;i<28;i++){const t=i/28*2*Math.PI;a.push([(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+1.5)*.0052*sc,16*Math.pow(Math.sin(t),3)*.0052*sc])}return a};
const drStar=(sc)=>{const a=[];for(let i=0;i<10;i++){const t=Math.PI/2+Math.PI*i/5,r=(i%2?.036:.088)*sc;a.push([r*Math.sin(t),r*Math.cos(t)])}return a};
const DHEL={
 1:(H,C,sv)=>{sphere(H,-.02,.82,0,.33,.3,.34,sv,3,14);box(H,.25,.82,0,.05,.09,.62,[.05,.06,.09],3);box(H,.3,.88,0,.03,.02,.5,C("#ffffff"),3);cyl(H,[0,.6,-.28],[.1,.5,-.18],.018,.018,[.08,.08,.09],2,5);cyl(H,[0,.6,.28],[.1,.5,.18],.018,.018,[.08,.08,.09],2,5)},
 2:(H,C)=>{sphere(H,-.02,.82,0,.33,.3,.34,C("#22262e"),3,14);box(H,.25,.82,0,.05,.09,.62,[.05,.06,.09],3);box(H,.3,.88,0,.03,.02,.5,C("#19e6c1"),3);cyl(H,[0,.6,-.28],[.1,.5,-.18],.018,.018,[.08,.08,.09],2,5);cyl(H,[0,.6,.28],[.1,.5,.18],.018,.018,[.08,.08,.09],2,5)},
 3:(H,C,sv)=>{/* ρετρό ανοιχτό */sphere(H,-.04,.9,0,.3,.23,.31,sv,3,14);sphere(H,.0,.8,0,.31,.03,.33,[.95,.95,.95],3,14);box(H,-.02,1.1,0,.5,.025,.07,[.96,.96,.96],3);
  [-1,1].forEach(z=>{sphere(H,-.02,.7,z*.28,.09,.12,.04,sv,3,8);cyl(H,[.06,.66,z*.27],[.2,.5,z*.12],.014,.014,[.1,.08,.07],2,5);sphere(H,-.04,.88,z*.3,.05,.05,.02,[.96,.96,.96],3,8)});cyl(H,[.2,.5,-.12],[.2,.5,.12],.014,.014,[.1,.08,.07],2,5);sphere(H,.26,.84,0,.05,.025,.2,[.09,.09,.1],3,8)},
 4:(H,C,sv)=>{/* full-face */sphere(H,-.02,.78,0,.35,.37,.36,sv,3,16);sphere(H,.16,.55,0,.2,.14,.3,sv,3,12);sphere(H,.15,.78,0,.21,.115,.33,[.05,.08,.13],1,14);
  box(H,.0,1.12,0,.6,.03,.1,[.96,.96,.96],3);[-1,1].forEach(z=>{box(H,-.02,.78,z*.34,.3,.04,.02,[.96,.96,.96],3);sphere(H,.22,.58,z*.1,.025,.03,.02,[.1,.1,.12],3,6);cyl(H,[.0,.62,z*.33],[.1,.54,z*.31],.03,.03,[.15,.15,.17],3,8)});box(H,.31,.56,0,.02,.04,.12,[.1,.1,.12],3)},
 5:(H,C)=>{/* αστροναύτη */cyl(H,[0,.47,0],[0,.56,0],.3,.28,[.93,.94,.97],3,18);cyl(H,[0,.56,0],[0,.6,0],.32,.3,[.2,.4,.9],3,18);sphere(H,0,.8,0,.37,.4,.38,[.55,.75,1],1,18);sphere(H,.08,.84,0,.3,.28,.31,[.78,.55,.12],1,16);
  cyl(H,[-.1,1.2,0],[-.12,1.34,0],.012,.012,[.8,.8,.85],3,5);sphere(H,-.12,1.35,0,.035,.035,.035,[1,.2,.2],4,8);[-1,1].forEach(z=>{sphere(H,-.05,.62,z*.36,.06,.09,.05,[.85,.86,.9],3,8)})},
 6:(H,C)=>{/* βίκινγκ */sphere(H,-.02,.88,0,.3,.24,.31,[.62,.64,.7],3,14);sphere(H,-.02,.8,0,.315,.035,.325,[.55,.4,.14],3,14);box(H,.3,.72,0,.025,.17,.04,[.58,.58,.64],3);
  [-1,1].forEach(z=>{cyl(H,[0,.98,z*.27],[-.04,1.2,z*.43],.08,.04,[.96,.93,.85],2,10);cyl(H,[-.04,1.2,z*.43],[.04,1.38,z*.38],.045,.004,[.96,.93,.85],2,8);sphere(H,-.02,.8,z*.3,.03,.03,.03,[1,.8,.2],3,6)})},
 7:(H,C,sv)=>{/* γάτα */sphere(H,-.02,.82,0,.33,.3,.34,sv,3,14);box(H,.25,.82,0,.05,.09,.62,[.05,.06,.09],3);
  [-1,1].forEach(z=>{cyl(H,[.0,1.02,z*.16],[-.02,1.34,z*.24],.12,.005,sv,3,5);cyl(H,[.03,1.04,z*.16],[.0,1.28,z*.22],.07,.005,[1,.6,.72],2,5);
   [.04,.0,-.04].forEach((dy,i)=>cyl(H,[.28,.62+dy,z*.1],[.34,.62+dy*2.2,z*.34],.006,.006,[.95,.95,.95],2,4))});sphere(H,.3,.66,0,.035,.03,.04,[1,.55,.65],3,8);box(H,.3,.88,0,.03,.02,.5,C("#ffffff"),3)},
 8:(H,C)=>{/* αεροπόρου */const L=[.46,.28,.15];sphere(H,-.04,.86,0,.3,.25,.31,L,2,14);[-1,1].forEach(z=>{sphere(H,-.04,.6,z*.27,.075,.15,.05,L,2,8);cyl(H,[.1,.5,z*.2],[.12,.44,z*.2],.01,.01,[.9,.8,.5],3,5)});
  sphere(H,-.02,.93,0,.31,.028,.32,[.1,.1,.12],2,14);[-1,1].forEach(z=>{cyl(H,[.24,.98,z*.1],[.3,.99,z*.1],.095,.095,[.75,.6,.2],3,16);cyl(H,[.29,.99,z*.1],[.315,.99,z*.1],.075,.075,[.1,.13,.18],3,16)});box(H,.29,.98,0,.02,.03,.04,[.75,.6,.2],3);sphere(H,.3,.76,0,.0,.0,.0,L,2,3)},
 9:(H,C)=>{/* ιππότη */sphere(H,-.02,.78,0,.34,.38,.35,[.7,.72,.78],3,16);box(H,.32,.8,0,.02,.025,.42,[.02,.02,.03],3);box(H,.32,.74,0,.02,.1,.025,[.02,.02,.03],3);[-.12,-.06,0,.06,.12].forEach(z=>box(H,.33,.66,z,.01,.018,.012,[.03,.03,.04],3));
  box(H,-.02,1.14,0,.52,.04,.05,[.6,.62,.68],3);for(let k=0;k<7;k++){const u=k/6,r=.1-.05*u;sphere(H,-.06-.3*u,1.2+.16*Math.sin(u*Math.PI)-.12*u,0,r,r*1.1,r*.8,[.85,.15,.2],2,8)}}};
const DGLS={
 1:(H)=>{box(H,.31,.77,0,.025,.075,.4,[.03,.03,.04],3);box(H,.3,.8,0,.02,.015,.46,[.06,.06,.07],3);[-1,1].forEach(z=>cyl(H,[.3,.79,z*.2],[-.02,.79,z*.27],.012,.012,[.06,.06,.07],2,4))},
 2:(H,C)=>{box(H,.31,.77,0,.025,.075,.4,C("#9fd6ff"),3);box(H,.3,.8,0,.02,.015,.46,[.06,.06,.07],3);[-1,1].forEach(z=>cyl(H,[.3,.79,z*.2],[-.02,.79,z*.27],.012,.012,[.06,.06,.07],2,4))},
 3:(H)=>{[-1,1].forEach(z=>{cyl(H,[.304,.78,z*.1],[.312,.78,z*.1],.088,.088,[.15,.1,.07],3,18);cyl(H,[.31,.78,z*.1],[.318,.78,z*.1],.07,.07,[.6,.78,.9],1,18);cyl(H,[.3,.79,z*.18],[-.02,.79,z*.27],.008,.008,[.15,.1,.07],2,4)});cyl(H,[.314,.79,-.025],[.314,.79,.025],.008,.008,[.15,.1,.07],2,4)},
 4:(H)=>{[-1,1].forEach(z=>{sphere(H,.312,.775,z*.1,.012,.1,.088,[.8,.62,.16],3,12);sphere(H,.318,.775,z*.1,.012,.088,.076,[.08,.1,.12],3,12);cyl(H,[.3,.8,z*.18],[-.02,.79,z*.27],.008,.008,[.8,.62,.16],3,4)});cyl(H,[.316,.82,-.03],[.316,.82,.03],.008,.008,[.8,.62,.16],3,4);cyl(H,[.314,.86,-.1],[.314,.86,.1],.007,.007,[.8,.62,.16],3,4)},
 5:(H)=>{[-1,1].forEach(z=>{drFlat(H,.775,z*.1,.307,drHeart(1.2),[.95,.2,.5],3,.012);drFlat(H,.775,z*.1,.316,drHeart(1),[1,.55,.75],3,.01);cyl(H,[.3,.8,z*.2],[-.02,.79,z*.27],.008,.008,[.95,.2,.5],2,4)});cyl(H,[.314,.8,-.03],[.314,.8,.03],.008,.008,[.95,.2,.5],2,4)},
 6:(H)=>{[-1,1].forEach(z=>{drFlat(H,.775,z*.1,.307,drStar(1.18),[.9,.7,.1],3,.012);drFlat(H,.775,z*.1,.316,drStar(1),[1,.88,.35],3,.01);cyl(H,[.3,.8,z*.2],[-.02,.79,z*.27],.008,.008,[.9,.7,.1],2,4)});cyl(H,[.314,.8,-.03],[.314,.8,.03],.008,.008,[.9,.7,.1],2,4)},
 7:(H)=>{box(H,.312,.775,-.1,.014,.085,.12,[.9,.1,.1],3);box(H,.312,.775,.1,.014,.085,.12,[.1,.7,.95],3);box(H,.308,.775,0,.012,.095,.34,[.96,.96,.96],2);box(H,.31,.81,0,.016,.016,.44,[.96,.96,.96],2);[-1,1].forEach(z=>cyl(H,[.3,.8,z*.2],[-.02,.79,z*.27],.01,.01,[.96,.96,.96],2,4))},
 8:(H)=>{[-1,1].forEach(z=>{box(H,.314,.775,z*.1,.026,.07,.145,[.02,.02,.03],3);cyl(H,[.3,.8,z*.18],[-.02,.79,z*.27],.01,.01,[.02,.02,.03],2,4)});box(H,.312,.808,0,.03,.022,.4,[.02,.02,.03],3);box(H,.316,.79,0,.024,.02,.04,[.02,.02,.03],3)},
 9:(H)=>{box(H,.315,.775,0,.035,.065,.46,[.02,.03,.05],3);box(H,.322,.775,0,.012,.03,.4,[.1,.95,1],4);[-1,1].forEach(z=>{sphere(H,.3,.775,z*.24,.03,.05,.04,[.12,.14,.2],3,8);cyl(H,[.3,.79,z*.24],[-.02,.79,z*.27],.012,.012,[.08,.09,.12],2,4)})}};
/* ---- Χαρακτήρες (v2): κοινός σκελετός με σμιλεμένο κεφάλι, μαλλιά από τούφες, ρούχα και χέρια ---- */
let FLO=0;/* 1: λιγότερα πολύγωνα (βόλτα) */
const FK=(()=>{const PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sg=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),sh=(c,k)=>c.map(v=>cl(v*k,0,1));
 /* επιφάνεια κεφαλιού: u αζιμούθιο (0 = μπροστά), v ύψος */
 const HP=(u,v,o)=>{o=o||0;const cv=sg(Math.cos(v),.88),sv=sg(Math.sin(v),.94),cu=sg(Math.cos(u),.9),su=sg(Math.sin(u),.9);let x=(.258+o)*cv*cu,y=(.29+o)*sv,z=(.262+o)*cv*su;const t=cl(-y/.29,0,1.2),j=1-.2*Math.pow(t,1.6);return[x*j+.018*t*Math.max(0,cu)-.004,.735+y,z*j]};
 /* επιφάνεια κορμού */
 const BR=[[-.02,.2,.27],[.08,.205,.285],[.18,.21,.305],[.27,.2,.32],[.335,.175,.305],[.385,.14,.24],[.42,.115,.17],[.45,.1,.115]],
 TB=(u,y,o)=>{o=o||0;let i=0;while(i<BR.length-2&&y>BR[i+1][0])i++;const a=BR[i],b=BR[i+1],k=cl((y-a[0])/(b[0]-a[0]),0,1),q=k*k*(3-2*k),rx=a[1]+(b[1]-a[1])*k+o,rz=a[2]+(b[2]-a[2])*k+o,n=.82;return[rx*sg(Math.cos(u),n),y,rz*sg(Math.sin(u),n)]};
 /* κέλυφος πάνω σε επιφάνεια f, u0..u1, με v όρια συνάρτηση του u */
 const shell=(g,f,u0,u1,nu,a,b,nv,o,c,k)=>{if(FLO){nu=Math.ceil(nu*.6);nv=Math.max(3,Math.ceil(nv*.6))}const R=[];for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,p=a(u),q=b(u),r=[];for(let j=0;j<=nv;j++){const s=j/nv;r.push(f(u,p+(q-p)*s,o(u,s,i/nu)))}R.push(r)}grid(g,R,false,(i,j)=>[k==null?2:k,typeof c==="function"?c(i/nu,j/nv):c])};
 /* σωλήνας κατά μήκος σημείων (Catmull) με μεταβλητή ακτίνα */
 const tube=(g,P,r,c,k,S,fl)=>{const Q=[],n=P.length,SB=FLO?(n>6?1:2):n>6?2:3;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(n-1,i+2)];for(let t=0;t<(i===n-2?SB+1:SB);t++){const u=t/SB,u2=u*u,u3=u2*u;Q.push([[0,1,2].map(m=>.5*(2*b[m]+(d[m]-a[m])*u+(2*a[m]-5*b[m]+4*d[m]-e[m])*u2+(3*b[m]-a[m]-3*d[m]+e[m])*u3)),r[i]+(r[i+1]-r[i])*u].flat())}}
  S=S||8;if(FLO)S=Math.max(4,Math.round(S*.62));const R=[];let pn=null;Q.forEach((q,i)=>{const A=Q[Math.max(0,i-1)],B=Q[Math.min(Q.length-1,i+1)],d=nrm(sub(B,A));let a=pn?sub(pn,d.map(v=>v*(pn[0]*d[0]+pn[1]*d[1]+pn[2]*d[2]))):crs(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]);a=nrm(a);pn=a;const w=crs(d,a);R.push([...Array(S)].map((_,j)=>{const t=2*PI*j/S,cs=Math.cos(t)*q[3],sn=Math.sin(t)*q[3]*(fl||1);return[0,1,2].map(m=>q[m]+a[m]*cs+w[m]*sn)}))});
  const cap=(r,q)=>r.map(()=>q.slice(0,3));R.unshift(cap(R[0],Q[0]));R.push(cap(R[R.length-1],Q[Q.length-1]));grid(g,R,true,()=>[k==null?2:k,c])};
 const el=(g,x,y,z,a,b,c,col,k,s)=>sphere(g,x,y,z,a,b,c,col,k==null?2:k,FLO?Math.max(4,Math.round((s||8)*.6)):s||8);
 const face=(g,P,n,c,k)=>{const o=g.p.length/3;P.forEach(p=>g.v(p,n,c,k==null?2:k));for(let i=1;i<P.length-1;i++)g.i.push(o,o+i,o+i+1)};
 /* ---- πρόσωπο ---- */
 const head=(H,F)=>{const S=hex(F.skin).map((v,i)=>cl(v*[1.05,1,.94][i],0,1)),bl=mx(S,[.93,.42,.38],.38),dk=sh(S,.72),R=[];const N=FLO?14:22,M=FLO?18:28;for(let i=0;i<=N;i++){const v=-PI/2+PI*i/N;R.push([...Array(M)].map((_,j)=>HP(2*PI*j/M,v)))}
  grid(H,R,true,(i,j)=>{const u=2*PI*j/M,v=-PI/2+PI*i/N,w=u>PI?u-2*PI:u,d=Math.hypot((Math.abs(w)-.74)/.3,(v+.2)/.2);return[2,mx(S,bl,cl(1-d,0,1)*.85)]});
  [-1,1].forEach(s=>{/* αυτιά */el(H,-.01,.73,s*.262,.045,.07,.03,S);el(H,.004,.73,s*.283,.026,.045,.012,dk,2,6);
   /* μάτια: ασπράδι, ίριδα, κόρη, λάμψη, βλέφαρο */
   const E=[.228,.762,s*.1],q=.2*s,iris=hex(F.eye||"#4a2f1d");el(H,E[0],E[1],E[2],.03,.066,.057,[.97,.97,.98],2,12);
   const dsc=(r,x,dy,dz,c,k)=>el(H,E[0]+x,E[1]-.003+dy,E[2]-s*.006+dz,.006,r*1.06,r,c,k,10);dsc(.041,.0255,0,0,sh(iris,.7),2);dsc(.035,.0275,-.002,0,sh(iris,1.35),2);dsc(.0215,.0305,0,0,[.02,.02,.025],2);dsc(.0105,.0345,.017,.013,[1,1,1],4);dsc(.0055,.0345,-.015,-.012,[1,1,1],4);
   shell(H,(a,t,o)=>[E[0]+(.034+o)*Math.cos(t)*Math.cos(a),E[1]+(.0695+o)*Math.sin(t),E[2]+(.0605+o)*Math.cos(t)*Math.sin(a)],-1.5,1.5,10,a=>(F.lid==null?.86:F.lid)-.16*Math.cos(a)+.1*Math.abs(a)*0,()=>PI/2,4,()=>0,S,2);
   {const P=[];for(let i=0;i<=6;i++){const a=(-1.25+2.5*i/6)*1,t=(F.lid==null?.86:F.lid)-.16*Math.cos(a);P.push([E[0]+.037*Math.cos(t)*Math.cos(a),E[1]+.0705*Math.sin(t),E[2]+.0625*Math.cos(t)*Math.sin(a)])}tube(H,P,P.map((_,i)=>.0062),[.1,.07,.06],2,5)}
   /* φρύδι */
   const br=hex(F.brow||F.hair||"#3b2f2f"),bw=F.bw||1,by=F.by||0;tube(H,[HP(s*.14,.44+by,.01),HP(s*.38,.475+by,.018),HP(s*.68,.375+by*.5,.01)],[.013*bw,.0165*bw,.006],br,2,7,.8)});
  /* μύτη */
  const ns=F.nose||1;tube(H,[[.232,.775,0],[.262,.73,0],[.287*(ns>1?1.03:1),.69,0]],[.018,.022*ns,.03*ns],mx(S,bl,.22),2,9);[-1,1].forEach(s=>el(H,.258,.684,s*.022*ns,.018,.014,.014,mx(S,bl,.28),2,6));
  /* στόμα */
  if(!F.nomouth){const sm=1.5*(F.smile==null?1:F.smile),L=[];for(let i=0;i<=6;i++){const u=-.33+.66*i/6;L.push(HP(u,-.45+.07*sm*Math.pow(u/.33,2),.005))}tube(H,L,[.004,.008,.0105,.0115,.0105,.008,.004],mx(S,[.5,.1,.12],.8),2,6);el(H,...HP(0,-.555,.0),.012,.012,.036,mx(S,[.8,.35,.32],.4),2,7)}
  cyl(H,[0,.4,0],[0,.52,0],.095,.09,sh(S,.9),2,12)};
 /* ---- μαλλιά ---- */
 const grv=(n,d,p)=>(u,s)=>1+d*Math.sin(u*n+(p||0)*s);
 /* σκούφια μαλλιών: h(u) κατώτερο όριο (ύψος), th πάχος */
 const cap=(H,c,h,th,n,d)=>{const G=grv(n||18,d==null?.16:d,2.5),c2=sh(c,.72),c3=mx(c,[1,1,1],.1);shell(H,HP,-PI,PI,48,h,()=>PI/2-.001,9,(u,s)=>th*Math.pow(cl(s*5,0,1),.5)*(s<.92?1+(G(u,s)-1)*(1-s):1),(i,s)=>{const w=.5+.5*Math.sin((-PI+2*PI*i)*(n||18)+2.5*s);return mx(c2,c3,s<.08?0:(.35+.65*w))},2)};
 const lock=(H,P,r,c,fl)=>{tube(H,P,r,c,2,8,fl);};
 /* στριφτή μπούκλα */
 const curl=(H,x,y0,y1,z,R,r,c,turns)=>{const P=[],n=Math.round(turns*7);for(let i=0;i<=n;i++){const t=i/n,a=t*turns*2*PI,k=R*(1-.35*t);P.push([x+Math.cos(a)*k,y0+(y1-y0)*t,z+Math.sin(a)*k])}tube(H,P,P.map((_,i)=>r*(1-.4*i/n)),c,2,7)};
 /* γένι: κέλυφος στο κάτω μισό. len: πόσο κρεμάει, top: πάνω όριο στα πλάγια */
 const beard=(H,c,o)=>{const L=o.len||0,w=o.w||1.35,c2=sh(c,.72),c3=mx(c,[1,1,1],.12),n=o.n||17;const f=(u,v,t)=>{const p=HP(u,v,t),k=cl((-v-.35)/.9,0,1)*Math.pow(Math.max(0,Math.cos(u*.62)),1.3);return[p[0]+(o.fwd||.02)*k,p[1]-L*k*k*(1+.10*Math.sin(u*n)),p[2]*(1-.12*k*(L>.12?1.6:.4))]};
  shell(H,f,-w,w,44,()=>-1.42,u=>{const a=Math.abs(u);return a<.42?-.52+(.0)*a:a<.72?-.52+(a-.42)/.3*.24:-.28+(a-.72)/(w-.72)*((o.side==null?.1:o.side)+.28)},14,(u,s)=>(o.th||.045)*Math.pow(cl(Math.min((1-s)*4.5,1),0,1),.5)*(1+.2*Math.sin(u*n+3*s)),(i,s)=>mx(c2,c3,.5+.5*Math.sin((-w+2*w*i)*n+3*s)),2)};
 const mus=(H,c,o)=>{o=o||{};const l=o.l||.38,d=o.d||0,r=o.r||.024;[-1,1].forEach(s=>{tube(H,[HP(s*.03,-.235,.022),HP(s*l*.45,-.27,.03),HP(s*l*.85,-.33-d*.5,.018),HP(s*l*1.12,-.3-d,.008)],[r*.7,r,r*.62,r*.12],c,2,8,.8)})};
 const goatee=(H,c,l)=>{tube(H,[HP(0,-.56,.004),HP(0,-.8,.022),[.215,.45-l*.3,0],[.215,.43-l,0]],[.014,.034,.026,.003],c,2,9)};
 /* ---- σώμα ---- */
 const torso=(B,c,k)=>{const R=[],N=16;for(let i=0;i<=N;i++){const y=-.02+.47*i/N;R.push([...Array(32)].map((_,j)=>TB(2*PI*j/32,y)))}grid(B,R,true,()=>[k||2,c])};
 /* λωρίδα πάνω στον κορμό: από u=a(y) έως b(y) */
 const strip=(B,y0,y1,a,b,o,c,k,n)=>{n=n||8;const R=[];for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n,p=a(y),q=b(y),m=6,r=[];for(let j=0;j<=m;j++)r.push(TB(p+(q-p)*j/m,y,o*(j===0||j===m?.25:1)));R.push(r)}grid(B,R,false,()=>[k||2,c])};
 const btn=(B,u,y,c,r,o)=>{const p=TB(u,y,o==null?.02:o);el(B,p[0],p[1],p[2],r||.013,r||.013,r||.013,c,3,8)};
 /* χέρι με μανίκι, μανσέτα και δάχτυλα. grip: κλειστή παλάμη */
 const arm=(g,P,c,cuff,skin,grip,s)=>{const S=hex(skin).map((v,i)=>cl(v*[1.05,1,.94][i],0,1)),n=P.length,a=P[n-2],b=P[n-1],d=nrm(sub(b,a));{const f=P[0],Z=[[f[0],f[1]+.022,f[2]*.72]].concat(P);tube(g,Z,Z.map((_,i)=>i?.088-.028*(i-1)/(n-1):.05),c,2,12)}const at=t=>b.map((v,i)=>v+d[i]*t);cyl(g,at(-.03),at(.022),.066,.068,cuff,2,14);cyl(g,at(.0),at(.05),.042,.042,S,2,10);const h=at(.085);el(g,h[0],h[1],h[2],.05,.052,.048,S,2,10);
  const w=nrm(crs(d,[1,0,0])),up=nrm(crs(w,d));if(grip){for(let i=0;i<4;i++){const y=h[1]-.034+i*.023;tube(g,[[h[0]+.012,y,h[2]-s*.045],[h[0]+.055,y,h[2]-s*.028],[h[0]+.058,y,h[2]+s*.012]],[.014,.0155,.013],S,2,7)}tube(g,[[h[0],h[1]+.03,h[2]+s*.035],[h[0]+.05,h[1]+.045,h[2]+s*.03],[h[0]+.066,h[1]+.04,h[2]-s*.005]],[.016,.0165,.013],S,2,7)}
  else{for(let i=0;i<4;i++){const q=(i-1.5)*.023;tube(g,[h.map((v,m)=>v+w[m]*q+d[m]*.02),h.map((v,m)=>v+w[m]*q*1.15+d[m]*.075),h.map((v,m)=>v+w[m]*q*1.15+d[m]*.1-(m===1?.02:0))],[.0155,.0145,.011],S,2,7)}tube(g,[h.map((v,m)=>v+w[m]*.03*s),h.map((v,m)=>v+w[m]*.06*s+d[m]*.045)],[.0165,.012],S,2,7)}return h};
 const plinth=g=>{cyl(g,[0,-.05,0],[0,.0,0],.4,.4,[.1,.11,.15],2,36);cyl(g,[0,0,0],[0,.018,0],.4,.375,[.16,.18,.25],2,36);cyl(g,[0,-.022,0],[0,-.014,0],.404,.404,[.1,.9,.76],4,36);const c=[];for(let i=0;i<36;i++){const a=i/36*2*PI;c.push([Math.cos(a)*.376,.018,Math.sin(a)*.376])}face(g,c,[0,1,0],[.13,.15,.21])};
 return{PI,cl,mx,sh,HP,TB,shell,tube,el,face,head,cap,lock,curl,beard,mus,goatee,torso,strip,btn,arm,plinth}})();
/* ρούχα */
const FW={
 /* σακάκι με πέτα, πουκάμισο, γιλέκο */
 suit(B,o){const{strip,btn,sh,TB,mx}=FK,c=hex(o.c),v=o.vest?hex(o.vest):null,w=y=>.1+.62*Math.pow(FK.cl((y-.06)/.36,0,1),1.15);FK.torso(B,c);
  strip(B,.0,.425,y=>-w(y),y=>w(y),.006,v||hex("#f7f6f2"),2,10);if(v)strip(B,.2,.43,y=>-.02-1.9*(y-.2),y=>.02+1.9*(y-.2),.011,hex("#f7f6f2"));
  const lp=sh(c,1.32).map(x=>x+.02);[-1,1].forEach(s=>{strip(B,.05,.42,y=>s*w(y)*.97,y=>s*(w(y)+.10+.26*Math.max(0,Math.min(1,(y-.05)/.2))*(y>.3?1-(y-.3)*2.2:1)),.02,lp,2,10);strip(B,.0,.05,y=>s*.1,y=>s*.17,.012,sh(c,.8));
   /* τσέπη */strip(B,.075,.09,()=>s*.62,()=>s*.98,.01,sh(c,.62),2,1)});
  if(v)[.05,.105,.16].forEach(y=>btn(B,0,y,hex(o.b||"#e0b441"),.011,.016));else if(!o.nob)[.03].forEach(y=>btn(B,.13,y,hex(o.b||"#22242c"),.013,.02));
  /* γιακάς πουκαμίσου */[-1,1].forEach(s=>FK.tube(B,[[-.09,.455,s*.07],[.03,.452,s*.105],[.12,.43,s*.05]],[.024,.026,.014],hex("#ffffff"),2,8,.6))},
 bow(B,c){c=hex(c);[-1,1].forEach(s=>FK.tube(B,[[.128,.41,s*.008],[.132,.412,s*.045],[.124,.412,s*.075]],[.012,.026,.03],c,2,8,.55));FK.el(B,.14,.41,0,.018,.02,.018,FK.sh(c,.75))},
 tie(B,c){c=hex(c);FK.el(B,.138,.4,0,.018,.022,.024,FK.sh(c,.8));FK.strip(B,.12,.39,y=>-.1+.16*Math.max(0,y-.2),y=>.1-.16*Math.max(0,y-.2),.022,c)},
 /* μακρύ παλτό εποχής: σιρίτι, κουμπιά */
 coat(B,o){const{strip,btn,sh}=FK,c=hex(o.c),g=hex(o.t||"#e0b441"),w=y=>.3+.35*Math.max(0,y-.1);FK.torso(B,c);strip(B,.0,.43,y=>-w(y),y=>w(y),.006,hex(o.v||"#d8b65a"),2,10);
  [-1,1].forEach(s=>{strip(B,.0,.4,y=>s*w(y)*.98,y=>s*(w(y)+.17),.016,sh(c,1.22),2,10);strip(B,.0,.4,y=>s*(w(y)-.02),y=>s*(w(y)+.035),.021,g,3,10);[.05,.13,.21,.29].forEach(y=>btn(B,s*(w(y)+.12),y,g,.015,.026))});[.04,.1,.16].forEach(y=>btn(B,0,y,g,.012,.014))},
 /* δαντελένια γραβάτα (jabot) */
 jabot(B,l){const W=hex("#ffffff"),W2=hex("#e3e6ee");FK.tube(B,[[-.1,.45,0],[-.05,.455,.1],[.06,.45,.1],[.125,.435,0],[.06,.45,-.1],[-.05,.455,-.1],[-.1,.45,0]],[.03,.03,.03,.03,.03,.03,.03],W,2,8);
  for(let i=0;i<4;i++){const y=.4-i*(l||.05),r=.045+.013*i;for(let k=-2;k<=2;k++)FK.el(B,.15+.02*i-.012*Math.abs(k)+.004*(k&1),y-.008*Math.abs(k),k*r*.42,.022,.034,.02,k&1?W2:W,2,7)}},
 ruff(B){for(let k=0;k<26;k++){const a=k/26*6.2832,s=k&1;FK.tube(B,[[Math.cos(a)*.1,.45,Math.sin(a)*.1],[Math.cos(a)*.18,.452+.012*s,Math.sin(a)*.185]],[.02,.03],hex(s?"#ffffff":"#dfe2ea"),2,6)}},
 /* μανίκια: δεξί (z<0) σηκωμένο με αντικείμενο, αριστερό μπροστά */
 arms(PB,F,c,cuff,noProp){const C=hex(c),Q=hex(cuff||"#ffffff");FK.arm(PB,[[-.01,.315,.265],[.0,.2,.365],[.09,.12,.36],[.2,.13,.25]],C,Q,F.skin,0,1);
  if(noProp)FK.arm(PB,[[-.01,.315,-.265],[.0,.2,-.365],[.09,.12,-.36],[.2,.13,-.25]],C,Q,F.skin,0,-1);else FK.arm(PB,[[-.01,.315,-.265],[.04,.24,-.39],[.16,.33,-.46],[.25,.44,-.47]],C,Q,F.skin,1,-1)}};
/* αντικείμενα: κρατιούνται γύρω από το (.31, .52, -.48) */
const FP={x:.335,y:.52,z:-.475,
 crown(g){const G=hex("#f0c23a"),x=.36,y=.68,z=-.475;cyl(g,[x,.56,z],[x,y-.02,z],.012,.012,hex("#8a5a2b"),2,6);const R=[];for(let i=0;i<=1;i++)R.push([...Array(20)].map((_,j)=>{const a=j/20*6.2832;return[x+Math.cos(a)*(.1+.015*i),y+(i?.06+(j%4===0?.06:j%2===0?.02:0):0),z+Math.sin(a)*(.1+.015*i)]}));grid(g,R,true,()=>[3,G]);FK.tube(g,[...Array(9)].map((_,j)=>{const a=j/8*6.2832;return[x+Math.cos(a)*.101,y+.008,z+Math.sin(a)*.101]}),Array(9).fill(.013),FK.sh(G,.85),3,7);for(let j=0;j<5;j++){const a=j/5*6.2832;FK.el(g,x+Math.cos(a)*.115,y+.125,z+Math.sin(a)*.115,.015,.015,.015,G,3,6);FK.el(g,x+Math.cos(a+.6)*.112,y+.03,z+Math.sin(a+.6)*.112,.013,.015,.013,j&1?hex("#d6303a"):hex("#2f7de1"),3,6)}},
 scope(g){const A=[.24,.41,-.44],D=nrm([.42,.62,-.42]),p=t=>A.map((v,i)=>v+D[i]*t),br=hex("#7a4a22"),G=hex("#e8b94a");cyl(g,p(0),p(.05),.04,.044,G,3,14);cyl(g,p(.05),p(.24),.042,.046,br,2,14);cyl(g,p(.24),p(.27),.052,.052,G,3,14);cyl(g,p(.27),p(.45),.052,.057,br,2,14);cyl(g,p(.45),p(.5),.067,.069,G,3,14);const c=[],w=nrm(crs(D,[0,1,0])),u=crs(w,D);for(let i=0;i<14;i++){const a=i/14*6.2832;c.push(p(.497).map((v,m)=>v+(w[m]*Math.cos(a)+u[m]*Math.sin(a))*.062))}FK.face(g,c,D,[.55,.8,1],3)},
 apple(g){const x=.35,y=.665,z=-.48,R=[],c=hex("#e0322f");for(let i=0;i<=12;i++){const t=Math.PI*i/12,r=.088*Math.sin(t)*(1+.12*Math.cos(t)),yy=.082*Math.cos(t)-(.03*Math.exp(-Math.pow(Math.sin(t)/.35,2)))*(t<1.5?1:-.6);R.push([...Array(16)].map((_,j)=>{const a=j/16*6.2832,k=1+.035*Math.cos(a*5)*(t>1.8?1:.2);return[x+Math.cos(a)*r*k,y+yy,z+Math.sin(a)*r*k]}))}grid(g,R,true,(i,j)=>[3,FK.mx(c,hex("#f6b53a"),i<4&&j%16<5?.35:0)]);FK.tube(g,[[x,y+.05,z],[x+.004,y+.1,z],[x+.018,y+.125,z]],[.007,.006,.008],hex("#5a3a1e"),2,6);FK.tube(g,[[x,y+.09,z],[x+.02,y+.125,z+.035],[x+.03,y+.12,z+.075]],[.004,.024,.002],hex("#4caf50"),2,8,.25)},
 thermo(g){const x=.35,z=-.475;cyl(g,[x,.5,z],[x,1.0,z],.03,.03,[.86,.93,1],3,12);FK.el(g,x,1.0,z,.03,.03,.03,[.86,.93,1],3,8);cyl(g,[x+.004,.52,z],[x+.004,.86,z],.0315,.0315,hex("#e23b3b"),3,12);FK.el(g,x,.47,z,.055,.06,.055,hex("#e23b3b"),3,10);for(let i=0;i<7;i++)box(g,x+.031,.62+i*.05,z-.008,.006,.006,i%2?.022:.034,[.12,.14,.2],2)},
 clock(g){const x=.36,z=-.48,W=hex("#8a5a2b"),G=hex("#e8b94a");cyl(g,[x-.02,.5,z],[x-.02,.62,z],.014,.014,W,2,6);box(g,x,.75,z,.09,.22,.19,W,2);box(g,x,.87,z,.11,.025,.22,FK.sh(W,.75),2);FK.face(g,[[x+.045,.88,z-.1],[x+.045,.88,z+.1],[x+.045,.96,z]],[1,0,0],W);cyl(g,[x+.04,.765,z],[x+.05,.765,z],.075,.075,G,3,20);const c=[];for(let i=0;i<20;i++){const a=i/20*6.2832;c.push([x+.052,.765+Math.sin(a)*.064,z+Math.cos(a)*.064])}FK.face(g,c,[1,0,0],[.98,.97,.92]);box(g,x+.056,.785,z,.004,.045,.008,[.08,.08,.1],2);box(g,x+.056,.765,z+.016,.004,.008,.034,[.08,.08,.1],2);cyl(g,[x+.03,.65,z],[x+.05,.545,z+.05],.005,.005,G,3,5);FK.el(g,x+.053,.535,z+.055,.014,.03,.03,G,3,10)},
 axes(g){const o=[.35,.6,-.48],ar=(d,c)=>{const e=o.map((v,i)=>v+d[i]*.27),f=o.map((v,i)=>v+d[i]*.35);cyl(g,o,e,.012,.012,c,3,8);cyl(g,e,f,.032,.001,c,3,10)};ar([0,1,0],hex("#4ade80"));ar([.25,0,-.95],hex("#ff5a5a"));ar([.9,0,.4],hex("#5aa9ff"));FK.el(g,...o,.026,.026,.026,[.95,.95,.98],3,8);const p=[o[0]+.12,o[1]+.19,o[2]-.14];FK.el(g,...p,.028,.028,.028,hex("#ffc857"),4,8);for(let i=0;i<5;i++)FK.el(g,p[0],o[1]+.03+i*.032,p[2],.005,.009,.005,[.9,.92,1],4,4)},
 mol(g){const o=[.36,.77,-.48];[[0,0,0,.06,"#19c6e6"],[.02,.1,.05,.042,"#8bd13f"],[.03,.07,-.085,.045,"#ff5a5a"],[-.01,-.075,.08,.04,"#ffc857"],[.04,-.07,-.06,.036,"#b07cff"],[0,.17,-.03,.032,"#ff8ad0"]].forEach(([x,y,z,r,c],i,A)=>{const p=[o[0]+x,o[1]+y,o[2]+z];FK.el(g,...p,r,r,r,hex(c),3,10);if(i)cyl(g,o,p,.01,.01,[.8,.83,.9],3,6)});cyl(g,[.345,.53,-.475],o,.01,.01,[.8,.83,.9],3,6)},
 engine(g){const x=.35,z=-.48,D=hex("#3a3f4c"),G=hex("#e8b94a");cyl(g,[x,.53,z],[x,.58,z],.045,.075,D,3,16);cyl(g,[x,.58,z],[x,.72,z],.075,.075,[.8,.86,.95],3,16);cyl(g,[x,.6,z],[x,.625,z],.079,.079,G,3,16);cyl(g,[x,.7,z],[x,.725,z],.079,.079,G,3,16);cyl(g,[x,.72,z],[x,.8,z],.013,.013,[.7,.73,.8],3,8);cyl(g,[x,.8,z],[x,.825,z],.045,.045,D,3,14);[[0,.0,.052,.17,"#ff7a1a"],[.012,.0,.034,.115,"#ffc43a"],[.022,.0,.018,.065,"#fff3b0"]].forEach(([d,q,r,h,c])=>FK.tube(g,[[x+d,.825,z],[x+d,.825+h*.4,z+.004],[x+d,.825+h,z-.012]],[r*.75,r,.002],hex(c),4,9))},
 torsion(g){const x=.35,z=-.48,W=hex("#8a5a2b");cyl(g,[x,.54,z],[x,.95,z],.013,.013,W,2,8);cyl(g,[x,.95,z],[x+.0,.95,z+.0],.02,.02,W,2,6);cyl(g,[x+.02,.86,z-.17],[x+.02,.86,z+.17],.009,.009,hex("#e8b94a"),3,6);[["#e8413a",-1],["#3b82f6",1]].forEach(([c,s])=>{FK.el(g,x+.02,.86,z+s*.18,.052,.052,.052,hex(c),3,12);box(g,x+.073,.86,z+s*.18,.008,.012,.046,[1,1,1],4);if(s<0)box(g,x+.073,.86,z+s*.18,.008,.046,.012,[1,1,1],4)});FK.el(g,x,.965,z,.028,.028,.028,hex("#e8b94a"),3,8)},
 spring(g){const x=.35,z=-.48,P=[];for(let i=0;i<=48;i++){const a=i/8*6.2832;P.push([x+Math.cos(a)*.05,.66+i/48*.27,z+Math.sin(a)*.05])}FK.tube(g,P,P.map(()=>.0095),[.85,.88,.94],3,6);box(g,x,.955,z,.12,.03,.15,hex("#8a5a2b"),2);cyl(g,[x,.56,z],[x,.65,z],.06,.055,hex("#e8b94a"),3,16);cyl(g,[x,.65,z],[x,.665,z],.02,.02,[.7,.73,.8],3,8)},
 gyro(g){const x=.36,z=-.5,y=.8,C=hex("#19c6e6"),ring=(R,r,c,f)=>FK.tube(g,[...Array(17)].map((_,j)=>f(j/16*6.2832,R)),Array(17).fill(r),c,3,7);ring(.15,.011,hex("#e8b94a"),(a,R)=>[x+Math.sin(a)*.3*R,y+Math.cos(a)*R,z+Math.sin(a)*.95*R]);ring(.105,.02,C,(a,R)=>[x+Math.cos(a)*.75*R,y+Math.sin(a)*.62*R*.9,z+Math.sin(a+.8)*R]);for(let i=0;i<3;i++){const a=i*1.047,p=k=>{const b=a+k*Math.PI,R=.1;return[x+Math.cos(b)*.75*R,y+Math.sin(b)*.62*R*.9,z+Math.sin(b+.8)*R]};cyl(g,p(0),p(1),.007,.007,[.9,.93,1],3,6)}FK.el(g,x,y,z,.026,.026,.026,hex("#e8b94a"),3,8);cyl(g,[x-.01,.53,z],[x-.002,.655,z],.012,.012,hex("#e8b94a"),3,8)},
 antenna(g){const x=.35,z=-.48;cyl(g,[x,.53,z],[x,.86,z],.013,.009,[.82,.85,.92],3,8);FK.el(g,x,.88,z,.032,.032,.032,hex("#ff4b4b"),4,10);[.075,.12,.165].forEach((R,i)=>[-1,1].forEach(s=>FK.tube(g,[...Array(6)].map((_,j)=>{const a=(-.7+1.4*j/5);return[x,.88+Math.sin(a)*R,z+s*Math.cos(a)*R]}),[.004,.009,.01,.01,.009,.004],FK.mx(hex("#5fd8ff"),[.2,.4,.7],i*.22),4,6)))},
 magnet(g){const x=.36,z=-.48,P=a=>[x,.72+Math.sin(a)*-.085,z+Math.cos(a)*.085];const L=(s,c)=>{FK.tube(g,[[x,.62,z],[x,.625,z+s*.045],[x,.66,z+s*.085],[x,.72,z+s*.095],[x,.8,z+s*.095]],[.03,.03,.03,.03,.03],hex(c),3,10);cyl(g,[x,.8,z+s*.095],[x,.855,z+s*.095],.031,.031,[.9,.92,.96],3,12);const q=[];for(let i=0;i<12;i++){const a=i/12*6.2832;q.push([x+Math.cos(a)*.031,.855,z+s*.095+Math.sin(a)*.031])}FK.face(g,q,[0,1,0],[.95,.96,1],3)};L(-1,"#e8413a");L(1,"#3b82f6");[.05,.085].forEach((h,i)=>FK.tube(g,[...Array(7)].map((_,j)=>{const a=Math.PI*j/6;return[x,.875+Math.sin(a)*h,z+Math.cos(a)*(.06+.035*i)]}),Array(7).fill(.006),hex("#9fe3ff"),4,5))},
 cat(g){const x=.36,z=-.48,W=hex("#c08a4e"),K=hex("#3a3d4a");box(g,x,.63,z,.17,.14,.2,W,2);[-1,1].forEach(s=>FK.face(g,[[x+.085,.7,z+s*.1],[x-.085,.7,z+s*.1],[x-.085,.74,z+s*.165],[x+.085,.74,z+s*.165]],[0,1,0],FK.sh(W,1.15)));box(g,x+.087,.63,z,.004,.14,.03,FK.sh(W,.75),2);FK.el(g,x+.01,.77,z,.075,.07,.082,K,2,12);[-1,1].forEach(s=>{cyl(g,[x,.815,z+s*.045],[x-.005,.885,z+s*.062],.03,.001,K,2,7);cyl(g,[x+.012,.82,z+s*.045],[x+.006,.865,z+s*.058],.016,.001,hex("#ff9fb0"),2,6);FK.el(g,x+.078,.782,z+s*.032,.01,.017,.016,hex("#ffe14a"),4,8);FK.el(g,x+.086,.782,z+s*.032,.005,.015,.005,[.02,.02,.03],2,6);FK.el(g,x+.07,.7,z+s*.045,.03,.022,.024,[.9,.9,.93],2,7);[.004,-.012].forEach(d=>cyl(g,[x+.08,.752+d,z+s*.02],[x+.08,.757+d*2,z+s*.085],.0022,.0015,[.95,.95,1],2,4))});FK.el(g,x+.085,.76,z,.01,.007,.009,hex("#ff9fb0"),2,6)},
 quanta(g){const x=.35,z=-.48;cyl(g,[x,.53,z],[x,.56,z],.07,.08,hex("#3a3f4c"),3,16);[0,1,2,3].forEach(i=>{const y=.6+i*.075,s=.105-.0*i;box(g,x-.0,y,z-.105+i*.07,.1,.02,.07,FK.mx(hex("#8a4fff"),hex("#22e0ff"),i/3),4);if(i)box(g,x,y-.037,z-.14+i*.07,.1,.075,.012,[.25,.28,.38],3)});FK.el(g,x,.9,z+.105,.028,.028,.028,hex("#ffe14a"),4,8)}};
const FN={
 archimedes:{skin:"#e2ad82",hair:"#eeece6",eye:"#3d6b8f",bw:1.25,nomouth:1,b(B,H,PB,F){const W=hex(F.hair),{HP,TB}=FK;FK.torso(B,hex("#f4eedd"));
   /* χιτώνας με πτυχές και γαλάζιο ιμάτιο */
   for(let i=0;i<9;i++){const u=-1+i*.25;FK.tube(B,[TB(u*.35,.4,.004),TB(u*.7,.2,.006),TB(u,.0,.006)],[.008,.013,.016],hex(i&1?"#e3dac0":"#fffaf0"),2,6)}
   FK.shell(B,(u,y,o)=>TB(u,y+.0*u,o),-2.9,1.1,26,u=>-.02+.3*FK.cl((u+.2)/1.3,-0,1)*0+.02,u=>u<-.9?.4:.4-.30*FK.cl((u+.9)/2,0,1),8,(u,s)=>.034+.01*Math.sin(s*15+u*2),(i,s)=>FK.mx(hex("#2f6fb0"),hex("#5fa3e0"),.5+.5*Math.sin(s*15+i*8)),2);
   FK.el(B,...TB(-.75,.34,.035),.026,.026,.026,hex("#f0c23a"),3,10);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<1.25?1.35:1.35-(a-1.25)*2.4<-.35?-.35:1.35-(a-1.25)*2.4},.0001);
   for(let i=0;i<13;i++){const u=1.25+i*(2*Math.PI-2.5)/12;[0,1,2].forEach(j=>{const v=.42-j*.3-(i%2)*.08;FK.el(H,...HP(u,v,.02),.062,.062,.062,FK.sh(W,j&1?.93:1),2,8)})}
   FK.beard(H,W,{len:.16,th:.055,n:15,side:.35,w:1.45,fwd:.045});FK.mus(H,W,{l:.42,d:.14,r:.03});
   for(let i=0;i<20;i++){const u=i/20*2*Math.PI,s=i&1?1:-1,p=HP(u,.62,.022),q=HP(u+.2,.62+.13*s,.05);FK.tube(H,[p,HP(u+.1,.62+.09*s,.045),q],[.006,.024,.002],hex(i%3?"#5d9b3a":"#7cbf4e"),2,7,.3)}FK.tube(H,[...Array(17)].map((_,i)=>HP(i/16*2*Math.PI,.62,.016)),Array(17).fill(.009),hex("#7a5a2e"),2,6);
   FW.arms(PB,F,F.skin,"#f0c23a");[[-.265,.2],[.265,.2]].forEach(([z])=>FK.tube(PB,[[-.01,.33,z*.96],[.0,.24,z*1.27]],[.098,.1],hex("#f4eedd"),2,12));FP.crown(PB)}},
 galileo:{skin:"#eebd98",hair:"#b9b2a6",eye:"#5a4330",bw:1.15,nomouth:1,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.coat(B,{c:"#4a1d2b",t:"#c9973a",v:"#2a1016"});FW.ruff(B);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.95?.95:Math.max(-.42,.95-(a-.95)*2.6)},.045,20);
   FK.beard(H,W,{len:.2,th:.05,n:16,side:.25,w:1.4,fwd:.05});FK.mus(H,FK.mx(W,[1,1,1],.12),{l:.42,d:.16,r:.029});
   /* μπερές */const C=hex("#7a1f33"),R=[];[[.24,.93],[.275,.95],[.335,.985],[.35,1.02],[.3,1.06],[.18,1.085],[.0,1.09]].forEach(([r,y])=>R.push([...Array(28)].map((_,j)=>{const a=j/28*6.2832;return[-.02+Math.cos(a)*r*(1+.03*Math.sin(a*7)),y+.03*Math.cos(a+2.4)*(r/.35),Math.sin(a)*r*(1+.03*Math.sin(a*7))]})));grid(H,R,true,(i,j)=>[2,FK.sh(C,i<2?.75:1+.12*Math.sin(j*1.57))]);FK.el(H,-.02,1.1,0,.022,.016,.022,FK.sh(C,.8));
   FW.arms(PB,F,"#4a1d2b","#f7f6f2");FP.scope(PB)}},
 newton:{skin:"#f3cbaa",hair:"#e9e9ee",brow:"#9a9aa6",eye:"#4a6a8a",smile:.55,b(B,H,PB,F){const W=hex(F.hair),W2=hex("#cfd0da"),{HP}=FK;FW.coat(B,{c:"#23376b",t:"#e0b441",v:"#c9a24a"});FW.jabot(B);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.5?.72-.5*a*a:Math.max(-.6,.6-(a-.5)*1.7)},.068,16,.2);
   /* χωρίστρα και κύματα */[-1,1].forEach(s=>{for(let i=0;i<4;i++)FK.lock(H,[HP(s*.05,1.15-.1*i,.05),HP(s*(.45+.1*i),.86-.1*i,.075),HP(s*(1.0+.1*i),.42-.2*i,.07)],[.02,.045,.035],i&1?W2:W);
    [[.02,.31],[-.09,.315],[-.19,.27]].forEach(([x,z],i)=>FK.curl(H,x,.66-.02*i,.24-.03*i,s*z,.036,.04,i&1?W2:W,3.2));FK.curl(H,.09,.55,.27,s*.285,.028,.033,W2,2.6)});[-.12,0,.12].forEach((z,i)=>FK.curl(H,-.25,.6,.22,z,.036,.042,i&1?W2:W,3.2));
   FW.arms(PB,F,"#23376b","#ffffff");FP.apple(PB)}},
 joule:{skin:"#efc3a0",hair:"#6b4423",eye:"#5b7a4a",bw:1.2,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#2d2b38",vest:"#6a4a3a"});FW.bow(B,"#a3283a");FK.tube(B,[FK.TB(0,.105,.02),FK.TB(.25,.06,.03),FK.TB(.5,.1,.026)],[.005,.005,.005],hex("#e0b441"),3,5);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.75?.68+(u>-.2?.0:.06):Math.max(-.42,.68-(a-.75)*2.1)},.052,17);
   for(let i=0;i<5;i++)FK.lock(H,[HP(-.42,1.02-.02*i,.045),HP(-.05+.12*i,.92-.03*i,.082),HP(.55+.12*i,.72-.1*i,.058)],[.02,.042,.018],FK.mx(W,[1,1,1],i&1?.02:.09));for(let i=0;i<3;i++)FK.lock(H,[HP(-.42,1.0,.045),HP(-.62-.1*i,.8-.1*i,.065),HP(-.95-.1*i,.42-.12*i,.05)],[.02,.036,.016],FK.mx(W,[1,1,1],i&1?.02:.07));
   /* φαβορίτες */[-1,1].forEach(s=>{for(let i=0;i<5;i++)FK.lock(H,[HP(s*(1.32-.02*i),.12-.1*i,.02),HP(s*(1.12-.05*i),-.14-.1*i,.042),HP(s*(.88-.03*i),-.36-.085*i,.022)],[.02,.036,.008],FK.sh(W,i&1?.86:1.06))});FK.mus(H,W,{l:.4,d:.02,r:.027});
   FW.arms(PB,F,"#2d2b38","#ffffff");FP.thermo(PB)}},
 huygens:{skin:"#f2c9a6",hair:"#8a5630",eye:"#4c6b3c",smile:.9,b(B,H,PB,F){const W=hex(F.hair),W2=FK.sh(W,.82),{HP}=FK;FW.coat(B,{c:"#6e2142",t:"#e0b441",v:"#3a1626"});FW.jabot(B,.048);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.45?.78-.3*a:Math.max(-.6,.645-(a-.45)*1.6)},.062,15,.22);[-1,1].forEach(s=>{for(let i=0;i<4;i++)FK.lock(H,[HP(s*.04,1.2-.1*i,.05),HP(s*(.4+.12*i),.9-.12*i,.075),HP(s*(.98+.1*i),.4-.2*i,.065)],[.018,.042,.03],i&1?W2:W);
    [[.05,.3],[-.06,.32],[-.17,.29]].forEach(([x,z],i)=>FK.curl(H,x,.68-.02*i,.2-.02*i,s*z,.034,.037,i&1?W2:W,3.6))});[-.13,0,.13].forEach((z,i)=>FK.curl(H,-.25,.6,.18,z,.034,.04,i&1?W2:W,3.5));
   FK.mus(H,W2,{l:.36,d:-.06,r:.015});FW.arms(PB,F,"#6e2142","#ffffff");FP.clock(PB)}},
 descartes:{skin:"#e8bd98",hair:"#2a1d18",eye:"#3a2618",lid:.72,b(B,H,PB,F){const W=hex(F.hair),W2=FK.mx(W,[1,1,1],.1),{HP,TB}=FK;FW.suit(B,{c:"#1d1e26",vest:"#15161c",b:"#6a6d7a"});
   /* πλατύς λευκός γιακάς */[-1,1].forEach(s=>FK.shell(B,(u,y,o)=>TB(u,y,o),s*.06,s*2.7,14,u=>.27+.03*Math.cos(u*2),()=>.44,5,()=>.028,hex("#f8f7f2"),2));
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.5?.66+.18*a:Math.max(-.6,.75-(a-.5)*1.6)},.055,18);for(let i=0;i<5;i++)FK.lock(H,[HP(-.5+.24*i,.98,.05),HP(-.5+.24*i,.8,.068),HP(-.46+.23*i,.5,.026)],[.022,.034,.01],i&1?W2:W);
   [-1,1].forEach(s=>[[.05,.275],[-.03,.3],[-.11,.3],[-.19,.25]].forEach(([x,z],i)=>FK.lock(H,[[x-.01,.82,s*z*.97],[x,.6,s*(z+.018)],[x-.01,.4,s*(z+.01)],[x+.035,.28,s*(z-.01)]],[.04,.05,.044,.006],i&1?W2:W)));[-.1,0,.1].forEach((z,i)=>FK.lock(H,[[-.26,.75,z],[-.29,.5,z],[-.25,.27,z*1.2]],[.05,.06,.008],i&1?W2:W));
   FK.mus(H,W,{l:.4,d:-.1,r:.018});FK.goatee(H,W,.05);FW.arms(PB,F,"#1d1e26","#ffffff");FP.axes(PB)}},
 boltzmann:{skin:"#efc3a2",hair:"#6a452c",eye:"#5a6f86",nomouth:1,bw:1.2,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#34405a",vest:"#28314a"});FW.bow(B,"#1d2233");
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.7?.74:Math.max(-.4,.74-(a-.7)*2.1)},.04);for(let k=0;k<40;k++){const v=.72+.2*Math.floor(k/14)+(k%2)*.07,u=(k%14)/14*6.2832+(k%3)*.1,a=Math.abs(u>3.1416?u-6.2832:u);if(v<.85&&a<.5)continue;FK.el(H,...HP(u,v,.04),.05,.046,.05,FK.mx(W,[1,1,1],(k%3)*.05),2,7)}for(let k=0;k<12;k++){const u=1.4+k*.31;FK.el(H,...HP(u,.35-(k%2)*.25,.035),.052,.052,.052,FK.mx(W,[1,1,1],(k%3)*.05),2,7)}
   FK.beard(H,W,{len:.13,th:.075,n:13,side:.2,w:1.42,fwd:.05});FK.mus(H,FK.mx(W,[1,1,1],.08),{l:.42,d:.12,r:.031});FGL(H,"#d9b25a");FW.arms(PB,F,"#34405a","#ffffff");FP.mol(PB)}},
 carnot:{skin:"#f2caa8",hair:"#3a2618",eye:"#4a3020",smile:1.1,b(B,H,PB,F){const W=hex(F.hair),{HP,TB}=FK,G=hex("#e8b94a");FK.torso(B,hex("#1f4bb8"));FK.strip(B,.0,.38,()=>-.42,()=>.42,.01,hex("#2a5bd0"),2,8);[-1,1].forEach(s=>{[.05,.13,.21,.29].forEach(y=>FK.btn(B,s*.36,y,G,.016,.02));[.09,.17,.25].forEach(y=>FK.tube(B,[TB(-.3*s,y,.016),TB(0,y-.008,.018),TB(.3*s,y,.016)],[.005,.005,.005],G,3,5));
    /* επωμίδες */FK.el(PB,-.01,.375,s*.285,.095,.028,.085,G,3,12);for(let i=0;i<11;i++){const a=-1.5+i*.3;cyl(PB,[-.01+Math.sin(a)*.09,.37,s*(.285+Math.cos(a)*.08)],[-.01+Math.sin(a)*.1,.305,s*(.285+Math.cos(a)*.09)],.011,.009,FK.sh(G,i&1?.85:1.05),3,6)}});
   cyl(B,[0,.4,0],[0,.5,0],.13,.12,hex("#c4232f"),2,20);FK.tube(B,[...Array(9)].map((_,i)=>[Math.cos(i/8*6.2832)*.122,.5,Math.sin(i/8*6.2832)*.122]),Array(9).fill(.007),G,3,5);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.7?.62:Math.max(-.38,.62-(a-.7)*2)},.05,16);for(let i=0;i<8;i++){const u=-.75+i*.22;FK.lock(H,[HP(u-.35,1.12,.045),HP(u-.05,.95,.09),HP(u+.16,.66+(i%2)*.07,.05)],[.024,.044,.005],FK.mx(W,[1,1,1],i&1?.03:.1))}[-1,1].forEach(s=>[0,1].forEach(i=>FK.lock(H,[HP(s*1.25,.3-.1*i,.03),HP(s*1.12,.05-.1*i,.035),HP(s*1.03,-.12-.08*i,.012)],[.022,.028,.004],W)));
   FW.arms(PB,F,"#1f4bb8","#c4232f");FP.engine(PB)}},
 coulomb:{skin:"#f3cdae",hair:"#eceaf0",brow:"#8d8a94",eye:"#3f6ea8",b(B,H,PB,F){const W=hex(F.hair),W2=hex("#d2d0da"),{HP}=FK;FW.coat(B,{c:"#2f7fae",t:"#e8e2cf",v:"#f1ead6"});FW.jabot(B,.045);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.8?.7:Math.max(-.45,.7-(a-.8)*2)},.062,14,.12);for(let i=0;i<7;i++){const u=-.75+i*.25;FK.lock(H,[HP(u,.68,.03),HP(u,.88,.085),HP(u,1.15,.06)],[.02,.04,.025],i&1?W2:W)}
   /* οριζόντιες μπούκλες στα πλάγια + κοτσίδα με κορδέλα */[-1,1].forEach(s=>[.0,1].forEach(i=>{const y=.76-i*.085;FK.tube(H,[[.06,y,s*.285],[-.02,y,s*.305],[-.13,y,s*.29]],[.042,.044,.042],i?W2:W,2,12);[.062,-.132].forEach(x=>FK.el(H,x,y,s*(x>0?.285:.29),.006,.022,.022,hex("#a9a7b4"),2,8))}));FK.lock(H,[[-.25,.72,0],[-.33,.6,0],[-.33,.4,0],[-.3,.22,0]],[.05,.055,.045,.01],W);[-1,1].forEach(s=>FK.tube(H,[[-.32,.6,0],[-.35,.63,s*.06],[-.35,.59,s*.1]],[.014,.03,.028],[.06,.07,.1],2,8,.5));
   FW.arms(PB,F,"#2f7fae","#ffffff");FP.torsion(PB)}},
 hooke:{skin:"#ecc09a",hair:"#8a5226",eye:"#6a7f8f",smile:.7,nose:1.15,b(B,H,PB,F){const W=hex(F.hair),W2=FK.sh(W,.84),{HP}=FK;FW.coat(B,{c:"#3f5a2c",t:"#b98a3e",v:"#2a3b20"});FW.jabot(B,.04);
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.35?.9-.5*a:Math.max(-.6,.72-(a-.35)*1.35)},.055,19);[-1,1].forEach(s=>{for(let i=0;i<4;i++)FK.lock(H,[HP(s*.03,1.2-.1*i,.045),HP(s*(.4+.1*i),.85-.12*i,.066),HP(s*(1.0+.1*i),.3-.2*i,.055)],[.018,.038,.026],i&1?W2:W);[[.07,.265],[-.01,.295],[-.1,.3],[-.19,.25]].forEach(([x,z],i)=>FK.lock(H,[[x-.01,.8,s*z*.96],[x+.005,.58,s*(z+.02)],[x-.01,.36,s*(z+.012)],[x+.025,.17+.02*i,s*(z+.0)]],[.04,.05,.046,.006],i&1?W2:W))});[-.1,0,.1].forEach((z,i)=>FK.lock(H,[[-.26,.75,z],[-.29,.45,z],[-.25,.16,z*1.2]],[.05,.06,.008],i&1?W2:W));
   FW.arms(PB,F,"#3f5a2c","#ffffff");FP.spring(PB)}},
 euler:{skin:"#f3cba9",hair:"#d8d3c8",brow:"#8a8272",eye:"#4d6d92",smile:.9,b(B,H,PB,F){const{HP,TB}=FK;FW.suit(B,{c:"#8e2f24",vest:"#d9c8a4",b:"#8a6a3a"});FW.jabot(B,.03);
   FK.cap(H,hex(F.hair),u=>{const a=Math.abs(u);return a<1.1?.6:Math.max(-.3,.6-(a-1.1)*2)},.03);
   /* υφασμάτινο κάλυμμα κεφαλιού με πτυχές */const C=hex("#efeadc"),R=[];[[.262,.87],[.3,.89],[.318,.93],[.312,.985],[.285,1.04],[.2,1.09],[.09,1.115],[0,1.12]].forEach(([r,y],i)=>R.push([...Array(36)].map((_,j)=>{const a=j/36*6.2832,f=1+.035*Math.sin(a*9+i*.9);return[-.015+Math.cos(a)*r*f,y+.035*Math.cos(a)*(i<3?1:.4),Math.sin(a)*r*f]})));grid(H,R,true,(i,j)=>[2,FK.sh(C,.9+.12*Math.sin(j*1.57+i*.9))]);FK.tube(H,[...Array(17)].map((_,i)=>{const a=i/16*6.2832;return[-.015+Math.cos(a)*.283,.885+.035*Math.cos(a),Math.sin(a)*.283]}),Array(17).fill(.028),hex("#3f7fa8"),2,8);
   FK.tube(H,[[-.29,.86,.03],[-.34,.7,.05],[-.32,.55,.08]],[.03,.035,.004],hex("#3f7fa8"),2,8,.4);FW.arms(PB,F,"#8e2f24","#ffffff");FP.gyro(PB)}},
 hertz:{skin:"#f0c6a4",hair:"#33241b",eye:"#4a6a86",nomouth:1,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#2f3a52"});FW.tie(B,"#7a2436");
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.8?.72:Math.max(-.4,.72-(a-.8)*2.2)},.045,18);for(let i=0;i<7;i++)FK.lock(H,[HP(-.75+.2*i,.74,.02),HP(-.7+.2*i,.98,.085),HP(-.5+.2*i,1.3,.05)],[.018,.04,.012],FK.mx(W,[1,1,1],i&1?.03:.11));
   FK.beard(H,W,{len:.03,th:.036,n:20,side:.2,w:1.42});FK.mus(H,FK.mx(W,[1,1,1],.05),{l:.42,d:.06,r:.027});FW.arms(PB,F,"#2f3a52","#ffffff");FP.antenna(PB)}},
 maxwell:{skin:"#f0c4a2",hair:"#4a3022",eye:"#3f6a5a",nomouth:1,bw:1.15,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#2b3347",vest:"#2f5a48"});FW.bow(B,"#24303f");
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.75?.74:Math.max(-.4,.74-(a-.75)*2.1)},.05,17);for(let i=0;i<6;i++)FK.lock(H,[HP(.4,1.05-.02*i,.045),HP(.1-.14*i,.95-.04*i,.08),HP(-.5-.14*i,.68-.1*i,.055)],[.02,.042,.016],FK.mx(W,[1,1,1],i&1?.02:.1));for(let i=0;i<3;i++)FK.lock(H,[HP(.4,1.0,.045),HP(.65+.1*i,.78-.1*i,.065),HP(1.0+.1*i,.4-.12*i,.05)],[.02,.036,.016],FK.mx(W,[1,1,1],i&1?.02:.08));
   FK.beard(H,W,{len:.22,th:.06,n:15,side:.2,w:1.44,fwd:.055});FK.mus(H,FK.mx(W,[1,1,1],.07),{l:.44,d:.16,r:.03});FW.arms(PB,F,"#2b3347","#ffffff");FP.magnet(PB)}},
 schrodinger:{skin:"#f1c8a6",hair:"#2e2622",eye:"#4a5f7a",smile:.9,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#5b616e",vest:"#454a56",b:"#2a2d35"});FW.bow(B,"#b3283c");
   FK.cap(H,W,u=>{const a=Math.abs(u);return a<.7?.84-.1*a:Math.max(-.36,.77-(a-.7)*2.1)},.036,22);for(let i=0;i<8;i++)FK.lock(H,[HP(-.62+.18*i,.84,.012),HP(-.66+.19*i,1.08,.066),HP(-.9+.26*i,1.4,.035)],[.014,.034,.012],FK.mx(W,[1,1,1],i&1?.03:.12));FGL(H,"#20222a",1);FW.arms(PB,F,"#5b616e","#ffffff");FP.cat(PB)}},
 planck:{skin:"#f1cbaa",hair:"#c9c6c0",brow:"#8c8880",eye:"#4f6f8a",nomouth:1,b(B,H,PB,F){const W=hex(F.hair),{HP}=FK;FW.suit(B,{c:"#23262f",vest:"#23262f"});FW.bow(B,"#12131a");FK.cap(H,W,u=>{const a=Math.abs(u);return a<1.35?1.5:Math.max(-.4,1.5-(a-1.35)*3.2)},.03,22);FK.mus(H,W,{l:.44,d:.12,r:.03});FGL(H,"#c9a24a",1);FW.arms(PB,F,"#23262f","#ffffff");FP.quanta(PB)}}};
/* στρογγυλά γυαλιά */
function FGL(H,c,rd){c=hex(c);[-1,1].forEach(s=>{const x=.292,y=.76,z=s*.1,r=.075,k=rd?1:.88;FK.tube(H,[...Array(17)].map((_,i)=>{const a=i/16*6.2832;return[x-.02*Math.abs(Math.cos(a)*s>0?Math.cos(a):0),y+Math.sin(a)*r*k,z+Math.cos(a)*r]}),Array(17).fill(.0068),c,3,6);cyl(H,[x-.02,y+.012,s*.174],[-.0,y+.02,s*.272],.0055,.0055,c,3,5)});FK.tube(H,[[.296,.772,-.028],[.305,.782,0],[.296,.772,.028]],[.006,.006,.006],c,3,6)}
/* οδηγός */
const DH2={
 short:(H,W)=>{const{HP}=FK;FK.cap(H,W,u=>{const a=Math.abs(u);return a<.75?.64:Math.max(-.4,.64-(a-.75)*2.1)},.048,18);for(let i=0;i<8;i++)FK.lock(H,[HP(-.5+.05*i,1.12-.02*i,.045),HP(-.45+.17*i,.98-.03*i,.088),HP(-.42+.2*i,.62+(i%2)*.05,.04)],[.024,.044,.007],FK.mx(W,[1,1,1],i&1?.03:.12))},
 long:(H,W)=>{const{HP}=FK,W2=FK.mx(W,[1,1,1],.09);FK.cap(H,W,u=>{const a=Math.abs(u);return a<.4?.86-.4*a:Math.max(-.6,.7-(a-.4)*1.5)},.052,18);[-1,1].forEach(s=>{for(let i=0;i<4;i++)FK.lock(H,[HP(s*.04,1.2-.1*i,.045),HP(s*(.42+.1*i),.86-.12*i,.068),HP(s*(1.0+.1*i),.32-.2*i,.054)],[.018,.04,.026],i&1?W2:W);[[.06,.27],[-.03,.295],[-.12,.295],[-.2,.24]].forEach(([x,z],i)=>FK.lock(H,[[x-.01,.8,s*z*.97],[x+.004,.58,s*(z+.018)],[x-.012,.38,s*(z+.01)],[x+.02,.2,s*(z-.01)]],[.04,.05,.046,.006],i&1?W2:W))});[-.1,0,.1].forEach((z,i)=>FK.lock(H,[[-.26,.75,z],[-.29,.45,z],[-.25,.17,z*1.2]],[.05,.06,.008],i&1?W2:W))},
 curly:(H,W)=>{const{HP}=FK;FK.cap(H,W,u=>{const a=Math.abs(u);return a<.7?.75:Math.max(-.4,.75-(a-.7)*2)},.05);for(let k=0;k<54;k++){const row=Math.floor(k/18),v=.68+.3*row,u=(k%18)/18*6.2832+row*.17,a=Math.abs(u>3.1416?u-6.2832:u);FK.el(H,...HP(u,v+(k%2)*.07,.058),.054,.052,.054,FK.mx(W,[1,1,1],(k%3)*.055),2,7)}for(let k=0;k<16;k++){const u=1.3+k*.246;FK.el(H,...HP(u,.36-(k%3)*.24,.045),.056,.056,.056,FK.mx(W,[1,1,1],(k%3)*.055),2,7)}},
 pony:(H,W)=>{const{HP}=FK,W2=FK.mx(W,[1,1,1],.1);FK.cap(H,W,u=>{const a=Math.abs(u);return a<.75?.7:Math.max(-.3,.7-(a-.75)*1.7)},.044,20);for(let i=0;i<7;i++)FK.lock(H,[HP(-.75+.25*i,.7,.02),HP(-1.2+.4*i,1.05,.062),[-.24,.9,0]],[.014,.034,.026],i&1?W2:W);[-1,0,1].forEach(q=>FK.lock(H,[[-.25,.9,0],[-.4,.88,q*.03],[-.46,.66,q*.055],[-.4,.4,q*.03]],[.035,.055,.05,.006],q?W:W2));FK.tube(H,[...Array(9)].map((_,i)=>[-.275,.9+Math.sin(i/8*6.2832)*.042,Math.cos(i/8*6.2832)*.042]),Array(9).fill(.016),hex("#d8323a"),2,7);[-1,1].forEach(s=>FK.lock(H,[HP(s*.75,.66,.03),HP(s*1.0,.3,.045),HP(s*1.02,-.1,.02)],[.016,.022,.004],W2))},
 spiky:(H,W)=>{const{HP}=FK;FK.cap(H,W,u=>{const a=Math.abs(u);return a<.75?.68:Math.max(-.38,.68-(a-.75)*2.1)},.045,18);for(let r=0;r<3;r++)for(let i=0;i<9-r*2;i++){const u=i/(9-r*2)*6.2832+r*.4,a=Math.abs(u>3.1416?u-6.2832:u),v=.74+r*.32;const p=HP(u,v,.02),q=HP(u,v,.2-.02*r);q[1]+=.05;FK.lock(H,[p,p.map((x,m)=>x+(q[m]-x)*.5),q],[.055,.036,.003],FK.mx(W,[1,1,1],i&1?.02:.12))}},
 bald:(H,W)=>{}};
/* κράνη: κέλυφος που ακολουθεί το κεφάλι, με άνοιγμα για το πρόσωπο */
const DHC=(H,c,o)=>{o=o||{};const T=o.t||.06,op=o.w||.98,tp=o.v==null?.44:o.v,lo=o.lo==null?-.62:o.lo,h=u=>{const a=Math.abs(u);return a<op-.16?tp:a<op+.16?tp+(lo-tp)*(.5-.5*Math.cos((a-op+.16)/.32*Math.PI)):lo},A=FK.HP;
  FK.shell(H,A,-Math.PI,Math.PI,56,h,()=>Math.PI/2-.001,12,()=>T,c,o.k||3);const E=[];for(let i=0;i<=56;i++){const u=-Math.PI+i/56*2*Math.PI;E.push(A(u,h(u),T-.012))}FK.tube(H,E,E.map(()=>.02),o.e||[.09,.09,.11],2,7)},
 DSTR=(H,u0,u1,o,c,k)=>{/* λωρίδα από μπροστά προς τα πίσω */const R=[];for(let i=0;i<=16;i++){const t=i/16,b=t<.5,v=b?.5+(Math.PI/2-.5)*t*2:Math.PI/2-(Math.PI/2+.3)*(t-.5)*2,r=[];for(let j=0;j<=3;j++){const z=u0+(u1-u0)*j/3,p=FK.HP(b?0:Math.PI,v,o);r.push([p[0],p[1]-z*z*.9,z])}R.push(r)}grid(H,R,false,()=>[k||3,c])},
 DVIS=(H,a,b,w,o,c,k)=>FK.shell(H,FK.HP,-w,w,24,u=>a+.02*Math.cos(u),u=>b,6,(u,s)=>o,c,k),
 DHUB=(H,c,y,z)=>[-1,1].forEach(s=>{cyl(H,[.0,y||.76,s*.31],[.0,y||.76,s*(z||.345)],.055,.048,c,3,18);cyl(H,[0,y||.76,s*(z||.345)],[0,y||.76,s*((z||.345)+.008)],.022,.02,[.85,.87,.92],3,12)}),
 DCHIN=H=>FK.tube(H,[[.02,.56,-.25],[.13,.44,-.12],[.17,.42,0],[.13,.44,.12],[.02,.56,.25]],[.012,.012,.014,.012,.012],[.08,.08,.1],2,6),
 DGOG=(H,v,c)=>{const g=hex(c||"#c9973a");FK.tube(H,[...Array(25)].map((_,i)=>FK.HP(i/24*2*Math.PI,v,.068)),Array(25).fill(.017),[.12,.1,.09],2,6);[-1,1].forEach(s=>{const p=FK.HP(s*.36,v,.07),q=FK.HP(s*.36,v,.115);cyl(H,p,q,.085,.08,g,3,20);const r=FK.HP(s*.36,v,.118),n=nrm(sub(q,p));cyl(H,q,r,.068,.066,[.35,.6,.72],3,20);const w=nrm(crs(n,[0,1,0])),u=crs(w,n),c2=[];for(let i=0;i<18;i++){const a=i/18*6.2832;c2.push(r.map((x,m)=>x+(w[m]*Math.cos(a)+u[m]*Math.sin(a))*.066))}FK.face(H,c2,n,[.42,.72,.86],3)})},
 DHN={
 1:(H,sv)=>{DHC(H,sv);DSTR(H,-.05,.05,.066,[.96,.96,.97]);DVIS(H,.5,.86,1.0,.082,[.06,.08,.12],3);DHUB(H,[.15,.16,.19]);DCHIN(H)},
 2:(H)=>{const D=hex("#20242c");DHC(H,D);[-1,1].forEach(s=>DSTR(H,s*.07-.012,s*.07+.012,.067,hex("#19e6c1"),4));DVIS(H,-.18,.46,1.0,.066,[.1,.55,.6],1);FK.tube(H,[...Array(13)].map((_,i)=>FK.HP(-1+i/6,.47,.07)),Array(13).fill(.009),hex("#19e6c1"),4,6);DHUB(H,hex("#19e6c1"));DCHIN(H)},
 3:(H,sv)=>{DHC(H,sv,{lo:-.1,v:.46});DSTR(H,-.06,.06,.066,[.97,.96,.92]);[-1,1].forEach(s=>{FK.tube(H,[FK.HP(s*1.5,-.05,.03),FK.HP(s*1.45,-.35,.03),FK.HP(s*1.2,-.75,.015)],[.045,.055,.02],hex("#6b4128"),2,8,.5)});DCHIN(H);DGOG(H,.68)},
 4:(H,sv)=>{DHC(H,sv,{lo:-1.05,w:1.02,v:.4});/* σαγόνι */FK.shell(H,FK.HP,-1.12,1.12,26,()=>-1.12,u=>-.36+.05*Math.cos(u*1.5),8,(u,s)=>.07+.03*Math.cos(u*.9),sv,3);[-.16,-.05,.06].forEach((v,i)=>{const p=FK.HP(0,-.62-.1*i,.104);box(H,p[0],p[1],0,.012,.012,.16-.03*i,[.06,.06,.08],2)});DVIS(H,-.42,.44,1.06,.064,[.08,.12,.2],1);DSTR(H,-.055,.055,.066,[.96,.96,.97]);[-1,1].forEach(s=>DSTR(H,s*.1-.012,s*.1+.012,.066,[.96,.96,.97]));DHUB(H,[.15,.16,.19])},
 5:(H)=>DHEL[5](H,hex),
 6:(H)=>{const M=[.6,.63,.7],G=hex("#b8862f");FK.shell(H,FK.HP,-Math.PI,Math.PI,40,()=>.42,()=>1.57,8,()=>.055,M,3);FK.tube(H,[...Array(25)].map((_,i)=>FK.HP(i/24*2*Math.PI,.42,.055)),Array(25).fill(.026),G,3,7);DSTR(H,-.025,.025,.066,G);for(let i=0;i<12;i++)FK.el(H,...FK.HP(i/12*6.2832,.42,.082),.013,.013,.013,[.9,.9,.94],3,6);FK.tube(H,[FK.HP(0,.4,.065),FK.HP(0,.15,.06),FK.HP(0,-.02,.07)],[.02,.017,.012],G,3,7);[-1,1].forEach(s=>{cyl(H,FK.HP(s*1.5,.72,.03),FK.HP(s*1.5,.72,.1),.07,.062,G,3,14);FK.tube(H,[FK.HP(s*1.5,.72,.08),[.0,1.03,s*.42],[.02,1.17,s*.47],[.06,1.31,s*.43]],[.055,.052,.036,.004],[.95,.92,.83],2,12)})},
 7:(H,sv)=>{DHC(H,sv);[-1,1].forEach(s=>{const b=FK.HP(s*.95,.92,.03),t=[b[0]-.02,b[1]+.24,b[2]+s*.05];FK.tube(H,[b,b.map((v,i)=>v+(t[i]-v)*.5),t],[.105,.066,.004],sv,3,10,.7);const f=v=>[v[0]+.045,v[1]-.005,v[2]];FK.tube(H,[f(b),f(b.map((v,i)=>v+(t[i]-v)*.45)),f(b.map((v,i)=>v+(t[i]-v)*.82))],[.062,.04,.003],hex("#ff9fb8"),2,8,.6);[0,1,2].forEach(i=>{const p=FK.HP(s*.62,-.26-.07*i,.006);FK.tube(H,[p,[p[0]+.03,p[1]+.015-.02*i,p[2]+s*.09],[p[0]+.03,p[1]+.02-.04*i,p[2]+s*.18]],[.004,.004,.002],[.95,.95,.97],2,5)});FK.el(H,...FK.HP(s*.3,.72,.062),.012,.05,.03,[1,1,1],4,8);FK.el(H,...FK.HP(s*.3,.7,.072),.01,.038,.016,[.05,.05,.07],2,8)});FK.el(H,...FK.HP(0,.56,.066),.015,.016,.022,hex("#ff7fa3"),3,8);DCHIN(H)},
 8:(H)=>{const L=hex("#7a4a26");DHC(H,L,{t:.036,k:2,lo:-.75,w:.92,e:FK.sh(L,.6)});[-.5,.5].forEach(z=>{const R=[];for(let i=0;i<=8;i++)R.push([.02+.0*i-.0,0,0])});[-1,1].forEach(s=>{FK.el(H,-.0,.72,s*.31,.075,.1,.03,FK.sh(L,.85),2,10);FK.tube(H,[FK.HP(s*1.35,-.7,.03),[.09,.47,s*.17],[.12,.4,s*.13]],[.02,.016,.012],FK.sh(L,.7),2,6)});DSTR(H,-.012,.012,.041,FK.sh(L,.6),2);DGOG(H,.66)},
 9:(H)=>{const M=[.62,.65,.72],D=[.03,.03,.04],G=hex("#e0b441");FK.shell(H,FK.HP,-Math.PI,Math.PI,48,()=>-1.3,()=>1.57,16,()=>.06,M,3);FK.shell(H,FK.HP,-1.15,1.15,24,()=>-1.0,()=>.42,10,(u,s)=>.075+.05*Math.pow(Math.max(0,Math.cos(u)),3),FK.mx(M,[1,1,1],.15),3);[-1,1].forEach(s=>{const L=[];for(let i=0;i<=5;i++)L.push(FK.HP(s*(.12+.13*i),.12,.127-.006*i));FK.tube(H,L,[.01,.017,.018,.018,.017,.01],D,2,6);for(let i=0;i<3;i++)for(let j=0;j<3;j++)FK.el(H,...FK.HP(s*(.16+.14*i),-.34-.15*j,.112-.004*i),.01,.012,.012,D,2,6);DHUB(H,G,.76,.36)});FK.tube(H,[FK.HP(0,.4,.13),FK.HP(0,0,.132),FK.HP(0,-.9,.12)],[.014,.016,.01],G,3,7);DSTR(H,-.022,.022,.07,G);for(let k=0;k<5;k++)FK.tube(H,[[-.02,1.07,0],[-.1-.03*k,1.27-.02*k,(k-2)*.02],[-.3-.03*k,1.2-.05*k,(k-2)*.04],[-.42,.98-.06*k,(k-2)*.05]],[.03,.055,.05,.004],hex(k&1?"#b81f2c":"#e23b3b"),2,8)}};
const DTMP=(H,c,r)=>[-1,1].forEach(s=>FK.tube(H,[[.285,.785,s*.175],[.17,.79,s*.262],[-.0,.785,s*.282]],[r||.009,r||.009,r||.008],c,3,6)),
 DLEN=(H,pts,fr,ln,k,T)=>{[-1,1].forEach(s=>{const q=pts.map(p=>[p[0],p[1]*s]);drFlat(H,.762,s*.102,.302,q.map(p=>[p[0]*1.16,p[1]*1.14]),fr,3,.014);drFlat(H,.762,s*.102,.312,q,typeof ln==="function"?ln(s):ln,k||3,.01)});FK.tube(H,[[.306,.775,-.035],[.312,.782,0],[.306,.775,.035]],[.009,.009,.009],fr,3,6);DTMP(H,fr)},
 DBAND=(H,c,k,o)=>{FK.shell(H,FK.HP,-.98,.98,24,u=>-.12+.1*(1-Math.min(1,Math.abs(u)/.3))*.8,()=>.36,6,(u,s)=>.05*Math.pow(Math.min(1,5*Math.min(s+.12,1.12-s)),.5),c,k);FK.tube(H,[...Array(15)].map((_,i)=>FK.HP(-.98+1.96*i/14,.37,.046)),Array(15).fill(.009),o||[.08,.08,.1],3,6);[-1,1].forEach(s=>FK.tube(H,[FK.HP(s*.97,.22,.04),[-.0,.79,s*.283]],[.014,.01],o||[.08,.08,.1],3,6))},
 RR=(a,b,r)=>{const q=[];for(let i=0;i<20;i++){const t=i/20*6.2832;q.push([a*Math.sign(Math.sin(t))*Math.pow(Math.abs(Math.sin(t)),r),b*Math.sign(Math.cos(t))*Math.pow(Math.abs(Math.cos(t)),r)])}return q},
 DGN={1:H=>DBAND(H,[.05,.06,.09],3,[.85,.12,.14]),2:H=>DBAND(H,hex("#7fc4ff"),3),3:H=>{FGL(H,"#3a2a1c",1)},4:H=>DLEN(H,RR(.07,.078,.85).map(p=>[p[0]-(p[1]>0?.006:0),p[1]]),hex("#d9ac45"),[.1,.14,.13],3),
 5:H=>DLEN(H,drHeart(1.1),hex("#e23b7a"),hex("#ff8fb8"),3),6:H=>DLEN(H,drStar(1.15),hex("#d9a52a"),hex("#ffe07a"),3),7:H=>DLEN(H,RR(.054,.078,.35),[.95,.95,.96],s=>s<0?[.1,.65,.95]:[.92,.12,.14],3),
 8:H=>DLEN(H,RR(.054,.077,.5).map(p=>[p[0]+(p[1]>0?.008:0),p[1]]),[.05,.05,.06],[.09,.11,.15],3),9:H=>{DBAND(H,[.04,.06,.1],3,[.14,.16,.22]);FK.tube(H,[...Array(15)].map((_,i)=>FK.HP(-.9+1.8*i/14,.13,.056)),Array(15).fill(.011),hex("#1ff0ff"),4,6)}};
function drvFig(s){return{suit:s.su,skin:s.sk,eye:s.ey,brow:s.hc,hair:s.hc,smile:s.arm===3?-1.5:1.1,b(B,H,PB,F){const{TB}=FK,su=hex(s.su),lum=su[0]*.3+su[1]*.6+su[2]*.1,D=[.09,.095,.12],L=lum>.7?hex("#2b3040"):[.96,.96,.97];FK.torso(B,su);
  /* αγωνιστική στολή: φερμουάρ, πλαϊνά, λωρίδες, σήμα, γιακάς */
  [-1,1].forEach(z=>{FK.strip(B,.0,.4,y=>z*(.34+.9*Math.max(0,y-.2)),y=>z*(.47+.9*Math.max(0,y-.2)),.012,L,2,10);FK.tube(PB,[[-.09,.392,z*.17],[.03,.386,z*.2],[.1,.355,z*.2]],[.014,.02,.012],D,2,7)});
  FK.strip(B,.0,.41,()=>-.035,()=>.035,.012,D,2,8);for(let i=0;i<11;i++){const p=TB(0,.02+i*.035,.014);box(B,p[0],p[1],0,.006,.012,.016,[.75,.78,.85],3)}box(B,TB(0,.36,.02)[0],.36,0,.01,.035,.014,[.85,.87,.92],3);
  /* μετάλλιο στο βάθρο: κορδέλα από τον λαιμό και δίσκος με αστέρι */
  if(s.med){const C=hex(["#ffc62e","#d5deec","#d98a4c"][s.med-1]),C2=C.map(v=>v*.68),R=hex("#2f6fdc"),x=TB(0,.17,.03)[0];
   [-1,1].forEach(z=>{FK.tube(B,[.43,.38,.32,.26,.215].map((y,i)=>{const p=TB(z*[.95,.62,.38,.2,.06][i],y,.026);return[p[0],y,p[2]]}),[.024,.026,.026,.024,.02],z>0?R:[.96,.96,.97],2,6)});
   cyl(B,[x-.01,.135,0],[x+.02,.135,0],.092,.092,C2,3,28);cyl(B,[x+.02,.135,0],[x+.027,.135,0],.092,.082,C,4,28);cyl(B,[x+.026,.135,0],[x+.0275,.135,0],.078,.0,C,4,28);
   const st=[...Array(10)].map((_,i)=>{const a=Math.PI/2+i*Math.PI/5,r=i%2?.022:.052;return[x+.034,.135+Math.sin(a)*r,-Math.cos(a)*r]});for(let i=0;i<10;i++){const a=[x+.036,.135,0],b=st[i],c=st[(i+1)%10];FK.face(B,[a,b,c],[1,0,0],C2,2);FK.face(B,[a,c,b],[1,0,0],C2,2)}}
  {const p=TB(.72,.245,.018);FK.el(B,p[0],p[1],p[2],.012,.04,.04,[1,1,1],2,12);const q=TB(.72,.245,.028);FK.el(B,q[0]+.002,q[1],q[2],.008,.03,.03,hex("#19c6a1"),2,12);FK.el(B,q[0]+.008,q[1],q[2]+.004,.004,.012,.012,hex("#ffc857"),4,8)}
  FK.strip(B,.225,.265,()=>-.98,()=>-.56,.014,[1,1,1],2,2);FK.strip(B,.235,.255,()=>-.92,()=>-.62,.018,hex("#ffc857"),2,2);
  cyl(B,[0,.4,0],[0,.475,0],.135,.12,su,2,20);FK.tube(B,[...Array(13)].map((_,i)=>[Math.cos(i/12*6.2832)*.122,.475,Math.sin(i/12*6.2832)*.122]),Array(13).fill(.013),D,2,6);
  const hf=DHN[s.he],W=hex(s.hc);if(s.he&&s.he!==5&&hf)hf(H,su);else{(DH2[s.h]||DH2.short)(H,W);if(s.he===5)hf(H,su)}if(s.gl&&!(s.he===4||s.he===9||s.he===2))(DGN[s.gl]||DGN[1])(H);
  /* μανίκια με λωρίδα, γάντια οδήγησης */
  const G="#23262f";[1,-1].forEach(z=>{if(s.arm){const Q=s.arm===3?[[-.01,.315,z*.265],[.11,.27,z*.36],[.27,.4,z*.31],[.31,.6,z*.17]]:s.arm>1||z>0?[[-.01,.315,z*.265],[.0,.4,z*.4],[.03,.55,z*.47],[.05,.73,z*.44]]:[[-.01,.315,z*.265],[-.02,.2,z*.35],[.0,.08,z*.37],[.05,-.03,z*.35]];FK.arm(PB,Q,su,L,G,0,z);return}const P=[[-.01,.315,z*.265],[.0,.2,z*.365],[.09,.12,z*.36],[.2,.13,z*.25]];FK.arm(PB,P,su,L,G,0,z);FK.tube(PB,[[-.03,.31,z*.352],[-.02,.2,z*.452],[.09,.11,z*.425]],[.011,.013,.009],L,2,7);const h=[.262,.133,z*.187];FK.el(PB,h[0]-.004,h[1]+.045,h[2],.03,.012,.03,su,2,8)})}}}
/* Κβάντο, το ρομποτάκι */
const FAI={ai:1,skin:"#cdd6e4",b(B,H,PB,F){const{HP,TB,tube,el}=FK,Wh=hex("#e6ecf5"),G2=hex("#8b99b3"),D=[.07,.08,.12],C=hex("#19e6c1");
  FK.torso(B,Wh,5);[-1,1].forEach(s=>{FK.strip(B,.0,.36,()=>s*.85,()=>s*1.7,.008,hex("#33415e"),2,8);FK.strip(B,.0,.4,()=>s*.8,()=>s*.86,.014,C,4,8)});
  {const c=TB(0,.2,.0);cyl(B,[c[0]-.01,.2,0],[c[0]+.02,.2,0],.085,.078,G2,3,24);cyl(B,[c[0]+.01,.2,0],[c[0]+.026,.2,0],.06,.056,D,3,24);el(B,c[0]+.022,.2,0,.016,.04,.04,C,4,14)}[-.16,.16].forEach(z=>FK.btn(B,z*3,.06,G2,.012,.01));
  [.4,.425,.45,.475].forEach((y,i)=>cyl(B,[0,y,0],[0,y+.018,0],.1-(i&1)*.012,.1-(i&1)*.012,i&1?D:G2,3,20));
  /* κεφάλι: στρογγυλεμένο κέλυφος, οθόνη που ακολουθεί την καμπύλη */
  const P=(u,v,o)=>{const e=.72,q=(x)=>Math.sign(x)*Math.pow(Math.abs(x),e),cv=q(Math.cos(v));return[(.27+o)*cv*q(Math.cos(u)),.745+(.255+o)*q(Math.sin(v)),(.32+o)*cv*q(Math.sin(u))]},R=[];for(let i=0;i<=20;i++){const v=-Math.PI/2+Math.PI*i/20;R.push([...Array(36)].map((_,j)=>P(2*Math.PI*j/36,v,0)))}grid(H,R,true,()=>[5,Wh]);
  FK.shell(H,P,-1.02,1.02,22,()=>-.62,()=>.66,12,(u,s)=>.006+.012*Math.min(1,6*Math.min(s,1-s),6*(1-Math.abs(u)/1.02)),D,3);tube(H,[...Array(33)].map((_,i)=>{const a=i/32*2*Math.PI;return P(1.03*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.4),.02+.65*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.4),.008)}),Array(33).fill(.013),G2,3,7);
  [-1,1].forEach(s=>{FK.shell(H,P,s*.36-.12,s*.36+.12,8,u=>.12-.2*Math.sqrt(Math.max(0,1-Math.pow((u-s*.36)/.121,2))),u=>.12+.2*Math.sqrt(Math.max(0,1-Math.pow((u-s*.36)/.121,2))),6,()=>.024,C,4);const h=P(s*.36+.035,.2,.03);el(H,...h,.004,.016,.014,[1,1,1],4,7);
   el(H,...P(s*.66,-.17,.018),.004,.018,.03,hex("#ff7fa8"),4,8);
   cyl(H,[0,.745,s*.3],[0,.745,s*.36],.11,.1,G2,3,24);cyl(H,[0,.745,s*.355],[0,.745,s*.375],.07,.065,hex("#33415e"),3,20);el(H,0,.745,s*.372,.03,.03,.012,C,4,10)});
  tube(H,[...Array(7)].map((_,i)=>{const u=-.2+.4*i/6;return P(u,-.3+.1*Math.pow(u/.2,2),.026)}),[.006,.01,.011,.011,.011,.01,.006],C,4,6);
  tube(H,[[-.02,.99,.0],[-.03,1.08,.0],[-.05,1.16,0]],[.016,.011,.009],G2,3,8);el(H,-.055,1.19,0,.036,.036,.036,C,4,12);cyl(H,[-.02,.985,0],[-.02,1.005,0],.05,.04,G2,3,16);
  /* χέρια με αρθρώσεις */[1,-1].forEach(z=>{const S=[-.01,.32,z*.285],E=z>0?[.03,.14,.38]:[.06,.25,-.43],W=z>0?[.2,.13,.27]:[.2,.46,-.45];el(PB,...S,.085,.085,.075,G2,3,14);tube(PB,[S,E],[.05,.045],Wh,5,12);el(PB,...E,.056,.056,.056,G2,3,12);tube(PB,[E,W],[.05,.058],Wh,5,12);const d=nrm(sub(W,E)),h=W.map((v,i)=>v+d[i]*.05);cyl(PB,W,h,.05,.05,D,3,14);const p=h.map((v,i)=>v+d[i]*.035);el(PB,...p,.05,.05,.05,G2,3,12);const w=nrm(crs(d,[1,0,0]));[-1,0,1].forEach(q=>tube(PB,[p.map((v,i)=>v+w[i]*q*.03),p.map((v,i)=>v+w[i]*q*.052+d[i]*.06),p.map((v,i)=>v+w[i]*q*.045+d[i]*.1)],[.017,.016,.011],Wh,5,8))})}};
const FIG=FN;FIG.ai=FAI;
/* ---- πόδια: LH = ύψος από τη μέση ως το έδαφος. pose: stand (όρθιος), sit (σε σέλα ή κάθισμα), kart (τεντωμένα) ---- */
const SEATP={"go-kart":[.49,.48],"golf-cart":[.4,.56],"vendor-cart":[.69,.43]};
const LH=.5,LGS={archimedes:["chi","#f4eedd","#2f6fb0"],galileo:["robe","#4a1d2b","#c9973a"],newton:["br","#23376b","#c9a24a","#e0b441"],huygens:["br","#6e2142","#3a1626","#e0b441"],hooke:["br","#3f5a2c","#2a3b20","#b98a3e"],coulomb:["br","#2f7fae","#e9e1cb","#e8e2cf"],euler:["br","#8e2f24","#6b2219","#c9973a"],descartes:["br","#1d1e26","#1d1e26","#6a6d7a","#2c2e39"],joule:["tr","#2d2b38","#24222d"],boltzmann:["tr","#34405a","#2b354b"],hertz:["tr","#2f3a52","#273044"],maxwell:["tr","#2b3347","#232a3b"],schrodinger:["tr","#5b616e","#4c515d"],planck:["tr","#23262f","#1d2027"],carnot:["mil","#1f4bb8","#f3f1ea"],ai:["bot"]};
function figLegs(id,F,pose){const g=new Geo(),{tube,el,mx,sh,face}=FK,sit=pose!=="stand",sp=LGS[id]||["race",F.suit||"#d8323a"],K=sp[0],C=hex(sp[1]||"#ffffff"),sk=hex(F.skin||"#ffffff").map((v,i)=>FK.cl(v*[1.05,1,.94][i],0,1)),Wh=hex("#f4f2ec"),Bk=hex("#1b1c22"),S=FLO?10:16;
 /* άξονας ποδιού: γοφός → γόνατο → αστράγαλος */
 const ax=s=>pose==="kneel"?[[0,.03,s*.115],[.05,-.09,s*.135],[.09,-.2,s*.15],[-.06,-.235,s*.15],[-.24,-.235,s*.14]]:pose==="stand"?[[0,.03,s*.115],[.012,-.1,s*.118],[.016,-.22,s*.12],[.0,-.34,s*.122],[-.012,-.44,s*.124]]:pose==="kart"?[[0,.0,s*.12],[.17,.05,s*.15],[.33,.08,s*.17],[.48,.02,s*.17],[.6,-.04,s*.17]]:[[0,.0,s*.12],[.13,.0,s*.17],[.27,-.02,s*.2],[.29,-.15,s*.2],[.25,-.28,s*.2]];
 const at=(A,t)=>{const n=A.length-1,i=Math.min(n-1,Math.floor(t*n)),k=t*n-i;return A[i].map((v,m)=>v+(A[i+1][m]-v)*k)},seg=(A,a,b,r,c,k)=>{const P=[],n=5;for(let i=0;i<=n;i++)P.push(at(A,a+(b-a)*i/n));tube(g,P,P.map((_,i)=>r[0]+(r[1]-r[0])*i/n+(r[2]||0)*Math.sin(Math.PI*i/n)),c,k||2,S)};
 /* παπούτσι: σόλα, μύτη, φτέρνα */
 const shoe=(A,c,o)=>{o=o||{};const p=A[A.length-1],y=p[1]-.02,x=p[0],z=p[2],so=o.sole||[.07,.07,.08],R=[],P=[[-.062,.03],[-.04,.047],[.03,.05],[.09,.056],[.135,.05],[.165,.028]];
  [[-.04,1.06],[-.03,1.08],[-.012,1.04],[.016,.93],[.042,.66],[.055,.2]].forEach(([h,k],i)=>{const r=[];for(let j=0;j<20;j++){const a=j/20*6.2832,cx=.05,lx=.115*k,lz=.056*k;let X=Math.cos(a)*lx+cx-(i>2?.028*(i-2):0),Z=Math.sin(a)*lz*(1+.12*Math.cos(a));r.push([x+X,y+h-(i>3&&X>.06?.012:0),z+Z])}R.push(r)});grid(g,R,true,i=>[2,i<2?so:c]);face(g,R[0].slice().reverse(),[0,-1,0],so);
  if(o.buckle){const b=[x+.085,y+.028,z];box(g,b[0],b[1],b[2],.03,.012,.05,o.buckle,3);el(g,b[0],b[1]+.006,b[2],.01,.006,.014,sh(c,.7),2,6)}if(o.lace)[.055,.078,.1].forEach(q=>tube(g,[[x+q,y+.034-(q-.055)*.35,z-.022],[x+q,y+.04-(q-.055)*.35,z],[x+q,y+.034-(q-.055)*.35,z+.022]],[.0045,.0045,.0045],o.lace,2,5))};
 /* λεκάνη: συνέχεια του κορμού */
 const hip=(c,b,k)=>{const R=[[.05,.204,.28],[0,.2,.275],[-.05,.188,.255],[-.095,.16,.225],[-.12,.11,.17]].slice(0,b||5).map(([y,a,z])=>[...Array(24)].map((_,j)=>{const t=j/24*6.2832,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.84);return[q(Math.cos(t))*a*(sit?.92:1),y,q(Math.sin(t))*z*(sit?.86:1)]}));grid(g,R,true,()=>[k||2,c]);const e=R[R.length-1];face(g,e.slice().reverse(),[0,-1,0],sh(c,.7))};
 /* φούστα με πτυχές από ύψος y0 σε y1. gap: άνοιγμα μπροστά */
 const skirt=(y0,y1,r0,r1,c,gap,n,d,k2)=>{const u0=gap||0,N=FLO?28:48,M=6,R=[];for(let i=0;i<=M;i++){const t=i/M,q=Math.pow(t,.8);R.push([...Array(N+1)].map((_,j)=>{const u=u0+(2*Math.PI-2*u0)*j/N,f=1+d*t*Math.sin(u*n),e=v=>Math.sign(v)*Math.pow(Math.abs(v),.86);return[e(Math.cos(u))*(r0[0]+(r1[0]-r0[0])*q)*f,y0+(y1-y0)*t,e(Math.sin(u))*(r0[1]+(r1[1]-r0[1])*q)*f]}))}grid(g,R,false,(i,j)=>[2,FK.sh(c,.86+.2*(.5+.5*Math.sin((u0+(2*Math.PI-2*u0)*j/N)*n)))]);if(k2)tube(g,R[M].filter((_,j)=>j%(FLO?2:1)===0),R[M].filter((_,j)=>j%(FLO?2:1)===0).map(()=>.0095),k2,3,5)};
 const L=[ax(-1),ax(1)];
 if(K==="tr"){hip(sh(C,.94));L.forEach(A=>{seg(A,0,.97,[.112,.078],sh(C,.94));const p=at(A,.95);el(g,p[0],p[1],p[2],.08,.018,.08,sh(C,.8),2,S);if(!FLO)tube(g,[at(A,.12),at(A,.5),at(A,.93)].map((q,i)=>pose==="stand"?[q[0]+[.105,.093,.079][i],q[1],q[2]]:[q[0],q[1]+[.1,.09,.0][i],q[2]]),[.004,.005,.003],sh(C,1.3),2,5);shoe(A,Bk,{lace:[.5,.5,.55]})});if(pose==="stand"){skirt(.06,-.1,[.208,.285],[.225,.3],C,.42,7,.012)}}
 else if(K==="br"){const st=hex(sp[4]||"#f7f5f0"),B=hex(sp[3]);hip(hex(sp[2]));L.forEach(A=>{seg(A,0,.6,[.112,.088,.012],hex(sp[2]));const p=at(A,.6);el(g,p[0],p[1],p[2],.092,.02,.092,sh(hex(sp[2]),.8),2,S);el(g,p[0]+.02,p[1],p[2]+Math.sign(p[2])*.09,.012,.012,.008,B,3,6);seg(A,.58,1,[.074,.046,.013],st);shoe(A,Bk,{buckle:B})});if(pose==="stand")skirt(.06,-.27,[.21,.287],[.275,.35],C,.55,8,.03,FLO?null:B)}
 else if(K==="robe"){if(pose==="stand"){skirt(.06,-.455,[.206,.284],[.285,.35],C,0,11,.045,hex(sp[2]));[-1,1].forEach(s=>FK.tube(g,[[.2,.05,s*.06],[.235,-.2,s*.075],[.285,-.445,s*.09]],[.01,.011,.012],hex(sp[2]),3,6));L.forEach(A=>shoe(A.map(p=>[p[0]+.09,p[1],p[2]]),Bk,{}))}else{hip(C);L.forEach(A=>{seg(A,0,.75,[.13,.11],C);seg(A,.7,1,[.07,.05],Bk);shoe(A,Bk,{})})}}
 else if(K==="chi"){hip(C,3);L.forEach(A=>{seg(A,pose==="stand"?.3:0,1,[.085,.044,.012],sk);if(sit)seg(A,0,.5,[.125,.115],C);const p=A[A.length-1],y=p[1]-.02;/* σανδάλι */shoe(A,sk,{sole:hex("#7a4a22")});const l=hex("#8a5a2b");tube(g,[[p[0]+.07,y-.02,p[2]-.055],[p[0]+.075,y+.036,p[2]],[p[0]+.07,y-.02,p[2]+.055]],[.009,.011,.009],l,2,6);[.86,.95].forEach(t=>{const q=at(A,t);if(!FLO||t>.9)tube(g,[...Array(9)].map((_,i)=>{const a=i/8*6.2832;return[q[0]+Math.cos(a)*.054,q[1]+.006*Math.sin(a*2),q[2]+Math.sin(a)*.054]}),Array(9).fill(.0075),l,2,5)})});if(pose==="stand"){skirt(.06,-.25,[.206,.284],[.27,.345],C,0,13,.05);skirt(.05,-.13,[.235,.31],[.27,.345],hex(sp[2]),1.1,9,.04)}}
 else if(K==="mil"){hip(C,3);const W=hex(sp[2]);hip(W);L.forEach(A=>{seg(A,0,.66,[.11,.08],W);seg(A,.55,1,[.09,.064],Bk,3);const p=at(A,.56);el(g,p[0],p[1],p[2],.094,.018,.094,[.16,.16,.19],3,S);shoe(A,Bk,{})});if(pose==="stand"){skirt(.06,-.1,[.208,.285],[.23,.31],C,.6,6,.015,hex("#e8b94a"))}tube(g,[...Array(13)].map((_,i)=>{const a=i/12*6.2832;return[Math.cos(a)*.207,.045,Math.sin(a)*.284]}),Array(13).fill(.017),[.95,.95,.96],2,6);el(g,.215,.045,0,.012,.024,.026,hex("#e8b94a"),3,8)}
 else if(K==="bot"){const Wt=hex("#e6ecf5"),G=hex("#8b99b3"),T=hex("#19e6c1");hip(hex("#33415e"),5,5);tube(g,[...Array(13)].map((_,i)=>{const a=i/12*6.2832;return[Math.cos(a)*.206,.045,Math.sin(a)*.283]}),Array(13).fill(.014),T,4,6);L.forEach(A=>{const s=Math.sign(A[4][2]),k=at(A,.5);el(g,...at(A,.06),.085,.085,.085,G,3,12);seg(A,.1,.46,[.066,.06],Wt,5);el(g,...k,.068,.068,.068,G,3,12);cyl(g,[k[0],k[1],k[2]+s*.05],[k[0],k[1],k[2]+s*.075],.034,.03,T,4,14);seg(A,.54,.96,[.074,.086],Wt,5);const p=A[A.length-1];cyl(g,[p[0],p[1]+.04,p[2]],[p[0],p[1]-.0,p[2]],.05,.05,[.07,.08,.12],3,16);shoe(A,Wt,{sole:hex("#33415e")});box(g,p[0]+.142,p[1]-.022,p[2],.02,.018,.05,T,4)})}
 else{/* αγωνιστική φόρμα */const lum=C[0]*.3+C[1]*.6+C[2]*.1,St=lum>.7?hex("#2b3040"):[.96,.96,.97],D=[.09,.095,.12];hip(C);tube(g,[...Array(17)].map((_,i)=>{const a=i/16*6.2832;return[Math.cos(a)*.208*(sit?.94:1),.04,Math.sin(a)*.285*(sit?.9:1)]}),Array(17).fill(.017),D,2,6);box(g,.215*(sit?.94:1),.04,0,.018,.034,.05,[.8,.83,.9],3);L.forEach(A=>{const s=Math.sign(A[4][2]);seg(A,0,.9,[.114,.076],C);[.0].forEach(()=>{const P=[];for(let i=0;i<=6;i++){const t=.05+.8*i/6,q=at(A,t),r=.114-.042*t;P.push([q[0],q[1],q[2]+s*r])}tube(g,P,P.map(()=>.014),St,2,7)});const k=at(A,.47);el(g,k[0]+(pose==="stand"?.052:.03),k[1]+(pose==="stand"?0:.05),k[2],.05,.062,.066,D,2,10);seg(A,.8,1,[.07,.058],D,2);const q=at(A,.8);el(g,q[0],q[1],q[2],.077,.017,.077,St,2,S);shoe(A,D,{sole:[.95,.95,.96],lace:St})})}
 if(pose==="stand"){const b=new Geo();FK.plinth(b);for(let i=1;i<b.p.length;i+=3)b.p[i]-=LH;merge(g,b,p=>p,n=>n)}
 return g}
/* θέσεις στον αγώνα: οδηγός αριστερά, συνοδηγός δεξιά. C2: χειροκίνητες θέσεις [x,y,z οδηγού, x,y,z συνοδηγού (null = δεν χωράει), κλίμακα, στάση συνοδηγού] σε μέτρα */
const C2=(()=>{const at=(b,x,y,z)=>[b.x0+(b.x1-b.x0)*x,b.y0+(b.y1-b.y0)*y,z],side=(x,y,z,F)=>b=>({F,d:at(b,x,y,-z),c:at(b,x,y,z)}),row=(x,y,x2,y2,F)=>b=>({F,d:at(b,x,y,0),c:at(b,x2,y2,0)});
 return{motorcycle:row(.36,.6,.16,.64,.8),scooter:row(.42,.62,.2,.66,.8),"kick-scooter":row(.62,.04,.26,.04,.8),unicycle:b=>({F:.9,d:at(b,.5,1.03,0),c:null}),"go-kart":side(.47,.5,.33,.8),"golf-cart":side(.4,.56,.36,.74),
 "vendor-cart":b=>({F:.8,d:at(b,.69,.43,0),c:at(b,.27,.4,0)}),race:side(.36,.5,.3,.7),"kart-oobi":side(.1,.5,.36,.75),"kart-oozi":side(.1,.5,.36,.75),
 jeep:()=>({F:.8,d:[-.1,1.05,-.42],c:[-.1,1.05,.42]}),hover:()=>({F:.62,d:[.35,.75,0],c:[-.4,.8,0]}),"q-tank3":side(.4,.48,.36,.85)}})();
function raceSeats(sel,car,seat,cab,fs){const t=sel.t,bb=car.bb;if(C2[t])return C2[t](bb,seat);
 if(cab){const h=cab.y1-cab.y0,F=Math.max(.5,Math.min(1.3,Math.max(h*1.32,Math.min(.78,h*1.7)),cab.z/.86)),y=Math.min(cab.y0+h*.5-.735*F,cab.y1+.1-1.13*F),x=cab.x0+(cab.x1-cab.x0)*.42,z=Math.max(.37*F,cab.z*.47);return{F,d:[x,y,-z],c:[x,y,z],cab:1}}
 const F=Math.min(.85,fs);return{F,d:[seat[0],seat[1]+.3,-.42*F],c:[seat[0],seat[1]+.3,.42*F]}}
function seatGeo(R){const g=new Geo(),F=R.F,K=[.1,.1,.12],K2=[.2,.2,.24];[R.d,R.c].forEach((p,i)=>{const[x,y,z]=p,b=(dx,dy,sx,sy,sz,c)=>box(g,x+dx*F,y+dy*F,z,sx*F,sy*F,sz*F,c,5);b(-.3,.3,.14,.72,.6,K);b(-.225,.32,.03,.5,.34,K2);b(-.31,.76,.11,.18,.34,K);b(.02,-.12,.6,.14,.62,K);
   if(!i){const S=[],c=[x+.4*F,y+.3*F,z];for(let k=0;k<=16;k++){const a=k/16*6.2832,u=Math.cos(a)*.17*F,v=Math.sin(a)*.17*F;S.push([c[0]-v*.35,c[1]+v*.94,c[2]+u])}for(let k=0;k<16;k++)cyl(g,S[k],S[k+1],.022*F,.022*F,[.05,.05,.06],2,6);cyl(g,c,[c[0]+.3*F,c[1]-.12*F,c[2]],.03*F,.03*F,[.05,.05,.06],2,6);box(g,c[0],c[1],c[2],.03*F,.05*F,.3*F,[.12,.12,.14],2)}});
 return g}
function figure(id,lo,pose){const F=FIG[id];if(!F)return null;FLO=lo?1:0;const B=new Geo(),H=new Geo(),PB=new Geo(),PH=new Geo();if(!pose&&!lo)FK.plinth(PB);if(!F.ai)FK.head(H,F);F.b(B,H,PB,F);el0(PH);const LG=pose&&pose!=="none"?figLegs(id,F,pose):null;FLO=0;return{B,H,PB,PH,LG}}
const el0=g=>sphere(g,0,.2,0,.001,.001,.001,[0,0,0],2,3);
/* ---------- αυτοκίνητα ---------- */
const TY={
 rally:{L:4.0,W:1.78,yb:.36,belt:1.0,nose:.74,tail:.88,roof:1.47,cf:.62,cr:-1.42,wf:.78,wr:.42,R:.36,wx:1.3,n:4.5,tb:.12},
 sport:{L:4.35,W:1.92,yb:.28,belt:.8,nose:.5,tail:.74,roof:1.16,cf:.42,cr:-1.75,wf:1.05,wr:1.15,R:.35,wx:1.45,n:4,tb:.16},
 jeep:{L:3.9,W:1.86,yb:.56,belt:1.2,nose:1.06,tail:1.14,roof:1.94,cf:.72,cr:-1.8,wf:.22,wr:.06,R:.47,wx:1.25,n:9,tb:.05},
 pickup:{L:4.7,W:1.86,yb:.5,belt:1.12,nose:.98,tail:1.08,roof:1.84,cf:.98,cr:-.32,wf:.42,wr:.07,R:.43,wx:1.5,n:7,tb:.06},
 hover:{L:4.3,W:1.72,yb:.42,belt:.82,nose:.5,tail:.7,roof:1.22,cf:.55,cr:-1.0,wf:.95,wr:.95,R:0,wx:1.4,n:3,tb:.2}};
const BLK=[.03,.03,.035],DARK=[.08,.08,.09],CHR=[.8,.82,.86],WHT=[.95,.95,.95];

/* ---------- νέα αξεσουάρ/εφέ (κοινά για GLB και procedural οχήματα) ---------- */
/* ---- v183: ρεαλιστικά φτερά, αεροτομές, φλόγες ---- */
const FLC=[[[1,.3,.05],[1,.55,.1],[.9,.15,.02]],[[1,.75,.2],[1,.85,.35],[1,.5,.1]],[[1,.97,.8],[1,.95,.6],[1,.8,.3]]],FLB=[[[.1,.35,1],[.2,.55,1],[.1,.2,.9]],[[.45,.8,1],[.6,.9,1],[.3,.6,1]],[[.95,1,1],[.9,1,1],[.7,.9,.1]]];
/* ---- v403: λεπτομέρειες αξεσουάρ. Βοηθητικά: δαχτυλίδι, στραβό κουτί, σωλήνας, πλάκα ---- */
const CFB=[.05,.055,.065],RDX=[.95,.13,.19],GDX=[1,.74,.2],COPP=[.93,.5,.26],TIT=[.42,.36,.85],DKG=[.1,.11,.14];
function ringA(g,x,y,z,R,r,col,k,ax,N){N=N||24;const Q=[],M=6;for(let i=0;i<=N;i++){const a=2*Math.PI*i/N,c=Math.cos(a),s=Math.sin(a),row=[];for(let j=0;j<M;j++){const b=2*Math.PI*j/M,q=R+r*Math.cos(b),h=r*Math.sin(b);row.push(ax==="y"?[x+q*c,y+h,z+q*s]:ax==="z"?[x+q*c,y+q*s,z+h]:[x+h,y+q*c,z+q*s])}Q.push(row)}grid(g,Q,true,()=>[k,col])}
function hose(g,P,r,col,k){for(let i=0;i<P.length-1;i++)cyl(g,P[i],P[i+1],r,r,col,k,6)}
function curve3(a,b,c,n){const o=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;o.push([0,1,2].map(k=>v*v*a[k]+2*u*v*b[k]+u*u*c[k]))}return o}
function plateZ(g,x,y,z,pts,th,col,k){prism(g,pts,-th/2,th/2,col,k,(p,n)=>n?p:[x+p[0],y+p[1],z+p[2]])}
/* αεροτομή με uv σε μέτρα, για την ύφανση ανθρακονήματος (4.7) */
function foilU(g,x,y,z,ch,th,span,col,k,tilt){const N=26,ca=Math.cos(tilt||0),sa=Math.sin(tilt||0),pr=[];let L=0,q0=null;
 for(let j=0;j<=N;j++){const a=2*Math.PI*j/N,px=ch*.5*Math.cos(a),py=th*.5*Math.sin(a)*(1-.38*Math.cos(a))+th*.35*(1-Math.pow(2*px/ch,2)),q=[px*ca-py*sa,px*sa+py*ca];if(q0)L+=Math.hypot(q[0]-q0[0],q[1]-q0[1]);q0=q;pr.push([q[0],q[1],L])}
 const S=6,o=g.p.length/3,G0=[];for(let i=0;i<=S;i++)G0.push(pr.map(p=>[x+p[0],y+p[1],z+(i/S*2-1)*span/2]));grid(g,G0,false,()=>[k,col]);for(let i=0;i<=S;i++)for(let j=0;j<=N;j++){const t=(o+i*(N+1)+j)*2;g.t[t]=pr[j][2]+20;g.t[t+1]=(i/S)*span+20}}
/* πλήρης αεροτομή: ft(s) = [x,y] όπου πατάει το κάθε στήριγμα */
function wing3(g,x,y,span,ch,carb,ft){const K=carb?4.7:.5,C=carb?CFB:DKG,h=span/2;
 foilU(g,x,y,0,ch,carb?.07:.062,span,C,K,.14);
 if(carb){foilU(g,x-ch*.36,y+.125,0,ch*.46,.036,span,C,K,.42);[-.33,0,.33].forEach(f=>plateZ(g,x-ch*.2,y+.06,f*span,[[-.1,.045],[-.02,-.03],[.07,-.03],[.0,.06]],.012,RDX,.5));box(g,x-ch*.36-ch*.2,y+.175,0,.012,.014,span*.97,RDX,4)}
 else{box(g,x-ch*.44,y+.02,0,.03,.05,span*.96,DKG,.5);const n=Math.max(6,Math.round(span/.13));for(let i=0;i<n;i++)box(g,x-ch*.44-.018,y+.022,((i+.5)/n-.5)*span*.92,.012,.026,span*.92/n*.72,RDX,4);[.27,.33].forEach(f=>[1,-1].forEach(s=>box(g,x+.01,y+.047,s*f*span,ch*.62,.006,.02,WHT,2)))}
 [1,-1].forEach(s=>{const z=s*h,H=carb?1.35:1,P=[[-ch*.62,-.07*H],[ch*.42,-.09*H],[ch*.6,-.02*H],[ch*.5,.07*H],[-ch*.3,.135*H],[-ch*.66,.115*H]];plateZ(g,x,y+.01,z,P,.03,carb?CFB:null,carb?.5:0);
  for(let i=0;i<P.length;i++){if(i===0||i===1)continue;const a=P[i],b=P[(i+1)%P.length];cyl(g,[x+a[0],y+.01+a[1],z],[x+b[0],y+.01+b[1],z],.017,.017,carb?RDX:WHT,carb?4:.5,6)}
  [0,1,2].forEach(q=>box(g,x-ch*.36+q*ch*.17,y+.05*H,z+s*.017,ch*.1,.016,.008,carb?GDX:RDX,carb?3:4));[-.38,.3].forEach(q=>sphere(g,x+q*ch,y-.045,z+s*.018,.013,.013,.008,CHR,3,5))});
 if(ft)[1,-1].forEach(s=>{const[z,b]=ft(s);if(y-b<.03)return;const c=carb?CHR:[.3,.32,.38],P=curve3([x+.14,b,z],[x+.17,b+(y-b)*.75,z],[x+.03,y-.02,z],4),Q=curve3([x-.09,b,z],[x-.1,b+(y-b)*.5,z],[x-.03,y-.02,z],3);hose(g,P,.021,c,3);hose(g,Q,.017,c,3);
  box(g,x+.025,b+.008,z,.33,.022,.1,DKG,.5);[[.15,.03],[.15,-.03],[-.1,.03],[-.1,-.03]].forEach(q=>cyl(g,[x+q[0],b+.016,z+q[1]],[x+q[0],b+.034,z+q[1]],.014,.012,CHR,3,6));if(carb)ringA(g,x+.03,y-.03,z,.03,.01,RDX,.5,"z",12)})}
function featherWing(){const g=new Geo(),S=1.3,rnd=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return s/2147483647}})(),mx=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t);
 /* κάθε φτερό: ράχη, μούσι με γραμμώσεις, χρώμα που αλλάζει προς την άκρη */
 const feather=(rx,ry,rz,an,l,wm,col,tip,bend,M)=>{const Cc=7,D=[-Math.cos(an),0,Math.sin(an)],P=[Math.sin(an),0,Math.cos(an)],R=[];
  for(let i=0;i<=M;i++){const u=i/M,w=wm*(.4+.6*Math.min(1,u*4.5))*Math.sqrt(Math.max(0,1-Math.pow(u,3.2))),row=[],cx=rx+D[0]*l*u,cz=rz+D[2]*l*u,cy=ry-bend*l*u*u;
   for(let j=0;j<Cc;j++){const s=j/(Cc-1)*2-1,a=.03*(1-s*s)*(1-.5*u)-.012*s*s*u,sw=Math.abs(s)*w*.55;row.push([cx+P[0]*w*s+D[0]*sw,cy+a,cz+P[2]*w*s+D[2]*sw])}R.push(row)}
  grid(g,R,false,(i,j)=>{const u=i/M,m=mx(col,tip,Math.pow(Math.max(0,(u-.28)/.72),1.3)),v=(i%2?1:.86)*(1-.05*Math.abs(j-3));return[2,m.map(q=>Math.min(1,q*v*1.12))]});
  cyl(g,[rx,ry+.032,rz],[rx+D[0]*l*.93,ry-bend*l*.86+.02,rz+D[2]*l*.93],.0085,.003,[1,.93,.74],2,4)};
 const N=10,W1=[.97,.98,1],BL=[.16,.5,1],SK=[.55,.82,1],GO=[1,.78,.3];
 for(let i=0;i<N;i++){const t=i/(N-1),l=.66+.52*Math.sin(Math.PI*(.06+.88*t));feather(-.02,-.012,S*(.13+.8*t),Math.PI*(.07+.40*t),l,.1,mx(W1,SK,.45),BL,.17,12)}
 for(let i=0;i<N;i++){const t=(i+.5)/N,l=.48*(.7+.4*Math.sin(Math.PI*(.06+.88*t)));feather(-.015,.014,S*(.11+.82*t),Math.PI*(.06+.38*t),l,.092,W1,SK,.12,9)}
 for(let i=0;i<N;i++){const t=(i+.2)/N,l=.29*(.7+.4*Math.sin(Math.PI*(.06+.88*t)));feather(-.01,.038,S*(.09+.82*t),Math.PI*(.05+.34*t),l,.078,W1,W1,.08,6)}
 for(let i=0;i<14;i++){const t=(i+.4*rnd())/14;feather(.0,.055,S*(.07+.86*t),Math.PI*(.04+.3*t),.15,.055,W1,GO,.05,4)}
 /* χρυσό κόκαλο με αρθρώσεις και πετράδι στη βάση */
 const B=[];for(let i=0;i<=8;i++){const u=i/8;B.push([.035*Math.sin(Math.PI*u),.045+.03*Math.sin(Math.PI*u),S*.99*u])}for(let i=0;i<8;i++)cyl(g,B[i],B[i+1],.04*(1-.6*i/8),.04*(1-.6*(i+1)/8),GO,3,8);
 [0,3,6,8].forEach((i,q)=>sphere(g,...B[i],.052-.007*q,.052-.007*q,.052-.007*q,[1,.86,.45],3,7));sphere(g,.0,.062,.02,.075,.05,.075,GO,3,8);sphere(g,.0,.1,.02,.042,.032,.042,[.15,.95,1],4,7);ringA(g,0,.088,.02,.05,.011,[1,.9,.6],3,"y",16);
 return g}
function airfoil(g,x,y,z,ch,th,span,col,k,tilt){const N=26,rings=[],ca=Math.cos(tilt||0),sa=Math.sin(tilt||0),pr=[];
 for(let j=0;j<N;j++){const a=2*Math.PI*j/N,px=ch*.5*Math.cos(a),py=th*.5*Math.sin(a)*(1-.38*Math.cos(a))+th*.35*(1-Math.pow(2*px/ch,2));pr.push([px*ca-py*sa,px*sa+py*ca])}
 [-1,-.34,.34,1].forEach(f=>rings.push(pr.map(p=>[x+p[0],y+p[1],z+f*span/2])));
 grid(g,rings,true,()=>[k,col])}
function flameGeo(len,r,cols){const g=new Geo(),M=12,K=14,R=[];
 for(let i=0;i<=M;i++){const u=i/M,rad=r*Math.pow(1-u,.75)*(.72+.28*Math.sin(Math.PI*Math.min(1,u*1.7))),ring=[];for(let j=0;j<K;j++){const a=2*Math.PI*j/K,wob=1+.08*Math.sin(a*3+u*9);ring.push([-len*u,rad*wob*Math.cos(a),rad*wob*Math.sin(a)])}R.push(ring)}
 grid(g,R,true,(i)=>{const u=i/M,c=u<.5?cols[0]:cols[1],d=u<.5?cols[1]:cols[2],q=u<.5?u*2:(u-.5)*2;return[4,[c[0]+(d[0]-c[0])*q,c[1]+(d[1]-c[1])*q,c[2]+(d[2]-c[2])*q]]});return g}
function domeGeo(A,Bh,Cz,col){const g=new Geo(),R=16,K=72;
 for(let i=0;i<=R;i++){const ph=Math.PI/2*i/R,cy=Math.sin(ph),cr=Math.cos(ph);for(let j=0;j<=K;j++){const a=2*Math.PI*j/K,x=A*cr*Math.cos(a),y=Bh*cy,z=Cz*cr*Math.sin(a);g.v([x,y,z],nrm([x/(A*A),y/(Bh*Bh),z/(Cz*Cz)]),col,9,[j/K,i/R])}}
 for(let i=0;i<R;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;g.i.push(a,b,a+1,a+1,b,b+1)}return g}
function torusGeo(Rr,r,col,k){const g=new Geo(),R=[],N=40,M=10;for(let i=0;i<=N;i++){const a=2*Math.PI*i/N,ca=Math.cos(a),sa=Math.sin(a),row=[];for(let j=0;j<M;j++){const b=2*Math.PI*j/M;row.push([r*Math.sin(b),(Rr+r*Math.cos(b))*ca,(Rr+r*Math.cos(b))*sa])}R.push(row)}grid(g,R,true,()=>[k,col]);return g}
function tubeGeo(pts,rad,col,k){const g=new Geo(),R=[],M=8,n=pts.length;pts.forEach((p,i)=>{const u=i/(n-1),r=rad*(1-.65*u),row=[];for(let j=0;j<M;j++){const b=2*Math.PI*j/M;row.push([p[0],p[1]+r*Math.cos(b),p[2]+r*Math.sin(b)])}R.push(row)});grid(g,R,true,()=>[k,col]);
 for(let i=0;i<n;i++)for(let j=0;j<M;j++)g.t[2*(i*M+j)]=i/(n-1),g.t[2*(i*M+j)+1]=j/M;return g}
function discGeo(sz,col){const g=new Geo();quad(g,[-sz,0,-sz],[sz,0,-sz],[sz,0,sz],[-sz,0,sz],[0,1,0],col,9.3,[[0,0],[1,0],[1,1],[0,1]]);return g}
const ALTW=/^(go-kart|golf-cart|motorcycle|kick-scooter|scooter|vendor-cart|unicycle|old-truck|q-tank\d)$/;
/* v325: αντί για αεροτομή στα ανοιχτά/ειδικά οχήματα: κάτι που ταιριάζει στο καθένα */
function altRear(g,t,B,carb){const{x0,x1,y0,y1,z1,top}=B,L=x1-x0,H=y1-y0,D=carb?[.04,.045,.05]:[.13,.14,.18],R=[.92,.14,.2],Y=[1,.82,.2],WH=(B.wh||[]).slice().sort((a,b)=>a[0]-b[0]);
 const flag=(x,y,h,c)=>{cyl(g,[x,y,0],[x,y+h,0],.014,.014,[.85,.86,.9],3,6);const o=g.p.length/3;[[0,0],[0,-.2],[-.34,-.1]].forEach(p=>g.v([x+p[0],y+h+p[1],0],[0,0,1],c,4));g.i.push(o,o+1,o+2,o,o+2,o+1)};
 if(t==="motorcycle"||t==="scooter"){const x=x0+L*(t==="scooter"?.12:.1),y=top(x)+.02,K=carb?.5:0,C=carb?CFB:null;box(g,x,y+.02,0,.42,.02,.24,CHR,3);[1,-1].forEach(s=>{cyl(g,[x+.24,y-.06,s*.09],[x-.2,y+.03,s*.12],.012,.012,CHR,3,6);cyl(g,[x-.2,y+.03,s*.12],[x-.22,y+.12,s*.12],.012,.012,CHR,3,6)});box(g,x,y+.12,0,.36,.18,.32,C,K);box(g,x,y+.225,0,.375,.03,.335,DKG,.5);sphere(g,x,y+.24,0,.185,.075,.165,C,K,12);box(g,x+.02,y+.305,0,.22,.02,.05,carb?R:WHT,.5);box(g,x-.184,y+.13,0,.012,.075,.26,R,4);[-.09,0,.09].forEach(z=>box(g,x-.192,y+.13,z,.006,.08,.012,DKG,.5));box(g,x-.19,y+.225,0,.02,.05,.06,CHR,3);[1,-1].forEach(s=>{box(g,x,y+.12,s*.163,.24,.06,.008,carb?R:WHT,.5);[-.13,.13].forEach(q=>sphere(g,x+q,y+.06,s*.163,.014,.014,.008,CHR,3,5))});box(g,x+.2,y+.2,0,.05,.16,.24,[.06,.06,.07],5)}
 else if(t==="kick-scooter"){const w=WH[0]||[x0+.15,y0+.2,0],r=Math.max(.1,w[1]-y0),yy=w[1]+r+.035;[-.14,-.07,0,.07,.14].forEach((d,k)=>box(g,w[0]+d,yy-Math.abs(d)*.18,0,.08,.022,.09,D,5));box(g,w[0]-.17,yy-.08,0,.025,.05,.06,R,4)}
 else if(t==="unicycle"){const xc=(x0+x1)/2;flag(xc-.22,top(xc)-.02,.7,carb?R:Y)}
 else if(t==="golf-cart"){const x=x0-.04,y=y0+H*.2;cyl(g,[x,y,0],[x-.1,y+.75,0],.1,.1,[.15,.4,.2],5,10);[-.04,0,.04].forEach(d=>sphere(g,x-.12,y+.82,d*2,.045,.045,.045,[.8,.8,.85],5,6));box(g,x,y+.02,0,.3,.04,z1*1.3,D,5)}
 else if(/^q-tank/.test(t)){const x=x0+L*.16;flag(x,top(x)-.04,.75,carb?R:Y)}
 else if(t==="vendor-cart"){const x=x0+L*.18;flag(x,top(x),.55,carb?R:Y)}
 else if(t==="old-truck"){let bx=x0,by=-1e9;for(let x=x0;x<=x1;x+=.05){const v=top(x);if(v>by+.02){by=v;bx=x}}bx+=.32;by=Math.max(by,top(bx));cyl(g,[bx,by+.1,-z1*.68],[bx,by+.1,z1*.68],.022,.022,CHR,3,8);[1,-1].forEach(s=>{cyl(g,[bx,by-.14,s*z1*.5],[bx,by+.1,s*z1*.5],.018,.018,CHR,3,6);sphere(g,bx,by+.1,s*z1*.68,.032,.032,.032,GDX,3,6)});[-.48,-.16,.16,.48].forEach((d,i)=>{const z=d*z1*.95;cyl(g,[bx-.06,by+.19,z],[bx+.05,by+.19,z],.055,.09,GDX,3,14);ringA(g,bx+.05,by+.19,z,.088,.012,CHR,3,"x",16);sphere(g,bx+.045,by+.19,z,.035,.075,.075,carb&&i%2?R:Y,4,8);cyl(g,[bx,by+.1,z],[bx,by+.15,z],.014,.014,CHR,3,5)})}
 else if(t==="go-kart"){const x=x0+.04,y=y0+.2;cyl(g,[x,y,-z1*.95],[x,y,z1*.95],.035,.035,CHR,3,8);[-1,1].forEach(s=>(cyl(g,[x+.42,y,s*z1*.5],[x,y,s*z1*.6],.026,.026,CHR,3,8),sphere(g,x,y,s*z1*.95,.05,.05,.05,RDX,.5,7),ringA(g,x,y,s*z1*.6,.04,.012,GDX,3,"z",12)))}}
/* αεροτομή που πατάει πάνω στην πίσω άκρη του οχήματος: καπό πορτμπαγκάζ ή οροφή */
function wingOn(g,surf,B,carb){const{x0,x1,y0,y1,z1}=B,Wd=z1*2,H=y1-y0,Z=[-.5,.5,-.65,.65].map(k=>k*z1),at=x=>Math.max(...Z.map(z=>surf(x,z)));
 let e=x0;while(e<(x0+x1)/2&&at(e)<y0+H*.5)e+=.03;
 const ch=carb?.44:.38,col=carb?[.04,.045,.05]:[.13,.14,.18],top=c=>{let v=-1e9;for(let dx=-ch/2;dx<=ch/2+.001;dx+=ch/6)v=Math.max(v,at(c+dx));return v};let x=e+ch*.5+.02,base=top(x);
 /* αν πίσω υπάρχει απότομο σκαλί (κοντό πορτμπαγκάζ, κάθετη πόρτα), ανεβαίνει στην άκρη της οροφής */
 if(!/pickup|^truck|police/.test(B.t||"")&&base-at(x-ch*.3)>.13){let roof=-1e9;for(let c=e;c<e+1.1;c+=.05)roof=Math.max(roof,at(c));while(x<e+1.1&&at(x-ch*.3)<roof-.07)x+=.03;base=top(x)}
 if(base<y0)return;const y=base+(carb?.27:.21),span=Wd*(carb?.98:.92);
 wing3(g,x,y,span,ch,carb,s=>{const z=s*Wd*.24;let b=surf(x,z);if(b<y0+H*.3)b=at(x);return[z,b]})}
function gadParts(has,B,g){const cos=Math.cos,sin=Math.sin,{x0,x1,y0,y1,z1,top,t,surf}=B,L=x1-x0,D=[.13,.14,.18];if(!surf)return;
 /* ψηλότερο σημείο της οροφής στο πλάτος z, ανάμεσα στα κλάσματα a και b του μήκους */
 const roof=(z,a,b)=>{let bx=x0+L*a,by=-1e9;for(let x=x0+L*a;x<=x0+L*b;x+=.04){const v=surf(x,z);if(v>by+.005){by=v;bx=x}}return[bx,by]};
 if(has("siren")&&/^(police|ambulance)$/.test(t)){[[.5,[1,.12,.12],[1,.6,.5]],[-.5,[.15,.4,1],[.6,.85,1]]].forEach(([k,c,c2])=>{const z=k*z1,q=roof(z,.3,.75),x=q[0]+.06,y=q[1];cyl(g,[x,y-.03,z],[x,y+.03,z],.19,.18,DKG,.5,16);cyl(g,[x,y+.03,z],[x,y+.075,z],.155,.15,CHR,3,16);ringA(g,x,y+.075,z,.145,.016,GDX,3,"y",20);
   sphere(g,x,y+.115,z,.135,.19,.135,c,4,12);for(let i=0;i<8;i++){const a=i*Math.PI/4;hose(g,[[x+cos(a)*.137,y+.08,z+sin(a)*.137],[x+cos(a)*.122,y+.2,z+sin(a)*.122],[x+cos(a)*.06,y+.29,z+sin(a)*.06]],.008,c2,4);cyl(g,[x+cos(a)*.17,y+.03,z+sin(a)*.17],[x+cos(a)*.17,y+.045,z+sin(a)*.17],.012,.012,CHR,3,5)}sphere(g,x,y+.305,z,.05,.028,.05,CHR,3,8)});
  const q=roof(0,.3,.75),x=q[0]+.1,y=q[1];cyl(g,[x-.1,y+.11,0],[x+.06,y+.11,0],.05,.055,DKG,.5,10);cyl(g,[x+.06,y+.11,0],[x+.24,y+.12,0],.055,.13,CHR,3,16);ringA(g,x+.24,y+.12,0,.13,.014,RDX,.5,"x",20);sphere(g,x+.12,y+.115,0,.05,.05,.05,GDX,3,7);cyl(g,[x-.02,y-.03,0],[x-.02,y+.09,0],.03,.03,DKG,.5,8)}
 if(has("water")&&t==="firetruck"){const y=roof(0,.25,.85)[1],x=x0+L*.58,P=u=>[x+u,y+.2+u*.24,0],dir=(u,r0,u2,r1,c,k,n)=>cyl(g,P(u),P(u2),r0,r1,c,k,n||14);
  cyl(g,[x,y-.3,0],[x,y+.06,0],.3,.27,[.85,.12,.12],.5,20);cyl(g,[x,y+.06,0],[x,y+.12,0],.24,.22,DKG,.5,18);ringA(g,x,y+.06,0,.255,.018,GDX,3,"y",26);for(let i=0;i<10;i++){const a=i*Math.PI/5;sphere(g,x+cos(a)*.285,y+.045,sin(a)*.285,.02,.016,.02,CHR,3,5)}
  [1,-1].forEach(s=>{plateZ(g,x,y+.2,s*.17,[[-.12,-.1],[.12,-.1],[.09,.08],[0,.13],[-.09,.08]],.035,[.85,.12,.12],.5);cyl(g,[x,y+.21,s*.15],[x,y+.21,s*.215],.045,.045,CHR,3,10)});
  sphere(g,x,y+.2,0,.15,.15,.15,CHR,3,12);dir(-.24,.07,0,.1,DKG,.5);dir(0,.115,.34,.1,[.85,.12,.12],.5);dir(.34,.125,.4,.125,GDX,3);dir(.4,.09,.72,.082,CHR,3);[.48,.56,.64].forEach(u=>dir(u,.1,u+.025,.1,[.55,.57,.62],3));dir(.72,.1,.8,.13,GDX,3);dir(.8,.13,1,.145,[1,.8,.15],.5,18);dir(1,.105,1.004,.105,[.1,.5,1],4);
  const q=P(-.27);ringA(g,q[0],q[1],0,.11,.014,RDX,.5,"x",20);[0,1,2].forEach(i=>{const a=i*2.094;cyl(g,q,[q[0],q[1]+cos(a)*.11,sin(a)*.11],.01,.01,RDX,.5,5)});const m=P(.18);cyl(g,[m[0],m[1]+.09,0],[m[0],m[1]+.15,0],.012,.012,CHR,3,6);cyl(g,[m[0]-.02,m[1]+.19,0],[m[0]+.02,m[1]+.19,0],.052,.052,CHR,3,14);cyl(g,[m[0]-.026,m[1]+.19,0],[m[0]-.02,m[1]+.19,0],.04,.04,WHT,4,12);
  [1,-1].forEach(s=>hose(g,curve3([x-.05,y+.02,s*.24],[x-.45,y+.22,s*.42],[x-.75,y+.0,s*.3],8),.032,GDX,.5))}
 if(has("wheelie")&&t==="motorcycle"){const y=y0+.34,X=x0-.22,Y=y0+.1;[.55,-.55].forEach(k=>{const z=k*z1;cyl(g,[x0+L*.22,y,z],[X,Y,z],.024,.022,CHR,3,8);cyl(g,[x0+L*.17,y+.12,z],[x0-.02,Y+.1,z],.016,.016,GDX,3,7);for(let i=0;i<7;i++){const u=.2+i*.09;ringA(g,x0+L*.17+(x0-.02-x0-L*.17)*u,y+.12+(Y+.1-y-.12)*u,z,.03,.007,RDX,.5,"x",10)}
   cyl(g,[X,Y,z-.045],[X,Y,z+.045],.1,.1,D,5,18);cyl(g,[X,Y,z-.05],[X,Y,z+.05],.06,.06,[1,.5,.1],.5,14);cyl(g,[X,Y,z-.056],[X,Y,z+.056],.024,.024,CHR,3,8);ringA(g,X,Y,z,.1,.012,[.2,.21,.25],5,"z",18)});cyl(g,[X,Y,-z1*.55],[X,Y,z1*.55],.02,.02,CHR,3,8);box(g,X-.02,Y+.09,0,.03,.07,z1*.7,RDX,4);box(g,X,Y+.09,0,.02,.1,z1*.8,DKG,.5)}
 if(has("parcels")&&/^delivery/.test(t)){const flat=t==="delivery-flat",a=flat?.5:.42,B3=flat?[[.13,.28,1,0],[.13,-.3,.85,1],[.31,0,.9,2]]:[[.13,0,1,0],[.31,-.3,.85,1],[.33,.32,.75,2],[.5,.02,.8,1]];B3.forEach(([f,k,m,v])=>{const x=x0+L*f,z=k*z1,y=surf(x,z);if(y<y0)return;const w=a*1.2*m,h=a*.85*m,d=a*m,c=[[.74,.53,.3],[.82,.62,.38],[.62,.44,.25]][v],T=[[.95,.88,.66],RDX,[.2,.6,1]][v],e=.006;
   box(g,x,y+h/2,z,w,h,d,c,5);box(g,x,y+h/2,z,w+e*2,h+e*2,d*.16,T,5);if(v!==0)box(g,x,y+h/2,z,w*.13,h+e*2,d+e*2,T,5);
   [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([p,q])=>box(g,x+p*w/2,y+h/2,z+q*d/2,.022,h,.022,c.map(q=>q*.72),5));
   [1,-1].forEach(s=>{const zz=z+s*(d/2+e+.004);box(g,x+w*.24,y+h*.62,zz,w*.36,h*.4,.006,WHT,2);[0,1,2].forEach(i=>box(g,x+w*(.2+(i%2)*.02),y+h*(.72-i*.09),zz+s*.004,w*(.24-(i%2)*.05),h*.035,.004,[.15,.16,.2],2));for(let i=0;i<7;i++)box(g,x-w*(.4-i*.035),y+h*.2,zz,w*(i%3?.012:.02),h*.2,.006,[.08,.08,.1],2);
    plateZ(g,x-w*.28,y+h*.62,zz,[[-w*.06,0],[0,h*.16],[w*.06,0]],.006,RDX,2);box(g,x-w*.28,y+h*.54,zz,w*.035,h*.18,.006,RDX,2)});if(v===2){[[1,0],[-1,0],[0,1],[0,-1]].forEach(([p,q])=>sphere(g,x+p*.07*m,y+h+.045,z+q*.07*m,p?.075*m:.03,.04,q?.075*m:.03,T,.5,7));sphere(g,x,y+h+.05,z,.03,.03,.03,GDX,3,6)}});
  if(!flat){const zR=z1*.82,ya=Math.max(surf(x0+L*.3,zR*.9),surf(x0+L*.3,0));[1,-1].forEach(s=>{cyl(g,[x0+L*.04,ya+.16,s*zR],[x0+L*.6,ya+.16,s*zR],.02,.02,CHR,3,8);[.05,.23,.41,.59].forEach(f=>cyl(g,[x0+L*f,ya-.05,s*zR],[x0+L*f,ya+.16,s*zR],.016,.016,CHR,3,6))});[.04,.6].forEach(f=>cyl(g,[x0+L*f,ya+.16,-zR],[x0+L*f,ya+.16,zR],.02,.02,CHR,3,8))}}
 /* λεπίδα: κίτρινες/μαύρες ρίγες ασφαλείας στην κόψη και πορτοκαλί φάροι */
 if(has("blade")&&t==="tractor"){let bx=x1-.03,yb=top(x1-.12);const n=10;for(let i=0;i<n;i++)box(g,bx,yb-.05,((i+.5)/n-.5)*z1*1.56,.09,.11,z1*1.56/n,i%2?[.07,.07,.08]:[1,.76,.1],.5);[1,-1].forEach(s=>{const q=roof(s*z1*.4,.05,.6);cyl(g,[q[0]+.1,q[1]-.02,q&&s*z1*.4],[q[0]+.1,q[1]+.05,s*z1*.4],.085,.08,DKG,.5,12);sphere(g,q[0]+.1,q[1]+.08,s*z1*.4,.075,.12,.075,[1,.55,.08],4,9);ringA(g,q[0]+.1,q[1]+.055,s*z1*.4,.078,.012,CHR,3,"y",16);cyl(g,[bx-.05,yb,s*z1*.7],[bx-.05,yb+.32,s*z1*.7],.014,.014,CHR,3,6);sphere(g,bx-.05,yb+.33,s*z1*.7,.03,.03,.03,RDX,4,6)})}
 /* θωράκιση: μπάρα με προβολείς στην οροφή, κεραία */
 if(has("armor")&&ARMV.test(t)){const q=roof(0,.35,.8),x=q[0]+.12,w=z1*1.25;cyl(g,[x,q[1]+.09,-w/2],[x,q[1]+.09,w/2],.025,.025,DKG,.5,8);[1,-1].forEach(s=>cyl(g,[x-.04,q[1]-.06,s*w*.42],[x,q[1]+.09,s*w*.42],.022,.022,DKG,.5,7));for(let i=0;i<5;i++){const z=((i+.5)/5-.5)*w*.92;cyl(g,[x-.05,q[1]+.17,z],[x+.05,q[1]+.17,z],.06,.082,DKG,.5,14);cyl(g,[x+.05,q[1]+.17,z],[x+.056,q[1]+.17,z],.072,.066,[1,.96,.75],4,14);sphere(g,x+.045,q[1]+.17,z,.03,.068,.068,[1,.96,.75],4,8);ringA(g,x+.055,q[1]+.17,z,.078,.01,CHR,3,"x",16)}
  const a=roof(-z1*.55,.15,.6);hose(g,[[a[0]-.1,a[1]-.02,-z1*.55],[a[0]-.14,a[1]+.4,-z1*.55],[a[0]-.26,a[1]+.78,-z1*.55]],.012,[.15,.16,.2],.5);sphere(g,a[0]-.26,a[1]+.79,-z1*.55,.032,.032,.032,RDX,4,6);cyl(g,[a[0]-.1,a[1]-.03,-z1*.55],[a[0]-.1,a[1]+.05,-z1*.55],.04,.025,CHR,3,10)}}
function accNew(has,B,g,fx){gadParts(has,B,g);const{x0,x1,y0,y1,z1,top}=B,Hh=y1-y0,wh=B.wh||[];
 if(has("stripe")){const CY=[.1,.92,1],MG=[1,.16,.8],L2=(x1-x0)/2,cx=(x0+x1)/2,ny=Math.max(y0,.16);
  [[cx+L2*.45,CY],[cx-L2*.45,MG]].forEach(([x,c])=>{[1,-1].forEach(s=>box(g,x,ny,s*z1*.9,L2*.86,.045,.06,c,4))});
  box(g,x1-.1,ny,0,.06,.045,z1*1.7,CY,4);box(g,x0+.1,ny,0,.06,.045,z1*1.7,MG,4);
  fx.neon=[[cx+L2*.45,CY],[cx-L2*.45,MG]].map(([x,c])=>({g:(()=>{const d=new Geo();quad(d,[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[0,1,0],c,25,[[0,0],[1,0],[1,1],[0,1]]);return d})(),x,rx:L2*1.05,rz:z1*1.9}))}
 if(has("carbon")&&NOWING.test(B.t||"")){}
 else if(has("carbon")&&ALTW.test(B.t||""))altRear(g,B.t,B,true);
 else if(has("carbon")){if(B.surf)wingOn(g,B.surf,B,true);const X=x1-.1,Y=y0+.045,W=z1*1.82,pl=(p,n)=>n?[p[0],p[2],p[1]]:[X+p[0],Y+p[2],p[1]];
  prism(g,[[-.32,-W*.5],[.1,-W*.5],[.24,-W*.36],[.27,0],[.24,W*.36],[.1,W*.5],[-.32,W*.5]],-.016,.016,CFB,.5,pl);[[.1,.5,.24,.36],[.24,.36,.27,0],[.27,0,.24,-.36],[.24,-.36,.1,-.5]].forEach(q=>cyl(g,[X+q[0],Y+.012,q[1]*W],[X+q[2],Y+.012,q[3]*W],.017,.017,RDX,4,6));
  [1,-1].forEach(s=>{plateZ(g,X-.08,Y+.06,s*W*.5,[[-.24,-.05],[.17,-.05],[.1,.07],[-.2,.1]],.018,RDX,.5);cyl(g,[X+.16,Y+.01,s*W*.24],[X+.03,Y+.2,s*W*.24],.01,.01,CHR,3,6);sphere(g,X+.16,Y+.018,s*W*.24,.018,.018,.018,CHR,3,5);
   if(wh.length>3){const xs=wh.map(w=>w[0]),a=Math.min(...xs)+.52,b=Math.max(...xs)-.52;if(b-a>.3){box(g,(a+b)/2,y0+.06,s*z1*.96,b-a,.05,.08,CFB,.5);box(g,(a+b)/2,y0+.09,s*z1*.99,b-a,.01,.03,RDX,4)}}});
  box(g,x0+.05,y0+.05,0,.3,.018,z1*1.15,CFB,.5);for(let i=-3;i<=3;i++)plateZ(g,x0+.02,y0+.07,i*z1*.18,[[-.15,-.03],[.14,-.02],[.14,.06],[-.1,.09]],.014,i%3?CFB:RDX,.5)}
 if(has("nitro")&&/^tractor/.test(B.t||"")&&B.surf){const x=x0+(x1-x0)*.74;fx.flames=fx.flames||[];[1,-1].forEach(k=>{const z=k*z1*.42,y=Math.max(y0+.4,B.surf(x,z)),h=y0+(y1-y0)*.93;cyl(g,[x,y-.25,z],[x,y+.08,z],.05,.05,DKG,.5,12);cyl(g,[x,y+.08,z],[x,y+.12,z],.05,.095,CHR,3,16);cyl(g,[x,y+.12,z],[x,y+.42,z],.095,.095,CHR,3,18);for(let i=0;i<4;i++)ringA(g,x,y+.16+i*.075,z,.097,.01,i%2?GDX:[.45,.47,.52],3,"y",18);cyl(g,[x,y+.42,z],[x,y+.47,z],.095,.05,CHR,3,16);cyl(g,[x,y+.47,z],[x,h,z],.05,.05,COPP,3,12);cyl(g,[x,h,z],[x-.1,h+.13,z],.055,.075,TIT,3,14);ringA(g,x-.1,h+.13,z,.07,.013,[.4,.75,1],4,"y",16);sphere(g,x-.1,h+.13,z,.055,.03,.055,[.15,.5,1],4,7);
   for(let i=0;i<4;i++)sphere(g,x-.13-i*.045,h+.2+i*.085,z,.05-.009*i,.07-.01*i,.05-.009*i,FLB[Math.min(2,2-Math.floor(i/2))][0],4,7)})}
 else if(has("nitro")){const gy=y0+.2,nz=Math.max(z1*.3,.16);fx.flames=fx.flames||[];
  [1,-1].forEach(s=>{const z=s*nz,X=x0-.3;cyl(g,[x0+.12,gy,z],[x0-.08,gy,z],.085,.1,DKG,.5,18);cyl(g,[x0-.08,gy,z],[x0-.2,gy,z],.1,.118,CHR,3,20);cyl(g,[x0-.2,gy,z],[x0-.26,gy,z],.118,.127,COPP,3,20);cyl(g,[x0-.26,gy,z],[X,gy,z],.127,.133,TIT,3,20);[x0-.02,x0-.08,x0-.2].forEach((q,i)=>ringA(g,q,gy,z,[.098,.106,.121][i],.013,i===1?GDX:CHR,3,"x",22));ringA(g,X,gy,z,.128,.014,[.5,.75,1],4,"x",26);
   cyl(g,[X+.01,gy,z],[X+.015,gy,z],.118,.118,[.03,.1,.35],4,18);cyl(g,[X+.015,gy,z],[X-.05,gy,z],.035,.0,CHR,3,10);for(let i=0;i<9;i++){const a=i*.698;cyl(g,[X+.004,gy,z],[X-.004,gy+Math.cos(a)*.112,z+Math.sin(a)*.112],.012,.008,[.75,.8,.9],3,5);sphere(g,x0-.2,gy+Math.cos(a)*.128,z+Math.sin(a)*.128,.011,.011,.011,GDX,3,4)}
   [0,1,2].forEach(q=>fx.flames.push({g:flameGeo(.95-q*.2,.1-q*.025,FLB[q]),x:x0-.3,y:gy,z:s*nz}))});
   box(g,x0-.04,gy,0,.07,.05,nz*2,DKG,.5);if(!has("plasma")){const ty=gy+.19,hw=Math.min(nz*.95,.32),tx=x0-.1;cyl(g,[tx,ty,-hw],[tx,ty,hw],.085,.085,[.1,.4,1],.5,18);[1,-1].forEach(s=>sphere(g,tx,ty,s*hw,.085,.085,.05,[.1,.4,1],.5,10));[-.5,.5].forEach(q=>{ringA(g,tx,ty,q*hw,.087,.014,CHR,3,"z",20);box(g,tx+.05,ty-.1,q*hw,.05,.12,.04,DKG,.5)});box(g,tx-.082,ty,0,.012,.07,hw*.7,WHT,2);box(g,tx-.09,ty+.008,0,.006,.022,hw*.52,RDX,4);
    cyl(g,[tx,ty,hw+.03],[tx,ty,hw+.09],.022,.022,GDX,3,8);ringA(g,tx,ty,hw+.09,.035,.01,RDX,.5,"z",12);[1,-1].forEach(s=>hose(g,curve3([tx,ty,s*(hw+.05)],[tx-.02,ty-.02,s*(nz+.17)],[x0-.12,gy+.06,s*(nz+.09)],6),.013,RDX,.5))}}
 if(has("plasma")){{const X=x0-.02,Y=y0+.21;cyl(g,[X+.14,Y,0],[X-.12,Y,0],.15,.17,DKG,.5,22);[.04,-.03,-.1].forEach(q=>ringA(g,X+q,Y,0,.172,.022,COPP,3,"x",26));cyl(g,[X-.12,Y,0],[X-.2,Y,0],.17,.12,CHR,3,22);cyl(g,[X-.2,Y,0],[X-.205,Y,0],.115,.115,[.1,.3,.5],4,18);sphere(g,X-.21,Y,0,.075,.075,.075,[.4,1,.95],4,10);
   for(let i=0;i<5;i++){const a=i*1.2566+.31,c=Math.cos(a),q=Math.sin(a);hose(g,[[X-.08,Y+c*.19,q*.19],[X-.24,Y+c*.21,q*.21],[X-.34,Y+c*.13,q*.13]],.017,CHR,3);sphere(g,X-.345,Y+c*.125,q*.125,.03,.03,.03,i%2?[.95,.25,.9]:[.15,.95,.9],4,6)}[1,-1].forEach(s=>{box(g,X-.02,Y,s*.24,.2,.05,.1,DKG,.5);box(g,X-.02,Y+.03,s*.24,.14,.012,.05,[.15,.95,.9],4)})}
  fx.plasma=[[0,.12,[.1,.95,.85]],[1,.26,[.95,.2,.9]],[2,.18,[.55,.8,1]],[3,.3,[.1,.95,.85]]].map(([q,dy,c])=>{const pts=[];for(let k=0;k<=24;k++){const u=k/24;pts.push([-2.4*u,Math.sin(u*9+q*1.7)*.07*u,Math.cos(u*7+q*2.3)*.1*u+(q-1.5)*.16*Math.min(1,u*3)])}return{g:tubeGeo(pts,.09,c,9.1),x:x0-.3,y:y0+dy,z:0,ph:q*1.3}});for(let i=0;i<7;i++){const o=new Geo(),r=.028+.012*(i%3);sphere(o,0,0,0,r,r,r,[[.3,1,.95],[1,.45,.95],[.75,.9,1]][i%3],4,6);fx.plasma.push({g:o,x:x0-.55-i*.27,y:y0+.2+.11*Math.sin(i*2.1),z:.2*Math.cos(i*2.7),ph:i*1.9})}}
 if(has("mach")){fx.mach=[0,1,2].map(i=>({g:torusGeo(1,.035,[.96,.98,1],4),ph:i/3,x:x1+.05,y:(y0+y1)/2,ry:Hh*.62,rz:z1*1.2}))}
 if(has("maglev")){/* όχημα με κολλημένες ρόδες: θέσεις από τις διαστάσεις */const L=x1-x0,two=/^(motorcycle|scooter|kick-scooter)$/.test(B.t||""),one=B.t==="unicycle",Wm=one?[[(x0+x1)/2,0,0]]:two?[[x0+L*.17,0,0],[x1-L*.17,0,0]]:wh.length>3?wh:[[x0+L*.2,0,z1*.78],[x0+L*.2,0,-z1*.78],[x1-L*.2,0,z1*.78],[x1-L*.2,0,-z1*.78]],k=two||one?.72:1;
  fx.mag=Wm.map(w=>{const o=new Geo(),CY=[.2,.95,1];ringA(o,0,0,0,.52*k,.022,CY,4,"y",40);ringA(o,0,.012,0,.4*k,.03,[.3,.32,.38],3,"y",32);ringA(o,0,.03,0,.3*k,.012,[.75,.5,1],4,"y",28);for(let i=0;i<12;i++){const a=i*Math.PI/6,c=Math.cos(a),q=Math.sin(a);cyl(o,[c*.42*k,.012,q*.42*k],[c*.5*k,.008,q*.5*k],.028,.022,COPP,3,7);sphere(o,c*.52*k,.02,q*.52*k,.026,.026,.026,i%3?[.8,1,1]:[1,.5,.95],4,5)}
   [0,1,2].forEach(i=>{const a=i*2.094+.5;cyl(o,[Math.cos(a)*.1*k,.02,Math.sin(a)*.1*k],[Math.cos(a)*.39*k,.012,Math.sin(a)*.39*k],.014,.014,CHR,3,5)});sphere(o,0,.02,0,.1*k,.04,.1*k,[.2,.95,1],4,8);
   return{g:o,glow:discGeo(.82*k,[.1,.9,.95]),x:w[0],z:w[2]}})}
 if(has("shield")){const A=(x1-x0)*.64,Bh=Hh*1.1+.35,Cz=z1*1.45;fx.shield=[{g:domeGeo(A,Bh,Cz,[.35,.9,1]),x:(x0+x1)/2,y:y0+.02}]}}
/* ---- Τζιπ και Φουτουριστικό: χτισμένα από την αρχή με καθαρές επίπεδες επιφάνειες, στο στυλ των υπόλοιπων ---- */
function ownKit(g){
 const poly=(P,ref,k,c)=>{const a=P[0],b=P[1],d=P[2],n=nrm(crs(sub(b,a),sub(d,a))),m=P.reduce((q,p)=>[q[0]+p[0]/P.length,q[1]+p[1]/P.length,q[2]+p[2]/P.length],[0,0,0]),s=n[0]*(m[0]-ref[0])+n[1]*(m[1]-ref[1])+n[2]*(m[2]-ref[2])<0?-1:1,o=g.p.length/3;P.forEach(p=>g.v(p,n.map(v=>v*s),c||[1,1,1],k));for(let i=1;i<P.length-1;i++)g.i.push(o,o+i,o+i+1)};
 const mid=L=>{let n=0,q=[0,0,0];L.forEach(R=>R.forEach(p=>{n++;q=[q[0]+p[0],q[1]+p[1],q[2]+p[2]]}));return q.map(v=>v/n)};
 /* διαδοχικά κλειστά δαχτυλίδια σημείων. f(i,j) → [υλικό, χρώμα] ή null για άνοιγμα */
 const loft=(R,f,caps)=>{const n=R[0].length;for(let i=0;i<R.length-1;i++){const o=mid([R[i],R[i+1]]);for(let j=0;j<n;j++){const m=f(i,j);if(!m)continue;const q=(j+1)%n,P=[R[i][j],R[i][q],R[i+1][q],R[i+1][j]].filter((p,x,A)=>!A.slice(0,x).some(y=>Math.hypot(p[0]-y[0],p[1]-y[1],p[2]-y[2])<1e-5));if(P.length>2)poly(P,o,m[0],m[1])}}
  if(caps!==0){const c=mid(R),A=f(0,-1)||f(0,0),B=f(R.length-2,-2)||f(R.length-2,0);poly(R[0],c,A[0],A[1]);poly(R[R.length-1],c,B[0],B[1])}};
 /* κουτί με σπασμένες ακμές. t: πόσο στενεύει πάνω σε κάθε πλευρά (x μπρος, x πίσω, z) */
 const cb=(x0,x1,y0,y1,hz,b,k,c,t,cz)=>{t=t||[0,0,0];cz=cz||0;const o=(X0,X1,H,y,e)=>[[X1-e,H],[X1,H-e],[X1,-H+e],[X1-e,-H],[X0+e,-H],[X0,-H+e],[X0,H-e],[X0+e,H]].map(p=>[p[0],y,p[1]+cz]);
  loft([o(x0+b,x1-b,hz-b,y0,b*.6),o(x0,x1,hz,y0+b,b),o(x0+t[1],x1-t[0],hz-t[2],y1-b,b),o(x0+b+t[1],x1-b-t[0],hz-b-t[2],y1,b*.6)],()=>[k,c])};
 /* δοκάρι ανάμεσα σε δύο σημεία, με μέγεθος u × v */
 const beam=(p,q,u,v,k,c,up)=>{const d=nrm(sub(q,p)),a=nrm(crs(d,up||(Math.abs(d[1])>.8?[1,0,0]:[0,1,0]))),w=crs(d,a),r=e=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([s,t])=>e.map((x,i)=>x+a[i]*s*u/2+w[i]*t*v/2));loft([r(p),r(q)],()=>[k,c])};
 const both=f=>[1,-1].forEach(f);
 return{poly,loft,cb,beam,both}}
function carJeep(g,sel){const{poly,loft,cb,beam,both}=ownKit(g),BL=[.1,.1,.115],B2=[.17,.17,.19],WH=[.93,.94,.95],R=.47,wx=1.22,hz=.8,yb=.52,bt=1.2,GL=[.05,.07,.1];
 const arch=x=>{let y=yb;[wx,-wx].forEach(c=>{const d=Math.abs(x-c);if(d<.6)y=Math.max(y,R+Math.sqrt(Math.max(0,.36-d*d)))});return y};
 /* πάτωμα, μηχανή, θόλοι */
 cb(-1.72,1.68,.56,1.12,.6,.04,5,BL);both(s=>cb(-.62,.62,.5,.64,.1,.03,5,B2,null,s*.72));
 [wx,-wx].forEach(x=>{cyl(g,[x,R,-.62],[x,R,.62],.055,.055,B2,5,8);cb(x-.13,x+.13,R-.12,R+.12,.14,.05,5,B2)});
 /* πλαϊνά με κανονικά ανοίγματα για τους τροχούς */
 const X=[];for(let x=-1.78;x<1.7801;x+=.02)X.push(+x.toFixed(3));const cut=[];let last=null;X.forEach((x,i)=>{const y=arch(x),sl=i&&i<X.length-1?(arch(X[i+1])-y)-(y-arch(X[i-1])):1;if(!i||i===X.length-1||last===null||Math.abs(x-last)>.3||Math.abs(sl)>.004&&Math.abs(x-last)>.075){cut.push(x);last=x}});
 const yt=x=>x>.62?bt-.05-(x-.62)*.05:bt,zo=x=>hz-(x>.62?(x-.62)*.035:0);
 both(s=>{for(let i=0;i<cut.length-1;i++){const a=cut[i],b=cut[i+1],ya=arch(a),y2=arch(b),A=zo(a),B=zo(b);
   const lo=.98;poly([[a,Math.min(ya,lo)<lo?ya:ya,s*A],[b,y2,s*B],[b,yt(b)-.05,s*B],[a,yt(a)-.05,s*A]],[0,.9,0],0);
   poly([[a,yt(a)-.05,s*A],[b,yt(b)-.05,s*B],[b,yt(b),s*(B-.05)],[a,yt(a),s*(A-.05)]],[0,.6,0],0);
   poly([[a,ya,s*A],[b,y2,s*B],[b,y2,s*.5],[a,ya,s*.5]],[(a+b)/2,2,s*.6],5,BL)}
  /* φτερά: μαύρο πλαστικό γύρω από κάθε τροχό */
  [wx,-wx].forEach(c=>{const N=10,P=(r,i,z)=>{const t=-.12+(Math.PI+.24)*i/N;return[c+Math.cos(t)*r,R+Math.sin(t)*r*.98,s*z]};const L=[];for(let i=0;i<=N;i++)L.push([P(.585,i,.7),P(.585,i,.9),P(.625,i,.925),P(.67,i,.9),P(.69,i,.78)]);loft(L,()=>[5,B2])});
  /* πόρτες: αρμοί, χερούλια, μεντεσέδες */
  [[-.62],[.5]].forEach(([x])=>poly([[x-.008,arch(x)+.02,s*(hz+.003)],[x+.008,arch(x)+.02,s*(hz+.003)],[x+.008,bt-.05,s*(hz+.003)],[x-.008,bt-.05,s*(hz+.003)]],[0,1,0],5,[.04,.04,.05]));
  cb(-.55,-.36,1.02,1.07,.02,.008,5,BL,null,s*(hz+.02));[.68,1.02].forEach(y=>cb(.47,.6,y,y+.05,.016,.006,5,B2,null,s*(hz+.012)));
  /* σκαλοπάτι */
  beam([-.6,.47,s*.92],[.6,.47,s*.92],.07,.07,5,B2);[-.45,.45].forEach(x=>beam([x,.47,s*.92],[x,.56,s*.7],.05,.05,5,B2));
  /* καθρέφτης */
  beam([.5,1.24,s*.74],[.52,1.33,s*.95],.035,.035,5,BL);cb(.46,.55,1.26,1.46,.085,.025,5,BL,null,s*1.0);poly([[.455,1.285,s*1.0-.06],[.455,1.285,s*1.0+.06],[.455,1.435,s*1.0+.06],[.455,1.435,s*1.0-.06]],[2,1.3,s],3,CHR)});
 /* καπό με νεύρο και αεραγωγό */
 {const h=(x,z,y)=>[[x,y-.1,z],[x,y-.02,z],[x,y+.03,z-.09],[x,y+.045,z*.42],[x,y+.045,-z*.42],[x,y+.03,-z+.09],[x,y-.02,-z],[x,y-.1,-z]];loft([h(.52,.72,1.215),h(1.2,.7,1.185),h(1.74,.67,1.13),h(1.79,.64,1.08)],(i,j)=>[0,null]);cb(.86,1.34,1.2,1.265,.24,.03,5,BL,[.12,.02,.03]);both(s=>cb(1.44,1.52,1.16,1.215,.02,.01,5,BL,null,s*.62))}
 /* πρόσωπο: μάσκα με τρεις γρίλιες, στρογγυλά φανάρια, φλας */
 cb(1.6,1.79,.72,1.12,.76,.03,0,null);cb(1.74,1.805,.84,1.06,.36,.02,5,[.05,.05,.06]);[.89,.95,1.01].forEach(y=>beam([1.81,y,-.33],[1.81,y,.33],.028,.02,3,CHR));
 both(s=>{cyl(g,[1.76,.95,s*.56],[1.83,.95,s*.56],.135,.135,BL,5,18);cyl(g,[1.8,.95,s*.56],[1.838,.95,s*.56],.118,.108,CHR,3,18);const o=[0,.95,s*.56],c=[];for(let i=0;i<18;i++){const t=i/18*6.2832;c.push([1.842,.95+Math.sin(t)*.1,s*.56+Math.cos(t)*.1])}poly(c,o,4,[1,.96,.82]);cb(1.77,1.81,.745,.79,.07,.01,4,[1,.55,.1],null,s*.56)});
 /* προφυλακτήρες, βαρούλκο, γάντζοι, προστατευτική μπάρα */
 cb(1.8,2.0,.52,.7,.88,.04,5,B2);cb(1.84,1.99,.69,.78,.2,.03,5,BL);cyl(g,[1.915,.775,-.13],[1.915,.775,.13],.05,.05,[.75,.6,.3],3,12);both(s=>{beam([2.0,.6,s*.42],[2.07,.6,s*.42],.05,.09,4,[.85,.1,.08]);beam([1.93,.68,s*.34],[1.93,.98,s*.3],.045,.045,5,BL)});beam([1.93,.97,-.32],[1.93,.97,.32],.05,.05,5,BL);
 cb(-1.98,-1.76,.52,.7,.88,.04,5,B2);
 /* πίσω πόρτα, φανάρια, πινακίδα, εξάτμιση */
 poly([[-1.78,.6,-hz],[-1.78,.6,hz],[-1.78,bt-.05,hz],[-1.78,bt-.05,-hz]],[0,1,0],0);poly([[-1.78,bt-.05,-hz],[-1.78,bt-.05,hz],[-1.73,bt,hz-.05],[-1.73,bt,-hz+.05]],[0,.8,0],0);poly([[-1.78,bt,hz-.05],[-1.55,bt,hz-.05],[-1.55,bt,-hz+.05],[-1.78,bt,-hz+.05]],[0,.8,0],5,BL);
 both(s=>{cb(-1.83,-1.76,.78,1.1,.075,.015,5,BL,null,s*.69);cb(-1.845,-1.8,.94,1.08,.055,.01,4,[.9,.07,.06],null,s*.69);cb(-1.845,-1.8,.8,.92,.055,.01,4,[1,.55,.1],null,s*.69)});cb(-2.0,-1.97,.56,.66,.17,.005,5,[.93,.93,.88],null,-.4);
 {const o=new Geo();lathe(o,[[.05,-.2],[.05,.2],[.036,.2],[.036,-.1],[0,-.1]],14,()=>[3,CHR]);merge(g,o,p=>[-1.85-p[2],.47+p[1],-.52+p[0]],n=>[-n[2],n[1],n[0]])}
 /* εσωτερικό */
 const IC=[.13,.13,.15],IA=[.62,.12,.13];cb(-1.7,.5,1.0,1.13,.74,.02,5,BL);
 [[-.12,1],[-.12,-1],[-.95,1],[-.95,-1]].forEach(([x,s])=>{cb(x-.22,x+.24,1.05,1.2,.21,.04,5,IC,null,s*.36);const bk=(a,b,y0,y1,w,k,c,d)=>loft([[[a,y0,w],[a,y0,-w],[b,y0,-w],[b,y0,w]],[[a-.1+d,y1,w*.86],[a-.1+d,y1,-w*.86],[b-.1+d,y1,-w*.86],[b-.1+d,y1,w*.86]]].map(r=>r.map(p=>[p[0],p[1],p[2]+s*.36])),()=>[k,c]);bk(x-.28,x-.16,1.16,1.56,.2,5,IC,0);bk(x-.165,x-.145,1.22,1.5,.12,5,IA,.02);cb(x-.36,x-.27,1.56,1.68,.1,.02,5,IC,null,s*.36)});
 cb(.22,.5,1.1,1.32,.7,.04,5,IC);cb(.2,.32,1.3,1.37,.17,.02,5,BL,null,-.36);both(s=>cyl(g,[.215,1.24,-.36+s*.08],[.2,1.24,-.36+s*.08],.055,.055,[.85,.9,.95],4,12));
 {const o=new Geo();lathe(o,[[.13,-.016],[.165,-.016],[.165,.016],[.13,.016]],22,()=>[5,[.05,.05,.06]]);lathe(o,[[0,-.02],[.05,-.02],[.05,.02],[0,.02]],12,()=>[5,[.05,.05,.06]]);[0,1,2].forEach(q=>{const a=Math.PI*(.5+q*2/3);box(o,Math.cos(a)*.09,Math.sin(a)*.09,0,Math.abs(Math.cos(a))*.12+.022,Math.abs(Math.sin(a))*.12+.022,.02,[.05,.05,.06],5)});const ct=Math.cos(.5),st=Math.sin(.5);merge(g,o,p=>[.1+p[2]*ct-p[1]*st,1.34+p[2]*st+p[1]*ct,-.36+p[0]],n=>[n[2]*ct-n[1]*st,n[2]*st+n[1]*ct,n[0]])}
 /* κολόνες + οροφή */
 const zb=.755,zt=.67,rf=1.86,wb=[.5,1.2],wt=[.27,rf];
 both(s=>{beam([wb[0],wb[1],s*(zb-.02)],[wt[0],wt[1],s*(zt-.01)],.075,.075,0,null,[1,0,0]);[[-.6,.08],[-1.68,.13]].forEach(([x,w])=>beam([x,bt-.02,s*zb],[x+(x<-1?.03:0),rf,s*zt],w,.05,0,null,[0,0,1]));beam([-1.72,bt,s*zb],[.5,bt,s*zb],.05,.05,5,BL)});
 beam([.5,1.215,-.72],[.5,1.215,.72],.06,.06,5,BL);beam([.285,rf-.02,-zt],[.285,rf-.02,zt],.07,.06,0,null);beam([-1.7,bt+.02,-zb],[-1.7,bt+.02,zb],.06,.07,0,null);
 cb(-1.74,.36,rf-.01,rf+.09,.72,.035,5,WH,[.05,.03,.02]);both(s=>[.0,.34].forEach(z=>cb(-1.6,.16,rf+.085,rf+.105,.05,.008,5,[.84,.85,.87],null,s*z)));
 /* σχάρα οροφής με προβολείς */
 {const y=rf+.2,x0=-1.5,x1=.12,z=.6;both(s=>{beam([x0,y,s*z],[x1,y,s*z],.045,.045,5,BL);beam([x0,y+.09,s*z],[x1-.1,y+.09,s*z],.03,.03,5,BL);[x0+.05,-.98,-.42,x1-.1].forEach(x=>beam([x,rf+.08,s*z],[x,y+.09,s*z],.035,.035,5,BL))});for(let i=0;i<7;i++){const x=x0+(x1-x0)*i/6;beam([x,y,-z],[x,y,z],.04,.03,5,BL)}
  [-.42,-.14,.14,.42].forEach(q=>{cyl(g,[x1+.01,y+.05,q],[x1+.1,y+.05,q],.075,.095,BL,5,14);const c=[];for(let i=0;i<14;i++){const t=i/14*6.2832;c.push([x1+.095,y+.05+Math.sin(t)*.085,q+Math.cos(t)*.085])}poly(c,[0,y,q],4,[1,.95,.75])})}
 /* αναπνευστήρας και κεραία */
 beam([.8,1.1,.83],[.62,1.3,.83],.07,.07,5,B2);beam([.62,1.29,.83],[.34,1.9,.76],.07,.07,5,B2);cb(.28,.44,1.88,2.0,.06,.02,5,B2,null,.76);cyl(g,[.95,1.15,-.72],[.86,1.95,-.74],.009,.005,BL,5,5);
 /* ρεζέρβα */
 if(typeof wheelGeo==="function"){const o=wheelGeo(Geo,.4,.25,"off","bead",-1,0,0);merge(g,o,p=>[-1.94+p[0],1.0+p[1],.06+p[2]],n=>n)}beam([-1.78,1.0,.06],[-1.9,1.0,.06],.2,.2,5,B2);
 /* αριθμός */
 if(!sel.nonum)both(s=>{const x=-.06,y=.84,z=s*(hz+.006),r=.2;quad(g,[x-r,y-r,z],[x+r,y-r,z],[x+r,y+r,z],[x-r,y+r,z],[0,0,s],WHT,6,s>0?[[0,1],[.25,1],[.25,0],[0,0]]:[[.25,1],[0,1],[0,0],[.25,0]])});
 /* τζάμια (τελευταία, για να φαίνεται μέσα) */
 poly([[wb[0],wb[1]+.02,-zb+.05],[wb[0],wb[1]+.02,zb-.05],[wt[0],wt[1]-.03,zt-.04],[wt[0],wt[1]-.03,-zt+.04]],[-1,1,0],1,GL);
 both(s=>[[-.56,.44,.22],[-1.62,-.64,-.64]].forEach(([a,b,c])=>poly([[a,bt+.02,s*(zb-.015)],[b,bt+.02,s*(zb-.015)],[c,rf-.02,s*(zt-.012)],[a+(a<-1?.03:0),rf-.02,s*(zt-.012)]],[0,1.4,0],1,GL)));
 poly([[-1.705,bt+.05,-zb+.06],[-1.705,bt+.05,zb-.06],[-1.68,rf-.03,zt-.05],[-1.68,rf-.03,-zt+.05]],[0,1.4,0],1,GL);
 const wheels=[[wx,1],[wx,-1],[-wx,1],[-wx,-1]].map(([x,s])=>({g:wheelGeo(Geo,R,.33,"off","bead",s,2,0),x,y:R,z:s*.755}));
 return{wheels,T:{L:3.9,W:1.7,yb:.52,belt:bt,nose:1.1,tail:bt,roof:rf,cf:.5,cr:-1.0,wf:.2,wr:.1,R,wx,n:9,tb:.05},top:x=>x>.52?1.22:rf+.09}}
function carHover(g,sel){const{poly,loft,cb,beam,both}=ownKit(g),DK=[.1,.105,.13],D2=[.2,.21,.25],CY=[.25,.92,1],OR=[1,.5,.12],GL=[.05,.08,.12];
 /* άτρακτος: [x, πάνω πλάτος, ώμος, κάτω πλάτος, y πάνω, y ώμου, y κάτω] */
 const S=[[2.2,.12,.2,.12,.6,.55,.5],[1.75,.26,.4,.28,.7,.58,.46],[1.05,.4,.6,.46,.82,.63,.42],[.35,.48,.7,.54,.9,.67,.4],[-.75,.5,.72,.56,.93,.69,.4],[-1.5,.44,.64,.5,.9,.69,.44],[-1.95,.36,.52,.42,.84,.68,.5]];
 const sec=([x,t,m,b,yt,ym,yl])=>[[x,yt,t],[x,ym+.035,m],[x,ym-.035,m],[x,yl,b],[x,yl,-b],[x,ym-.035,-m],[x,ym+.035,-m],[x,yt,-t]];
 loft(S.map(sec),(i,j)=>j===7||j===0||j===6?[0,null]:j===1||j===5?(i>1&&i<5?[4,CY]:[5,DK]):[5,D2]);
 /* καπό: σκούρα ένθετα και αεραγωγοί */
 const at=(x,k)=>{for(let i=0;i<S.length-1;i++)if(x<=S[i][0]&&x>=S[i+1][0]){const u=(S[i][0]-x)/(S[i][0]-S[i+1][0]);return S[i][k]+(S[i+1][k]-S[i][k])*u}return S[S.length-1][k]};
 poly([[1.95,at(1.95,4)+.006,.05],[1.95,at(1.95,4)+.006,-.05],[1.75,.706,-.09],[1.75,.706,.09]],[1.8,0,0],5,DK);poly([[1.75,.706,.09],[1.75,.706,-.09],[1.15,at(1.15,4)+.006,-.17],[1.15,at(1.15,4)+.006,.17]],[1.4,0,0],5,DK);
 both(s=>{poly([[1.62,at(1.62,4)+.006,s*.17],[1.62,at(1.62,4)+.006,s*.23],[1.2,at(1.2,4)+.006,s*.33],[1.2,at(1.2,4)+.006,s*.25]],[1.4,0,0],5,DK);
  /* λεπτά φώτα LED στη μύτη */
  const L=(x,d)=>[x+.012,at(x,5)+.05+d,s*(at(x,2)-.005+(d<.03?0:-.03))];poly([L(2.17,0),L(1.62,0),[1.62+.012,at(1.62,5)+.1,s*(at(1.62,2)-.055)],[2.14,at(2.14,5)+.075,s*(at(2.14,2)-.03)]],[1.6,.4,0],4,[.92,.98,1])});
 /* πίσω: διαχύτης και κόκκινη λωρίδα */
 cb(-2.0,-1.93,.66,.72,.5,.012,4,[1,.1,.12]);cb(-2.02,-1.9,.5,.63,.36,.03,5,DK);[-.24,-.08,.08,.24].forEach(z=>beam([-2.05,.52,z],[-1.85,.52,z],.02,.12,5,D2));
 {/* κεντρικός κινητήρας */const o=new Geo();lathe(o,[[.13,-.1],[.15,.08],[.12,.1],[.1,-.02]],8,()=>[3,CHR]);lathe(o,[[0,0],[.105,0]],8,()=>[4,CY]);merge(g,o,p=>[-1.98-p[2],.79+p[1]*.72,p[0]*1.5],n=>[-n[2],n[1],n[0]])}
 both(s=>{/* βραχίονες και κινητήρες */
  const zN=1.02,yN=.66;loft([[[-.55,.72,s*.62],[-.55,.62,s*.62],[-1.35,.62,s*.6],[-1.35,.72,s*.6]],[[-.75,.7,s*.86],[-.75,.62,s*.86],[-1.4,.62,s*.86],[-1.4,.7,s*.86]]],()=>[0,null]);
  const o=new Geo(),M=10,pr=[[.13,.72],[.2,.7],[.235,.5],[.25,.1],[.235,-.45],[.19,-.72],[.16,-.74],[.15,-.6]];for(let i=0;i<pr.length-1;i++)lathe(o,[pr[i],pr[i+1]],M,()=>i===0||i>=5?[3,CHR]:i===3?[5,D2]:i===2?[0,null]:i===1?[0,null]:[0,null]);lathe(o,[[0,.6],[.14,.6]],M,()=>[5,[.03,.03,.04]]);lathe(o,[[.13,.72],[.14,.58]],M,()=>[5,DK]);for(let k=0;k<6;k++){const a=k*Math.PI/3;const c=Math.cos(a),q=Math.sin(a);quad(o,[c*.03-q*.02,q*.03+c*.02,.63],[c*.13-q*.035,q*.13+c*.035,.61],[c*.13+q*.02,q*.13-c*.02,.65],[c*.03+q*.02,q*.03-c*.02,.65],[0,0,1],[.6,.63,.7],3)}lathe(o,[[0,.7],[.035,.66],[.045,.6]],8,()=>[3,CHR]);lathe(o,[[0,-.64],[.152,-.64]],M,()=>[4,CY]);lathe(o,[[0,-.655],[.07,-.655]],M,()=>[4,[.9,1,1]]);
  merge(g,o,p=>[-.95+p[2],yN+p[1],s*zN+p[0]],n=>[n[2],n[1],n[0]]);
  /* λωρίδα στον κινητήρα */
  beam([-.55,yN+.244,s*zN],[-1.3,yN+.236,s*zN],.07,.014,5,DK);
  /* πτερύγιο ουράς, γερμένο προς τα έξω */
  const F=[[-1.0,.88],[-1.72,.84],[-1.98,1.36],[-1.68,1.4]],fz=(y,d)=>s*(zN+(y-.88)*.32+d);loft([F.map(([x,y])=>[x,y,fz(y,.03-(y>1?.018:0))]),F.map(([x,y])=>[x,y,fz(y,-.03+(y>1?.018:0))])],()=>[0,null]);beam([-1.7,1.41,fz(1.4,0)],[-1.97,1.375,fz(1.37,0)],.035,.03,4,[1,.12,.14]);
  const G=[[-1.3,.9],[-1.66,.88],[-1.84,1.22],[-1.66,1.24]];poly(G.map(([x,y])=>[x,y,fz(y,.034-(y>1?.013:0))]),[0,.9,0],5,DK);
  /* μπροστινά πτερύγια */
  loft([[[1.35,.6,s*.5],[1.35,.55,s*.5],[.75,.55,s*.62],[.75,.62,s*.62]],[[1.02,.53,s*.95],[1.02,.5,s*.95],[.72,.5,s*.98],[.72,.54,s*.98]]],()=>[0,null]);cb(.68,1.08,.44,.6,.03,.012,5,DK,[.08,0,0],s*.98);beam([.74,.53,s*1.012],[1.0,.53,s*1.012],.012,.03,4,CY);
  /* μαξιλάρια αιώρησης */
  [[.98,.62,.17,.45],[-.95,zN,.19,.43]].forEach(([x,z,r,y])=>{cyl(g,[x,y+.03,s*z],[x,y-.03,s*z],r*.8,r*1.1,DK,5,14);cyl(g,[x,y-.03,s*z],[x,y-.045,s*z],r*1.1,r*1.02,CHR,3,14);const c=[];for(let i=0;i<14;i++){const t=i/14*6.2832;c.push([x+Math.cos(t)*r*.94,y-.047,s*z+Math.sin(t)*r*.94])}poly(c,[x,y,s*z],4,CY)});
  /* αρμοί και εισαγωγή αέρα στο πλάι */
  poly([[.0,.86,s*(.545)],[-.5,.87,s*(.555)],[-.62,.76,s*(.665)],[-.04,.745,s*(.655)]].map(p=>[p[0],p[1],p[2]+s*.004]),[0,.7,0],5,DK);[-.14,-.3,-.46].forEach(x=>beam([x,.855,s*.565],[x-.05,.755,s*.664],.02,.02,3,CHR))});
 /* πιλοτήριο */
 const C=[[1.0,.3,.1,.83,.0],[.55,.4,.24,.88,.26],[-.05,.44,.27,.92,.4],[-.62,.42,.26,.935,.33],[-1.12,.32,.2,.93,.02]],cs=([x,b,t,y,h])=>[[x,y,b],[x,y+h*.62,(b+t)/2+.035],[x,y+h,t],[x,y+h,-t],[x,y+h*.62,-(b+t)/2-.035],[x,y,-b]];
 cb(-.95,.8,.8,.93,.36,.02,5,[.07,.07,.09]);cb(-.42,.05,.92,1.0,.17,.03,5,D2);loft([[[-.42,.95,.17],[-.42,.95,-.17],[-.3,.95,-.17],[-.3,.95,.17]],[[-.55,1.24,.14],[-.55,1.24,-.14],[-.45,1.24,-.14],[-.45,1.24,.14]]],()=>[5,D2]);poly([[-.295,.99,.09],[-.295,.99,-.09],[-.44,1.22,-.08],[-.44,1.22,.08]],[-1,1,0],5,OR);
 cb(.32,.6,.88,1.0,.3,.03,5,DK,[.1,0,.04]);poly([[.315,.93,-.17],[.315,.93,.17],[.345,1.0,.15],[.345,1.0,-.15]],[1,.9,0],4,CY);both(s=>beam([.32,.95,s*.05],[.22,1.0,s*.11],.025,.025,5,DK));beam([.22,1.0,-.12],[.22,1.0,.12],.03,.03,5,DK);
 /* πλαίσιο του κουβουκλίου */
 both(s=>{for(let i=0;i<C.length-1;i++)beam([C[i][0],C[i][3]+.005,s*C[i][1]],[C[i+1][0],C[i+1][3]+.005,s*C[i+1][1]],.05,.035,5,DK)});
 {const q=cs(C[2]).map(p=>[p[0],p[1]+.006,p[2]*1.012]);for(let j=0;j<5;j++)beam(q[j],q[j+1],.018,.07,0,null,[0,.3,1])}
 {const a=cs(C[3]),b=cs(C[4]);loft([a.map(p=>[p[0]-.02,p[1],p[2]*1.02]),b.map(p=>[p[0]-.05,p[1]-.01,p[2]])],(i,j)=>j===5?null:[0,null],0);poly([[-.72,1.235,.15],[-.72,1.235,-.15],[-1.02,1.02,-.13],[-1.02,1.02,.13]].map(p=>[p[0],p[1]+.012,p[2]]),[-.8,.8,0],5,DK)}
 if(!sel.nonum)both(s=>{const x=-.95,y=.7,z=s*1.275,r=.17;quad(g,[x-r,y-r,z],[x+r,y-r,z],[x+r,y+r,z],[x-r,y+r,z],[0,0,s],WHT,6,s>0?[[0,1],[.25,1],[.25,0],[0,0]]:[[.25,1],[0,1],[0,0],[.25,0]])});
 loft(C.slice(0,4).map(cs),(i,j)=>j===5?null:[1,GL],0);
 return{wheels:[],T:{L:4.3,W:2.1,yb:.42,belt:.9,nose:.6,tail:.86,roof:1.33,cf:.55,cr:-.9,wf:.9,wr:.9,R:0,wx:1.4,n:3,tb:.2},top:x=>x>.9?.82:.93}}
function build(sel){if(sel.t==="jeep"||sel.t==="hover"){const g=new Geo(),has=a=>(sel.a||[]).indexOf(a)>=0,o=(sel.t==="jeep"?carJeep:carHover)(g,sel),T=o.T,hl=T.L/2,fx={},J=sel.t==="jeep";
  if(has("spoiler")||has("carbon")){const cb=has("carbon"),x=J?-1.5:-1.72,y=J?2.24:1.3,w=J?1.5:1.7,c=cb?[.04,.045,.05]:DARK;wing3(g,x,y,w,.4,cb,J?s=>[s*.55,y-.28]:null);if(!J)[1,-1].forEach(s=>hose(g,curve3([x+.2,y-.3,s*.5],[x+.18,y-.05,s*.5],[x+.03,y-.02,s*.5],4),.022,CHR,3))}
  if(has("wings"))fx.wings=[1,-1].map(s=>({g:featherWing(),x:J?-.1:-.2,y:T.belt+.06,z:s*(J?.82:.7),s}));
  accNew(a=>a!=="carbon"&&has(a),{t:sel.t,x0:-hl,x1:hl,y0:T.yb,y1:T.roof,z1:T.W/2,top:o.top,wh:J?o.wheels.map(w=>[w.x,w.y,w.z]):[[.98,.4,.62],[.98,.4,-.62],[-.95,.4,1.02],[-.95,.4,-1.02]]},g,fx);
  return{g,wheels:o.wheels,fx,T,hover:!J}}
 const T=TY[sel.t]||TY.rally,g=new Geo(),has=a=>(sel.a||[]).indexOf(a)>=0,L=T.L,hl=L/2;
 const plan=x=>{const u=Math.min(1,Math.abs(x)/hl);return Math.pow(Math.max(0,1-Math.pow(u,6)),1/6)};
 const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 const top=x=>{if(x>=T.cf){const u=(x-T.cf)/(hl-T.cf);return T.belt+(T.nose-T.belt)*(u*u)}if(x<=T.cr&&sel.t!=="jeep"){const u=(T.cr-x)/(T.cr+hl);return T.belt+(T.tail-T.belt)*(u*u*.9)}if(x<T.cr){return T.belt+(T.tail-T.belt)*sm((T.cr-x)/(T.cr+hl))}return T.belt};
 const bot=x=>{const u=Math.abs(x)/hl;return T.yb+.16*Math.pow(u,5)};
 /* σώμα */
 const NX=46,NR=44,R=[];
 for(let i=0;i<=NX;i++){const x=hl-L*i/NX,a=Math.max(.002,T.W/2*plan(x)),yt=top(x),yb=Math.min(bot(x),yt-.02),cy=(yt+yb)/2,b=(yt-yb)/2,ring=[];
  for(let j=0;j<NR;j++){const th=2*Math.PI*j/NR,c=Math.cos(th),s=Math.sin(th),e=2/T.n;let z=a*Math.sign(c)*Math.pow(Math.abs(c),e),y=b*Math.sign(s)*Math.pow(Math.abs(s),e);if(y>0)z*=1-T.tb*y/b;ring.push([x,cy+y,z])}R.push(ring)}
 grid(g,R,true,(i,j,p)=>{const x=p[0],y=p[1],front=x>hl-.06*L,lowb=y<bot(x)+.13;return(front&&y<top(x)-.18&&Math.abs(p[2])<T.W*.33)?[5,DARK]:lowb?[5,[.1,.1,.11]]:(sel.t!=="hover"&&x<T.cf-.04&&x>T.cr+.04&&y>top(x)-.03&&Math.abs(p[2])<T.W*.43)?[5,[.075,.075,.085]]:[0,null]});
 /* εσωτερικό: καθίσματα, ταμπλό, τιμόνι */
 if(sel.t!=="hover"){const xm2=(T.cf+T.cr)/2,ch=T.roof-T.belt,IC=[.1,.1,.12],IA=[.55,.1,.12],Fq=Math.max(.55,Math.min(.85,(T.roof-.03-(T.belt+.02))*1.9)),sy=T.belt;
  [xm2-.3*Fq,xm2+.3*Fq].forEach(xo=>{box(g,xo-.02,sy+.07,0,.5,.14,T.W*.3,IC,5);box(g,xo-.3,sy+ch*.34,0,.1,ch*.62,T.W*.3,IC,5);box(g,xo-.3+.055,sy+ch*.36,0,.02,ch*.42,T.W*.2,IA,5);box(g,xo-.32,sy+ch*.74,0,.08,ch*.2,T.W*.15,IC,5)});
  const dx=T.cf-.26;box(g,dx,sy+.1,0,.34,.2,T.W*.8,DARK,5);box(g,dx-.1,sy+.24,-T.W*.18,.14,.08,.34,DARK,5);box(g,dx+.02,sy+.2,0,.03,.03,T.W*.74,[.35,.4,.45],3);
  const wxc=xm2+.3*Fq+.42,wyc=sy+Math.min(.4,ch*.5),kw=Math.min(1,ch*.62/.44),ta=.55,ct=Math.cos(ta),st=Math.sin(ta),sw=new Geo();lathe(sw,[[.17,-.022],[.22,-.022],[.22,.022],[.17,.022]],22,()=>[5,[.05,.05,.06]]);lathe(sw,[[0,-.03],[.07,-.03],[.07,.03],[0,.03]],12,()=>[5,[.05,.05,.06]]);
  [0,1,2].forEach(q=>{const an=Math.PI*(.5+q*2/3),ca=Math.cos(an),sa=Math.sin(an);box(sw,(.07+.1/2)*ca+0,(.07+.1/2)*sa,0,.12,.025,.025,[.05,.05,.06],5)});
  merge(g,sw,p=>[wxc+kw*(p[2]*ct-p[1]*st),wyc+kw*(p[2]*st+p[1]*ct),kw*p[0]],n=>[n[2]*ct-n[1]*st,n[2]*st+n[1]*ct,n[0]]);
  cyl(g,[dx-.14,sy+.16,0],[wxc-.02,wyc-.04,0],.035,.035,DARK,5,8)}
 /* καμπίνα: τζάμι + οροφή + κολόνες */
 const cf=T.cf,cr=T.cr,rp=x=>{const r1=cf-T.wf,r0=cr+T.wr;if(x>r1)return T.belt+(T.roof-T.belt)*Math.sqrt(Math.max(0,1-(x-r1)/(cf-r1)));if(x<r0)return T.belt+(T.roof-T.belt)*Math.sqrt(Math.max(0,1-(r0-x)/(r0-cr)));return T.roof};
 const CX=40,CR=40,C=[],xm=(cf+cr)/2;
 for(let i=0;i<=CX;i++){const x=cf-(cf-cr)*i/CX,a=T.W/2*plan(x)*(1-T.tb)*.95,yt=Math.max(rp(x),T.belt+.01),yb=T.belt-.04,cy=(yt+yb)/2,b=(yt-yb)/2,ring=[];
  for(let j=0;j<CR;j++){const th=2*Math.PI*j/CR,c=Math.cos(th),s=Math.sin(th),e=2/(T.n*.9);let z=a*Math.sign(c)*Math.pow(Math.abs(c),e),y=b*Math.sign(s)*Math.pow(Math.abs(s),e);if(y>0)z*=1-.28*y/b;ring.push([x,cy+y,z])}C.push(ring)}
 grid(g,C,true,(i,j,p)=>{const x=p[0],y=p[1],yt=rp(x),roof=y>yt-.07&&x<cf-T.wf+.05&&x>cr+T.wr-.05,pil=(x>cf-.07||x<cr+.07||Math.abs(x-xm)<.05)&&Math.abs(p[2])>.25,lo=y<T.belt+.03;return(roof||pil||lo)?[0,null]:[1,[.05,.07,.1]]});
 /* ρόδες */
 const wheels=[];if(T.R){[[T.wx,1],[T.wx,-1],[-T.wx,1],[-T.wx,-1]].forEach(([x,s])=>{const w=new Geo(),r=T.R,tw=r*.62;
  lathe(w,[[r*.62,-tw/2],[r*.88,-tw/2],[r*.98,-tw*.42],[r,-tw*.2],[r,tw*.2],[r*.98,tw*.42],[r*.88,tw/2],[r*.62,tw/2]],30,()=>[2,BLK]);
  lathe(w,[[0,tw/2-.01],[r*.62,tw/2-.02],[r*.62,tw/2-.08]],24,()=>[3,CHR]);
  for(let k=0;k<5;k++){const an=2*Math.PI*k/5,ca=Math.cos(an),sa=Math.sin(an);const o=w.p.length/3;const pp=(u,v,z)=>[u*ca-v*sa,u*sa+v*ca,z];
   quad(w,pp(.06,-.035,tw/2+.005),pp(r*.6,-.05,tw/2+.005),pp(r*.6,.05,tw/2+.005),pp(.06,.035,tw/2+.005),[0,0,1],[.6,.62,.66],3)}
  lathe(w,[[0,tw/2+.02],[r*.16,tw/2+.015],[r*.16,tw/2-.03]],16,()=>[3,CHR]);
  if(s<0){for(let q=0;q<w.p.length;q+=3){w.p[q+2]=-w.p[q+2];w.n[q+2]=-w.n[q+2]}}
  wheels.push({g:w,x,y:r,z:s*(T.W/2-tw/2+.02)})});
  /* θόλοι τροχών (σκούρο εσωτερικό) */
  [[T.wx],[-T.wx]].forEach(([x])=>[1,-1].forEach(s=>{const z=s*(T.W/2*plan(x)-.02),seg=14,o=g.p.length/3;g.v([x,T.R,z+s*.012],[0,0,s],[.02,.02,.02],5);for(let k=0;k<=seg;k++){const an=Math.PI*k/seg,r=T.R*1.12;g.v([x+r*Math.cos(an),T.R+r*Math.sin(an)*.95,z+s*.012],[0,0,s],[.02,.02,.02],5)}for(let k=0;k<seg;k++)g.i.push(o,o+1+k,o+2+k)}));}
 /* φώτα */
 const fy=T.nose-.13,fz=T.W/2*plan(hl-.15)*.62;[1,-1].forEach(s=>{sphere(g,hl-.1,fy,s*fz,.09,.07,.17,[1,.97,.85],4,10);sphere(g,-hl+.07,T.tail-.14,s*T.W*.34,.06,.06,.16,[.9,.06,.05],4,10)});
 if(sel.t!=="hover")box(g,hl-.06,T.yb+.22,0,.08,.16,T.W*.46,DARK,5);
 /* καθρέπτες */
 [1,-1].forEach(s=>{const x=cf-.12;box(g,x,T.belt+.12,s*(T.W/2*plan(x)*(1-T.tb)+.06),.16,.1,.14,null,0)});
 /* εξάτμιση */
 if(sel.t!=="hover"){const o=new Geo();lathe(o,[[.05,-.16],[.05,.16],[.035,.16],[.035,-.16]],14,()=>[3,CHR]);merge(g,o,(p)=>[ -hl+.05+p[2]*-1, T.yb+.06+p[1], -T.W*.3+p[0]],(n)=>[-n[2],n[1],n[0]])}
 /* ειδικά ανά τύπο */
 if(sel.t==="jeep"){[-.5,.4].forEach(x=>box(g,x,T.roof+.07,0,.06,.05,T.W*.8,DARK,5));[1,-1].forEach(s=>box(g,-.05,T.roof+.07,s*T.W*.38,1.5,.05,.05,DARK,5));
  const sp=new Geo();lathe(sp,[[.12,-.13],[.36,-.13],[.4,0],[.36,.13],[.12,.13]],24,()=>[2,BLK]);merge(g,sp,p=>[-hl-.12+p[2],T.yb+.42+p[1],p[0]],n=>[n[2],n[1],n[0]]);
  box(g,hl+.03,T.yb+.15,0,.08,.08,T.W*.8,CHR,3)}
 if(sel.t==="pickup"){const x0=-hl+.12,x1=cr-.06;box(g,(x0+x1)/2,T.belt+.004,0,x1-x0,.02,T.W*.78,[.04,.04,.05],5);[1,-1].forEach(s=>box(g,(x0+x1)/2,T.belt+.04,s*T.W*.4,x1-x0,.06,.06,null,0))}
 if(sel.t==="hover"){[[1.2,1],[1.2,-1],[-1.2,1],[-1.2,-1]].forEach(([x,s])=>{sphere(g,x,T.yb-.04,s*.55,.32,.08,.32,[.3,.95,1],4,12)});
  [1,-1].forEach(s=>box(g,-hl+.55,T.tail+.12,s*.45,.7,.28,.04,null,0))}
 /* αριθμός στις πόρτες */
 if(!sel.nonum)[1,-1].forEach(s=>{const x=(sel.t==="pickup"?cf-.55:xm+.05),y=(T.belt+T.yb)/2+.03,z=s*(T.W/2*plan(x)+.006),r=.2;quad(g,[x-r,y-r,z],[x+r,y-r,z],[x+r,y+r,z],[x-r,y+r,z],[0,0,s],WHT,6,s>0?[[0,1],[.25,1],[.25,0],[0,0]]:[[.25,1],[0,1],[0,0],[.25,0]])});
 /* αξεσουάρ */
 
 if(has("spoiler")){const x=-hl+.25,y=Math.max(top(x),T.belt)+.32;wing3(g,x,y,T.W*.92,.36,false,s=>[s*T.W*.3,y-.31])}
 if(has("star")){[1,-1].forEach(s=>{const x=cr+.25+(sel.t==="pickup"?-.6:0),cy=(T.belt+T.yb)/2+.03,pts=[];for(let k=0;k<10;k++){const an=Math.PI/2+Math.PI*k/5,r=k%2?.07:.17;pts.push([x+r*Math.cos(an),cy+r*Math.sin(an)])}
  if(sel.t==="pickup")return;const z=s*(T.W/2*plan(x)+.007),o=g.p.length/3;g.v([x,cy,z],[0,0,s],[1,.8,.15],3);pts.forEach(p=>g.v([p[0],p[1],z],[0,0,s],[1,.8,.15],3));for(let k=0;k<10;k++)g.i.push(o,o+1+k,o+1+(k+1)%10)})}
 const fx={};
 if(has("wings")){fx.wings=[1,-1].map(s=>{const w=featherWing();return{g:w,x:(cf+cr)/2+.25,y:T.belt+.08,z:s*(T.W/2*plan(0)*(1-T.tb)+.05),s}})}
 if(has("flames")){fx.flames=[0,1,2].map(q=>({g:flameGeo(.62-q*.13,.14-q*.035,FLC[q]),x:-hl+.04,y:T.yb+.06,z:-T.W*.3}))}
 if(has("spark")){fx.spark=[];for(let k=0;k<26;k++){const s=new Geo(),r=.035+Math.random()*.03;sphere(s,0,0,0,r,r,r,[1,.95,.6],4,4);fx.spark.push({g:s,a:Math.random()*6.28,r:2.2+Math.random()*.9,h:.3+Math.random()*1.8,sp:.2+Math.random()*.5,ph:Math.random()*6})}}
 accNew(has,{x0:-hl,x1:hl,y0:T.yb,y1:T.roof,z1:T.W/2,top,wh:wheels.map(w=>[w.x,w.y,w.z])},g,fx);return{g,wheels,fx,T,hover:sel.t==="hover"}}
function merge(g,o,mp,mn){const b=g.p.length/3;for(let q=0;q<o.p.length/3;q++){const p=[o.p[3*q],o.p[3*q+1],o.p[3*q+2]],n=[o.n[3*q],o.n[3*q+1],o.n[3*q+2]];g.v(mp(p),mn(n),[o.c[3*q],o.c[3*q+1],o.c[3*q+2]],o.k[q],[o.t[2*q],o.t[2*q+1]])}o.i.forEach(i=>g.i.push(b+i))}
/* ---------- μοντέλα Kenney (GLB, CC0) ---------- */
const GLBT={sedan:.0278,"sedan-sports":.0278,"hatchback-sports":.4167,race:.0278,"race-future":-1,suv:.4167,"suv-luxury":.1111,van:.6111,truck:.4167,tractor:.0833,
 taxi:-1,police:-1,ambulance:-1,firetruck:-1,"garbage-truck":-1,"delivery":.43,"delivery-flat":.028,"truck-flat":-1,"tractor-shovel":-1,"tractor-police":-1,"kart-oobi":-1,"kart-oodi":-1,"kart-ooli":-1,"kart-oopi":-1,"kart-oozi":-1,"go-kart":.639,"golf-cart":2,"motorcycle":.639,"old-truck":.062,"kick-scooter":.639,"scooter":.764,"vendor-cart":-1,"unicycle":.056,"q-sport":.139,"q-sport-armor":.139,"q-pickup":.556,"q-pickup-armor":.556,"q-truck":.194,"q-truck-armor":.194,"q-rover":.589,"q-tank1":-1,"q-tank2":-1,"q-tank3":-1,"q-tank4":-1};
const GLB_BASE=(window.G3_BASE||"cars/"),GLBC={};
function q2m(q){const[x,y,z,w]=q;return[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),0,2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),0,2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y),0,0,0,0,1]}
function loadGLB(id){if(GLBC[id])return GLBC[id];return GLBC[id]=Promise.resolve().then(()=>{const b=atob(CARB[id]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer}).then(buf=>{
 const dv=new DataView(buf),jl=dv.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),bo=20+jl+8;
 const CT={5126:[Float32Array,4],5123:[Uint16Array,2],5125:[Uint32Array,4],5121:[Uint8Array,1]},NC={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
 const acc=i=>{const a=J.accessors[i],bv=J.bufferViews[a.bufferView],[T,sz]=CT[a.componentType],n=NC[a.type],off=bo+(bv.byteOffset||0)+(a.byteOffset||0),st=bv.byteStride||sz*n,o=new (T===Float32Array?Float32Array:Uint32Array)(a.count*n);
  for(let k=0;k<a.count;k++)for(let c=0;c<n;c++){const q=off+k*st+c*sz;o[k*n+c]=sz===4?(T===Float32Array?dv.getFloat32(q,true):dv.getUint32(q,true)):sz===2?dv.getUint16(q,true):dv.getUint8(q)}return o};
 const parts=[],W=(nd,PM)=>{let M=nd.matrix?nd.matrix.slice():M4.mul(M4.tr(...(nd.translation||[0,0,0])),M4.mul(q2m(nd.rotation||[0,0,0,1]),M4.sc(...(nd.scale||[1,1,1]))));M=M4.mul(PM,M);
  if(nd.mesh!=null)J.meshes[nd.mesh].primitives.forEach(pr=>{const g=new Geo();const P=acc(pr.attributes.POSITION),N=acc(pr.attributes.NORMAL),T=acc(pr.attributes.TEXCOORD_0),I=acc(pr.indices);
   for(let k=0;k<P.length/3;k++)g.v([P[3*k],P[3*k+1],P[3*k+2]],[N[3*k],N[3*k+1],N[3*k+2]],[0,0,0],10,[T[2*k],T[2*k+1]]);for(let k=0;k<I.length;k++)g.i.push(I[k]);
   {/* μαλακά σκιάσματα: ανάμεσα σε επιφάνειες με γωνία < ~52° οι κάθετοι ενώνονται, οι αιχμηρές ακμές μένουν */
    const n0=g.n.slice(),mp=new Map(),cz=Math.cos(52*Math.PI/180);for(let k=0;k<P.length/3;k++){const key=Math.round(P[3*k]*2e3)+","+Math.round(P[3*k+1]*2e3)+","+Math.round(P[3*k+2]*2e3);let l=mp.get(key);if(!l)mp.set(key,l=[]);l.push(k)}
    mp.forEach(l=>{if(l.length<2)return;l.forEach(k=>{let x=0,y=0,z=0;l.forEach(j=>{if(n0[3*k]*n0[3*j]+n0[3*k+1]*n0[3*j+1]+n0[3*k+2]*n0[3*j+2]>cz){x+=n0[3*j];y+=n0[3*j+1];z+=n0[3*j+2]}});const m=Math.hypot(x,y,z)||1;g.n[3*k]=x/m;g.n[3*k+1]=y/m;g.n[3*k+2]=z/m})})}
   const nm=(nd.name||"");parts.push({g,M,wheel:/^wheel/.test(nm),spin:/^wheel/.test(nm)&&nm!=="wheel-back",name:nm})});
  (nd.children||[]).forEach(c=>W(J.nodes[c],M))};
 const sc=J.scenes[J.scene||0];sc.nodes.forEach(i=>W(J.nodes[i],M4.ry(Math.PI/2)));return glsSplit(parts,id)})}
const tp=(M,p)=>[M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],M[2]*p[0]+M[6]*p[1]+M[10]*p[2]+M[14]];
/* τζάμια: σκούρο φιμέ γυαλί σε όλα τα οχήματα. Ξεχωρίζουν από το αμάξωμα με βάση το χρώμα της παλέτας [u, v, ανοχή u, ανοχή v, ελάχιστο ύψος] */
const GLS={"q-sport":[.047,.89,.012,.03,.6],"q-pickup":[.046,.827,.012,.03,.55],"q-truck":[.014,.859,.012,.03,.8],"q-rover":[.125,.375,.12,.12,.4],"old-truck":[.742,.023,.006,.03,.62]};
function glsSplit(parts,id){if(/^q-tank|^kart/.test(id))return parts;const D=GLS[id.replace("-armor","")]||(NEWC.test(id)?null:[.094,.9,.03,.1,.3]);if(!D)return parts;const add=[];
 parts.forEach(pt=>{if(pt.wheel||pt.name==="ant")return;const g=pt.g,I=g.i,J=[],q=new Geo(),mp={};for(let k=0;k<I.length;k+=3){let u=0,v=0,y=0;for(let j=0;j<3;j++){const i=I[k+j];u+=g.t[2*i]/3;v+=g.t[2*i+1]/3;y+=tp(pt.M,[g.p[3*i],g.p[3*i+1],g.p[3*i+2]])[1]/3}
   if(Math.abs(u-D[0])<D[2]&&Math.abs(v-D[1])<D[3]&&y>D[4])for(let j=0;j<3;j++){const i=I[k+j];if(mp[i]===undefined){mp[i]=q.p.length/3;q.v([g.p[3*i],g.p[3*i+1],g.p[3*i+2]],[g.n[3*i],g.n[3*i+1],g.n[3*i+2]],[.02,.03,.05],1.3,[0,0])}q.i.push(mp[i])}else J.push(I[k],I[k+1],I[k+2])}
  if(q.i.length){g.i=J;add.push({g:q,M:pt.M,wheel:false,spin:false,name:"glass",glass:true})}});
 return parts.concat(add)}
/* καμπίνα: πού κάθονται οδηγός και συνοδηγός, από τα μπροστινά τζάμια */
function glsCab(parts,SC){const S=[],Fr=[];parts.forEach(pt=>{if(!pt.glass)return;const g=pt.g,Q=[];for(let k=0;k<g.p.length;k+=3){const q=tp(pt.M,[g.p[k],g.p[k+1],g.p[k+2]]);Q.push([q[0]*SC,q[1]*SC,q[2]*SC])}
  for(let k=0;k<g.i.length;k+=3){const a=Q[g.i[k]],b=Q[g.i[k+1]],c=Q[g.i[k+2]],n=crs(sub(b,a),sub(c,a)),m=Math.hypot(...n)||1,mx=Math.abs(n[0]/m),mz=Math.abs(n[2]/m);if(m<.004)continue;const o={x0:Math.min(a[0],b[0],c[0]),x1:Math.max(a[0],b[0],c[0]),y0:Math.min(a[1],b[1],c[1]),y1:Math.max(a[1],b[1],c[1]),z:(Math.abs(a[2])+Math.abs(b[2])+Math.abs(c[2]))/3,A:m};if(mz>.65)S.push(o);else if(mx>.3)Fr.push(o)}});
 const Y=Math.max(-9,...S.map(o=>o.y1),...Fr.map(o=>o.y1)),kp=(L,d)=>{for(let k=L.length;k--;)if(L[k].y1<Y-d)L.splice(k,1)};kp(Fr,.45);kp(S,1);
 if(!Fr.length&&!S.length)return null;const fx=Fr.length?Math.max(...Fr.map(o=>o.x1)):1e9;
 S.sort((a,b)=>b.x1-a.x1);let c=[];if(S.length&&(fx>1e8||S[0].x1>fx-1.5)){let e=S[0].x0;S.forEach(o=>{if(o.x1>e-.22){c.push(o);e=Math.min(e,o.x0)}})}
 const F=Fr.filter(o=>o.x1>fx-1.2),all=c.length?c:F,y0=Math.min(...all.map(o=>o.y0)),y1=Math.max(...all.map(o=>o.y1));
 const z=c.length?c.reduce((s,o)=>s+o.z*o.A,0)/c.reduce((s,o)=>s+o.A,0):Math.max(...F.map(o=>o.z))*1.25,x1=c.length?Math.max(...c.map(o=>o.x1)):fx-.35,x0=c.length?Math.min(...c.map(o=>o.x0)):fx-1.5;
 return{x0:Math.max(x0,x1-1.7),x1,y0,y1,z}}
const WADJ={firetruck:.28,sedan:.14,truck:.12,police:.04,taxi:.04};
const NUMP={"go-kart":[.45,.32,.16],"golf-cart":[.45,.36,.22],motorcycle:[.5,.52,.1],"old-truck":[.3,.5,.22],"kick-scooter":[.45,.1,.05],scooter:[.42,.4,.15],"vendor-cart":[.3,.3,.2],unicycle:[.5,.62,.06]};
function glbAcc(parts,sel,SC,cm){const has=a=>(sel.a||[]).indexOf(a)>=0,V=[];parts.forEach(pt=>{if(pt.wheel||pt.name==="ant")return;for(let k=0;k<pt.g.p.length;k+=3){const q=tp(pt.M,[pt.g.p[k],pt.g.p[k+1],pt.g.p[k+2]]);V.push([q[0]*SC,q[1]*SC,q[2]*SC])}});
 const bb={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z1:-1e9};V.forEach(v=>{bb.x0=Math.min(bb.x0,v[0]);bb.x1=Math.max(bb.x1,v[0]);bb.y0=Math.min(bb.y0,v[1]);bb.y1=Math.max(bb.y1,v[1]);bb.z1=Math.max(bb.z1,v[2])});
 const L=bb.x1-bb.x0,H=bb.y1-bb.y0,side=(x,y,r)=>{let z=0;for(const m of [1,1.7,2.6,4]){V.forEach(v=>{if(Math.abs(v[0]-x)<r*m&&Math.abs(v[1]-y)<r*m)z=Math.max(z,v[2])});if(z)return z}return bb.z1},topAt=x=>{let y=bb.y0;V.forEach(v=>{if(Math.abs(v[0]-x)<.25)y=Math.max(y,v[1])});return y};
 const NP=NUMP[sel.t]||[.47,.42,.24],g=new Geo(),fx={},ny=bb.y0+H*NP[1],nx=bb.x0+L*NP[0],nz=side(nx,ny,.18);
 const TR=[];parts.forEach(pt=>{if(pt.wheel)return;const P=[];for(let k=0;k<pt.g.p.length;k+=3){const q=tp(pt.M,[pt.g.p[k],pt.g.p[k+1],pt.g.p[k+2]]);P.push([q[0]*SC,q[1]*SC,q[2]*SC])}for(let k=0;k<pt.g.i.length;k+=3){const a=P[pt.g.i[k]],b=P[pt.g.i[k+1]],c=P[pt.g.i[k+2]],m=(a[0]+b[0]+c[0])/3;TR.push([a,b,c])}});
 const surf=(x,z)=>{let y=-1e9;for(const[a,b,c]of TR){const den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(den)<1e-9)continue;const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den,v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den;if(u<-1e-4||v<-1e-4||u+v>1.0001)continue;y=Math.max(y,u*a[1]+v*b[1]+(1-u-v)*c[1])}return y};
 if(!sel.nonum)[1,-1].forEach(s=>{const z=s*(nz+.012),r=Math.min(NP[2],H*.15);quad(g,[nx-r,ny-r,z],[nx+r,ny-r,z],[nx+r,ny+r,z],[nx-r,ny+r,z],[0,0,s],WHT,6,s>0?[[0,1],[.25,1],[.25,0],[0,0]]:[[.25,1],[0,1],[0,0],[.25,0]])});
 if(has("star")){const x=bb.x0+L*.25,cy=ny,zz=side(x,cy,.18);[1,-1].forEach(s=>{const z=s*(zz+.012),o=g.p.length/3;g.v([x,cy,z],[0,0,s],[1,.8,.15],3);for(let k=0;k<10;k++){const an=Math.PI/2+Math.PI*k/5,r=k%2?.07:.17;g.v([x+r*Math.cos(an),cy+r*Math.sin(an),z],[0,0,s],[1,.8,.15],3)}for(let k=0;k<10;k++)g.i.push(o,o+1+k,o+1+(k+1)%10)})}
 if(has("spoiler")&&/^kart/.test(sel.t||"")){}
 else if(has("spoiler")&&NOWING.test(sel.t||"")){}
 else if(has("spoiler")&&ALTW.test(sel.t||"")){altRear(g,sel.t,{x0:bb.x0,x1:bb.x1,y0:bb.y0,y1:bb.y1,z1:bb.z1,top:topAt,wh:parts.filter(p=>p.wheel).map(p=>{const q=tp(p.M,[0,0,0]);return[q[0]*SC,q[1]*SC,q[2]*SC]})},false)}
 else if(has("spoiler"))wingOn(g,surf,{...bb,t:sel.t},false);
 
 if(has("wings"))fx.wings=[1,-1].map(s=>{const w=featherWing();
  const y=bb.y0+H*.6;return{g:w,x:bb.x0+L*.5,y,z:s*(side(bb.x0+L*.5,y,.2)+.03),s}});
 if(has("flames"))fx.flames=[0,1,2].map(q=>({g:flameGeo(.62-q*.13,.14-q*.035,FLC[q]),x:bb.x0+.04,y:bb.y0+.2,z:-bb.z1*.5}));
 if(has("spark")){fx.spark=[];for(let k=0;k<26;k++){const s=new Geo(),r=.035+Math.random()*.03;sphere(s,0,0,0,r,r,r,[1,.95,.6],4,4);fx.spark.push({g:s,a:Math.random()*6.28,r:2.2+Math.random()*.9,h:.3+Math.random()*1.8,sp:.2+Math.random()*.5,ph:Math.random()*6})}}
 accNew(has,{t:sel.t,surf,x0:bb.x0,x1:bb.x1,y0:bb.y0,y1:bb.y1,z1:bb.z1,top:topAt,wh:parts.filter(p=>p.wheel).map(p=>{const q=tp(p.M,[0,0,0]);return[q[0]*SC,q[1]*SC,q[2]*SC]})},g,fx);
 const OPEN=/^(kart|race|go-kart|golf-cart|motorcycle|kick-scooter|scooter|vendor-cart|unicycle)/.test(sel.t||"");const SEATX={"go-kart":.32,"golf-cart":.3,motorcycle:.32,"kick-scooter":.5,scooter:.4,"vendor-cart":.8,unicycle:.5};let sx=bb.x0+L*(SEATX[sel.t]!=null?SEATX[sel.t]:/^kart/.test(sel.t)?.12:.22),sy=topAt(sx);if(!OPEN){let by=-1e9;for(let k=2;k<=18;k++){const x=bb.x0+L*k/20,y=topAt(x);if(y>by+.04){by=y;sx=x}}sy=by}
 let win=null;if(!OPEN&&cm){const gp=[];parts.forEach(pt=>{if(pt.wheel)return;for(let k=0;k<pt.g.p.length/3;k++){const u=pt.g.t[2*k],v=pt.g.t[2*k+1],px=Math.min(cm.w-1,Math.max(0,Math.floor(u*cm.w))),py=Math.min(cm.h-1,Math.max(0,Math.floor(v*cm.h))),o=(py*cm.w+px)*4,r=cm.d[o],g2=cm.d[o+1],b=cm.d[o+2];
   if(Math.min(g2,b)>=217&&r<=b){const q=tp(pt.M,[pt.g.p[3*k],pt.g.p[3*k+1],pt.g.p[3*k+2]]);if(Math.abs(q[2]*SC)>bb.z1*.5)gp.push([q[0]*SC,q[1]*SC])}}});
  if(gp.length>6){gp.sort((a,b)=>a[0]-b[0]);/* ο οδηγός κάθεται στο ΜΠΡΟΣΤΙΝΟ τζάμι (μπροστά = +x): χωρίζουμε τα τζάμια σε ομάδες και παίρνουμε την πιο μπροστινή */
   const cl=[[gp[0]]];for(let k=1;k<gp.length;k++){if(gp[k][0]-gp[k-1][0]>.3)cl.push([]);cl[cl.length-1].push(gp[k])}
   let c=cl[cl.length-1];if(c.length<8&&cl.length>1)c=cl[cl.length-2].concat(c);if(sel.t==='tractor-police')c=cl.reduce((m,z)=>z.length>m.length?z:m,cl[0]);if(sel.t==='police')c=gp;
   const gx=c.map(q=>q[0]),gy=c.map(q=>q[1]).sort((a,b)=>a-b),pc=(A,p)=>A[Math.floor((A.length-1)*p)];
   win={y0:pc(gy,.04),y1:pc(gy,.97),x0:gx[0],x1:gx[gx.length-1]};win.xc=win.x0+(win.x1-win.x0)*(sel.t==='police'?.6:.42);if(win.y1-win.y0<.15)win=null}}
 return{g,fx,bb,win,seat:SEATP[sel.t]?[bb.x0+L*SEATP[sel.t][0],bb.y0+(bb.y1-bb.y0)*SEATP[sel.t][1]-.3]:[sx,sy-(OPEN?(/^kart/.test(sel.t)?.32:.12):.3)]}}
const CMAPS={},NEWC=/^(go-kart|golf-cart|motorcycle|old-truck|kick-scooter|scooter|vendor-cart|unicycle)$/;const cmapImg=id=>{const f=/^q-tank/.test(id||"")?"colormap4.png?3":id==="q-rover"?"colormap5.png":/^q-/.test(id||"")?"colormap3.png":NEWC.test(id||"")?"colormap2.png":"colormap.png";return CMAPS[f]||(CMAPS[f]=new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=GLB_BASE+f}))};
/* ---------- WebGL ---------- */
const VS=`attribute vec3 aP,aN,aC;attribute float aK;attribute vec2 aT;uniform mat4 uM,uVP;uniform float uShad;uniform vec3 uLsV;varying vec3 vW,vN,vC;varying float vK;varying vec2 vT;
uniform vec4 uH[6];uniform float uHn,uHe;
void main(){vec4 w=uM*vec4(aP,1.);if(uShad>.5){if(abs(aK-20.)>.05){gl_Position=vec4(3.,3.,3.,1.);return;}w.y=max(w.y,0.);w.xz-=uLsV.xz*(w.y/uLsV.y);w.y=uHn>.5?.13:.06;}vW=w.xyz;vN=mat3(uM)*aN;vC=aC;vK=aK;vT=aT;
if(uHn>.5){if(abs(aK-23.)<.3)w.y+=uHe;else{float h=0.;vec2 q=vec2(0.);for(int i=0;i<6;i++){vec2 d=w.xz-uH[i].xy;float e=uH[i].w*exp(-dot(d,d)*uH[i].z);h+=e;q-=2.*uH[i].z*d*e;}w.y+=h;if(aK>19.5){vN=vec3(vN.x-q.x*vN.y,vN.y,vN.z-q.y*vN.y);if(abs(aK-22.)<.3)w.y-=.1;}}}
gl_Position=uVP*w;}`;
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vW,vN,vC;varying float vK;varying vec2 vT;uniform float uSet;uniform vec3 uPaint,uEye;uniform float uRefl,uTime,uGlow,uGl,uSky;uniform sampler2D uTex,uCm,uDirt;uniform vec2 uKey;uniform float uEnv,uShadF,uShA,uWet;uniform vec3 uGa,uGb,uFog,uSkT,uSun,uLs;uniform float uFogK;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
#ifdef LITE
float vn(vec2 p){return clamp((texture2D(uDirt,p*.043).g-.45)*2.1+.5,0.,1.);}
#else
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}
#endif
#ifdef LITE2
#define HQ false
#else
#define HQ true
#endif
vec3 env(vec3 r){float y=r.y;if(uSky>.5){vec3 c=mix(vec3(.62,.7,.78),vec3(.22,.45,.88),smoothstep(0.,.6,y));c=mix(vec3(.2,.24,.17),c,smoothstep(-.12,.04,y));c+=vec3(1.5,1.25,.9)*pow(max(dot(r,normalize(vec3(.45,.8,.4))),0.),48.);return c;}vec3 c=mix(vec3(.025,.022,.035),vec3(.06,.055,.09),smoothstep(-.2,.3,y));
 c+=vec3(1.6)*smoothstep(.82,.9,y);float a=atan(r.z,r.x);c+=vec3(.9,.85,1.)*smoothstep(.93,.99,abs(sin(a*2.+.4)))*smoothstep(.05,.45,y)*(1.-smoothstep(.75,.85,y));
 c+=vec3(.55,.3,.65)*exp(-abs(y)*9.)*.6;return c;}
uniform vec4 uTnt,uCr;uniform float uRich,uNt,uRn,uCl;uniform sampler2D uMap,uSg,uMr,uIn;uniform vec3 uCab;float gA;void m0();
float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}
void cabin(float k){vec2 p=vT;vec3 N=normalize(vN),V=normalize(uEye-vW),b=vC,e=vec3(0.);if(dot(N,V)<0.)N=-N;float g=.14,sh=14.;
 if(k<30.35){float a=cn(p*430.),c=cn(p*210.+9.);b*=.86+.17*a+.09*c;e=vec3(a-.5,c-.5,cn(p*390.+5.)-.5)*.4;g=.34;sh=16.;}
 else if(k<30.45){vec2 q=p*105.;float c=mod(floor(q.x)+floor(q.y),2.),h=abs(fract(c>.5?q.x:q.y)-.5);b*=mix(.55,1.55,c)*(1.15-.8*h);e=c>.5?vec3(.0,.5*(fract(q.y)-.5),0.):vec3(.5*(fract(q.x)-.5),0.,0.);g=.95;sh=46.;}
 else if(k<30.55){float w=cn(vec2(p.x*5.,p.y*34.)),a=sin((p.y*46.+w*3.6+cn(p*vec2(2.5,9.))*4.)*3.1),f=cn(vec2(p.x*22.,p.y*620.));b*=.68+.24*a+.34*f;g=.75;sh=40.;}
 else if(k<30.65){float a=cn(p*520.),c=cn(p*240.);b*=.88+.16*a+.06*c;e=vec3(a-.5,c-.5,a-c)*.3;g=.1;sh=9.;}
 else if(k<30.75){vec2 q=p*330.;float c=mod(floor(q.x)+floor(q.y),2.);b*=.76+.26*c+.22*cn(p*700.);g=.03;sh=6.;}
 else if(k<30.85){float a=cn(vec2(p.x*24.,p.y*760.));b*=.88+.16*a;e=vec3(0.,(a-.5)*.1,0.);g=1.;sh=34.;}
 else if(k<30.95){vec2 h=fract(p*92.)-.5;float o=smoothstep(.15,.25,length(h)),a=cn(p*300.);b*=(.8+.3*a)*mix(.22,1.,o);e=vec3(h.x,h.y,0.)*(1.-smoothstep(.2,.36,length(h)))*.9;g=.26;}
 else{g=.4;sh=30.;}
 N=normalize(N+e*.55);vec3 L=normalize(uLs+vec3(0.,.15,0.)),H=normalize(L+V),T=uTnt.w>.5?uTnt.rgb:vec3(1.);float sun=(1.-uNt)*(1.-.6*uRn),up=.5+.5*N.y;
 vec3 K=normalize(vec3(0.,.75,0.)+V*.55);float kd=max(dot(N,K),0.);
 vec3 c=b*(T*(.34+.42*up)*mix(1.,.72,uNt)+T*sun*.55*max(dot(N,L),0.)+uCab*(.45+1.15*kd));
 float fr=pow(1.-max(dot(N,V),0.),4.);vec3 en=mix(uFog*.5,uSkT+uFog*.35,up)+uCab*.7;c+=en*(fr*.75+.05)*g;c+=(T*sun*.8*pow(max(dot(N,H),0.),sh)+uCab*1.15*pow(max(dot(N,normalize(K+V)),0.),sh))*g*mix(vec3(1.),b*1.5+.15,step(30.75,k)*step(k,30.85));
 if(k>30.75&&k<30.85)c=c*.86+b*en*.32*(.4+.6*max(reflect(-V,N).y,0.));
 gl_FragColor=vec4(c,1.);}
void main(){gA=1.;float k=vK,dist=length(uEye-vW),ff=smoothstep(70.*uFogK,380.*uFogK,dist);
 if(uShadF<.5&&k>30.02&&k<31.1){if(k<30.2){vec3 c=texture2D(uIn,vT).rgb;gl_FragColor=vec4(c*mix(.95,1.12,uNt)+.012,1.);}else cabin(k);return;}
 if(uShadF<.5&&k>28.05&&k<30.){
  if(k<28.3){gl_FragColor=vec4(.74,.82,.96,.34*uRn);return;}
  if(k>29.92){float a=uNt*(1.-smoothstep(0.,1.,vT.y))*(1.-smoothstep(.6,1.,abs(vT.x)));gl_FragColor=vec4(vC*1.1,a*.42*(1.-ff));return;}
  if(k>29.6&&k<29.8){vec3 c=texture2D(uMr,vT).rgb;gl_FragColor=vec4(c*1.15+.015,1.);return;}
  if(k<28.7){float a=vn(vec2(vT.x*13.,vT.y*.9+uTime*1.7))*.45+vn(vec2(vT.x*41.,vT.y*1.7+uTime*2.6))*.35+vn(vec2(vT.x*90.,vT.y*5.+uTime*5.))*.2;vec3 c=mix(vec3(.42,.6,.7),vec3(.94,.98,1.),smoothstep(.28,.6,a));c*=mix(vec3(1.),uTnt.rgb*1.7,step(.5,uTnt.w));gl_FragColor=vec4(mix(c,uFog,ff),.95);return;}
  if(k<29.2){vec3 c=texture2D(uSg,vT).rgb;gl_FragColor=vec4(mix(c*mix(.95,1.35,uNt),uFog,ff*.8),1.);return;}
  gl_FragColor=vec4(mix(mix(vC*.75,vC*1.25+.12,uNt),uFog,ff*.75),1.);return;}
 m0();if(uShadF>.5)return;
 if(k>21.6&&k<22.2&&uEnv>4.5)gl_FragColor.a=gA;
 if(k>22.5&&k<23.5){vec3 d=normalize(vW-uEye);if(uCl>.01&&d.y>.01){vec2 p=d.xz/(d.y+.16)*1.1+uTime*vec2(.014,.007);float n=vn(p*1.6)*.55+vn(p*3.9+uTime*.012)*.3+vn(p*9.)*.15;float cv=smoothstep(.64-.34*uCl,.9-.26*uCl,n)*smoothstep(.01,.17,d.y);vec3 cc=mix(vec3(1.),uFog*mix(1.,1.25,n),clamp(max(uWet,uNt)+uSet,0.,1.));gl_FragColor.rgb=mix(gl_FragColor.rgb,cc,cv*.88);}return;}
 if(uTnt.w<.5)return;if((k>3.5&&k<4.5)||(k>23.5&&k<24.5)||(k>24.5&&k<25.5))return;vec3 t=uTnt.rgb;
 if(k<19.5){gl_FragColor.rgb*=mix(vec3(1.),t,.62);return;}
 if(uNt>.35){vec2 d=vW.xz-uCr.xy;float a=dot(d,uCr.zw),s=abs(d.x*uCr.w-d.y*uCr.z),q=smoothstep(a*.42+2.6,a*.12+.8,s)*smoothstep(-.5,5.,a)*(1.-smoothstep(24.,66.,a))*(1.-smoothstep(2.,9.,vW.y));t=mix(t,vec3(1.3,1.18,.92),q*uNt);}
 gl_FragColor.rgb=k<25.?max(gl_FragColor.rgb-uFog*ff,0.)*t+uFog*ff:gl_FragColor.rgb*t;
 if(k>20.55&&k<20.65&&uNt>.05){vec2 wq=floor(vT),wf=fract(vT);float h=hs(wq+floor(uRich*97.));float we=step(.08,wf.x)*step(wf.x,.92)*step(.14,wf.y)*step(wf.y,.86);if(h<.46&&we>.5){vec3 w=h<.13?vec3(.5,.82,1.):h<.18?vec3(1.,.5,.85):vec3(1.,.8,.46);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(w*(.75+.5*fract(h*31.)),uFog,ff*.85),uNt*.94);}}}
void m0(){if(uShadF>.5){gl_FragColor=vec4(.02,.03,.07,uShA);return;}float k=vK>20.55&&vK<20.65?20.:vK;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vW);if(dot(N,V)<0.)N=-N;
 if(k>19.5){vec3 N0=normalize(vN);vec3 Ls=normalize(uLs);float dist=length(uEye-vW);vec3 fogc=uFog;if(uFogK>1.01&&k>19.6&&k<19.8)discard;
  if(k>22.5&&k<23.5){vec3 d=normalize(vW-uEye);float y=d.y;vec3 c=mix(fogc,uSkT,smoothstep(0.,.5,y));float s=max(dot(d,Ls),0.);c+=uSun*(pow(s,500.)*3.+pow(s,10.)*.22);if(uSet>.5){float bd=step(.5,fract(y*9.));c*=1.-.1*bd*(1.-smoothstep(.45,.75,y))*smoothstep(0.,.06,y);c+=uSun*pow(s,45.)*.8;}{float a=atan(d.z,-d.x),o=a-.33;float h=.012+.022*vn(vec2(a*5.+3.,1.))*smoothstep(.75,1.3,abs(a))+.018*vn(vec2(a*17.,4.))*smoothstep(.75,1.3,abs(a));float ol=.098*exp(-o*o*42.)+.05*exp(-(o-.27)*(o-.27)*60.)+.04*exp(-(o+.25)*(o+.25)*40.);ol*=.84+.3*vn(vec2(a*34.,8.));h=max(h,ol)+.006*vn(vec2(a*70.,2.));vec3 mt=mix(fogc,uSkT*.8+fogc*.2,.52);mt=mix(mt,mix(mt,vec3(1.)*max(fogc.r,max(fogc.g,fogc.b)),.65),smoothstep(.052,.07,y+.012*vn(vec2(a*60.,y*90.)))*step(.055,ol));if(uTnt.w<1.5||y>h)c=mix(c,mt,smoothstep(h+.0025,h-.0005,y)*smoothstep(-.012,.006,y));}
   if(uTnt.w>1.5&&y>.02){vec2 q=d.xz/(y+.35)*46.,iq=floor(q);float h=hs(iq);vec2 o=fract(q)-.5;c+=vec3(.95,.97,1.)*step(.955,h)*smoothstep(.17,.03,length(o))*(.35+.65*fract(h*91.))*smoothstep(.02,.2,y);}gl_FragColor=vec4(c,1.);return;}
  if(k>23.5&&k<24.5){gl_FragColor=vec4(.03,.03,.035,vT.x*.5);return;}
  if(k>27.5){float d=clamp((-.3-vW.y)/6.5,0.,1.);float c=vn(vec2((vW.x+vW.z)*.35+uTime*.3,vW.y*.9-uTime*.22))*vn(vec2((vW.x-vW.z)*.5-uTime*.2,vW.y*.6));float top=smoothstep(-.75,-.35,vW.y);vec3 wc=mix(vec3(.2,.62,.82),vec3(.02,.19,.38),d)+vec3(.35,.5,.52)*smoothstep(.36,.62,c)*(1.-.6*d)+vec3(.45)*top;gl_FragColor=vec4(wc,.4+.16*d+.3*top);return;}
  if(k>26.5&&N0.y>.9&&vW.y<.1){float w=vn(vW.xz*.55+vec2(uTime*.7,uTime*.3))*vn(vW.xz*.3-vec2(uTime*.4,0.));float gr=1.-clamp(dot(N,V),0.,1.);gl_FragColor=vec4(vec3(.12,.5,.72)+vec3(.55,.62,.6)*smoothstep(.34,.62,w),.22+.4*gr*gr);return;}
  if(k>26.5){float f=pow(1.-clamp(abs(dot(N,V)),0.,1.),2.);gl_FragColor=vec4(.55,.86,1.,.06+.34*f);return;}
  if(k>25.5){float ca=pow(vn(vW.xz*.22+vec2(uTime*.35,0.))*vn(vW.zy*.3-vec2(0.,uTime*.28))*1.9,3.);float up=clamp(vW.y/16.,0.,1.);gl_FragColor=vec4(vC+vec3(.12,.3,.32)*ca*(.25+up),1.);return;}
  if(k>24.5){float d=length(vT*2.-1.);gl_FragColor=vec4(k>25.1?uPaint:vC,(1.-smoothstep(.05,1.,d))*uGlow);return;}
  vec3 c;
  if(HQ&&k>20.4&&k<20.5){vec3 an=abs(N0);an*=an;an/=an.x+an.y+an.z;vec3 t=texture2D(uDirt,vW.zy/6.5).rgb*an.x+texture2D(uDirt,vW.xz/6.5).rgb*an.y+texture2D(uDirt,vW.xy/6.5).rgb*an.z;float gr=dot(t,vec3(.333))/.45;float big=dot(texture2D(uDirt,vec2(vW.x+vW.z,vW.y*2.)/47.).rgb,vec3(.333))/.45;
    float wall=1.-smoothstep(.45,.8,N0.y),w=vn(vW.xz*.11)*2.4;float ly=vW.y*.62+w;float st=vn(vec2(floor(ly),3.7));float line=smoothstep(.16,.0,fract(ly))+.6*smoothstep(.1,.0,fract(ly*3.1+.4));
    float al=(vW.x*N0.z-vW.z*N0.x);float crack=smoothstep(.71,.86,vn(vec2(al*.9,vW.y*.13+w)));vec3 b=vC*mix(1.,.8+.42*st,wall);b*=mix(1.,clamp(gr,.45,1.45),.62)*mix(1.,clamp(big,.7,1.3),.5);b*=1.-wall*(.26*line+.34*crack);
    c=lin(b)*(mix(vec3(.3,.29,.33),vec3(.6,.64,.72),N0.y*.5+.5)+max(dot(N0,Ls),0.)*1.15);}
  else if(HQ&&k>20.02&&k<20.06){float fd=1.-smoothstep(45.,120.,dist),rw=floor(vT.y/.58),fy=fract(vT.y/.58),ux=vT.x/(1.02+.36*vn(vec2(rw,3.)))+vn(vec2(rw,9.))*3.,fx=fract(ux),h1=vn(vec2(floor(ux),rw)),h2=vn(vec2(rw+5.,floor(ux)));float m=min(min(fx,1.-fx)*1.15,min(fy,1.-fy)*.58),e=smoothstep(.015,.075,m);float gr=dot(texture2D(uDirt,vT/3.3).rgb,vec3(.333))/.45;
    vec3 b=vC*mix(1.,.8+.36*h1,fd);b=mix(b,b*vec3(1.07,.97,.84),h2*fd);b*=mix(1.,clamp(gr,.6,1.3),.45);b*=mix(1.,.62+.38*e,fd);b*=.9+.16*vn(vW.xz*.35+vW.y*.21);float lt=1.+fd*.22*(smoothstep(.84,.97,fy)*e-smoothstep(.16,.03,fy)*e);c=lin(b)*(mix(vec3(.31,.31,.36),vec3(.62,.66,.74),N0.y*.5+.5)+max(dot(N0,Ls),0.)*1.08)*lt;}
  else if(HQ&&k>19.94&&k<19.98){float fd=1.-smoothstep(45.,120.,dist),rw=floor(vT.y/.42),fy=fract(vT.y/.42),ux=vT.x/.38+mod(rw,2.)*.5,fx=fract(ux)-.5,h1=vn(vec2(floor(ux),rw));float sh=smoothstep(.0,.3,fy-fx*fx*.9)*(1.-.3*fy);vec3 b=vC*mix(1.,(.78+.5*h1)*(.6+.62*sh),fd);b*=mix(1.,.72+.28*smoothstep(.5,.42,abs(fx)),fd);c=lin(b)*(mix(vec3(.31,.32,.38),vec3(.62,.68,.78),N0.y*.5+.5)+max(dot(N0,Ls),0.)*1.1);}
  else if(k<20.5){vec3 b=lin(vC);float dl=max(dot(N0,Ls),0.);c=b*(mix(vec3(.3,.32,.36),vec3(.62,.68,.76),N0.y*.5+.5)+dl*1.05);}
  else if(k<21.5&&vT.x>1.5){float u=vT.x-2.,v=vT.y;vec2 q=vec2(u*10.8,v)/4.5;vec3 t=texture2D(uDirt,q).rgb;t*=.84+.32*vn(vW.xz*.1);float rut=max(smoothstep(.1,.025,abs(u-.3)),smoothstep(.1,.025,abs(u-.7)));vec3 sm=texture2D(uDirt,q*vec2(1.,.12)).rgb;t=mix(t,mix(vec3(.3,.2,.12),sm,.3),rut*.8);vec3 gd=uEnv>1.5?vec3(.86,.88,.93):uEnv>.5?vec3(.78,.6,.38):vec3(.25,.4,.13);if(uEnv>1.5)t=mix(t,vec3(.8,.8,.82),.22+.3*vn(vW.xz*.7)*(1.-rut));float ed=smoothstep(.17,.0,min(u,1.-u)+(vn(vW.xz*.9)-.5)*.14);t=mix(t,gd*(.85+.3*vn(vW.xz*3.)),ed);c=lin(t)*(.6+.62*max(dot(N0,Ls),0.));}
  else if(k<21.5&&uEnv>.5&&uEnv<1.5){float u=vT.x,v=vT.y;vec2 q=vec2(u*14.,v)/4.5;vec3 t=texture2D(uDirt,q).rgb;t*=.86+.28*vn(vW.xz*.09);float rut=max(smoothstep(.085,.02,abs(u-.32)),smoothstep(.085,.02,abs(u-.68)));vec3 sm=texture2D(uDirt,q*vec2(1.,.12)).rgb;t=mix(t,mix(vec3(.5,.34,.21),sm,.35),rut*.78);float ed=smoothstep(.16,.0,min(u,1.-u)+(vn(vW.xz*.8)-.5)*.09);t=mix(t,vec3(.74,.57,.36)*(.9+.2*vn(vW.xz*3.)),ed);c=lin(t)*(.6+.62*max(dot(N0,Ls),0.));}
  else if(k<21.5&&uEnv>.05&&uEnv<.5){float u=vT.x,v=vT.y;vec2 q=vec2(u*14.,v)/4.2;vec3 t=texture2D(uDirt,q).rgb;float l=dot(t,vec3(.3,.59,.11));
   t=mix(vec3(.27,.19,.12),vec3(.55,.42,.28),smoothstep(.18,.82,l));t*=.82+.34*vn(vW.xz*.11);
   float rut=max(smoothstep(.11,.03,abs(u-.3)),smoothstep(.11,.03,abs(u-.7)));t=mix(t,vec3(.23,.15,.09)+.09*vn(vW.xz*4.),rut*.75);
   vec3 gr=mix(vec3(.16,.29,.08),vec3(.36,.52,.16),vn(vW.xz*6.))*(.8+.4*vn(vW.xz*19.));
   float mid=smoothstep(.1,.025,abs(u-.5)+(vn(vW.xz*1.3)-.5)*.11)*smoothstep(.28,.55,vn(vW.xz*.55));
   float ed=smoothstep(.2,.02,min(u,1.-u)+(vn(vW.xz*.9)-.5)*.17);t=mix(t,gr,clamp(mid+ed,0.,1.));
   vec2 lq=vW.xz*2.3;vec2 li=floor(lq);float lh=fract(sin(dot(li,vec2(41.7,289.3)))*4375.5);vec2 lf=fract(lq)-.5-(vec2(fract(lh*13.),fract(lh*29.))-.5)*.5;
   if(lh>.86&&dot(lf,lf*vec2(1.,2.6))<.05)t=mix(vec3(.72,.43,.1),vec3(.55,.2,.07),fract(lh*57.));
   t*=1.-.3*uWet;c=lin(t)*(.6+.62*max(dot(N0,Ls),0.));}
  else if(k<21.5){float u=vT.x,v=vT.y;float n=vn(vW.xz*2.5)*.5+vn(vW.xz*9.)*.5;vec3 b=vec3(.17,.175,.19)+n*.05;
   float tr=smoothstep(.12,.0,abs(u-.3))+smoothstep(.12,.0,abs(u-.7));b*=1.-tr*.18*vn(vec2(v*.15,u*4.));
   if(uEnv>.5&&uEnv<1.5){float e=smoothstep(.24,.0,min(u,1.-u))*(.5+.5*vn(vW.xz*.7));b=mix(b,vec3(.72,.56,.34),e*.85);b*=1.+.06*vn(vW.xz*3.);}
   else if(uEnv>1.5&&uEnv<2.5){float e=smoothstep(.22,.0,min(u,1.-u))*(.55+.45*vn(vW.xz*1.3));b=mix(b,vec3(.86,.9,.95),e);b*=.93;}
   else if(uEnv>2.5){b*=.9+.12*vn(vW.xz*.6);b=mix(b,vec3(.09),step(.985,fract(v/23.))*.35);b=mix(b,vec3(.12,.12,.14),smoothstep(.0,.04,abs(u-.5)-.35)*.0);}
   float ed=step(u,.034)+step(.966,u);float ct=step(abs(u-.5),.008)*step(fract(v/9.),.55);b=mix(b,vec3(.88),clamp(ed,0.,1.)*.92);b=mix(b,vec3(.92,.76,.2),ct);
   c=lin(b)*(.55+.55*max(N0.y,0.));
   if(HQ&&uWet>.01){vec3 Vv=normalize(uEye-vW);vec3 Rr=vec3(-Vv.x,Vv.y,-Vv.z);float pd=vn(vW.xz*.11)*.7+vn(vW.xz*.9)*.3;float rf=uWet*(.45+.55*smoothstep(.42,.6,pd));float fr=.05+.95*pow(1.-clamp(Vv.y,0.,1.),4.);
    vec3 sk=lin(mix(fogc,uSkT,smoothstep(0.,.55,Rr.y)));float sg=pow(max(dot(Rr,Ls),0.),70.)*2.5;c=c*(1.-.45*rf)+sk*fr*1.5*rf+lin(uSun)*sg*rf*.6;}}
  else if(uEnv>4.5&&k<22.2){vec2 mu=clamp(vW.xz/2048.+.5,.0006,.9994);vec4 m=texture2D(uMap,vec2(mu.x*.5,mu.y)),w2=texture2D(uMap,vec2(mu.x*.5+.5,mu.y));float e=m.r*32.-12.,ed=w2.b*32.-12.,ds=length(uEye-vW),nr=1.-smoothstep(25.,80.,ds),md=1.-smoothstep(60.,220.,ds);float n=vn(vW.xz*.35)*.5+vn(vW.xz*1.9)*.3+vn(vW.xz*(HQ?9.:4.))*.2,big=vn(vW.xz*.045);
   vec2 rt=vec2(vW.x*.977+vW.z*.214,vW.z*.977-vW.x*.214);vec2 t=fract(rt/.9);float jt=max(step(.95,t.x),step(.95,t.y))*nr;vec3 pv=mix(vec3(.56,.53,.5),vec3(.69,.66,.6),hs(floor(rt/.9))*nr+.5*(1.-nr))*(.9+.18*n)*(1.-.22*jt);
   vec3 gr=mix(vec3(.2,.29,.11),vec3(.4,.48,.2),n)*(.84+.32*vn(vW.xz*vec2(7.,4.)));vec3 dry=mix(vec3(.47,.42,.23),vec3(.66,.59,.36),n)*(.86+.28*vn(vW.xz*vec2(6.,5.)));dry=mix(dry,gr*1.05,smoothstep(.45,.8,big+.25*n)*.55);
   vec3 b=mix(dry,gr,smoothstep(.3,.7,m.g));
   float so=w2.g;if(so>.05){float rw=sin(rt.x*(so>.7?4.2:7.5)+vn(vW.xz*.2)*1.5)*.5+.5;vec3 red=mix(vec3(.4,.19,.11),vec3(.6,.33,.2),n)*(1.-.34*rw*md)*(.88+.24*big),st=mix(vec3(.74,.61,.33),vec3(.9,.78,.48),n)*(1.-.2*rw*md);b=mix(b,mix(st,red,smoothstep(.6,.85,so)),smoothstep(.1,.35,so));}
   if(w2.r>.02){vec3 sd=mix(vec3(.8,.69,.5),vec3(.93,.85,.67),n)*(.93+.1*sin(vW.x*1.6+vn(vW.xz*.3)*7.)*md);sd+=step(.985,hs(floor(vW.xz*5.)))*.14*nr;sd*=1.-.34*smoothstep(.02,.4,m.b);b=mix(b,sd,smoothstep(.25,.6,w2.r+.3*(n-.5)));}
   float vl=step(.5,w2.a),ma=step(.18,w2.a)*step(w2.a,.5)+step(.84,w2.a);
   if(ed<3.){float ru=smoothstep(.55,.1,abs(ed+2.))*.8;vec3 dr=mix(vec3(.5,.37,.25),vec3(.72,.57,.4),n)*(.9+.2*big);dr=mix(dr,vec3(.42,.3,.2),ru*.55*md);dr+=step(.96,hs(floor(vW.xz*3.3)))*.12*nr;dr=mix(dr,mix(vec3(.72,.6,.43),vec3(.84,.74,.56),n)*(1.-.2*ru),smoothstep(.3,.7,w2.r));b=mix(dr,b,smoothstep(-.7,.9,ed+(n-.5)*2.));}
   b=mix(b,pv,smoothstep(.45,.55,m.a));
   {float vg=(1.-ma)*smoothstep(.5,.62,vn(vW.xz*.11+7.)+.18*(n-.5));b=mix(b,mix(pv,mix(vec3(.5,.46,.38),vec3(.3,.42,.16),n),vg),vl*smoothstep(1.75,1.65,e));}vec3 gv=mix(vec3(.5,.46,.4),vec3(.66,.61,.53),n);b=mix(b,gv,(1.-vl)*smoothstep(1.6,.2,e+n*1.2));
   b=mix(b,vec3(.8,.79,.77)*(.9+.12*n),vl*smoothstep(.34,.28,e));
   vec3 as=mix(vec3(.4,.395,.385),vec3(.33,.33,.33),ma)+(n-.5)*.08;as*=.88+.2*big+.08*vn(vW.xz*.5);float pt=smoothstep(.66,.7,vn(vW.xz*.17+40.));as=mix(as,as*.72,pt*.6);float ck=smoothstep(.03,.0,abs(vn(vW.xz*.42+9.)-.5))*nr;as*=1.-.13*ck;as=mix(as,vec3(.84),ma*(1.-vl)*smoothstep(.12,.05,abs(e+.5))*.85);
   b=mix(as,b,smoothstep(-.04,.04,e));
   if(m.b>.02){float w=smoothstep(.42,.5,m.b),dp=smoothstep(.45,1.,m.b);vec2 p=vW.xz*.16;float wv=vn(p+uTime*vec2(.35,.1))*.6+vn(p*2.7-uTime*vec2(.3,.2))*.4;vec3 wc=mix(vec3(.2,.66,.68),vec3(.04,.3,.47),dp)*(.82+.36*wv);wc+=smoothstep(.72,.86,wv)*.3*nr;float fo=sin((m.b*26.)-uTime*1.3+wv*3.);wc=mix(wc,vec3(.9,.96,.97),smoothstep(.75,.98,fo)*(1.-dp)*.85);b=mix(b,wc,w);}
   {float wt=uWet*(e<0.?1.:.6)*(1.-step(1.7,e));if(wt>.01){vec3 Vv=normalize(uEye-vW);float fr=pow(1.-clamp(Vv.y,0.,1.),3.);
    if(m.b<.4){float pd=smoothstep(.4,.7,vn(vW.xz*.13)*.8+.25*vn(vW.xz*.7));b*=1.-.45*wt;float R=wt*(.2+.74*fr)*(.6+.55*pd);
     if(uRn>.05&&ds<28.){vec2 g=vW.xz*2.1,iq=floor(g),fq=fract(g)-.5;float h=hs(iq),tt=fract(uTime*1.35+h*7.);vec2 o=(vec2(fract(h*13.),fract(h*29.))-.5)*.5;float ring=smoothstep(.06,.0,abs(length(fq-o)-tt*.4))*(1.-tt)*step(h,uRn*.85)*(1.-ds/28.);b+=ring*.3;R*=1.-.5*ring;}
     gA=1.-clamp(R,0.,.88);}
    else gA=1.-.5*fr;}}
   c=lin(b)*(.62+.45*max(dot(N0,Ls),0.));}
  else if(k>22.2){float n=vn(vW.xz*5.)*.5+vn(vW.xz*17.)*.5;vec3 b=(uEnv<.5?vC:vec3(.64,.43,.25))*(.62+.7*n);if(uEnv<.5)b=mix(b,vec3(.24,.17,.1),smoothstep(.55,.8,vn(vW.xz*1.3))*.8);else if(uEnv<1.5)b=mix(b,vec3(.86,.7,.46),smoothstep(.2,.95,vn(vW.xz*.55))*.75);c=lin(b)*(.6+.5*max(dot(N0,Ls),0.));}
  else if(HQ&&uRich>.5&&(uEnv<1.1||uEnv>1.4)){float n=vn(vW.xz*.35)*.5+vn(vW.xz*1.9)*.3+vn(vW.xz*9.)*.2,p1=vn(vW.xz*.075+3.),p2=vn(vW.xz*.11+37.),f=vn(vW.xz*.8)*.16+vn(vW.xz*3.7)*.09;vec3 b=mix(uGa,uGb,n);
   if(uEnv<.5){b=mix(b,mix(vec3(.3,.42,.1),vec3(.56,.62,.22),n),smoothstep(.56,.74,p1+f)*.75);vec3 d=texture2D(uDirt,vW.xz/4.4).rgb;d=mix(vec3(.24,.17,.1),vec3(.5,.38,.24),smoothstep(.18,.82,dot(d,vec3(.33))));b=mix(b,d,smoothstep(.66,.8,p2+f)*.9);b*=.8+.42*vn(vW.xz*vec2(26.,14.));float cl=step(.965,hs(floor(vW.xz*3.1)));b=mix(b,vec3(.5,.7,.22),cl*.35);}
   else if(uEnv<1.5){vec3 d=texture2D(uDirt,vW.xz/5.2).rgb;float l=dot(d,vec3(.33));float r=sin(vW.x*1.9+vW.z*1.1+vn(vW.xz*.13)*9.)*.5+.5;b=mix(b,mix(vec3(.62,.44,.27),vec3(.93,.77,.52),smoothstep(.2,.8,l)),.55);b=mix(b,mix(vec3(.56,.34,.21),vec3(.8,.55,.35),l*1.2),smoothstep(.55,.75,p1+f)*.8);b*=1.-.12*r*(1.-smoothstep(.5,.7,p1+f));
    float cy=smoothstep(.68,.84,p2+f);vec2 cw=vec2(vn(vW.xz*.9),vn(vW.xz*1.1+9.))*.8;if(cy>.01){vec2 q=vW.xz*.62+cw,iq=floor(q),fq=fract(q);float d1=9.,d2=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=g+vec2(hs(iq+g),hs(iq+g+19.))-fq;float e=dot(o,o);if(e<d1){d2=d1;d1=e;}else if(e<d2)d2=e;}float ck=mix(smoothstep(.0,.13,sqrt(d2)-sqrt(d1)),.93,smoothstep(12.,34.,dist));b=mix(b,mix(vec3(.72,.56,.38),vec3(.88,.74,.54),l*1.3)*(.6+.4*ck),cy*.85);}}
   else if(uEnv<2.5){float w=sin(vW.x*.8-vW.z*1.3+vn(vW.xz*.17)*8.)*.5+.5;b=mix(b,vec3(.72,.8,.93),smoothstep(.4,.8,p1+f)*.55);b*=.95+.07*w;b+=step(.985,hs(floor(vW.xz*14.)))*.2;b=mix(b,vec3(.97,.98,1.),smoothstep(.6,.78,p2+f)*.8);}
   else{vec2 q=vW.xz/16.,iq=floor(q),fq=fract(q);float h=hs(iq),bd=min(min(fq.x,1.-fq.x),min(fq.y,1.-fq.y))*16.;vec2 t=fract(vW.xz/1.3),ti=floor(vW.xz/1.3);float jt=max(step(.95,t.x),step(.95,t.y))*(1.-smoothstep(18.,45.,dist));vec3 pv=mix(vec3(.6,.57,.53),vec3(.72,.69,.63),hs(ti))*(.9+.16*n)*(1.-.22*jt);
    vec3 gr=mix(vec3(.13,.3,.09),vec3(.36,.55,.18),n)*(.82+.36*vn(vW.xz*vec2(24.,13.)));b=pv;if(h<.62){b=mix(pv,gr,step(1.7,bd));b=mix(b,vec3(.8,.79,.76),step(1.4,bd)*step(bd,1.7));}}
   c=lin(b)*(.62+.45*max(dot(N0,Ls),0.));}
  else{float n=vn(vW.xz*.35)*.55+vn(vW.xz*1.9)*.3+vn(vW.xz*9.)*.15;vec3 b=mix(uGa,uGb,n);
   if(uEnv>.5&&uEnv<1.5){float r=sin(vW.x*.12+vW.z*.07+vn(vW.xz*.04)*7.)*.5+.5;b*=.9+.14*r;}
   else if(uEnv>1.5&&uEnv<2.5){b+=vec3(.02,.03,.05)*vn(vW.xz*.6)-.02;b+=step(.985,hs(floor(vW.xz*14.)))*.22;}
   else if(uEnv>2.5){float gx=step(.97,fract(vW.x/14.)),gz=step(.97,fract(vW.z/14.));b*=1.-.3*max(gx,gz);}
   c=lin(b)*(.62+.45*max(dot(N0,Ls),0.));}
  c=c/(1.+c)*1.25;c=pow(c,vec3(1./2.2));c=mix(c,fogc,smoothstep(70.*uFogK,((uEnv>1.1&&uEnv<1.4)?1000.:380.)*uFogK,dist));gl_FragColor=vec4(c,1.);return;}
 if(k>9.5){vec3 t=texture2D(uCm,vT).rgb;float gl0=step(.85,min(t.b,t.g))*step(t.r,t.b);if(uKey.y>.5){float mx=max(t.r,max(t.g,t.b)),mn=min(t.r,min(t.g,t.b)),dl=mx-mn,s=mx>0.?dl/mx:0.,h=0.;
   if(dl>0.){if(mx==t.r)h=mod((t.g-t.b)/dl,6.);else if(mx==t.g)h=(t.b-t.r)/dl+2.;else h=(t.r-t.g)/dl+4.;h/=6.;}float hd=abs(h-uKey.x);hd=min(hd,1.-hd);
   if(uKey.x>1.5?(s<.16&&mx>.85):(s>.35&&mx>.3&&hd<.05))t=uPaint*clamp(mx/.9,.45,1.12);}
  vec3 b=lin(t);float gq=step(.85,min(t.b,t.g))*step(t.r,t.b);vec3 L1=normalize(vec3(.4,1.,.55)),L2=normalize(vec3(-.7,.45,-.4));vec3 amb=mix(vec3(.09,.08,.11),vec3(.34,.33,.4),N.y*.5+.5);
  float d=max(dot(N,L1),0.)*1.2+max(dot(N,L2),0.)*.35;vec3 H=normalize(L1+V);float sp=pow(max(dot(N,H),0.),mix(60.,180.,gq))*mix(.35,1.,gq);float fr=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  vec3 col=b*(amb+d)+env(reflect(-V,N))*fr*mix(.7,1.4,gq)+vec3(sp);col=col/(1.+col)*1.25;col=pow(col,vec3(1./2.2));float a=(uGl>.5&&gl0>.5)?.4:1.;if(uRefl>.5)a*=.32*smoothstep(-1.3,-.02,vW.y);gl_FragColor=vec4(col,a);return;}
 if(k>8.9){vec3 hc=vC;float fc=abs(dot(N,V)),rim=pow(1.-fc,2.2),a=0.;vec3 c=hc;
  if(k<9.1){vec2 p=vec2(vT.x*36.+uTime*.9,vT.y*9.);float l1=abs(fract(p.x)-.5),l2=abs(fract(p.y)-.5),l3=abs(fract(p.x+p.y)-.5);
   float gl=max(smoothstep(.42,.5,l1),max(smoothstep(.43,.5,l2),smoothstep(.42,.5,l3)));float scan=smoothstep(.09,0.,abs(vT.y-fract(uTime*.3)))*.8,bs=smoothstep(.06,0.,vT.y);
   c=hc*(.3+gl*1.5+scan+bs*1.2+rim*1.3)+vec3(.5)*gl*scan;a=clamp(.05+.42*rim+.55*gl+.4*scan+.6*bs,0.,.92);}
  else if(k<9.25){float fl=.65+.35*sin(vT.x*26.-uTime*9.);a=(1.-vT.x)*(.15+.85*fc)*fl;c=hc*(1.1+.9*(1.-vT.x))+vec3(.35)*pow(fc,3.)*(1.-vT.x);}
  else{float d=length(vT*2.-1.);float rg=smoothstep(.62,.84,d)*(1.-smoothstep(.84,1.,d));a=(1.-smoothstep(.15,1.,d))*.38+rg*.6;c=hc*(.8+rg*2.);}
  if(uRefl>.5)a*=.3;gl_FragColor=vec4(min(c,vec3(1.4)),a);return;}
 if(k>7.5){float r=length(vW.xz);float ring=.5+.5*smoothstep(.0,.02,abs(fract(r*1.4)-.5)-.47);vec3 c=lin(vec3(.075,.07,.1))*mix(.75,1.,ring)+vec3(.05,.045,.07)*smoothstep(3.2,2.,r);
  float a=.78*(1.-smoothstep(3.3,3.6,r));c+=vec3(.035)*smoothstep(3.25,3.35,r)*(1.-smoothstep(3.35,3.45,r));gl_FragColor=vec4(pow(c,vec3(1./2.2)),a);return;}
 if(k>6.5){float d=length(vT*2.-1.);gl_FragColor=vec4(0.,0.,0.,.62*(1.-smoothstep(.15,1.,d)));return;}
 vec3 base=lin(k<.75?(k>.25?vC:uPaint):vC);float F0=.06,env_s=1.15,spP=90.,spS=.6,met=0.;
 if(k>.75&&k<1.5){base=k>1.2?vec3(.02,.032,.05):vec3(.012,.025,.045);F0=.08;env_s=1.1;spP=160.;spS=1.2;}
 else if(k>1.5&&k<2.5){F0=.02;env_s=.15;spP=12.;spS=.08;}
 else if(k>2.5&&k<3.5){F0=.7;env_s=1.;met=.85;spP=120.;spS=1.;}
 else if(k>4.5&&k<5.5){F0=.03;env_s=.3;spP=30.;spS=.15;}
 if(k>4.65&&k<4.75){vec2 q=vT*30.,f=fract(q);float m=mod(floor(q.x)+floor(q.y),2.);base=lin(vec3(.085,.09,.105)+vec3(.15,.16,.18)*(m>.5?f.x*(1.-abs(f.y-.5)):f.y*(1.-abs(f.x-.5))*.55));F0=.07;env_s=1.;spP=90.;spS=.8;}
 if(k>5.5&&k<6.5){vec4 t=texture2D(uTex,vT);if(t.a<.05)discard;base=lin(t.rgb);F0=.05;}
 vec3 L1=normalize(vec3(.4,1.,.55)),L2=normalize(vec3(-.7,.45,-.4)),L3=normalize(vec3(-.2,.3,1.));
 vec3 amb=mix(vec3(.08,.07,.1),vec3(.3,.29,.36),N.y*.5+.5);
 float d=max(dot(N,L1),0.)*1.25+max(dot(N,L2),0.)*.35+max(dot(N,L3),0.)*.25;
 vec3 H=normalize(L1+V),H2=normalize(L2+V);float sp=pow(max(dot(N,H),0.),spP)*spS+pow(max(dot(N,H2),0.),spP)*spS*.4;
 float fr=F0+(1.-F0)*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);
 vec3 col=base*(amb+d)*(1.-met)+env(R)*mix(vec3(1.),base*2.,met)*fr*env_s+vec3(sp);
 if(k>3.5&&k<4.5)col=base*(1.6+uGlow*1.5)+env(R)*.2;
 col=col/(1.+col)*1.25;col=pow(col,vec3(1./2.2));
 float a=(k>1.2&&k<1.5)?clamp(.46+.7*fr,.46,.92):(k>.75&&k<1.5)?(uGl>.5?clamp(.13+.75*fr,.13,.8):clamp(.3+.7*fr,.3,.9)):1.;if(uRefl>.5){a*=.32*smoothstep(-1.3,-.02,vW.y);}
 gl_FragColor=vec4(col,a);}`;
const M4={per(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]},
 mul(a,b){const o=new Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 look(e,c,u){const z=nrm(sub(e,c)),x=nrm(crs(u,z)),y=crs(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1]},
 tr(x,y,z){return[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]},ry(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},rz(a){const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},rx(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},sc(x,y,z){return[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]}};
function mount(host,sel,color,num,opt){opt=opt||{};let cv=document.createElement("canvas");cv.className="g3c";host.appendChild(cv);
 const gl=cv.getContext("webgl",{antialias:GQ.lv()<2,alpha:true,stencil:true,premultipliedAlpha:false,preserveDrawingBuffer:!!opt.keep});if(!gl){cv.remove();return null}
 gl.getExtension("OES_element_index_uint");
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const A={},U={},PQ={};let pq=-1;const useQ=l=>{l=Math.max(0,Math.min(2,l|0));if(l===pq)return;let o=PQ[l];if(!o){const pr=gl.createProgram(),fs=(l?"#define LITE\n":"")+(l>1?"#define LITE2\n":"")+FS;gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));["aP","aN","aC","aK","aT"].forEach((n,i)=>gl.bindAttribLocation(pr,i,n));gl.linkProgram(pr);o=PQ[l]={pr,U:{}};
  ["uM","uVP","uPaint","uEye","uRefl","uTime","uTex","uGlow","uCm","uDirt","uKey","uGl","uSky","uShad","uLsV","uShadF","uShA","uWet","uLs","uEnv","uGa","uGb","uFog","uSkT","uSun","uSet","uFogK","uMap","uSg","uMr","uIn","uCab","uNt","uRn","uCl","uTnt","uCr","uRich","uH","uHn","uHe"].forEach(n=>o.U[n]=gl.getUniformLocation(pr,n));["aP","aN","aC","aK","aT"].forEach((n,i)=>A[n]=i)}pq=l;gl.useProgram(o.pr);Object.assign(U,o.U);gl.uniform1i(U.uTex,0);gl.uniform1i(U.uCm,1);gl.uniform1i(U.uDirt,2);gl.uniform1i(U.uMap,3);gl.uniform1i(U.uSg,4);gl.uniform1i(U.uMr,5);gl.uniform1i(U.uIn,6);gl.uniform2f(U.uKey,0,0);gl.uniform3fv(U.uPaint,hex(color));gl.uniform1f(U.uShad,0);gl.uniform1f(U.uShadF,0);gl.uniform1f(U.uRefl,0);gl.uniform1f(U.uHn,0)};useQ(GQ.lv());
 const U32=gl.getExtension("OES_element_index_uint")||!!window.WebGL2RenderingContext&&gl instanceof WebGL2RenderingContext;const up=g=>{const mk=(d,T)=>{const b=gl.createBuffer();gl.bindBuffer(T||gl.ARRAY_BUFFER,b);gl.bufferData(T||gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
  return{p:mk(new Float32Array(g.p)),n:mk(new Float32Array(g.n)),c:mk(new Float32Array(g.c.map(x=>x==null?0:x))),k:mk(new Float32Array(g.k)),t:mk(new Float32Array(g.t)),i:mk(g.p.length>196600&&U32?new Uint32Array(g.i):new Uint16Array(g.i),gl.ELEMENT_ARRAY_BUFFER),u:g.p.length>196600&&U32,n_:g.i.length}};
 const draw=(m,M)=>{gl.uniformMatrix4fv(U.uM,false,M);[["aP",m.p,3],["aN",m.n,3],["aC",m.c,3],["aK",m.k,1],["aT",m.t,2]].forEach(([a,b,s])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(A[a]);gl.vertexAttribPointer(A[a],s,gl.FLOAT,false,0,0)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);gl.drawElements(gl.TRIANGLES,m.n_,m.u?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0)};
 /* χωρίζει ένα σταθερό κομμάτι του κόσμου σε τετράγωνα 64 m, ώστε να ζωγραφίζονται μόνο όσα βλέπει η κάμερα */
 const cells=g=>{const I=g.i,P=g.p,K=g.k,n=I.length/3;if(n<240)return null;const mk=f=>{const M=new Map();for(let t=0;t<n;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2];if(f&&(Math.abs(K[a]-20)>.05&&Math.abs(K[b]-20)>.05&&Math.abs(K[c]-20)>.05))continue;const x=(P[a*3]+P[b*3]+P[c*3])/3,z=(P[a*3+2]+P[b*3+2]+P[c*3+2])/3,k=Math.floor(x/64)*4096+Math.floor(z/64);let o=M.get(k);if(!o)M.set(k,o=[]);o.push(t)}
   const N=new Uint16Array([...M.values()].reduce((s,o)=>s+o.length*3,0)),C=[];let q=0;M.forEach(o=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y1=0;const s=q;o.forEach(t=>{for(let j=0;j<3;j++){const v=I[t*3+j];N[q++]=v;const x=P[v*3],y=P[v*3+1],z=P[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z;if(y>y1)y1=y}});C.push([s,q-s,(x0+x1)/2,(z0+z1)/2,Math.hypot(x1-x0,z1-z0)/2,y1])});const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,N,gl.STATIC_DRAW);return{b,C}};return{a:mk(0),s:mk(1)}};
 let VF=null;const setVF=(asp)=>{const c=DV.cam,q=pq,dx=c.t[0]-c.e[0],dy=c.t[1]-c.e[1],dz=c.t[2]-c.e[2],h=Math.hypot(dx,dz),l=Math.hypot(h,dy)||1,tv=Math.tan(c.fov/2)*1.12,den=h/l-Math.abs(dy)/l*tv,en=DV.env?DV.env.id:0,fk=(c.fogK||1);
   VF={x:c.e[0],z:c.e[2],all:den<.3||fk>1.02||h<.01,fx:dx/(h||1),fz:dz/(h||1),t:Math.min(6,tv*asp/Math.max(den,.3)),far:!q||(en>1.1&&en<1.4)||fk>1.02?1e9:(q>1?.66:.85)*380+6}},
  vis=(x,z,r)=>{if(!VF||VF.all)return true;const a=x-VF.x,b=z-VF.z,al=a*VF.fx+b*VF.fz;if(al<-r)return false;if(al-r>VF.far)return false;return Math.abs(a*VF.fz-b*VF.fx)<=Math.max(0,al)*VF.t+r*Math.sqrt(1+VF.t*VF.t)},
  drawC=(p,sd)=>{const c=sd?p.cl.s:p.cl.a,m=p.m;gl.uniformMatrix4fv(U.uM,false,IDM);let bd=0,s=-1,n=0;const ls=DV.ls||[.45,.8,.4],k=Math.hypot(ls[0],ls[2])/Math.max(ls[1],.45),fl=()=>{if(n){gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_SHORT,s*2);n=0}};
   for(const o of c.C){const e=sd?o[5]*k:0;if(sd&&pq===1&&Math.hypot(o[2]-VF.x,o[3]-VF.z)-o[4]>75){fl();continue}if(!vis(o[2],o[3],o[4]+e+2)){fl();continue}if(!bd){bd=1;[["aP",m.p,3],["aN",m.n,3],["aC",m.c,3],["aK",m.k,1],["aT",m.t,2]].forEach(([a,b,z])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(A[a]);gl.vertexAttribPointer(A[a],z,gl.FLOAT,false,0,0)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,c.b)}if(!n)s=o[0];n+=o[1]}fl()};
 /* υφή: αριθμός (κελί 0) + συνοδηγός (κελί 3) */
 const tc=document.createElement("canvas");tc.width=1024;tc.height=256;const x2=tc.getContext("2d");x2.fillStyle="#fff";x2.beginPath();x2.arc(128,128,120,0,7);x2.fill();x2.lineWidth=14;x2.strokeStyle="#111";x2.stroke();x2.fillStyle="#111";x2.font="bold 156px system-ui,Arial";x2.textAlign="center";x2.textBaseline="middle";x2.fillText(String(num||"7"),128,140);
 const tx=gl.createTexture(),upT=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};upT();gl.uniform1i(U.uTex,0);
 let CO=null,seat=null,hy=0,win=null,cab=null,RS=null,SM=null;const INR=!!(opt.drive||opt.seat),FPS=!INR?(opt.portrait&&opt.bust?null:"stand"):/^kick-scooter$/.test(sel.t)?"stand":/^(motorcycle|scooter|golf-cart|vendor-cart|unicycle)$/.test(sel.t)?"sit":sel.t==="go-kart"?"kart":"none",CPS=!INR?FPS:/^(kick-scooter|vendor-cart)$/.test(sel.t)?"stand":/^(motorcycle|scooter|golf-cart|go-kart|race|kart-.*)$/.test(sel.t)?"sit":"none",FUP=FPS==="stand"?LH:0,fYs=F=>{let a=1e9,b=-1e9;[F.B,F.H,F.PB,F.PH,F.LG].forEach(g=>{if(g&&g.p)for(let i=1;i<g.p.length;i+=3){const y=g.p[i];if(y<a)a=y;if(y>b)b=y}});return[a,b]},fUp=(F,ps)=>F&&{ys:opt.portrait?fYs(F):null,b:up(F.B),h:up(F.H),pb:up(F.PB),ph:up(F.PH),l:F.LG?up(F.LG):null,up:INR&&ps==="stand"?LH-.09:0};if(opt.co){CO=fUp(figure(opt.co,INR,opt.dr?CPS:FPS),opt.dr?CPS:FPS)}let DR=null;if(opt.dr){DR=fUp(figure(opt.dr,INR,FPS),FPS)}if(DR&&!CO){CO=DR;DR=null}
 const isG=GLBT[sel.t]!=null,SC=2.1*({"kick-scooter":.7,unicycle:.8}[sel.t]||1),FX={},st={live:true};let ready=!isG,GP=[];/* ρόδες ανά όχημα (βλ. wheelGeo): TYK = ελαστικό ή null για τις αρχικές */
  let TYK=null,tyLift=0;try{const u=!opt.sprite&&typeof upCfg==="function"&&upTy(sel.t)?upCfg(sel.t):null;TYK=u?u.ty:null}catch(e){}
  const WST=typeof WHST==="object"&&WHST[sel.t]||null,WGC={},CALC={"sedan-sports":[.85,.1,.1],"q-sport":[.95,.78,.1],"hatchback-sports":[.85,.1,.1],race:[.85,.1,.1],"suv-luxury":[.75,.6,.3],sedan:[.45,.47,.52],suv:[.45,.47,.52],truck:[.8,.3,.1]}[sel.t]||null,
   wBox=(P,ax)=>{let r=0,a0=1e9,a1=-1e9;const o=ax===0?[1,2]:[0,1];for(let i=0;i<P.length;i+=3){r=Math.max(r,Math.abs(P[i+o[0]]),Math.abs(P[i+o[1]]));a0=Math.min(a0,P[i+ax]);a1=Math.max(a1,P[i+ax])}return{r,a0,a1}},
   /* o: {r,w,out,sg,ax,both}: μεγέθη της αρχικής ρόδας. rm: μικρότερη ακτίνα του οχήματος */
   wMake=(o,rm)=>{const g=WST==="farm"?(TYK==="off"?.06:0):{off:.13,wet:.02,slick:.02}[TYK]||0,R=o.r+(o.sp?0:g*rm),wb=Math.min(o.w,o.r*(o.both?9:WST==="wood"?.62:.92)),W=wb*(o.sp?.92:{off:1.1,wet:.98,slick:o.both?1.05:1.2}[TYK]||.92),k=[R,W,o.sg,o.ax,o.both].map(v=>typeof v==="number"?v.toFixed(3):v).join()+TYK,cx=o.both?0:(o.out+(W-wb)*.55-W/2)*o.sg,
     q=WGC[k]||(WGC[k]={m:up(wheelGeo(Geo,R,W,TYK,WST,o.sg,o.ax,o.both)),c:CALC&&!o.sp?up(wheelGeo(Geo,R,W,TYK,WST,o.sg,o.ax,0,CALC)):null});return{m:q.m,c:q.c,T:o.ax===0?M4.tr(cx,0,0):M4.tr(0,0,cx),g:R-o.r}},
   wGP=()=>{tyLift=0;GP.forEach(p=>p.nw=null);if(!TYK||!WST)return;const L=GP.filter(p=>p.wo);if(!L.length)return;const rm=Math.min(...L.map(p=>p.wo[0].r));L.forEach(p=>{p.nw=p.wo.map(o=>wMake(o,rm));if(!p.wo[0].sp)tyLift=Math.max(tyLift,p.nw[0].g*SC)})},
   wWH=()=>{wh.forEach(o=>{o.nw=null;if(!TYK||!WST)return;const b=wBox(o.w.g.p,2),sg=o.w.z>0?1:-1;o.nw=wMake({r:b.r,w:b.a1-b.a0,out:Math.max(b.a1,-b.a0),sg,ax:2},b.r);tyLift=Math.max(tyLift,o.nw.g)})},tyre=k=>{Object.keys(WGC).forEach(q=>{delBuf(WGC[q].m);if(WGC[q].c)delBuf(WGC[q].c);delete WGC[q]});TYK=k||null;wGP();wWH()};
 const car=isG?{g:new Geo(),wheels:[],fx:{},T:{L:4.2,W:1.9},hover:false}:build(sel);if(!isG){seat=[(car.T.cf+car.T.cr)/2,car.T.roof-.3];win={y0:car.T.belt+.02,y1:car.T.roof-.03,xc:(car.T.cf+car.T.cr)/2}}let body=up(car.g);const wh=car.wheels.map(w=>({m:up(w.g),w})),fl=new Geo();
 gl.uniform1i(U.uCm,1);{const dt=gl.createTexture(),im=new Image(),put=(w,src)=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,dt);if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([158,113,74,255]));if(src){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.activeTexture(gl.TEXTURE0)};put(1);gl.uniform1i(U.uDirt,2);im.onload=()=>{if(!gl.isContextLost())put(0,im)};im.src="img/dirt.webp"}gl.uniform2f(U.uKey,0,0);
 if(isG)Promise.all([loadGLB(carMdl(sel.t,sel.a)),cmapImg(sel.t)]).then(([parts,im])=>{if(!st.live)return;const ct=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,ct);PTX=ct;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);
  GP=parts.map(pt=>({gls:pt.glass,m:up(pt.g),M:M4.mul(M4.sc(SC,SC,SC),pt.M),wheel:pt.wheel,spin:pt.spin,fr:/^trk\d/.test(pt.name)?+pt.name[3]:null}));if(TYK&&WST){GP.forEach((p,i)=>{const pt=parts[i];if(!pt.wheel)return;const sp=!pt.spin,b=wBox(pt.g.p,sp?2:0),w=b.a1-b.a0,sg=sp?((b.a0+b.a1)<0?-1:1):(p.M[14]*p.M[2]>0?1:-1);p.wo=w>b.r*3.5?[1,-1].map(q=>({r:b.r,w:b.r*.95,out:q>0?b.a1:-b.a0,sg:q,ax:0})):[{r:b.r,w,out:sg>0?b.a1:-b.a0,sg,ax:sp?2:0,sp}]});
    /* ρόδες κολλημένες στο αμάξωμα: τις κόβουμε και βάζουμε δικές μας, που γυρίζουν */
    const BK=WHBK[sel.t];if(BK){const RM=[0,0,-1,0,0,1,0,0,1,0,0,0];parts.forEach((pt,n)=>{const P=pt.g.p,I=pt.g.i,Q=[];for(let i=0;i<P.length;i+=3)Q.push(tp(pt.M,[P[i],P[i+1],P[i+2]]));const inn=(v,b)=>Math.hypot(Q[v][0]-b[0],Q[v][1]-b[1])<b[3]*1.03&&Math.abs(Q[v][2]-b[2])<b[4]/2+.012,J=[];for(let i=0;i<I.length;i+=3)if(!BK.some(b=>inn(I[i],b)&&inn(I[i+1],b)&&inn(I[i+2],b)))J.push(I[i],I[i+1],I[i+2]);const g=new Geo();g.p=P;g.n=pt.g.n;g.c=pt.g.c;g.k=pt.g.k;g.t=pt.g.t;g.i=J;GP[n].m=up(g)});
     BK.forEach(b=>{const both=Math.abs(b[2])<.02,sg=b[2]>0?-1:1;GP.push({m:null,M:M4.mul(M4.sc(SC,SC,SC),RM.concat([b[0],b[1],b[2],1])),wheel:true,spin:true,fr:null,wo:[{r:b[3],w:b[4],out:b[4]/2,sg,ax:0,both}]})})}}wGP();let cm=null;try{const cc=document.createElement('canvas');cc.width=im.naturalWidth;cc.height=im.naturalHeight;const c2=cc.getContext('2d');c2.drawImage(im,0,0);cm={w:cc.width,h:cc.height,d:c2.getImageData(0,0,cc.width,cc.height).data}}catch(e){}const ac=glbAcc(parts,opt.sprite?{a:[],nonum:1}:sel,SC,(opt.co||opt.dr)?cm:null);win=ac.win;body=up(ac.g);Object.keys(ac.fx).forEach(k=>FX[k]=ac.fx[k].map(o=>Object.assign({m:up(o.g)},o)));
  seat=ac.seat;cab=glsCab(parts,SC);car.T.L=ac.bb.x1-ac.bb.x0;car.T.W=ac.bb.z1*2;car.bb=ac.bb;ready=true;if(!opt.dist)st.dist*=Math.max(.95,car.T.L/4.9,(ac.bb.y1-ac.bb.y0)/2.3);try{opt.onReady&&opt.onReady(ac.bb)}catch(e){}}).catch(()=>{try{opt.onFail&&opt.onFail()}catch(e){}});
 const S=3.6;quad(fl,[-S,0,-S],[S,0,-S],[S,0,S],[-S,0,S],[0,1,0],[0,0,0],8);const floor=up(fl);
 const bl=new Geo(),bw=2.6,bd=1.35;quad(bl,[-bw,.004,-bd],[bw,.004,-bd],[bw,.004,bd],[-bw,.004,bd],[0,1,0],[0,0,0],7,[[0,0],[1,0],[1,1],[0,1]]);const blob=up(bl);
 Object.keys(car.fx).forEach(k=>FX[k]=car.fx[k].map(o=>Object.assign({m:up(o.g)},o,o.glow?{mg:up(o.glow)}:{})));
 const DV=opt.drive||null;let DVP=[],DVS=null,DVQ=null;const XB={},XL=[];const delBuf=m=>{[m.p,m.n,m.c,m.k,m.t,m.i].forEach(b=>gl.deleteBuffer(b))},IDM=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 if(DV&&DV.ow){const mt=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,mt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,2048,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,DV.ow.tex);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]));{const nt=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,nt);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,DV.ow.sign);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}gl.activeTexture(gl.TEXTURE0);DV.ow.ready({up,del:delBuf})}
 if(DV){DVP=DV.parts.map(p=>({m:up(p.g),sky:p.sky,src:p,cl:p.sky||p.mv||p.M?null:cells(p.g)}));const qg=new Geo();quad(qg,[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0],[0,0,1],[.8,.8,.8],25.25,[[0,0],[1,0],[1,1],[0,1]]);DVQ=up(qg);DV.ft=16;DV.t0=0;DV.len=isG?0:(car.T.L||4.2)}
 let PTX=null;const TRK=[];const rebindP=()=>{if(PTX){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,PTX);gl.activeTexture(gl.TEXTURE0)}};
 if(DV&&DV.traffic!==false){["taxi","sedan","suv","van","police","delivery","ambulance"]/*TRKL*/.forEach(t=>{const o={t,ready:false,p:[],tex:null};TRK.push(o);
  Promise.all([loadGLB(t),cmapImg(t)]).then(([parts,im])=>{if(!st.live)return;const tx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);
   o.tex=tx;o.p=parts.map(pt=>({m:up(pt.g),M:M4.mul(M4.sc(2.1,2.1,2.1),pt.M),wheel:pt.wheel,spin:pt.spin}));o.ready=true;rebindP()}).catch(()=>{})})}
 /* multiplayer: το όχημα του άλλου παίκτη, με τα αξεσουάρ του */
 const VC={};const vehFor=v=>{const key=v.t+"|"+v.a.join();if(VC[key])return VC[key];const o=VC[key]={t:v.t,ready:false,p:[],tex:null};
  if(GLBT[v.t]==null){try{const b=build({t:v.t,a:v.a});o.body=up(b.g);o.wheels=b.wheels.map(w=>({m:up(w.g),w}));o.built=o.ready=true;rebindP()}catch(e){}return o}
  const k=2.1*({"kick-scooter":.7,unicycle:.8}[v.t]||1);
  Promise.all([loadGLB(carMdl(v.t,v.a)),cmapImg(v.t)]).then(([parts,im])=>{if(!st.live)return;const tx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0);
   o.tex=tx;o.p=parts.map(pt=>({m:up(pt.g),M:M4.mul(M4.sc(k,k,k),pt.M),wheel:pt.wheel,spin:pt.spin}));try{const ac=glbAcc(parts,{t:v.t,a:v.a,nonum:1},k,null);if(ac.g.i.length)o.acc=up(ac.g)}catch(e){}o.ready=true;rebindP()}).catch(()=>{});return o};
 const drawTr=(c,M)=>{const v=c.veh;if(!v&&!TRK.length)return;const o=v?vehFor(v):TRK[(c.ty|0)%TRK.length];
  if(o&&o.ready&&o.built){gl.uniform2f(U.uKey,0,0);draw(o.body,M);o.wheels.forEach(({m,w})=>draw(m,M4.mul(M,M4.mul(M4.tr(w.x,w.y,w.z),M4.rz(-wa)))));return}if(!o||!o.ready)return;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,o.tex);gl.activeTexture(gl.TEXTURE0);
  const k=GLBT[o.t];o.p.forEach(p=>{gl.uniform2f(U.uKey,k>=0?k:0,!p.wheel&&k>=0?1:0);draw(p.m,M4.mul(M,p.spin?M4.mul(p.M,M4.rx(wa)):p.M))});if(o.acc){gl.uniform2f(U.uKey,0,0);draw(o.acc,M)}};
 const drawWorld=()=>{const E=DV.cam.e;{let ev=DV.env||{id:0,ga:[.1,.28,.07],gb:[.3,.5,.14],fog:[.74,.86,.97],skt:[.2,.43,.86],sun:[1,.85,.55]};if(DV.ss)ev=Object.assign({},ev,{fog:[1,.63,.38],skt:[.4,.27,.6],sun:[1,.82,.46]});const PL=DV.pal,SQ=DV.storm||0;if(PL)ev=Object.assign({},ev,{fog:PL.fog,skt:PL.skt,sun:PL.sun});if(SQ>.004){const d=ev.id>1.5?[.9,.92,.95]:[.86,.68,.44],mx=(a,k)=>a.map((v,q)=>v+(d[q]-v)*k);ev=Object.assign({},ev,{fog:mx(ev.fog,SQ),skt:mx(ev.skt,SQ*.9),sun:ev.sun.map(v=>v*(1-SQ*.8))})}gl.uniform1f(U.uSet,DV.ss||(PL&&PL.set)?1:0);gl.uniform1f(U.uEnv,ev.id);gl.uniform3fv(U.uGa,ev.ga);gl.uniform3fv(U.uGb,ev.gb);gl.uniform3fv(U.uFog,ev.fog);{const f=DV.cam.fogK||1;gl.uniform1f(U.uFogK,f>1.01?f:(pq>1?.66:pq?.85:1)*(PL?PL.fk:1)*(1-SQ*.76))}gl.uniform3fv(U.uSkT,ev.skt);gl.uniform3fv(U.uSun,ev.sun);const ls=DV.ls||[.45,.8,.4];gl.uniform3fv(U.uLs,ls);gl.uniform3fv(U.uLsV,[ls[0],Math.max(ls[1],.45),ls[2]]);gl.uniform1f(U.uWet,DV.wet||0);gl.uniform1f(U.uRich,DV.rich||0);gl.uniform1f(U.uNt,DV.nt||0);gl.uniform1f(U.uRn,DV.rain||0);gl.uniform1f(U.uCl,DV.cloud||0);const tn=PL&&PL.tint;gl.uniform4f(U.uTnt,tn?tn[0]:1,tn?tn[1]:1,tn?tn[2]:1,tn?(PL.night?2:1):0);if(DV.nt>.3)gl.uniform4f(U.uCr,DV.s.x,DV.s.z,Math.sin(DV.s.h),Math.cos(DV.s.h))}gl.depthMask(false);DVP.forEach(p=>{if(p.sky)draw(p.m,M4.tr(E[0],E[1],E[2]))});gl.depthMask(true);if(DV.refl)DV.refl();DVP.forEach(p=>{if(!p.sky&&!p.src.off){if(p.cl&&!p.src.M)drawC(p,0);else draw(p.m,p.src.M||IDM)}});if(DV.ow)DV.ow.draw(0,{draw,vis,up,del:delBuf,ID:IDM,q:pq,rich:v=>gl.uniform1f(U.uRich,v)});
  if(DV.skid){if(DV.skid.dirty){DV.skid.dirty=false;if(DVS){delBuf(DVS);DVS=null}if(DV.skid.g.i.length)DVS=up(DV.skid.g)}if(DVS){gl.depthMask(false);draw(DVS,IDM);gl.depthMask(true)}}};
 const shadowPass=()=>{gl.uniform1f(U.uShad,1);gl.uniform1f(U.uShadF,1);gl.uniform1f(U.uShA,DV.sha==null?.34:DV.sha);gl.enable(gl.STENCIL_TEST);gl.clearStencil(0);gl.clear(gl.STENCIL_BUFFER_BIT);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.depthMask(false);
  DVP.forEach(p=>{if(!p.sky&&!p.src.off){if(p.cl&&!p.src.M)drawC(p,1);else if(pq<1)draw(p.m,p.src.M||IDM)}});if(DV.ow)DV.ow.draw(1,{draw,vis,up,del:delBuf,ID:IDM,q:pq,rich:v=>gl.uniform1f(U.uRich,v)});XL.forEach(([m,M])=>draw(m,M));gl.depthMask(true);gl.disable(gl.STENCIL_TEST);gl.uniform1f(U.uShad,0);gl.uniform1f(U.uShadF,0)};
 const drawHal=mir=>{if(!DV.halos||!DV.halos.length)return;gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ZERO,gl.ONE);const E=DV.cam.e;for(const q of DV.halos){if(mir&&q.f)continue;if(VF&&!vis(q.x,q.z,q.r+2))continue;gl.uniform1f(U.uGlow,q.a*(mir?1.25:1));gl.uniform3fv(U.uPaint,q.c);draw(DVQ,q.f?M4.mul(M4.tr(q.x,.05,q.z),M4.mul(M4.rx(-Math.PI/2),M4.sc(q.r,q.r,1))):M4.mul(M4.tr(q.x,mir?-q.y:q.y,q.z),M4.mul(M4.ry(Math.atan2(E[0]-q.x,E[2]-q.z)),M4.sc(q.r*(mir?.75:1),q.r*(mir?2.6:1),q.r))))}gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(U.uGlow,0);gl.uniform3fv(U.uPaint,hex(color));gl.depthMask(true)};
 const drawPuffs=()=>{if(!DV.puffs||!DV.puffs.length)return;gl.depthMask(false);const E=DV.cam.e;DV.puffs.forEach(q=>{gl.uniform1f(U.uGlow,q.a);gl.uniform3fv(U.uPaint,q.c||[.8,.8,.8]);draw(DVQ,M4.mul(M4.tr(q.x,q.y,q.z),M4.mul(M4.ry(Math.atan2(E[0]-q.x,E[2]-q.z)),M4.sc(q.r,q.r,q.r))))});gl.uniform1f(U.uGlow,0);gl.uniform3fv(U.uPaint,hex(color));gl.depthMask(true)};
 gl.uniform3fv(U.uPaint,hex(color));gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 Object.assign(st,{yaw:opt.yaw!=null?opt.yaw:-.65,pitch:.2,dist:opt.dist?opt.dist*(opt.portrait&&FUP?1.33:1):(host.clientWidth/Math.max(host.clientHeight,1)<1.6?8.4:7.3),vy:0,idle:0,spin:0,glow:0,drag:null});
 const P=new Map();
 const pd=e=>{cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);st.drag={x:e.clientX,y:e.clientY,t:performance.now(),m:0};st.idle=0};
 const pm=e=>{if(!P.has(e.pointerId))return;const pr0=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size>=2){const v=[...P.values()],dn=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(st.pd)st.dist=Math.max(opt.minD||5.2,Math.min((opt.maxD||12)*(opt.portrait&&FUP?1.35:1),st.dist*st.pd/dn));st.pd=dn;return}
  const dx=e.clientX-pr0[0],dy=e.clientY-pr0[1];st.yaw-=dx*.011;st.pitch=Math.max(-.02,Math.min(.75,st.pitch+dy*.006));st.vy=-dx*.011;if(st.drag)st.drag.m+=Math.abs(dx)+Math.abs(dy);st.idle=0};
 const pu=e=>{P.delete(e.pointerId);st.pd=0;if(st.drag&&st.drag.m<6&&performance.now()-st.drag.t<350){st.glow=1;st.spin=1;try{opt.onTap&&opt.onTap()}catch(x){}}st.drag=null};
 cv.addEventListener("pointerdown",pd);cv.addEventListener("pointermove",pm);cv.addEventListener("pointerup",pu);cv.addEventListener("pointercancel",pu);
 cv.addEventListener("wheel",e=>{e.preventDefault();st.dist=Math.max(opt.minD||5.2,Math.min((opt.maxD||12)*(opt.portrait&&FUP?1.35:1),st.dist*(1+Math.sign(e.deltaY)*.08)))},{passive:false});
 let last=performance.now(),wa=0;const fs=()=>(opt.co||opt.dr)?(DV&&sel.t==="golf-cart"?.74:win&&!opt.portrait?Math.max(.55,Math.min(.85,(win.y1-win.y0)*(win.xc!==undefined&&!win.x0?1.9:1.2))):opt.fsc||(car.bb?Math.max(.9,Math.min(1.5,(car.bb.x1-car.bb.x0)/4.2)):Math.max(.9,Math.min(1.25,car.T.L/4.4)))):1;
  let trkP=0,trkL=0;
 /* βάθρο: opt.pod = [{key,dr,k}] με τη σειρά τερματισμού. Θέσεις: 1ος στη μέση, 2ος αριστερά, 3ος δεξιά, 4ος κάτω δεξιά */
 const PDP=[[0,.62],[1.02,.4],[-1.02,.24],[-1.98,.05]],PDC=["#f2b92e","#c3ccdb","#cf8246","#4a5b86"],PO={},PB3=[],PCF=[];
 let TEAR=null,POOL=null;const up_=up,podDraw=t=>{if(!PB3.length){PDP.forEach(([z,h],i)=>{const g=new Geo(),c=hex(PDC[i]),d=c.map(v=>v*.62);if(i<3){box(g,0,h/2-.03,z,.94,h-.06,.96,d,2);box(g,0,h-.035,z,.98,.07,1,c,3);box(g,.476,h/2-.03,z,.012,h-.12,.84,[.08,.1,.2],.5)}else{cyl(g,[0,0,z],[0,h,z],.46,.43,c,2,28);const R=[...Array(28)].map((_,j)=>[Math.cos(-j/28*6.2832)*.43,h,z+Math.sin(-j/28*6.2832)*.43]);FK.face(g,R,[0,1,0],c)}PB3.push(up(g))});
   ["#ffc857","#19e6c1","#ff5a5f","#5fa8ff","#c29bff"].forEach(c=>{const g=new Geo();box(g,0,0,0,.1,.01,.065,hex(c),2);PCF.push(up(g))})}
  const L=opt.pod;PB3.forEach((m,i)=>{if(i<3||opt.podN>3)draw(m,IDM)});
  L.forEach((o,i)=>{if(i>3)return;const id="pod-"+o.key+i;let q=PO[id];if(!q){FIG["_pod"]=drvFig({...o.dr,arm:i===3?3:i===0?2:1,med:i<3?i+1:0});const F=figure("_pod",0,i===3?"kneel":"stand");q=PO[id]={b:up(F.B),h:up(F.H),pb:up(F.PB),l:F.LG?up(F.LG):null,t0:t}}
   const[z,h]=PDP[i],a=Math.min(1,(t-q.t0)/.55),e=1+2.2*Math.pow(a-1,3)+1.2*Math.pow(a-1,2),S=Math.max(.001,.98*e),j=i===0?Math.abs(Math.sin(t*4.2))*.09:Math.abs(Math.sin(t*3+i*1.7))*.018,ry=Math.sin(t*1.3+i*2)*.13+(z?-z*.12:0);let M=M4.mul(M4.tr(0,h+(LH+.005)*S+j,z),M4.mul(M4.ry(ry),M4.sc(S,S,S))),Mh=M4.mul(M,M4.mul(M4.tr(0,.42,0),M4.mul(M4.ry(Math.sin(t*1.7+i)*.22),M4.tr(0,-.42,0))));
   /* ο 4ος: στα γόνατα, σκυφτός, με αναφιλητά και δάκρυα */
   if(i===3){const sob=Math.sin(t*9)*.012*(Math.sin(t*1.1)>-.3?1:.2),up=.275*S+h;M=M4.mul(M4.tr(0,up+sob,z),M4.mul(M4.ry(-.02),M4.sc(S,S,S)));const Mt=M4.mul(M,M4.rz(-.1+sob*2));Mh=M4.mul(Mt,M4.mul(M4.tr(0,.42,0),M4.mul(M4.mul(M4.ry(Math.sin(t*1.4)*.16),M4.rz(-.16+Math.sin(t*2.2)*.03)),M4.tr(0,-.42,0))));
    if(!TEAR){const g=new Geo();sphere(g,0,0,0,.024,.034,.024,[.35,.75,1],4,8);sphere(g,0,.032,0,.011,.022,.011,[.35,.75,1],4,6);TEAR=up_(g);const p=new Geo();cyl(p,[0,0,0],[0,.004,0],.2,.19,[.35,.7,.95],4,24);const R=[...Array(24)].map((_,j)=>[Math.cos(-j/24*6.2832)*.19,.004,Math.sin(-j/24*6.2832)*.19]);FK.face(p,R,[0,1,0],[.45,.78,1],4);POOL=up_(p)}
    gl.depthMask(false);draw(blob,M4.mul(M4.tr(0,h+.006,z),M4.sc(.24,1,.42)));gl.depthMask(true);draw(q.b,Mt);draw(q.h,Mh);draw(q.pb,Mt);if(q.l)draw(q.l,M);
    const gr=Math.min(1,(t-q.t0)/9);draw(POOL,M4.mul(M4.tr(.3,h+.008,z),M4.sc(.35+.55*gr,1,.45+.8*gr)));
    for(let k=0;k<10;k++){const s1=k&1?1:-1,u=(t*1.15+k*.1+(k&1)*.05)%1,x=.3+u*.22,y=.66+u*.5-u*u*1.45,zz=s1*(.13+u*(.2+.05*(k%3)));if(y<-.22)continue;draw(TEAR,M4.mul(M,M4.mul(M4.tr(x,y,zz),M4.mul(M4.rx(-s1*u*.9),M4.sc(1,1,1)))))}
    return}
   gl.depthMask(false);draw(blob,M4.mul(M4.tr(0,h+.006,z),M4.sc(.2,1,.4)));gl.depthMask(true);draw(q.b,M);draw(q.h,Mh);draw(q.pb,M);if(q.l)draw(q.l,M)});
  if(L.length)for(let k=0;k<45;k++){const r=Math.sin(k*78.233)*43758.5,u=r-Math.floor(r),w=(k*.6180339)%1,f=1-((t*(.13+.09*u)+w)%1);draw(PCF[k%5],M4.mul(M4.tr(-.5+1.3*((k*.414)%1),f*2.9,(u-.5)*4.4+Math.sin(t*1.5+k)*.12),M4.mul(M4.ry(t*2+k),M4.rx(t*(2.4+u*2)+k))))}};
 function frame(now){try{frameStep(now)}catch(e){if(!st.live)return;try{DV&&DV.err&&DV.err(e)}catch(_){}requestAnimationFrame(frame)}}
 /* αν η συσκευή κόψει τα γραφικά (συμβαίνει σε iPhone), το λέμε αντί να μένει παγωμένη η εικόνα */
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();if(st.live&&DV&&DV.lost)DV.lost()});
 let mrT=null,mrN=0,inT=null;function frameStep(now){if(!st.live)return;if(!opt.sprite&&!document.body.contains(cv)){destroy();return}
  if(DV&&DV.hold){requestAnimationFrame(frame);return}
  const raw=now-last,dt=Math.min(.05,raw/1000);last=now;const t=now/1000;if(DV){DV.ft=DV.ft*.93+raw*.07;if(now-DV.t0>1200){DV.t0=now;const rl=[.7,.6,.45][pq];if(DV.ft>27&&DV.rs>rl){DV.dn=(DV.dn||0)+1;DV.up=0;if(DV.dn>=3){DV.rs=Math.max(rl,DV.rs-.1);DV.dn=0}}else if(DV.ft<13&&DV.rs<DV.rsMax){DV.up=(DV.up||0)+1;DV.dn=0;if(DV.up>=8){DV.rs=Math.min(DV.rsMax,DV.rs+.05);DV.up=0}}else{DV.dn=0;DV.up=0}}DV.tick(dt)}if(CO){let tg=opt.sprite?(opt.hyS||.2):DV?-DV.s.steer*.7:st.yaw-Math.PI/2;tg=Math.atan2(Math.sin(tg),Math.cos(tg));tg=Math.max(-1.25,Math.min(1.25,tg));hy+=(tg-hy)*Math.min(1,dt*6)}
  {const q=DV?DV.q|0:GQ.lv();if(q!==pq)useQ(q)}if(DV&&pq>1&&DV.rs>.75)DV.rs=.75;
  const dpr=Math.min(DV||!pq?2:pq>1?1.25:1.6,window.devicePixelRatio||1)*(DV?DV.rs:1),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  if(!st.drag){st.idle+=dt;st.yaw+=st.vy;st.vy*=.92;if(st.idle>2.2&&!opt.still)st.yaw+=dt*.32*Math.min(1,(st.idle-2.2))}
  {const d=wa-trkL;trkP+=Math.sign(d)*Math.min(Math.abs(d)*.35,.5);trkL=wa}st.glow=Math.max(0,st.glow-dt*.8);st.spin=Math.max(0,st.spin-dt*.45);wa=DV?DV.s.spin:wa+dt*(.6+st.spin*14);
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(opt.sprite){st.yaw=opt.yawS||0;st.pitch=opt.pitchS||.04;st.dist=40}
  if(CO&&seat&&!st.fr&&ready){st.fr=1;if(!opt.portrait&&!opt.sprite&&!opt.dist)st.dist*=1.2}
  const PD=opt.portrait&&FUP&&CO&&CO.ys&&seat;if(PD&&!st.pf&&H>20){st.pf=1;const h=(CO.ys[1]-CO.ys[0])*fs();st.ph=h;st.dist=Math.max(opt.minD||1.8,Math.min(opt.maxD||4.8,h*1.93/Math.min(1,W/H*1.25)))}
  const tg=st.tg?st.tg:PD?[0,st.ph*.47,0]:opt.portrait&&seat?[seat[0],seat[1]+.3+(opt.pty||.72)+(FUP?.17:0),0]:[CO&&!opt.portrait&&!opt.sprite&&0,opt.sprite?(opt.ty||.9):(st.ty||.62),0],e=[tg[0]+st.dist*Math.cos(st.pitch)*Math.sin(st.yaw),tg[1]+st.dist*Math.sin(st.pitch)+.25,tg[2]+st.dist*Math.cos(st.pitch)*Math.cos(st.yaw)];
  const hl=(DV&&DV.H)?q=>[q[0],q[1]+DV.H(q[0],q[2]),q[2]]:q=>q;if(DV&&DV.hill){const u=new Float32Array(24);DV.hill.forEach((k,i)=>u.set([k[0],k[1],1/(2*k[2]*k[2]),k[3]],i*4));gl.uniform4fv(U.uH,u);gl.uniform1f(U.uHn,1);gl.uniform1f(U.uHe,DV.H(DV.cam.e[0],DV.cam.e[2]))}
  const VP=M4.mul(M4.per(DV?DV.cam.fov:opt.sprite?(opt.fov||.16):.62,W/Math.max(H,1),DV?(DV.cam.near||.5):.1,DV?(DV.cam.far||700):60),M4.look(DV?hl(DV.cam.e):e,DV?hl(DV.cam.t):tg,DV&&DV.cam.up||[0,1,0]));gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3fv(U.uEye,DV?DV.cam.e:e);gl.uniform1f(U.uSky,DV?1:0);gl.uniform1f(U.uTime,t);gl.uniform1f(U.uGlow,st.glow);gl.uniform1f(U.uGl,0);
  if(opt.pod&&opt.onLab)opt.onLab(PDP.map(([z,h])=>{const p=[.49,h*.5,z,1],q=r=>VP[r]*p[0]+VP[4+r]*p[1]+VP[8+r]*p[2]+VP[12+r],w=q(3);return[(q(0)/w*.5+.5)*W,(.5-q(1)/w*.5)*H]}),H/st.dist);
  const mgl=(sel.a||[]).indexOf("maglev")>=0,lift=(car.hover?.32+Math.sin(t*2)*.07:0)+(mgl?.15+Math.sin(t*2.2)*.025:0),ROOT=DV?M4.mul(M4.tr(DV.s.x,DV.s.y+lift,DV.s.z),M4.mul(M4.ry(DV.s.h-Math.PI/2),M4.mul(M4.rz(DV.s.pitch),M4.rx(DV.s.roll)))):M4.tr(0,lift,0);
  const scene=(mir,GB)=>{const B0=GB||(mir?M4.mul(M4.sc(1,-1,1),ROOT):ROOT),B=tyLift?M4.mul(B0,M4.tr(0,tyLift,0)):B0;
   if(opt.pod){podDraw(t);return}
   if(CO&&seat&&ready&&!GB){const inn=DV||opt.seat,out=!opt.portrait&&!inn,F0=out?.9:opt.portrait?fs():1,jy=Math.sin(t*2.6)*.015+(st.glow>0?Math.sin((1-st.glow)*Math.PI*3)*.1*st.glow:0),gy=car.bb?car.bb.y0:0,Bg=mir?M4.sc(1,-1,1):M4.tr(0,0,0),zs=car.bb?car.bb.z1:(car.T.W||1.9)/2,ox=PD?0:out?(car.bb?(car.bb.x0+car.bb.x1)/2+(car.bb.x1-car.bb.x0)*.15:0):seat[0];
    if(inn&&!RS)RS=raceSeats(sel,car,seat,cab,fs());const wob=Math.sin(t*2.6)*.012;
    const one=(X,p,F,b,mr)=>{if(!X||!p)return;const Mo=M4.mul(b,M4.mul(M4.tr(p[0],p[1]+(X.up||0)*F,p[2]),M4.sc(F,F,mr?-F:F))),Mh=M4.mul(Mo,M4.mul(M4.tr(0,.42,0),M4.mul(M4.ry(mr?-hy:hy),M4.tr(0,-.42,0))));draw(X.b,Mo);draw(X.h,Mh);draw(X.pb,Mo);draw(X.ph,Mh);if(X.l)draw(X.l,Mo)};
    if(inn){const D=DR||CO,C=DR?CO:null;one(D,[RS.d[0],RS.d[1]+wob,RS.d[2]],RS.F,B);if(C&&RS.c)one(C,[RS.c[0],RS.c[1]+wob*.8,RS.c[2]],RS.F,B,RS.cab)}
    else{const zc=DR?.58:0,oy=PD?.004-CO.ys[0]*F0:(out?gy+jy:seat[1]+.3)+(FUP?FUP*F0:0),pz=z=>[ox+(out?z*.85:0),oy,out?zs+.62:0];const u0=CO.up;CO.up=0;one(CO,pz(-zc),F0,out?Bg:B);CO.up=u0;if(DR){const u1=DR.up;DR.up=0;one(DR,pz(zc),F0,out?Bg:B);DR.up=u1}}}
   if(opt.portrait)return;
   if(ready&&!RS&&(cab||DV||opt.seat)){RS=raceSeats(sel,car,seat,cab,fs());if(RS.cab)SM=up(seatGeo(RS))}if(SM&&!GB)draw(SM,B);
   [0,1].forEach(pass=>GP.forEach(p=>{if(!!p.gls!==!!pass)return;if(p.fr!=null&&p.fr!==((Math.floor(trkP)%8)+8)%8)return;gl.uniform2f(U.uKey,GLBT[sel.t]>=0?GLBT[sel.t]:0,!p.wheel&&GLBT[sel.t]>=0?1:0);const M=p.spin?M4.mul(p.M,M4.rx(wa)):p.M;if(p.nw){gl.uniform2f(U.uKey,0,0);const up0=p.wo[0].sp?0:p.nw[0].g*SC-tyLift,C=up0?M4.mul(B,M4.tr(0,up0,0)):B;p.nw.forEach(q=>{draw(q.m,M4.mul(C,M4.mul(M,q.T)));if(q.c)draw(q.c,M4.mul(C,M4.mul(p.M,q.T)))})}else if(p.m)draw(p.m,M4.mul(B,M))}));gl.uniform2f(U.uKey,0,0);draw(body,B);
   wh.forEach(o=>{const{m,w}=o,A=M4.mul(M4.tr(w.x,w.y,w.z),DV&&w.x>0?M4.ry(-DV.s.steer*.5):IDM);if(o.nw===undefined)wWH();if(o.nw){draw(o.nw.m,M4.mul(B,M4.mul(A,M4.mul(M4.rz(-wa),o.nw.T))));return}draw(m,M4.mul(B,M4.mul(A,M4.rz(-wa))))});
   if(FX.wings)FX.wings.forEach(o=>draw(o.m,M4.mul(B,M4.mul(M4.tr(o.x,o.y,o.z),(o.s<0?M4.mul(M4.sc(1,1,-1),M4.rx(-(1.0+Math.sin(t*5)*.35))):M4.rx(-(1.0+Math.sin(t*5)*.35)))))));
   if(FX.flames)FX.flames.forEach((o,q)=>{const f=1+Math.sin(t*25+q*2)*.18+st.spin*.8;draw(o.m,M4.mul(B,M4.mul(M4.tr(o.x-(f-1)*.3,o.y,o.z),M4.sc(f,1,1))))});
   if(FX.trail)FX.trail.forEach(o=>{const u=(t*.9+o.ph)%1,k=1-u*.8;draw(o.m,M4.mul(B,M4.mul(M4.tr(o.x-u*2.8,o.y+Math.sin(t*5+o.ph*9)*.06,o.z+Math.sin(t*3+o.ph*7)*.1),M4.sc(k*1.8,k,k))))});
   if(FX.mach)FX.mach.forEach(o=>{const u=(t*.7+o.ph)%1,k=.45+u*.9;draw(o.m,M4.mul(B,M4.mul(M4.tr(o.x+u*1.5,o.y,0),M4.sc(1,o.ry*k,o.rz*k))))});
   if(FX.plasma)FX.plasma.forEach(o=>{gl.depthMask(false);draw(o.m,M4.mul(B,M4.tr(o.x,o.y+Math.sin(t*4+o.ph)*.03,o.z+Math.sin(t*3+o.ph)*.04)));gl.depthMask(true)});
   if(FX.neon)FX.neon.forEach(o=>{gl.depthMask(false);gl.uniform1f(U.uGlow,.95);draw(o.m,M4.mul(B,M4.mul(M4.tr(o.x,.025,0),M4.sc(o.rx,1,o.rz))));gl.uniform1f(U.uGlow,0);gl.depthMask(true)});
   if(FX.shield)FX.shield.forEach(o=>{gl.depthMask(false);draw(o.m,M4.mul(B,M4.tr(o.x,o.y,0)));gl.depthMask(true)});
   if(FX.spark)FX.spark.forEach(o=>{const a=o.a+t*o.sp,sc=.6+.6*Math.abs(Math.sin(t*3+o.ph));draw(o.m,M4.mul(B,M4.mul(M4.tr(Math.cos(a)*o.r,o.h+Math.sin(t+o.ph)*.15,Math.sin(a)*o.r*.75),M4.sc(sc,sc,sc))))})};
  const Mrot=M4.ry(0),magD=mir=>{if(FX.mag)FX.mag.forEach(o=>{const M=M4.mul(mir?M4.sc(1,-1,1):M4.sc(1,1,1),M4.tr(o.x,.02,o.z));draw(o.m,M);if(o.mg){gl.depthMask(false);draw(o.mg,M4.mul(M,M4.sc(.9+.12*Math.sin(t*3),1,.9+.12*Math.sin(t*3))));gl.depthMask(true)}})};

  if(DV)setVF(W/Math.max(H,1));gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  if(DV&&DV.col&&DV.col!==color)color=DV.col;gl.uniform3fv(U.uPaint,hex(color));
  if(DV)DV.refl=DV.wet>.05&&pq<2&&DV.ow?()=>{const MR=M4.sc(1,-1,1);DV.ow.draw(2,{draw:(m,M)=>draw(m,M4.mul(MR,M)),vis,ID:IDM,q:pq,rich:v=>gl.uniform1f(U.uRich,v)});if(ready){if(!DV.hideCar)scene(true);if(DV.cars){const pc=hex(color);DV.cars.forEach(c=>{if(Math.hypot(c.x-DV.cam.e[0],c.z-DV.cam.e[2])>90)return;gl.uniform3fv(U.uPaint,hex(c.col));drawTr(c,M4.mul(MR,M4.mul(M4.tr(c.x,c.y||0,c.z),M4.ry(c.h-Math.PI/2))))});rebindP();gl.uniform3fv(U.uPaint,pc)}}drawHal(1)}:null;
  if(DV&&DV.hideCar&&DV.cabT){const q=DV.cabT;gl.activeTexture(gl.TEXTURE6);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);if(!inT){inT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,inT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,q.cv);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(z=>gl.texParameteri(gl.TEXTURE_2D,z[0],z[1]))}else gl.bindTexture(gl.TEXTURE_2D,inT);q.up.splice(0).forEach(([c,z])=>gl.texSubImage2D(gl.TEXTURE_2D,0,z[0],1024-z[1]-z[3],gl.RGBA,gl.UNSIGNED_BYTE,c));gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.activeTexture(gl.TEXTURE0);const k=DV.cabL||[0,0,0];gl.uniform3f(U.uCab,k[0],k[1],k[2])}
  if(DV&&DV.mir&&DV.ow&&ready&&pq<2&&cv.width>=256&&cv.height>=128&&!((mrN=(mrN||0)+1)&1&&mrT)){const C=DV.cam,R=DV.refl,m=DV.mir,mw=cv.width>=512?512:256;DV.cam=m;DV.refl=null;DV.ow.mi=1;try{gl.viewport(0,0,mw,mw/4);const v2=M4.mul(M4.per(m.fov,4,.4,700),M4.look(m.e,m.t,[0,1,0]));gl.uniformMatrix4fv(U.uVP,false,v2);gl.uniform3fv(U.uEye,m.e);setVF(4);drawWorld();if(DV.cars&&DV.cars.length){DV.cars.forEach(c=>{if(Math.hypot(c.x-m.e[0],c.z-m.e[2])>140)return;gl.uniform3fv(U.uPaint,hex(c.col));drawTr(c,M4.mul(M4.tr(c.x,c.y||0,c.z),M4.ry(c.h-Math.PI/2)))});rebindP();gl.uniform3fv(U.uPaint,hex(color))}drawHal(0);
    gl.activeTexture(gl.TEXTURE5);if(!mrT){mrT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,mrT);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]))}else gl.bindTexture(gl.TEXTURE_2D,mrT);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGBA,0,0,mw,mw/4,0);gl.activeTexture(gl.TEXTURE0)}catch(e){if(!window.__me){window.__me=1;console.error("mirror",e)}}
    DV.cam=C;DV.refl=R;DV.ow.mi=0;gl.activeTexture(gl.TEXTURE0);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3fv(U.uEye,C.e);setVF(W/Math.max(H,1))}
  if(DV){drawWorld();gl.depthMask(false);draw(blob,M4.mul(M4.tr(DV.s.x,DV.s.y+.045,DV.s.z),M4.mul(M4.ry(DV.s.h-Math.PI/2),M4.sc(Math.max(1,(car.bb?car.bb.x1-car.bb.x0:car.T.L)/4.4)*1.05,1,Math.max(1,(car.bb?car.bb.z1*2:car.T.W)/1.9)))));gl.depthMask(true)}else if(!opt.sprite&&!opt.nofloor){if(!pq){gl.uniform1f(U.uRefl,1);scene(true);gl.uniform1f(U.uRefl,0)}
  draw(floor,Mrot);gl.depthMask(false);draw(blob,PD?M4.sc(.3,1,.58):M4.mul(M4.tr(0,0,0),M4.sc(1+lift*.6,1,1+lift*.6)));gl.depthMask(true)}
  if(!(DV&&DV.hideCar))scene(false);magD(false);if(DV){if(DV.ghost){const g=DV.ghost;gl.uniform1f(U.uRefl,1);scene(false,M4.mul(M4.tr(g.x,g.y+lift,g.z),M4.ry(g.h-Math.PI/2)));gl.uniform1f(U.uRefl,0)}if(DV.extra){XL.length=0;try{DV.extra().forEach(o=>{if(!XB[o.id]||o.dirty){if(XB[o.id])delBuf(XB[o.id]);XB[o.id]=up(o.g);o.dirty=false}let M=o.M||M4.mul(M4.tr(o.x,o.y,o.z),M4.mul(M4.ry(o.h-Math.PI/2),M4.tr((o.ox||0)+(o.lx||0),o.ly||0,o.lz||0)));if(o.rz)M=M4.mul(M,M4.rz(o.rz));if(o.s)M=M4.mul(M,M4.sc(o.s,o.s,o.s));if(pq&&VF&&!VF.all&&!vis(o.x+(o.ox||0),o.z,14))return;o.ns||XL.push([XB[o.id],M]);draw(XB[o.id],M)})}catch(e){if(!window.__xe){window.__xe=1;console.error("extra",e)}}}if(DV.cars&&DV.cars.length&&ready){const st0=DV.s.steer,wa0=wa,pc=hex(color);try{DV.cars.forEach(c=>{DV.s.steer=c.st||0;wa=c.wa||0;gl.uniform3fv(U.uPaint,hex(c.col));gl.depthMask(false);draw(blob,M4.mul(M4.tr(c.x,.045+(c.gy!=null?c.gy:c.y||0),c.z),M4.mul(M4.mul(M4.ry(c.h-Math.PI/2),M4.rz(c.p||0)),M4.sc(Math.max(1,(car.bb?car.bb.x1-car.bb.x0:car.T.L)/4.4)*1.05,1,Math.max(1,(car.bb?car.bb.z1*2:car.T.W)/1.9)))));gl.depthMask(true);drawTr(c,M4.mul(M4.tr(c.x,c.y||0,c.z),M4.mul(M4.ry(c.h-Math.PI/2),M4.rz(c.p||0))))});rebindP()}catch(e){if(!window.__ce){window.__ce=1;console.error("cars",e)}}DV.s.steer=st0;wa=wa0;gl.uniform3fv(U.uPaint,pc)}
if(DV.sh&&pq<2&&!DV.shx&&gl.getContextAttributes().stencil)shadowPass();drawPuffs();drawHal(0)}
  if(opt.sprite&&ready){if(!opt.ty&&car.bb){const cb=sel.t==="q-rover"?{x0:-2.6,x1:2.6,y0:0,y1:3.8,z1:1.8}:car.bb;opt.ty=(cb.y0+cb.y1)/2-(sel.t==="q-rover"?.25:0);{const Lx=cb.x1-cb.x0,Wz=cb.z1*2,y=st.yaw,pp=st.pitch,ex=(Lx*Math.abs(Math.cos(y))+Wz*Math.abs(Math.sin(y)))/2,dz=(Lx*Math.abs(Math.sin(y))+Wz*Math.abs(Math.cos(y)))/2,ey=((cb.y1-cb.y0)*Math.cos(pp)+2*dz*Math.sin(pp))/2;opt.fov=2*Math.atan(Math.max(ex/(W/H),ey)*1.06/40)};requestAnimationFrame(frame);return}st.live=false;try{opt.onSprite&&opt.onSprite(cv)}catch(e){}return}
  requestAnimationFrame(frame)}
 function destroy(){st.live=false;try{gl.getExtension("WEBGL_lose_context")&&gl.getExtension("WEBGL_lose_context").loseContext()}catch(e){}}
 requestAnimationFrame(frame);return{destroy,tyre,wpos(){const L=GP.filter(p=>p.nw&&!p.wo[0].sp).map(p=>[p.M[12],p.M[13]+tyLift,p.M[14]+(p.M[14]>.01?.15:0),p.wo[0].r*SC]).concat(wh.filter(o=>o.nw).map(o=>[o.w.x,o.w.y,o.w.z,.47]));return L.sort((a,b)=>(b[2]>=0)-(a[2]>=0)||b[0]-a[0])[0]||null},st,cv}}
return{M4,mount,GLBT,Geo,box,quad,cyl,sphere,hex,fig:figure,reg(id,spec){FIG[id]=drvFig(spec)}}})();

/* ήχος κινητήρα από την εφαρμογή */
const ENGP={
 rally:{w:"sawtooth",w2:"square",f0:44,fk:170,r2:.5,g2:.35,lp:1300,lfo:0,ld:0,g:1},
 sedan:{w:"triangle",w2:"sine",f0:34,fk:120,r2:.5,g2:.4,lp:750,lfo:0,ld:0,g:1.1},
 sport:{w:"sawtooth",w2:"square",f0:52,fk:215,r2:1.5,g2:.3,lp:1900,lfo:0,ld:0,g:1},
 "q-sport":{w:"sawtooth",w2:"square",f0:52,fk:215,r2:1.5,g2:.3,lp:1900,lfo:0,ld:0,g:1},
 "hatchback-sports":{w:"sawtooth",w2:"square",f0:56,fk:200,r2:1.5,g2:.25,lp:1700,lfo:0,ld:0,g:1},
 "sedan-sports":{w:"sawtooth",w2:"sawtooth",f0:62,fk:270,r2:.5,g2:.55,lp:2500,lfo:0,ld:0,g:1},
 van:{w:"sawtooth",w2:"square",f0:30,fk:100,r2:.5,g2:.3,lp:600,lfo:0,ld:0,g:1.1},
 taxi:{w:"sawtooth",w2:"square",f0:28,fk:95,r2:.5,g2:.45,lp:560,lfo:14,ld:.22,g:1.1},
 jeep:{w:"sawtooth",w2:"square",f0:30,fk:105,r2:.5,g2:.4,lp:650,lfo:9,ld:.18,g:1.1},
 suv:{w:"sawtooth",w2:"triangle",f0:30,fk:110,r2:.5,g2:.4,lp:700,lfo:0,ld:0,g:1.1},
 "suv-luxury":{w:"triangle",w2:"sawtooth",f0:36,fk:140,r2:.5,g2:.3,lp:900,lfo:0,ld:0,g:1},
 truck:{w:"square",w2:"sawtooth",f0:24,fk:72,r2:.5,g2:.5,lp:430,lfo:12,ld:.45,g:1.25},
 "truck-flat":{w:"square",w2:"sawtooth",f0:25,fk:74,r2:.5,g2:.5,lp:440,lfo:13,ld:.45,g:1.25},
 pickup:{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-pickup":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-truck":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-tank1":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-tank2":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-tank3":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 "q-tank4":{w:"square",w2:"sawtooth",f0:27,fk:85,r2:.5,g2:.45,lp:520,lfo:11,ld:.35,g:1.2},
 delivery:{w:"square",w2:"sawtooth",f0:23,fk:66,r2:.5,g2:.5,lp:400,lfo:10,ld:.5,g:1.3},
 "delivery-flat":{w:"square",w2:"sawtooth",f0:23,fk:68,r2:.5,g2:.5,lp:400,lfo:10,ld:.5,g:1.3},
 "garbage-truck":{w:"square",w2:"sawtooth",f0:21,fk:58,r2:.5,g2:.6,lp:360,lfo:9,ld:.55,g:1.35},
 ambulance:{w:"sawtooth",w2:"square",f0:29,fk:98,r2:.5,g2:.4,lp:620,lfo:0,ld:0,g:1.15},
 police:{w:"sawtooth",w2:"sawtooth",f0:46,fk:190,r2:.5,g2:.5,lp:1500,lfo:0,ld:0,g:1},
 firetruck:{w:"square",w2:"sawtooth",f0:22,fk:62,r2:.5,g2:.6,lp:380,lfo:8,ld:.5,g:1.4},
 tractor:{w:"square",w2:"square",f0:17,fk:36,r2:.5,g2:.5,lp:300,lfo:7,ld:.75,sm:[.7,1.5],g:1.4},
 "tractor-shovel":{w:"square",w2:"square",f0:16,fk:34,r2:.5,g2:.55,lp:280,lfo:6,ld:.8,sm:[.7,1.5],g:1.45},
 "tractor-police":{w:"square",w2:"sawtooth",f0:18,fk:40,r2:.5,g2:.5,lp:330,lfo:8,ld:.7,sm:[.7,1.5],g:1.4},
 "q-rover":{w:"sine",w2:"triangle",f0:95,fk:310,r2:2,g2:.4,lp:1700,lfo:0,ld:0,g:.75},
 hover:{w:"sine",w2:"sine",f0:190,fk:560,r2:2,g2:.35,lp:3200,lfo:0,ld:0,g:.7},
 "kart-oobi":{w:"square",w2:"sine",f0:90,fk:330,r2:1.5,g2:.4,lp:1500,lfo:22,ld:.35,g:.9},
 "kart-oodi":{w:"triangle",w2:"sine",f0:110,fk:380,r2:2,g2:.4,lp:1800,lfo:15,ld:.5,g:.9},
 "kart-ooli":{w:"sawtooth",w2:"square",f0:70,fk:300,r2:.75,g2:.35,lp:1400,lfo:30,ld:.3,g:.9},
 "kart-oopi":{w:"square",w2:"triangle",f0:130,fk:420,r2:1.33,g2:.4,lp:2000,lfo:18,ld:.4,g:.85},
 "kart-oozi":{w:"sine",w2:"square",f0:100,fk:360,r2:2.5,g2:.3,lp:1800,lfo:26,ld:.6,g:.9},
 race:{w:"sawtooth",w2:"sawtooth",f0:95,fk:430,r2:2,g2:.35,lp:3400,lfo:0,ld:0,g:.9},
 "race-future":{w:"triangle",w2:"sine",f0:240,fk:1100,r2:1.5,g2:.45,lp:4600,lfo:0,ld:0,g:.7},
 "go-kart":{w:"square",w2:"sawtooth",f0:110,fk:400,r2:1.5,g2:.3,lp:2200,lfo:0,ld:0,g:.9},
 "golf-cart":{w:"sine",w2:"triangle",f0:120,fk:520,r2:2,g2:.25,lp:2600,lfo:0,ld:0,g:.6},
 motorcycle:{w:"sawtooth",w2:"square",f0:62,fk:250,r2:1.5,g2:.3,lp:2100,lfo:0,ld:0,g:.95},
 "old-truck":{w:"sawtooth",w2:"square",f0:30,fk:100,r2:.5,g2:.4,lp:650,lfo:0,ld:0,g:1.1},
 "kick-scooter":{w:"sine",w2:"triangle",f0:150,fk:400,r2:2,g2:.2,lp:2000,lfo:0,ld:0,g:.35},
 scooter:{w:"square",w2:"triangle",f0:140,fk:480,r2:1.5,g2:.3,lp:2300,lfo:0,ld:0,g:.8},
 "vendor-cart":{w:"square",w2:"sawtooth",f0:80,fk:300,r2:1.5,g2:.35,lp:1500,lfo:0,ld:0,g:.9},
 unicycle:{w:"sine",w2:"triangle",f0:130,fk:360,r2:2,g2:.2,lp:1800,lfo:0,ld:0,g:.3}
};
const engProf=t=>ENGP[t]||ENGP.rally;
/* v195: κινητήρας με παλμούς καύσης (loops που φτιάχνονται τη στιγμή που χρειάζονται) */
const EFAM={
 car4:{p:[1,.9,1.05,.88],fr:240,tau:.014,nz:.1,ck:.2,jit:.02},
 v8:{p:[1,.7,.95,.76,1,.72,.9,.8],fr:130,tau:.024,nz:.08,ck:.15,jit:.035},
 diesel:{p:[1,.78,.95,.84,1,.8],fr:105,tau:.02,nz:.3,ck:.6,jit:.04},
 f1:{p:[1],fr:650,tau:.007,nz:.05,ck:.1,jit:.004},
 kart:{p:[1,.82],fr:380,tau:.009,nz:.14,ck:.3,jit:.03},
 elec:{e:1}
};
const EFOF={rally:"car4","q-rover":"elec",sedan:"car4","hatchback-sports":"car4",sport:"v8","q-sport":"v8","q-pickup":"v8","q-truck":"diesel","q-tank1":"diesel","q-tank2":"diesel","q-tank3":"diesel","q-tank4":"diesel","sedan-sports":"v8",van:"car4",taxi:"diesel",jeep:"v8",suv:"v8","suv-luxury":"v8",truck:"diesel","truck-flat":"diesel",pickup:"v8",delivery:"diesel","delivery-flat":"diesel","garbage-truck":"diesel",ambulance:"diesel",police:"v8",firetruck:"diesel",hover:"elec","race-future":"elec",race:"f1","go-kart":"kart","golf-cart":"elec",motorcycle:"v8","old-truck":"diesel","kick-scooter":"elec",scooter:"kart","vendor-cart":"kart",unicycle:"elec"};
function engRender(F,fp,sr){
 const P0=Math.max(8,Math.round(sr/fp)),pl=F.p||[1],M=pl.length*Math.max(1,Math.ceil(.4*fp/pl.length)),N=P0*M,d=new Float32Array(N);
 let seed=12345;const R=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 if(F.e){const A=[1,.55,.35,.22,.14,.09];for(let h=1;h<=A.length;h++){const a=A[h-1];for(let i=0;i<N;i++)d[i]+=a*Math.sin(6.283185307*h*i/P0)*(1+.12*Math.sin(6.283185307*i/N))}}
 else{const Lp=Math.min(N,Math.ceil(F.tau*7*sr));for(let k=0;k<M;k++){const a=pl[k%pl.length]*(1+(R()-.5)*2*F.jit),st=k*P0+Math.round((R()-.5)*F.jit*P0);
   for(let j=0;j<Lp;j++){const t=j/sr,e=Math.exp(-t/F.tau);let v=e*Math.sin(6.283185307*F.fr*t)+F.ck*Math.exp(-t/.0025)*(R()*2-1)+F.nz*e*(R()*2-1)*.6;d[(st+j+N)%N]+=v*a}}}
 let m=0;for(let i=0;i<N;i++)m+=d[i];m/=N;let q=0;for(let i=0;i<N;i++){d[i]-=m;q+=d[i]*d[i]}q=Math.sqrt(q/N)||1;
 for(let i=0;i<N;i++)d[i]=Math.tanh(1.2*d[i]/q*.3);
 return {d,sr,fp:sr/P0};
}
const ENGC={};
function engLay(id,P,tractorFn){
 if(P.sm)return tractorFn();
 const k=id;if(ENGC[k])return ENGC[k];
 const F=EFAM[EFOF[id]||(String(id).indexOf("kart")===0?"kart":"car4")],sr=22050,C=[.08,.5,1.1];
 return ENGC[k]={lay:C.map(c=>Object.assign(engRender(F,P.f0+P.fk*c,sr),{c}))};
}


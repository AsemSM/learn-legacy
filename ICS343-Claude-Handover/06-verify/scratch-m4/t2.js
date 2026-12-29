const M=require('./load.js').load();const DL=M.DL;
let bad=0;const eq=(a,b,msg)=>{const ok=(typeof a==='number'&&typeof b==='number')?Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b)):a===b;if(!ok){bad++;if(bad<40)console.log('MISMATCH',msg,a,b)}};
const rnd=(a,b)=>a+Math.random()*(b-a);
// aloha
for(let i=0;i<20000;i++){const mode=Math.random()<.5?'pure':'slotted',b=Math.ceil(rnd(1,20000)),R=rnd(1e3,1e10),G=rnd(0,6),fps=rnd(0,1e5);
  let o=DL.aloha({mode,frame_bits:b,rate_bps:R,G});const Tfr=b/R,k=mode==='pure'?2:1;
  eq(o.Tfr_s,Tfr,'Tfr');eq(o.vulnerable_s,k*Tfr,'vuln');eq(o.S,G*Math.exp(-k*G),'S');eq(o.Smax,1/(k*Math.E),'Smax');eq(o.G_at_max,1/k,'Gmax');eq(o.capacity_frames_per_s,R/b,'cap');eq(o.max_success_frames_per_s,R/b/(k*Math.E),'maxs');eq(o.success_frames_per_s,G*Math.exp(-k*G)*R/b,'succ');
  o=DL.aloha({mode,frame_bits:b,rate_bps:R,frames_per_s:fps});eq(o.G,fps*Tfr,'G');eq(o.S,fps*Tfr*Math.exp(-k*fps*Tfr),'S2');
  o=DL.aloha({mode,G});eq(o.S,G*Math.exp(-k*G),'S3');if('Tfr_s' in o){bad++;console.log('Tfr without inputs')}}
// backoff
for(let i=0;i<5000;i++){const K=Math.floor(rnd(0,16)),u=rnd(0,1);let o=DL.backoff({K,unit_s:u});eq(o.R_max,2**K-1,'Rmax');eq(o.R_count,2**K,'cnt');eq(o.TB_max_s,(2**K-1)*u,'TBmax');if(o.TB_values_s){eq(o.TB_values_s.length,2**K,'len');o.TB_values_s.forEach((v,r)=>eq(v,r*u,'tbv'))}
  const d=rnd(1,1e6),v=rnd(1e8,3e8);o=DL.backoff({K,distance_m:d,speed_mps:v});eq(o.unit_s,d/v,'unit');}
console.log('backoff slide ex',JSON.stringify(DL.backoff({K:2,distance_m:600e3,speed_mps:3e8})));
console.log('backoff no speed (default!)',JSON.stringify(DL.backoff({K:2,distance_m:600e3})));
// csma
for(let i=0;i<20000;i++){const R=rnd(1e5,1e10),Tp=rnd(0,1e-4),F=Math.ceil(rnd(1,20000)),V=rnd(1e8,3e8),d=rnd(1,5000);
  let o=DL.csma({rate_bps:R,Tp_s:Tp,frame_bits:F,speed_mps:V});eq(o.vulnerable_s,Tp,'v');eq(o.min_Tfr_s,2*Tp,'mt');eq(o.min_frame_bits,2*Tp*R,'mfb');eq(o.min_frame_bytes,2*Tp*R/8,'mfB');eq(o.Tfr_s,F/R,'tfr');eq(o.all_collisions_detected,F/R>=2*Tp,'acd');eq(o.max_distance_m,F/R/2*V,'maxd');
  o=DL.csma({rate_bps:R,distance_m:d,speed_mps:V});eq(o.Tp_s,d/V,'tp');o=DL.csma({rate_bps:R,distance_m:d});eq(o.Tp_s,d/2e8,'tp2');}
console.log('eth',JSON.stringify(DL.csma({rate_bps:1e7,Tp_s:25.6e-6,frame_bits:512})));
// csma_detect vs independent brute model
function indep(Tp,Tfr,tA,tB){ // B senses at tB. A's signal present at B during [tA+Tp, tA+Tp+Tfr)
  const r={};const aAtB0=tA+Tp,aAtB1=tA+Tp+Tfr;
  if(tB>=aAtB0&&tB<aAtB1){r.busy=true;r.collide=false;r.bStart=aAtB1;r.aDet=false;r.bDet=false;return r}
  if(tB>=aAtB1){r.busy=false;r.collide=false;r.bStart=tB;r.aDet=false;r.bDet=false;return r}
  r.busy=false;r.collide=true;r.bStart=tB; // B sends [tB,tB+Tfr]; B's first bit at A at tB+Tp; A sending during [tA,tA+Tfr]
  r.aDet=(tB+Tp)<=tA+Tfr+1e-12; r.bDet=(tA+Tp)<=tB+Tfr+1e-12&&(tA+Tp)>=tB; r.meetT=(tA+tB+Tp)/2; r.frac=(r.meetT-tA)/Tp; return r}
for(let i=0;i<50000;i++){const Tp=Math.round(rnd(1,60)*10)/10,Tfr=Math.round(rnd(1,150)*10)/10,tA=Math.random()<.5?0:Math.round(rnd(0,50)),tB=tA+Math.round(rnd(0,250)*10)/10;
  const o=DL.csma_detect({Tp_s:Tp,Tfr_s:Tfr,tA_s:tA,tB_s:tB}),r=indep(Tp,Tfr,tA,tB);
  eq(o.collide,r.collide,'col '+[Tp,Tfr,tA,tB]);eq(o.B_senses_busy,r.busy,'busy '+[Tp,Tfr,tA,tB]);eq(o.B_start_s,r.bStart,'bstart '+[Tp,Tfr,tA,tB]);eq(o.A_detects,r.aDet,'adet '+[Tp,Tfr,tA,tB]);eq(o.B_detects,r.bDet,'bdet '+[Tp,Tfr,tA,tB]);
  if(r.collide){eq(o.meet_time_s,r.meetT,'meet');eq(o.meet_fraction_from_A,r.frac,'frac');eq(o.A_hears_B_s,tB+Tp,'ah');eq(o.B_hears_A_s,tA+Tp,'bh')}
  eq(o.rule_Tfr_ge_2Tp,Tfr>=2*Tp,'rule');}
console.log('D7',JSON.stringify(DL.csma_detect({Tp_s:25,Tfr_s:40,tB_s:23})));
console.log('c49',JSON.stringify(DL.csma_detect({Tp_s:20,Tfr_s:30,tB_s:15})));
// frame_follow, bits_in_medium, minframe_scale
for(let i=0;i<5000;i++){const Tp=rnd(0,1),Tfr=rnd(1e-9,1);let o=DL.frame_follow({Tp_s:Tp,Tfr_s:Tfr});eq(o.first_bit_arrives_s,Tp,'ff');eq(o.last_bit_after_first_s,Tfr,'ff2');eq(o.medium_busy_s,Tp+Tfr,'ff3');eq(o.last_bit_arrives_s,Tp+Tfr,'ff4');
  const R=rnd(1e5,1e10),V=rnd(1e8,3e8),L=rnd(1,1e4),F=Math.ceil(rnd(1,2e4));o=DL.bits_in_medium({rate_bps:R,speed_mps:V,length_m:L,frame_bits:F});eq(o.bits_per_meter,R/V,'bpm');eq(o.meters_per_bit,V/R,'mpb');eq(o.bit_length_of_medium,L/V*R,'Lb');eq(o.Tp_s,L/V,'tp');eq(o.frame_meters,F/R*V,'fm');eq(o.a,(L/V)/(F/R),'a');eq(o.Tfr_s,F/R,'tfr');
  const b=Math.ceil(rnd(1,1e4)),R0=rnd(1e5,1e9);o=DL.minframe_scale({base_bits:b,base_rate_bps:R0,rate_bps:R});eq(o.min_frame_bits,(b/R0)*R,'mfs');eq(o.min_frame_bytes,(b/R0)*R/8,'mfsB');}
console.log('P3-16/17',JSON.stringify(DL.bits_in_medium({rate_bps:1e8,length_m:200})));
console.log('P3-25',[1e8,1e9,1e10].map(R=>DL.minframe_scale({base_bits:512,base_rate_bps:1e7,rate_bps:R}).min_frame_bits));
// p_persistent: exact enumeration + compare with raceOne
function enumP(n,p){let idle=0,succ=0,col=0;for(let m=0;m<(1<<n);m++){let k=0;for(let j=0;j<n;j++)if(m>>j&1)k++;const pr=p**k*(1-p)**(n-k);if(k===0)idle+=pr;else if(k===1)succ+=pr;else col+=pr}return{idle,succ,col}}
for(let n=1;n<=8;n++)for(const p of [0.01,0.1,0.3,0.5,0.9,1]){const o=DL.p_persistent({n,p}),e=enumP(n,p);eq(o.idle_slot,e.idle,'pi');eq(o.success_slot,e.succ,'ps');eq(Math.round(o.collision_slot*1e12),Math.round(e.col*1e12),'pc');eq(Math.round(o.collision_given_attempt*1e9),Math.round(e.col/(1-e.idle)*1e9),'pcg');eq(Math.round(o.mean_idle_slots_before_first_attempt*1e9),Math.round(e.idle/(1-e.idle)*1e9),'pmi')}
for(const [n,p] of [[3,0.3],[5,0.1],[2,0.5],[4,0.9]]){let c=0,id=0,N=200000;for(let k=0;k<N;k++){const r=M.m4_raceOne(2,n,p);if(r.coll)c++;id+=r.t}const o=DL.p_persistent({n,p});console.log('race p-pers',n,p,'sim coll',(c/N).toFixed(4),'DL',o.collision_given_attempt.toFixed(4),'sim idle',(id/N).toFixed(3),'DL',o.mean_idle_slots_before_first_attempt.toFixed(3))}
// race nonpersistent: independent expectation: n uniform(0,6); collide if 2nd smallest - smallest <1
for(const n of [2,3,5]){let c=0,id=0,N=200000;for(let k=0;k<N;k++){const r=M.m4_raceOne(1,n,0.3);if(r.coll)c++;id+=r.t}let c2=0,id2=0;for(let k=0;k<N;k++){const u=Array.from({length:n},()=>Math.random()*6).sort((a,b)=>a-b);if(u[1]-u[0]<1)c2++;id2+=u[0]}console.log('race nonpers',n,(c/N).toFixed(3),(c2/N).toFixed(3),(id/N).toFixed(3),(id2/N).toFixed(3))}
// slotted_stations
for(let i=0;i<5000;i++){const n=1+Math.floor(rnd(0,6)),ps=Array.from({length:n},()=>Math.random());const o=DL.slotted_stations({p:ps});let tot=0;ps.forEach((pi,ii)=>{let v=pi;ps.forEach((pj,j)=>{if(j!==ii)v*=1-pj});eq(o.per_station[ii],v,'ss');tot+=v});eq(o.total,tot,'sst')}
console.log('P3-13',JSON.stringify(DL.slotted_stations({p:[0.2,0.3,0.4]})));
console.log('mismatches',bad);
// bad inputs
const B=[['aloha',{}],['aloha',{mode:'x'}],['aloha',{mode:'pure',frame_bits:100}],['aloha',{mode:'pure',frame_bits:-1,rate_bps:5}],['aloha',{mode:'pure',G:-1}],['aloha',{mode:'pure',G:'abc'}],['aloha',{mode:'pure',frames_per_s:5}],['aloha',{mode:'pure',frame_bits:0,rate_bps:1}],['aloha',{mode:'pure'}],['aloha',null],
 ['backoff',{}],['backoff',{K:2}],['backoff',{K:16,unit_s:1}],['backoff',{K:-1,unit_s:1}],['backoff',{K:1.5,unit_s:1}],['backoff',{K:2,unit_s:-1}],['backoff',{K:2,distance_m:100,speed_mps:0}],['backoff',{K:2,distance_m:-100}],['backoff',{K:'x',unit_s:1}],
 ['csma',{}],['csma',{rate_bps:1e7}],['csma',{rate_bps:0,Tp_s:1}],['csma',{rate_bps:1e7,Tp_s:-1}],['csma',{rate_bps:1e7,distance_m:100,speed_mps:0}],['csma',{rate_bps:1e7,distance_m:100,speed_mps:-5}],['csma',{rate_bps:1e7,Tp_s:1e-5,frame_bits:-5}],['csma',{rate_bps:1e7,Tp_s:1e-5,frame_bits:0}],
 ['csma_detect',{}],['csma_detect',{Tp_s:1,Tfr_s:1}],['csma_detect',{Tp_s:0,Tfr_s:1,tB_s:1}],['csma_detect',{Tp_s:1,Tfr_s:1,tA_s:5,tB_s:1}],['csma_detect',{Tp_s:1,Tfr_s:-1,tB_s:1}],['csma_detect',{Tp_s:1,Tfr_s:1,tB_s:-1}],
 ['frame_follow',{}],['frame_follow',{Tp_s:-1,Tfr_s:1}],['frame_follow',{Tp_s:1,Tfr_s:0}],
 ['bits_in_medium',{}],['bits_in_medium',{rate_bps:-1}],['bits_in_medium',{rate_bps:1,speed_mps:0}],['bits_in_medium',{rate_bps:1e8,length_m:-5}],['bits_in_medium',{rate_bps:1e8,length_m:5,frame_bits:0}],['bits_in_medium',{rate_bps:1e8,frame_bits:100}],
 ['minframe_scale',{}],['minframe_scale',{base_bits:512,base_rate_bps:0,rate_bps:1}],['minframe_scale',{base_bits:-1,base_rate_bps:1,rate_bps:1}],
 ['p_persistent',{}],['p_persistent',{n:0,p:.5}],['p_persistent',{n:2.5,p:.5}],['p_persistent',{n:2,p:0}],['p_persistent',{n:2,p:1.5}],['p_persistent',{n:2,p:1}],
 ['slotted_stations',{}],['slotted_stations',{p:[]}],['slotted_stations',{p:[0.2,1.2]}],['slotted_stations',{p:['a']}],['slotted_stations',{p:0.5}],['slotted_stations',{p:[null,0.5]}]];
for(const [op,a] of B){try{const o=DL[op](a);console.log('NO THROW',op,JSON.stringify(a),'->',JSON.stringify(o).slice(0,160))}catch(e){console.log('throws',op,JSON.stringify(a),':',e.message)}}

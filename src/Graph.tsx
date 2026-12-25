import React from 'react';

export const palette = { surface:'#0B0B0B', primary:'#F7F6F2', signal:'#FF6A16', secondary:'#A3A3A3', history:'#606060', occupied:'#333333', track:'#242424', cursor:'#FFFFFF' } as const;
export type Pattern = 'G01'|'G02'|'G03'|'G04'|'G05'|'G06'|'G07'|'G08'|'G09'|'G10'|'G11'|'G12';
export type DataState = 'current'|'stale'|'missing'|'zero'|'partial';
export const catalogue: Record<Pattern,{name:string;purpose:string;encoding:string;label:string;reading:string;unit:string;period:string;existing:boolean}> = {
 G01:{name:'Activity bars',purpose:'Daily page views, hourly steps and quantities.',encoding:'Zero-based bars share one scale; orange = latest observation.',label:'PAGE VIEWS',reading:'248',unit:'views today',period:'LAST 7 DAYS',existing:true},
 G02:{name:'Sparkline',purpose:'Temperature, latency and sensor trends.',encoding:'Real time positions; omit unavailable points and label the domain; orange = latest.',label:'TEMPERATURE',reading:'18.4',unit:'°C · 24 h',period:'00:00 – 24:00',existing:false},
 G03:{name:'Target line',purpose:'Cumulative progress toward a target.',encoding:'Dashed target; stop at the current measurement rather than extrapolating.',label:'STEPS',reading:'7,600',unit:'of 10,000 steps',period:'00:00 – 24:00',existing:false},
 G04:{name:'Bullet meter',purpose:'Linear progress, capacity or goal completion.',encoding:'Proportional fill and directly labelled target; orange = measured progress.',label:'CAPACITY',reading:'76',unit:'% of capacity',period:'0 — 100%',existing:false},
 G05:{name:'Segmented meter',purpose:'Discrete battery, storage, and status levels.',encoding:'Equal segments; partial segment and exact numeric reading; orange = measured level.',label:'BATTERY',reading:'76',unit:'% remaining',period:'0 — 100%',existing:false},
 G06:{name:'Radial meter',purpose:'Bounded part-to-whole ratio.',encoding:'Single ring begins at 12 o’clock; arc fraction is value divided by capacity.',label:'STORAGE',reading:'76',unit:'% used',period:'0 — 100%',existing:false},
 G07:{name:'Diverging bars',purpose:'Signed deviations compared to a benchmark.',encoding:'Shared labelled zero and symmetric domain; orange = latest.',label:'PLAN DELTA',reading:'+12',unit:'minutes vs plan',period:'LAST 7 DAYS',existing:false},
 G08:{name:'Activity heatmap',purpose:'28-day activity or adherence.',encoding:'Ordered neutral levels; outlined orange current cell; missing differs from zero.',label:'ACTIVITY',reading:'28',unit:'days · 27 samples',period:'LAST 28 DAYS',existing:true},
 G09:{name:'Time ribbon',purpose:'Focus availability and day schedule.',encoding:'Elapsed-time widths and lanes; orange = current free interval, white cursor = now.',label:'FOCUS TIME',reading:'13:30',unit:'next meeting · local time',period:'08:00 – 19:00',existing:true},
 G10:{name:'Stacked composition',purpose:'Category breakdown with a known total.',encoding:'Segment width is share of one denominator; orange = selected category.',label:'TIME SPLIT',reading:'45',unit:'% focus · 8 h total',period:'ONE DAY',existing:false},
 G11:{name:'Histogram',purpose:'Distribution of measured durations or speeds.',encoding:'Equal-width bins start at zero; orange = modal bin.',label:'LATENCY',reading:'40–60',unit:'ms · modal bin · n=50',period:'SAMPLE DISTRIBUTION',existing:false},
 G12:{name:'Percentile range',purpose:'Latency or sensor distribution summary.',encoding:'P05 and P95 endpoints; orange median; explicit domain and units.',label:'RESPONSE',reading:'48',unit:'ms · median',period:'0 — 100 ms',existing:false},
};

const C=palette;
export function Bar({x,y,width,height,fill=C.history,radius=3}:{x:number;y:number;width:number;height:number;fill?:string;radius?:number}){
 return height<=0 ? null : <rect x={x} y={y} width={width} height={height} rx={Math.min(radius,height/2,width/2)} fill={fill}/>;
}
export function Marker({x,y,fill=C.signal,r=4.5}:{x:number;y:number;fill?:string;r?:number}){
 return <circle cx={x} cy={y} r={r} fill={fill}/>;
}
export function Axis({x1=0,x2=232,y=88,dashed=false,color=C.track}:{x1?:number;x2?:number;y?:number;dashed?:boolean;color?:string}){
 return <line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={1.2} strokeDasharray={dashed?'5 4':undefined}/>;
}
export function Cell({x,y,size=24,fill=C.track,outline}:{x:number;y:number;size?:number;fill?:string;outline?:string}){
 return <rect x={x+0.75} y={y+0.75} width={size-1.5} height={size-1.5} rx={3.5} fill={fill} stroke={outline} strokeWidth={outline?1.5:0}/>;
}
const txt=(x:number,y:number,text:string,anchor:'start'|'middle'|'end'='start',color:string=C.secondary)=> <text x={x} y={y} fill={color} fontSize={11} textAnchor={anchor}>{text}</text>;
const path=(pts:number[][])=>pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
const line=(pts:number[][])=> <path d={path(pts)} fill="none" stroke={C.primary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>;
const bounded=(n:number)=>Math.max(0,Math.min(100,Number.isFinite(n)?n:0));
type PlotProps={pattern:Pattern;state:DataState;percentage:number};
export function Plot({pattern,state,percentage}:PlotProps){
 const accent=state==='stale'?C.history:C.signal;
 const p=state==='zero'?0:bounded(percentage);
 let body:React.ReactNode;
 if(state==='missing') body=<><Axis/>{txt(116,56,'NO DATA','middle')}</>;
 else if(state==='zero'&&!['G04','G05','G06'].includes(pattern)) body=<><Axis/><Marker x={4} y={88} fill={accent} r={3}/>{txt(0,105,'0')}</>;
 else switch(pattern){
  case 'G01': {const vals=[138,201,125,280,192,226,248];body=<><Axis/>{txt(0,11,'300')}{vals.map((v,i)=><Bar key={i} x={i*33.5+3} y={88-v/300*72} width={25} height={v/300*72} fill={i===6?accent:C.history}/>)}{txt(0,105,'–6 d')}{txt(232,105,'today','end')}</>; break;}
  case 'G02': {const x=(t:number)=>t/24*224+4,y=(v:number)=>85-(v-10)/15*65; const first=[[0,14],[3,12],[6,15],[9,17]].map(([t,v])=>[x(t),y(v)]); const second=[[15,19],[18,21],[24,18.4]].map(([t,v])=>[x(t),y(v)]);body=<><Axis y={85}/>{txt(0,11,'25°C')}{line(first)}{line(second)}<Marker x={x(24)} y={y(18.4)} fill={accent}/>{txt(0,104,'10°C')}{txt(232,104,'24 h','end')}</>; break;}
  case 'G03': {const pts=[[0,0],[4,1200],[8,2200],[10,4100],[14,6200],[17,7600]].map(([t,v])=>[4+t/24*224,88-v/10000*74]);const end=pts[pts.length-1];body=<><Axis/><Axis y={14} dashed color={C.secondary}/>{txt(0,11,'10k GOAL')}{line(pts)}<Marker x={end[0]} y={end[1]} fill={accent}/>{txt(0,106,'00:00')}{txt(232,106,'24:00','end')}</>;break;}
  case 'G04':body=<><rect x={0} y={46} width={232} height={16} rx={3} fill={C.track}/><rect x={0} y={46} width={232*p/100} height={16} rx={Math.min(3,232*p/200)} fill={accent}/><line x1={231} x2={231} y1={37} y2={71} stroke={C.primary} strokeWidth={1.5}/>{txt(232,31,'TARGET 100%','end')}{txt(0,82,'0')}{txt(232,82,'100%','end')}</>;break;
  case 'G05':body=<>{Array.from({length:20},(_,i)=>{const a=Math.max(0,Math.min(1,p/5-i));return <g key={i}><rect x={i*11.7} y={39} width={9.7} height={34} rx={2} fill={C.track}/>{a>0&&<rect x={i*11.7} y={39} width={9.7*a} height={34} rx={Math.min(2,9.7*a/2)} fill={accent}/>}</g>})}{txt(0,89,'0')}{txt(232,89,'100%','end')}</>;break;
  case 'G06': {const r=43, circumference=2*Math.PI*r;body=<><circle cx={116} cy={54} r={r} fill="none" stroke={C.track} strokeWidth={13}/><circle cx={116} cy={54} r={r} fill="none" stroke={accent} strokeWidth={13} strokeDasharray={circumference*p/100+' '+circumference} transform="rotate(-90 116 54)"/>{txt(116,58,Math.round(p)+' / 100','middle',C.primary)}</>;break;}
  case 'G07': {const vals=[-9,6,-13,15,-5,4,12];body=<><Axis y={54} color={C.secondary}/>{txt(0,11,'+20')}{txt(0,106,'−20')}{vals.map((v,i)=><Bar key={i} x={i*33+5} y={v>=0?54-v/20*36:54} width={24} height={Math.abs(v)/20*36} fill={i===6?accent:C.history}/>)}{txt(232,51,'0','end')}</>;break;}
  case 'G08': {const vals=[3,2,1,0,3,2,1,0,1,2,null,3,2,3,1,0,2,3,3,2,1,3,1,2,0,2,3,2], colors=[C.track,C.occupied,C.history,C.secondary];body=<>{vals.map((v,i)=><Cell key={i} x={18.5+i%7*29} y={Math.floor(i/7)*29} size={21} fill={v===null?C.surface:colors[v]} outline={i===27?accent:v===null?C.history:undefined}/>)}</>;break;}
  case 'G09': {const time=(h:number)=> (h-8)/11*232;body=<>{[[8,9.25,C.history],[9.25,10.5,C.occupied],[10.5,13.5,accent],[13.5,15,C.occupied],[15,19,C.history]].map(([a,b,fill],i)=><Bar key={i} x={time(Number(a))} y={31} width={time(Number(b))-time(Number(a))} height={22} fill={String(fill)}/>)}<Bar x={time(9.75)} y={59} width={time(11)-time(9.75)} height={15} fill={C.occupied}/><line x1={time(12)} x2={time(12)} y1={21} y2={78} stroke={state==='stale'?C.secondary:C.cursor} strokeWidth={1.5}/>{txt(0,99,'08:00')}{txt(time(12),99,'12:00','middle')}{txt(232,99,'19:00','end')}</>;break;}
  case 'G10': {const f=[45,35,20], names=['FOCUS','MEET','OTHER'];let x=0;body=<>{f.map((n,i)=>{const start=x,w=232*n/100;x+=w;return <g key={i}><rect x={start} y={30} width={w} height={24} fill={[accent,C.history,C.occupied][i]}/>{txt(start+w/2,70,n+'%','middle',C.primary)}{txt(start+w/2,86,names[i],'middle')}</g>;})}</>;break;}
  case 'G11': {const values=[4,9,18,12,7];body=<><Axis/>{txt(0,11,'20 samples')}{values.map((v,i)=><g key={i}><Bar x={i*46.4+3} y={88-v/20*68} width={40} height={v/20*68} fill={i===2?accent:C.history}/>{txt(i*46.4,104,String(i*20),i===0?'start':'middle')}</g>)}{txt(232,104,'100','end')}</>;break;}
  case 'G12': {const x=(v:number)=>v/100*224+4;body=<><Axis x1={4} x2={228} y={50} color={C.occupied}/><line x1={x(20)} x2={x(83)} y1={50} y2={50} stroke={C.history} strokeWidth={8} strokeLinecap="round"/><Marker x={x(48)} y={50} fill={accent} r={5}/>{txt(x(20),32,'P05 20','middle')}{txt(x(83),32,'P95 83','middle')}{txt(x(48),72,'MED 48','middle')}{txt(4,101,'0 ms')}{txt(228,101,'100 ms','end')}</>;break;}
 }
 return <svg className="instrument-plot" viewBox="0 0 232 110" role="img" aria-label={state==='missing'?'No data':state==='zero'?'Zero measurement':catalogue[pattern].encoding}>{body}</svg>
}
export function Graph({pattern='G01',state='current',percentage=76}:{pattern?:Pattern;state?:DataState;percentage?:number}){
 const meta=catalogue[pattern], meter=['G04','G05','G06'].includes(pattern);
 const allowsZero=meter||pattern==='G01';
 const normalizedState=state==='zero'&&!allowsZero?'missing':state==='partial'&&!['G01','G03'].includes(pattern)?'current':state;
 const value=normalizedState==='missing'?'—':normalizedState==='zero'?'0':meter?String(Math.round(bounded(percentage))):meta.reading;
 const footer=normalizedState==='stale'?'UPDATED 09:00':normalizedState==='partial'?(pattern==='G03'?'AS OF 17:00':'AS OF 12:00'):normalizedState==='missing'?'UNAVAILABLE':meta.period;
 return <article className="instrument instrument-widget" aria-label={meta.name+' illustrative specimen'}><p className="instrument-label">{meta.label}</p><p className="instrument-readout">{value}</p><div className="instrument-unit">{normalizedState==='missing'?'Data unavailable':normalizedState==='zero'?(meter?meta.unit:'Measured zero views'):meta.unit}</div><Plot pattern={pattern} state={normalizedState} percentage={percentage}/><div className="instrument-footer"><span>{footer}</span><span>{pattern}</span></div></article>
}

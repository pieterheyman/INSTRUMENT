import React, {useMemo,useState, type ReactNode} from 'react';
import { palette } from './Graph';

export type Status='current'|'stale'|'missing'|'paused';
export const format=(v:number)=>new Intl.NumberFormat('en-GB').format(v);
export const limit=(v:number)=>Number.isFinite(v)?Math.max(0,Math.min(100,v)):0;
export function StatusSignal({status='current',label}:{status?:Status;label?:string}) {
 return <span className="instr-status" data-status={status}><i aria-hidden="true"/>{label??({current:'Current',stale:'Cached',missing:'Unavailable',paused:'Paused'}[status])}</span>
}
export function Meter({value=76,label='Capacity',maxLabel='100%',status='current'}:{value?:number|null;label?:string;maxLabel?:string;status?:Status}){
 const valid=value!==null&&Number.isFinite(value)&&status!=='missing';
 const n=valid?limit(value!):0;
 return <div className="instr-meter"><div className="instr-meter-label"><span>{label}</span><span>{valid?Math.round(n)+'%':'—'}</span></div><div className="instr-track" role={valid?'meter':undefined} aria-label={label} aria-valuemin={valid?0:undefined} aria-valuemax={valid?100:undefined} aria-valuenow={valid?n:undefined}>{valid&&<span style={{width:n+'%',background:status==='stale'?palette.history:undefined}}/>}</div><div className="instr-meter-label"><span>{valid?'0':'Unavailable'}</span><span>{maxLabel}</span></div></div>
}
export function Spark({values=[4,8,7,10,9,13,12],accent=true}:{values?:Array<number|null>;accent?:boolean}){
 const valid=values.filter((v):v is number=>v!==null&&Number.isFinite(v));
 if(!valid.length)return <span className="instr-sub">No data</span>;
 const min=Math.min(...valid),max=Math.max(...valid),span=max-min||1;
 const points=values.map((v,i)=>v===null||!Number.isFinite(v)?null:[3+i/Math.max(1,values.length-1)*174,46-(v-min)/span*36]);
 let d='',prior=false;
 for(const p of points){if(!p){prior=false;continue}d+=(prior?' L':' M')+p[0]+' '+p[1];prior=true}
 const last=points[points.length-1];return <svg className="instr-line" viewBox="0 0 180 52" role="img" aria-label={'Recent observations, domain '+min+' to '+max}><path d="M3 47H177" stroke={palette.track} fill="none"/><path d={d} stroke={palette.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>{last&&<circle cx={last[0]} cy={last[1]} r="3" fill={accent?palette.signal:palette.history}/>}</svg>
}
export function Kpi({label='Page views',value='2,481',unit='views',detail='Last 7 days',delta,series,status='current'}:{label?:string;value?:string|number;unit?:string;detail?:string;delta?:string;series?:Array<number|null>;status?:Status}) {
 return <div className="instr-kpi"><div className="instr-row"><span className="instrument-label">{label}</span><StatusSignal status={status}/></div><div className="instr-number">{status==='missing'?'—':value}</div><div className="instr-kpi-detail"><span>{unit} · {detail}</span>{delta&&status==='current'&&<span className="instr-signal">{delta}</span>}</div>{series&&status!=='missing'&&<Spark values={series} accent={status==='current'}/>}</div>
}
export function Panel({title,detail,children,span=6}:{title?:string;detail?:string;children:ReactNode;span?:3|4|5|6|7|8|12}) {
 return <section className={'instr-panel instr-span-'+span}>{title&&<div className="instr-panel-title"><h2>{title}</h2>{detail&&<span className="instr-sub">{detail}</span>}</div>}{children}</section>
}
export function Segmented({options=['Today','7 days','30 days'],value,onChange,label='Period'}:{options?:string[];value:string;onChange:(v:string)=>void;label?:string}){
 return <div className="instr-control-group" role="group" aria-label={label}>{options.map(v=><button type="button" className="instr-control" key={v} aria-pressed={v===value} onClick={()=>onChange(v)}>{v}</button>)}</div>
}
export function SearchField({value,onChange,placeholder='Filter by name'}:{value:string;onChange:(v:string)=>void;placeholder?:string}){
 return <label className="instr-field"><span>Search</span><input className="instr-control instr-input" type="search" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></label>
}
export type DataRow={name:string;category:string;value:number;status:Status};
const defaultRows:DataRow[]=[{name:'Design notes',category:'Editorial',value:248,status:'current'},{name:'Release archive',category:'News',value:191,status:'current'},{name:'Independent radar',category:'Research',value:139,status:'stale'},{name:'New source',category:'Research',value:0,status:'missing'},{name:'Collector guide',category:'Editorial',value:86,status:'current'}];
export function DataTable({rows=defaultRows,searchable=true,unit='Views'}:{rows?:DataRow[];searchable?:boolean;unit?:string}){
 const [query,setQuery]=useState(''),[ascending,setAscending]=useState(false);
 const shown=useMemo(()=>rows.filter(r=>(r.name+' '+r.category).toLowerCase().includes(query.toLowerCase())).slice().sort((a,b)=>a.status==='missing'?b.status==='missing'?0:1:b.status==='missing'?-1:(ascending?1:-1)*(a.value-b.value)),[rows,query,ascending]);
 return <div className="instr-stack">{searchable&&<SearchField value={query} onChange={setQuery}/>}<div className="instr-table-wrap"><table className="instr-table"><thead><tr><th>Name</th><th>Category</th><th>Status</th><th aria-sort={ascending?'ascending':'descending'}><button onClick={()=>setAscending(v=>!v)}>{unit} {ascending?'↑':'↓'}</button></th></tr></thead><tbody>{shown.map(r=><tr key={r.name}><td>{r.name}</td><td>{r.category}</td><td><StatusSignal status={r.status}/></td><td>{r.status==='missing'?'—':format(r.value)}</td></tr>)}</tbody></table></div>{!shown.length&&<EmptyState title="No matches" description="Try a different search." action="Clear search" onAction={()=>setQuery('')}/>}</div>
}
export function EmptyState({title='No data available',description='A reading will appear once the data source is connected.',action,onAction}:{title?:string;description?:string;action?:string;onAction?:()=>void}){
 return <div className="instr-empty"><strong>{title}</strong><span>{description}</span>{action&&onAction&&<button className="instr-control" onClick={onAction}>{action}</button>}</div>
}
export function Message({title='Data is cached',description='Last successful sync 09:00. Values are not current.',status='stale'}:{title?:string;description?:string;status?:Status}){
 return <div className="instr-note" role="status" data-status={status}><strong>{title}</strong><span className="instr-sub">{description}</span></div>
}
export function Skeleton(){return <div className="instr-stack" role="status" aria-label="Loading"><span className="instr-skeleton" style={{width:'35%'}}/><span className="instr-skeleton" style={{width:'70%',height:32}}/><span className="instr-skeleton" style={{width:'55%'}}/><span className="instr-skeleton" style={{width:'100%',height:48}}/></div>}
export type AgendaItem={time:string;title:string;detail:string;current?:boolean};
export const agenda:AgendaItem[]=[{time:'09:00',title:'Product planning',detail:'45 min · planning'},{time:'10:30',title:'Focus block',detail:'90 min · available',current:true},{time:'13:30',title:'Design review',detail:'30 min · meeting'},{time:'15:00',title:'Project sync',detail:'45 min · meeting'}];
export function AgendaList({items=agenda}:{items?:AgendaItem[]}){return <div className="instr-time-list">{items.map(e=><div className="instr-event" key={e.time+e.title}><span className="instr-event-time">{e.time}</span><i className="instr-event-marker" data-current={!!e.current} aria-hidden="true"/><div><strong>{e.title}</strong><small>{e.detail}</small></div></div>)}</div>}
export type Article={category:string;time:string;title:string;image?:string};
export const news:Article[]=[{category:'TECH',time:'09:18',title:'A new generation of repairable personal electronics'},{category:'DESIGN',time:'08:42',title:'A closer look at industrial objects built to last'},{category:'CULTURE',time:'07:56',title:'The enduring appeal of analog instruments'},{category:'SCIENCE',time:'07:20',title:'Researchers explore more efficient sensors'}];
export function EditorialRow({article,showMedia=true}:{article:Article;showMedia?:boolean}){return <div className="instr-news">{showMedia&&<div className="instr-media">{article.image?<img src={article.image} alt=""/>:<span>NO IMAGE</span>}</div>}<div className="instr-news-body"><div className="instr-news-meta"><b>{article.category}</b> · {article.time}</div><h3>{article.title}</h3></div></div>}
export function CalendarGrid({year=2026,month=12,today=25}:{year?:number;month?:number;today?:number}){
 const days=new Date(year,month,0).getDate(),offset=(new Date(year,month-1,1).getDay()+6)%7;
 return <div className="instr-calendar" aria-label={'Calendar '+month+'/'+year}>{['M','T','W','T','F','S','S'].map((d,i)=><span key={'w'+i} className="instr-sub" style={{textAlign:'center',fontSize:10}}>{d}</span>)}{Array.from({length:offset+days},(_,i)=>{const d=i-offset+1;return <span key={i} className="instr-day" data-blank={d<1} data-past={d>0&&d<today} data-today={d===today}>{d>0?d:''}</span>})}</div>
}
export function FocusGrid({now=24}:{now?:number}){
 const intervals=Array.from({length:48},(_,i)=>i>=16&&i<38?(i===18||i===27||i===28||i===32?0:(i===21||i===29)?0.5:1):1);
 return <div className="instr-focus-grid" aria-label="48 half-hour windows, availability fixture">{intervals.map((v,i)=><span key={i} className="instr-focus-cell" style={{opacity:(i<16||i>=38)?0.16:1}} title={(Math.floor(i/2)+'').padStart(2,'0')+':'+(i%2?'30':'00')}><i style={{width:100*v+'%'}}/>{i===now&&<span/>}</span>)}</div>
}
export function TimeRibbon({hour=12}:{hour?:number}){
 const x=(t:number)=>(t-8)/11*280;
 const blocks=[{a:8,b:9.25,free:true},{a:9.25,b:10.5,free:false},{a:10.5,b:13.5,free:true},{a:13.5,b:15,free:false},{a:15,b:19,free:true}];
 return <svg className="instr-line" viewBox="0 0 280 60" role="img" aria-label="Availability schedule from 08:00 to 19:00"><rect x="0" y="12" width="280" height="22" rx="4" fill={palette.track}/>{blocks.map(({a,b,free})=><rect key={a} x={x(a)} width={x(b)-x(a)} y="12" height="22" rx="2" fill={free&&hour>=a&&hour<b?palette.signal:free?palette.history:palette.occupied}/>)}<line x1={x(Math.max(8,Math.min(19,hour)))} x2={x(Math.max(8,Math.min(19,hour)))} y1="7" y2="39" stroke={palette.cursor} strokeWidth="1.3"/>{[8,12,16,19].map(t=><text key={t} x={x(t)} y="54" textAnchor={t===8?'start':t===19?'end':'middle'} fontSize="10" fill={palette.secondary}>{String(t).padStart(2,'0')}:00</text>)}</svg>
}
export function ActivityBars({values=[140,190,154,230,184,363,248],unit='views',compact=false}:{values?:Array<number|null>;unit?:string;compact?:boolean}){
 const max=Math.max(1,...values.filter((v):v is number=>v!==null&&Number.isFinite(v)));const target=Math.ceil(max/50)*50||50;
 const width=280/Math.max(1,values.length),baseline=compact?62:92,plotHeight=compact?43:72,y=(v:number)=>baseline-Math.max(0,v)/target*plotHeight;
 return <svg className="instr-line" viewBox={compact?'0 0 280 88':'0 0 280 115'} role="img" aria-label={'Zero-based bars in '+unit+', maximum '+target}><text x="0" y="11" fill={palette.secondary} fontSize={compact?13:10}>{format(target)} {unit}</text><line x1="0" x2="280" y1={baseline} y2={baseline} stroke={palette.track}/>{values.map((v,i)=>v===null?<rect key={i} x={i*width+2} y={baseline-12} width={Math.max(1,width-4)} height="12" stroke={palette.history} fill="none" strokeDasharray="3 2" rx="2"/>:v===0?<circle key={i} cx={i*width+width/2} cy={baseline} r="2" fill={palette.history}/>:<rect key={i} x={i*width+2} y={y(v)} width={Math.max(1,width-4)} height={Math.max(0,baseline-y(v))} rx="3" fill={i===values.length-1?palette.signal:palette.history}/>)}<text x="0" y={baseline+17} fill={palette.secondary} fontSize={compact?13:10}>{compact?"–6 d":"EARLIEST"}</text><text x="280" y={baseline+17} textAnchor="end" fill={palette.secondary} fontSize={compact?13:10}>{compact?"TODAY":"LATEST"}</text></svg>
}

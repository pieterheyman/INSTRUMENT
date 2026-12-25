import React,{useState} from 'react';
import type {Meta,StoryObj} from '@storybook/react-vite';
import {ActivityBars, AgendaList, CalendarGrid, DataTable, EditorialRow, EmptyState, FocusGrid, Kpi, Meter, Message, SearchField, Segmented, Skeleton, Spark, StatusSignal, TimeRibbon, news,type Status} from './System';
function Demo({title,children}:{title:string;children:React.ReactNode}){return <div className="instrument instr-panel" style={{width:'min(440px,100%)'}}><div className="instr-panel-title"><h2 style={{fontSize:18,margin:0}}>{title}</h2></div>{children}</div>}
function Metric(){return <Demo title="Metric tile"><Kpi label="Page views" value="2,481" unit="views" detail="Last 7 days" delta="+12%" series={[9,10,7,12,17,14,19]}/></Demo>}
const meta={title:'Components/Dashboard building blocks',component:Metric,parameters:{layout:'centered'}} satisfies Meta<typeof Metric>;
export default meta;
type Story=StoryObj<typeof meta>;
export const MetricTile:Story={};
export const StatusIndicators:Story={render:()=> <Demo title="Status indicators"><div className="instr-stack">{(['current','stale','missing','paused'] as Status[]).map(status=><div key={status} className="instr-row"><StatusSignal status={status}/><span className="instr-sub">{status==='current'?'Latest observation':status==='stale'?'Previously cached':status==='missing'?'Not measured':'Update suspended'}</span></div>)}</div></Demo>};
function MeterDemo(){const [v,setV]=useState(76),[status,setStatus]=useState<Status>('current');return <Demo title="Progress control"><Meter label="Daily capacity" value={v} status={status}/><label className="instr-field">Value<input type="range" min="0" max="100" value={v} onChange={e=>setV(Number(e.target.value))} style={{accentColor:'#FF6A16'}}/></label><div style={{marginTop:16}}><Segmented label="Data status" options={['current','stale','missing']} value={status} onChange={s=>setStatus(s as Status)}/></div></Demo>}
export const ProgressMeter:Story={render:()=> <MeterDemo/>};
export const Sparkline:Story={render:()=> <Demo title="Trend / gap handling"><Spark values={[2,4,5,null,3,7,8]}/><p className="instr-sub">Domain is 2–8; unavailable interval remains a break.</p></Demo>};
export const ActivityChart:Story={render:()=> <Demo title="Activity / missing vs zero"><ActivityBars values={[4,8,null,0,9,12,7]} unit="events"/></Demo>};
function Controls(){const [range,setRange]=useState('7 days'),[query,setQuery]=useState(''),[mode,setMode]=useState('Overview'),[sort,setSort]=useState('Newest'),[active,setActive]=useState(false);return <Demo title="Controls"><div className="instr-stack"><Segmented value={range} onChange={setRange}/><SearchField value={query} onChange={setQuery}/><label className="instr-field">Sort<select className="instr-control" value={sort} onChange={e=>setSort(e.target.value)}><option>Newest</option><option>Oldest</option></select></label><div className="instr-nav" role="tablist">{['Overview','Details'].map(t=><button type="button" key={t} role="tab" aria-selected={t===mode} onClick={()=>setMode(t)}>{t}</button>)}</div><div className="instr-sub" role="tabpanel">{mode} · {range} · {sort}{query?' · '+query:''}</div><button className="instr-control instr-control-primary" onClick={()=>setActive(a=>!a)}>{active?'Applied — reset':'Apply'}</button><button className="instr-control" disabled>Disabled action</button></div></Demo>}
export const InputControls:Story={render:()=> <Controls/>};
export const SearchableTable:Story={render:()=> <div className="instrument instr-panel" style={{width:'min(720px,100%)'}}><DataTable/></div>};
export const AgendaRows:Story={render:()=> <Demo title="Agenda"><AgendaList/></Demo>};
export const ScheduleRibbon:Story={render:()=> <Demo title="Time ribbon"><TimeRibbon/></Demo>};
export const CalendarCells:Story={render:()=> <Demo title="Calendar matrix"><div style={{maxWidth:232}}><CalendarGrid/></div></Demo>};
export const FocusCells:Story={render:()=> <Demo title="Focus grid"><div style={{maxWidth:232}}><FocusGrid/></div></Demo>};
export const EditorialRows:Story={render:()=> <Demo title="Editorial rows"><div className="instr-stack">{news.slice(0,3).map((article,i)=><EditorialRow key={i} article={article}/>)}</div></Demo>};
export const EmptyAndLoading:Story={render:()=> <Demo title="Loading & unavailable"><div className="instr-stack"><Skeleton/><EmptyState/><Message title="Data is cached" description="Keep the last known reading neutral and show its time."/><Message title="Current measurement" status="current" description="Orange identifies the confirmed current state."/></div></Demo>};

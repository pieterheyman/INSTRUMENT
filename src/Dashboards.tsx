import React,{useState} from 'react';
import {ActivityBars, AgendaList, DataTable, EditorialRow, FocusGrid, Kpi, Meter, Message, Panel, Segmented, Spark, StatusSignal, TimeRibbon, news, format, type DataRow} from './System';
import {Widget} from './Widgets';
import {palette} from './Graph';

type DashboardKind='personal'|'analytics'|'operations'|'editorial'|'portfolio';
export const dashboardNames:Record<DashboardKind,string>={personal:'Personal overview',analytics:'Editorial analytics',operations:'Device operations',editorial:'Editorial command centre',portfolio:'Collection dashboard'};
const fixtureTrend=[140,190,154,230,184,363,248];
const metricData={
 Today:{views:248,users:112,articles:2,avg:'2m 18s',values:[12,22,18,40,44,52,60]},
 '7 days':{views:1509,users:784,articles:7,avg:'2m 42s',values:fixtureTrend},
 '30 days':{views:6482,users:2830,articles:28,avg:'2m 31s',values:[910,1230,1510,1300,1532]},
};
function Header({title,subtitle,children}:{title:string;subtitle:string;children?:React.ReactNode}){return <header className="instr-head"><div><p className="instrument-label">INSTRUMENT / DASHBOARD SYSTEM</p><h1>{title}</h1><p className="instr-sub">{subtitle}</p></div><div className="instr-stack-tight" style={{justifyItems:'end'}}><StatusSignal status="current" label="Illustrative data"/>{children}</div></header>}
function SectionHeading({title,detail}:{title:string;detail?:string}){return <div className="instr-section-head"><h2>{title}</h2>{detail&&<span className="instr-sub">{detail}</span>}</div>}
function MetricPanel({label,value,unit,detail,series,delta}:{label:string;value:string|number;unit:string;detail:string;series?:number[];delta?:string}){return <Panel span={3}><Kpi label={label} value={value} unit={unit} detail={detail} series={series} delta={delta}/></Panel>}
function Personal(){
 return <><Header title="Dayline" subtitle="Your day at a glance · Friday 25 December · 12:00"/><div className="instr-grid">
 <MetricPanel label="Steps" value="7,600" unit="steps" detail="of 10,000" series={[2,3,4,5,6,6.8,7.6]}/>
 <MetricPanel label="Next meeting" value="13:30" unit="local time" detail="Design review"/>
 <MetricPanel label="Focus" value="1h 30m" unit="remaining" detail="Current free interval"/>
 <MetricPanel label="Weather" value="8°" unit="Celsius" detail="Cloudy" series={[5,6,8,9,7,6,5]}/>
 <Panel title="Schedule" detail="08:00–19:00" span={8}><div className="instr-stack"><TimeRibbon/><AgendaList/></div></Panel>
 <Panel title="Daily goals" detail="Today" span={4}><div className="instr-stack"><Meter value={76} label="Steps"/><Meter value={65} label="Focus target"/><Meter value={40} label="Reading target"/><div className="instr-sub">Each meter shows measured progress toward its own target.</div></div></Panel>
 <Panel title="Focus availability" detail="48 × 30 min" span={4}><FocusGrid/></Panel><Panel title="Recent activity" detail="Steps ×1,000" span={4}><ActivityBars values={[5,6,4,7,9,8,7.6]} unit="k steps"/></Panel><Panel title="Signals" span={4}><div className="instr-stack"><Message title="Calendar synced" description="As of 12:00, next event at 13:30." status="current"/><Message title="Weather cached" description="Last weather refresh 11:40." status="stale"/></div></Panel>
 </div></>
}
function Analytics(){
 const [period,setPeriod]=useState<keyof typeof metricData>('7 days'),d=metricData[period];const rows:DataRow[]=[{name:'Design notes',category:'Editorial',value:Math.round(d.views*.26),status:'current'},{name:'Release archive',category:'News',value:Math.round(d.views*.22),status:'current'},{name:'Independent radar',category:'Research',value:Math.round(d.views*.14),status:'stale'},{name:'Collector guide',category:'Editorial',value:Math.round(d.views*.12),status:'current'},{name:'New source',category:'Research',value:0,status:'missing'}];
 return <><Header title="Site intelligence" subtitle="Content performance · synthetic analytics"><Segmented value={period} onChange={v=>setPeriod(v as keyof typeof metricData)}/></Header><div className="instr-grid">
 <MetricPanel label="Page views" value={format(d.views)} unit="views" detail={period} series={d.values}/>
 <MetricPanel label="Visitors" value={format(d.users)} unit="unique visitors" detail={period}/>
 <MetricPanel label="Published" value={d.articles} unit="articles" detail={period}/>
 <MetricPanel label="Read time" value={d.avg} unit="average" detail={period}/>
 <Panel title="Traffic" detail={period} span={8}><ActivityBars values={d.values}/></Panel>
 <Panel title="Acquisition" detail="Share of visits" span={4}><div className="instr-stack"><Meter label="Organic search" value={48}/><Meter label="Direct" value={31}/><Meter label="Referral" value={21}/></div></Panel>
 <Panel title="Top content" detail="Sortable sample table" span={12}><DataTable rows={rows}/></Panel>
 </div></>
}
function Operations(){
 const [section,setSection]=useState('All'),nodes=[{name:'Home gateway',category:'Network',status:'current' as const,value:1},{name:'Archive volume',category:'Storage',status:'current' as const,value:2},{name:'Local inference',category:'Compute',status:'paused' as const,value:90},{name:'Weather feed',category:'Network',status:'stale' as const,value:180},{name:'Backup sensor',category:'Compute',status:'missing' as const,value:0}];
 return <><Header title="System monitor" subtitle="Local services and devices · synthetic health signals"><Segmented options={['All','Network','Storage','Compute']} value={section} onChange={setSection} label="Service type"/></Header><div className="instr-grid">
 <MetricPanel label="Availability" value="99.8%" unit="observed uptime" detail="24 hours" series={[99.7,99.9,100,99.8,99.8]}/>
 <MetricPanel label="CPU" value="24%" unit="utilized" detail="Now" series={[15,40,21,34,24]}/>
 <MetricPanel label="Memory" value="5.2 GB" unit="of 8 GB" detail="65%"/>
 <MetricPanel label="Storage" value="76%" unit="used" detail="389 / 512 GB"/>
 <Panel title="Utilization" span={7}><div className="instr-stack"><Meter label="CPU" value={24}/><Meter label="Memory" value={65}/><Meter label="Storage" value={76}/><Meter label="Battery" value={null} status="missing"/></div></Panel>
 <Panel title="Recent signals" span={5}><div className="instr-stack"><Message title="Backup sensor unavailable" description="No measurement available; excluded from totals." status="missing"/><Message title="Weather feed cached" description="Observed at 11:40; not a current reading."/><Message title="Gateway responding" description="Last check 12:00, 16 ms." status="current"/></div></Panel>
 <Panel title="Services" detail={section} span={12}><DataTable rows={section==='All'?nodes:nodes.filter(n=>n.category===section)} unit="Last check (min)"/></Panel>
 </div></>
}
function Editorial(){
 const [filter,setFilter]=useState('All'),articles=filter==='All'?news:news.filter(a=>a.category===filter);
 return <><Header title="Editorial desk" subtitle="Newsroom overview · illustrative articles"><Segmented label="Article category" options={['All','TECH','DESIGN','CULTURE','SCIENCE']} value={filter} onChange={setFilter}/></Header><div className="instr-grid">
 <MetricPanel label="Published" value="86" unit="articles" detail="All time"/><MetricPanel label="Drafts" value="12" unit="articles" detail="In progress"/><MetricPanel label="Research queue" value="8" unit="candidates" detail="To verify"/><MetricPanel label="Today" value="2" unit="published" detail="As of 12:00"/>
 <Panel title="Latest stories" detail={filter} span={7}><div className="instr-stack" style={{gap:20}}>{articles.map((a,i)=><EditorialRow key={i} article={a}/>)}</div></Panel>
 <Panel title="Publishing rhythm" detail="Last 7 days" span={5}><ActivityBars values={[1,2,1,1,2,0,2]} unit="articles"/><div className="instr-sub">Bars share a zero-based count scale.</div></Panel>
 <Panel title="Work queue" span={12}><DataTable rows={[{name:'Field instruments',category:'Review',value:2,status:'current'},{name:'Analog design',category:'Research',value:3,status:'stale'},{name:'New release',category:'Draft',value:1,status:'current'},{name:'Supplier source',category:'Verification',value:0,status:'missing'}]} unit="Items"/></Panel>
 </div></>
}
function Portfolio(){
 return <><Header title="Collection overview" subtitle="Independent watch collection · concept inventory"/><div className="instr-grid">
 <MetricPanel label="Collection" value="12" unit="pieces" detail="Inventory"/><MetricPanel label="Automatic" value="8" unit="pieces" detail="67% of total"/><MetricPanel label="Quartz" value="4" unit="pieces" detail="33% of total"/><MetricPanel label="Servicing" value="2" unit="pieces" detail="Due this year"/>
 <Panel title="Movement mix" detail="12 total" span={4}><Meter label="Automatic" value={8/12*100}/><Meter label="Quartz" value={4/12*100}/></Panel><Panel title="Wrist time" detail="Wear occasions" span={8}><ActivityBars unit="wears" values={[2,4,1,2,5,4,2]}/></Panel>
 <Panel title="Inventory" span={12}><DataTable unit="Case mm" rows={[{name:'Field instrument',category:'Automatic',value:38,status:'current'},{name:'Dive instrument',category:'Automatic',value:40,status:'current'},{name:'Chronograph concept',category:'Quartz',value:39,status:'current'},{name:'Unverified reference',category:'Unknown',value:0,status:'missing'}]}/></Panel>
 </div></>
}
export function Dashboard({kind='personal'}:{kind?:DashboardKind}){const Component={personal:Personal,analytics:Analytics,operations:Operations,editorial:Editorial,portfolio:Portfolio}[kind];return <div className="instrument instr-dashboard"><Component/></div>}

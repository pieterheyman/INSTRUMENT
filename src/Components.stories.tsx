import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Axis, Bar, Cell, Marker, Graph, palette } from './Graph';
function Primitives(){
 return <main className="instrument instrument-sheet"><p className="instrument-label">COMPONENTS / PLOT GEOMETRY</p><h1>Reusable primitives</h1><p>The native SVG elements are shared across the specimens: bars, reference axes, markers, and matrix cells. Use them with data-proportional geometry rather than decorative visuals.</p>
 <div className="instrument-grid">
 <div className="instrument-spec"><p className="instrument-label">BAR</p><svg viewBox="0 0 180 92" width="100%"><Axis x2={180} y={80}/><Bar x={20} y={32} width={34} height={48}/><Bar x={72} y={12} width={34} height={68} fill={palette.signal}/></svg><p>Zero baseline; 2–4 corner radius.</p></div>
 <div className="instrument-spec"><p className="instrument-label">REFERENCE</p><svg viewBox="0 0 180 92" width="100%"><Axis x2={180} y={20} dashed color={palette.secondary}/><Axis x2={180} y={80}/><path d="M5 70 L55 49 L112 59 L160 28" stroke={palette.primary} strokeWidth="2.5" fill="none"/><Marker x={160} y={28}/></svg><p>Goal / baseline / latest point.</p></div>
 <div className="instrument-spec"><p className="instrument-label">CELL</p><svg viewBox="0 0 180 92" width="100%">{[palette.track,palette.occupied,palette.history,palette.secondary].map((c,i)=><Cell key={i} x={i*32} y={20} fill={c}/>)}<Cell x={128} y={20} fill={palette.surface} outline={palette.signal}/><Cell x={0} y={52} fill={palette.surface} outline={palette.history}/><text x={32} y={70} fill={palette.secondary} fontSize={10}>MISSING</text></svg><p>Ordered neutral levels; outlined current cell.</p></div>
 <div className="instrument-spec"><p className="instrument-label">MARKER</p><svg viewBox="0 0 180 92" width="100%"><Axis x2={180} y={46}/><Marker x={20} y={46} fill={palette.history}/><Marker x={90} y={46} fill={palette.signal}/><line x1={150} x2={150} y1={28} y2={65} stroke={palette.cursor} strokeWidth="1.5"/></svg><p>Current point and time cursor.</p></div>
 </div></main>;
}
const meta={title:'Components/Primitives and states',component:Primitives,parameters:{layout:'padded'}} satisfies Meta<typeof Primitives>;
export default meta;
type Story=StoryObj<typeof meta>;
export const Geometry:Story={};
export const DataStates:Story={render:()=> <main className="instrument instrument-sheet"><p className="instrument-label">STATE STRIP / ILLUSTRATIVE</p><h1>Zero is not missing.</h1><p>Current, stale, unavailable, measured zero and partial today are separate meanings. Cached observations lose the orange current signal.</p><div className="instrument-state">{(['current','stale','missing','zero','partial'] as const).map(s=><div key={s}><p className="instrument-label" style={{marginBottom:8}}>{s}</p><Graph pattern="G01" state={s}/></div>)}</div></main>};

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Graph, palette, catalogue, type Pattern, Axis, Bar, Cell, Marker } from './Graph';

function Sheet({label,title,children}:{label:string;title:string;children:React.ReactNode}){
 return <main className="instrument instrument-sheet"><p className="instrument-label">{label}</p><h1>{title}</h1>{children}</main>;
}
function Welcome(){
 return <Sheet label="INSTRUMENT / V1.0" title="Less, but better.">
  <p>A living visual reference for compact, dark-mode iPhone information instruments. Functional modernism, precision electronic instrumentation, and editorial restraint. One question, one main reading, one chart.</p>
  <div className="instrument-rule"/>
  <div className="instrument-grid">{[['FOUNDATIONS','Color, type, geometry'],['COMPONENTS','Independent editable primitives'],['GRAPH ATLAS','G01–G12 chart specimens'],['GUIDELINES','Integrity, states, implementation']].map(([a,b])=><div key={a} className="instrument-spec"><p className="instrument-label">{a}</p><p>{b}</p></div>)}</div>
  <h2>Design fixtures</h2><p>All values on this website are illustrative, not personal measurements. G01, G08 and G09 extend established widget patterns; nine additional patterns are proposed for future use.</p>
  <div className="instrument-rule"/><Graph pattern="G01"/>
 </Sheet>;
}
const meta={title:'INSTRUMENT/Overview',component:Welcome,parameters:{layout:'padded'}} satisfies Meta<typeof Welcome>;
export default meta;
type Story=StoryObj<typeof meta>;
export const Introduction:Story={};

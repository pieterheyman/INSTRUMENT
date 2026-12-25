import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { palette } from './Graph';

const roles:Record<string,string>={surface:'Matte black · background',primary:'Warm white · primary reading',signal:'Safety orange · meaningful active state',secondary:'Neutral grey · labels and reference',history:'History or inactive measures',occupied:'Booked or inactive blocks',track:'Track, baseline or placeholder',cursor:'Tiny current-time marker'};
function Foundations(){
 return <main className="instrument instrument-sheet"><p className="instrument-label">FOUNDATIONS / TOKENS</p><h1>The visual language</h1><p>Use orange for a single defined semantic state. Flat fills, high contrast, no shadows or ornamental gradients.</p><div className="instrument-grid">{Object.entries(palette).map(([k,v])=><div className="instrument-spec" key={k}><div className="instrument-swatch" style={{background:v}}/><strong>{v}</strong><p>{roles[k]}</p></div>)}</div>
 <h2>Typography</h2><p>Native modernist sans-serif · Helvetica Neue / Arial fallback in this web reference.</p><p className="instrument-label">LABEL / 13 · SEMIBOLD</p><div className="instrument-readout">0123</div><div className="instrument-unit">40 primary readout · 13 unit label</div>
 <h2>Geometry</h2><p>300 × 300 small canvas; 34 outer inset; 232 × 232 usable area. Standard chart zone 232 × 90–110; compact stats chart 44 tall. 2–3 line stroke; 1–1.5 baseline; 4–5 latest-point radius. Bar radius 2–4; cell radius 3–4. Ring stroke 12–14. Adapt medium and large to actual aspect ratio and use about 18 pt padding in native large widgets.</p>
 <svg viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="300 square canvas and 34 inset"><rect x="1" y="1" width="298" height="298" rx="8" fill="#0B0B0B" stroke="#606060"/><rect x="34" y="34" width="232" height="232" fill="none" stroke="#FF6A16" strokeDasharray="4 4"/><text x="150" y="174" fill="#F7F6F2" textAnchor="middle" fontSize="18">232 × 232</text><text x="150" y="21" fill="#A3A3A3" textAnchor="middle" fontSize="11">34 inset</text></svg>
 </main>
}
const meta={title:'Foundations/Design tokens',component:Foundations,parameters:{layout:'padded'}} satisfies Meta<typeof Foundations>;
export default meta;
export const VisualLanguage:StoryObj<typeof meta>={};

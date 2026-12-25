import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {Graph} from './Graph';
function WidgetPatterns(){return <main className="instrument instrument-sheet"><p className="instrument-label">WIDGET PATTERNS / REFERENCE STUDIES</p><h1>Existing design language</h1><p>These are representative chart studies based on established patterns, not full production Scriptable widgets. All values are illustrative.</p><div className="instrument-state"><div><p className="instrument-label">CHRONOLUME STATS</p><Graph pattern="G01"/></div><div><p className="instrument-label">ACTIVITY / MONTH GRID</p><Graph pattern="G08"/></div><div><p className="instrument-label">FOCUS TIME / CALENDAR</p><Graph pattern="G09"/></div></div><h2>Editorial patterns</h2><p>VRT NWS and TECH PULSE use compact aligned editorial rows, proportional thumbnails, orange semantic category labels and readable warm-white headlines. Keep production code separate until its data access and rendering are verified.</p></main>}
const meta={title:'Widget patterns/Reference studies',component:WidgetPatterns,parameters:{layout:'padded'}} satisfies Meta<typeof WidgetPatterns>;
export default meta;
export const RepresentativeWidgets:StoryObj<typeof meta>={};

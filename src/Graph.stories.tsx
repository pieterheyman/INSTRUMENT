import type { Meta, StoryObj } from '@storybook/react-vite';
import { Graph, catalogue, type Pattern } from './Graph';

const meta = {
 title: 'Graph Atlas/Specimens',
 component: Graph,
 tags: ['autodocs'],
 argTypes: {
  pattern: { control: 'select', options: Object.keys(catalogue) },
  state: { control: 'select', options: ['current','stale','missing','zero','partial'], description:'Synthetic fixture. Zero is supported for quantity and meters; partial for G01 and G03. Other patterns use their applicable state.' },
  percentage: { control: { type:'range', min:0,max:100,step:1 }, description:'Used only for the bullet, segmented and radial meters.' },
 },
 args:{pattern:'G01',state:'current',percentage:76},
} satisfies Meta<typeof Graph>;
export default meta;
type Story=StoryObj<typeof meta>;
const specimen=(pattern:Pattern):Story=>({name:pattern+' / '+catalogue[pattern].name,args:{pattern},parameters:{docs:{description:{story:catalogue[pattern].purpose+' '+catalogue[pattern].encoding+' '+(catalogue[pattern].existing?'Extends an existing widget pattern.':'Proposed reusable pattern; not yet a production widget.')}}}});
export const G01 = { ...specimen('G01'), name: 'G01 / Activity bars' } satisfies Story;
export const G02 = { ...specimen('G02'), name: 'G02 / Sparkline' } satisfies Story;
export const G03 = { ...specimen('G03'), name: 'G03 / Target line' } satisfies Story;
export const G04 = { ...specimen('G04'), name: 'G04 / Bullet meter' } satisfies Story;
export const G05 = { ...specimen('G05'), name: 'G05 / Segmented meter' } satisfies Story;
export const G06 = { ...specimen('G06'), name: 'G06 / Radial meter' } satisfies Story;
export const G07 = { ...specimen('G07'), name: 'G07 / Diverging bars' } satisfies Story;
export const G08 = { ...specimen('G08'), name: 'G08 / Activity heatmap' } satisfies Story;
export const G09 = { ...specimen('G09'), name: 'G09 / Time ribbon' } satisfies Story;
export const G10 = { ...specimen('G10'), name: 'G10 / Stacked composition' } satisfies Story;
export const G11 = { ...specimen('G11'), name: 'G11 / Histogram' } satisfies Story;
export const G12 = { ...specimen('G12'), name: 'G12 / Percentile range' } satisfies Story;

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
export const G01=specimen('G01');
export const G02=specimen('G02');
export const G03=specimen('G03');
export const G04=specimen('G04');
export const G05=specimen('G05');
export const G06=specimen('G06');
export const G07=specimen('G07');
export const G08=specimen('G08');
export const G09=specimen('G09');
export const G10=specimen('G10');
export const G11=specimen('G11');
export const G12=specimen('G12');

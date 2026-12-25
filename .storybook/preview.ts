import type { Preview } from '@storybook/react-vite';
import '../src/instrument.css';
import '../src/system.css';
const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { options: { instrument: { name: 'Instrument', value: '#171717' }, paper: { name: 'Paper', value: '#F7F6F2' } } },
    options: { storySort: { order: ['INSTRUMENT', 'Foundations', 'Components', 'Graph Atlas', 'Widgets', 'Dashboards', 'Layouts', 'Widget patterns', 'Guidelines'] } },
    docs: { codePanel: true },
  },
  initialGlobals: { backgrounds: { value: 'instrument' } },
};
export default preview;

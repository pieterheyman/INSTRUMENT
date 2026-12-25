import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
addons.setConfig({
  theme: create({
    base: 'dark', brandTitle: 'INSTRUMENT', brandUrl: './',
    colorPrimary: '#F7F6F2', colorSecondary: '#FF6A16',
    appBg: '#111111', appContentBg: '#171717', appBorderColor: '#333333',
    appBorderRadius: 4, textColor: '#F7F6F2', textMutedColor: '#A3A3A3',
    barBg: '#0B0B0B', barTextColor: '#A3A3A3', barSelectedColor: '#FF6A16',
    fontBase: '"Helvetica Neue", Arial, sans-serif', fontCode: 'monospace',
  }),
});

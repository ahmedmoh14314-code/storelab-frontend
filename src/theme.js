import { createTheme } from '@mantine/core';

// Central design tokens for the whole app.
export const theme = createTheme({
  primaryColor: 'navy',
  primaryShade: 7,
  colors: {
    navy: [
      '#eef2fa', '#d9e0ef', '#b0bfdf', '#859bce', '#617dc0',
      '#4a69b8', '#3d5fb5', '#2e4f9f', '#24458f', '#1a2b4c',
    ],
    amber: [
      '#fff8e6', '#fdefd2', '#f9dca4', '#f5c872', '#f2b748',
      '#f0ac2d', '#efa61e', '#d49111', '#bd8008', '#a46d00',
    ],
  },
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  headings: {
    fontFamily: '"Plus Jakarta Sans", Inter, sans-serif',
    fontWeight: '700',
  },
  defaultRadius: 'md',
  cursorType: 'pointer',
  components: {
    Button: { defaultProps: { radius: 'md' } },
    Card: { defaultProps: { radius: 'lg', withBorder: true } },
    Paper: { defaultProps: { radius: 'lg' } },
    Container: { defaultProps: { size: 'xl' } },
  },
});

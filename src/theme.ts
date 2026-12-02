import { createTheme } from '@mui/material/styles';

/**
 * One theme, two color schemes (light + dark).
 * Components should only use theme tokens ('primary.main', 'text.primary',
 * 'background.paper', 'divider', ...) and never hard-coded colors.
 * Then every color in the app follows the active mode automatically.
 */
const theme = createTheme({
  cssVariables: {
    // Adds data-mui-color-scheme="light|dark" on <html>
    colorSchemeSelector: 'data',
  },

  colorSchemes: {
    light: {
      palette: {
        primary: {
          light: '#A8484F',
          main: '#800020', // maroon
          dark: '#5A0016',
          contrastText: '#FFFFFF',
        },
        secondary: {
          light: '#4A4A4A',
          main: '#111111',
          dark: '#000000',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#FAF5F3', // warm blush-white
          paper: '#FFFFFF',
        },
        text: {
          primary: '#111111',
          secondary: '#4A4A4A',
        },
        divider: '#EBDDDA',
      },
    },

    dark: {
      palette: {
        primary: {
          light: '#FFFFFF',
          main: '#FFFFFF', // white accent instead of maroon
          dark: '#D9D9D9',
          contrastText: '#0A0A0A',
        },
        secondary: {
          light: '#E5E5E5',
          main: '#D4D4D4',
          dark: '#A3A3A3',
          contrastText: '#0A0A0A',
        },
        background: {
          default: '#0A0A0A', // near-black
          paper: '#141414',
        },
        text: {
          primary: '#FAFAFA',
          secondary: '#A3A3A3',
        },
        divider: '#2A2A2A',
      },
    },
  },

  shape: { borderRadius: 10 },

  components: {
    MuiListItemButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&:hover': {
            backgroundColor: `rgba(${theme.vars!.palette.primary.mainChannel} / 0.1)`,
          },
        }),
      },
    },
  },
});

export default theme;
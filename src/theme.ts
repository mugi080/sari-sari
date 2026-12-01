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
          light: '#E06A80',
          main: '#B02A45', // lifted maroon so it stays readable on dark
          dark: '#800020',
          contrastText: '#FFFFFF',
        },
        secondary: {
          light: '#FFFFFF',
          main: '#F2F2F2',
          dark: '#CFCFCF',
          contrastText: '#111111',
        },
        background: {
          default: '#140D0F', // deep wine-black
          paper: '#1E1417',
        },
        text: {
          primary: '#F5ECEE',
          secondary: '#BFA9AE',
        },
        divider: '#3A2A2E',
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
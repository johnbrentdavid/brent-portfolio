import { type ThemeOptions } from '@mui/material/styles';

export const getDesignTokens = (mode: 'light' | 'dark'): ThemeOptions => ({
    palette: {
        mode,
        primary: {
            main: mode === 'light' ? '#FF9800' : '#FFB74D', // Sunrise Orange
            light: '#FFC947',
            dark: '#C66900',
        },
        secondary: {
            main: mode === 'light' ? '#FF5722' : '#FF8A65', // Deep Orange / Sunrise Red
            light: '#FF8A50',
            dark: '#C41C00',
        },
        background: {
            default: mode === 'light' ? '#FFFDF7' : '#0A0A0A',
            paper: mode === 'light' ? '#FFFFFF' : '#1E1E1E',
        },
        text: {
            primary: mode === 'light' ? '#333333' : '#E0E0E0',
            secondary: mode === 'light' ? '#666666' : '#B0B0B0',
        },
    },
    typography: {
        fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '3rem',
        },
        h2: {
            fontWeight: 600,
            fontSize: '2.5rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '2rem',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontWeight: 600,
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: mode === 'light'
                        ? '0 4px 20px rgba(0,0,0,0.05)'
                        : '0 4px 20px rgba(0,0,0,0.3)',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 500,
                },
            },
        },
    },
});

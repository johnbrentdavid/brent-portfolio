import { useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import { getDesignTokens } from './theme/theme';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Certificates from './sections/Certificates';
import Education from './sections/Education';
import Events from './sections/Events';
import Contact from './sections/Contact';

function App() {
  // Default to dark mode for slick design
  const [mode, setMode] = useState<'light' | 'dark'>('dark');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
        <Navbar toggleColorMode={colorMode.toggleColorMode} mode={mode} />

        <Box component="main">
          <Hero />
          <Experience />
          <Certificates />
          <Education />
          <Events />
          <Contact />
        </Box>

        <Box
          component="footer"
          sx={{
            py: 3,
            textAlign: 'center',
            bgcolor: theme.palette.mode === 'light' ? 'grey.100' : 'grey.900'
          }}
        >
          © {new Date().getFullYear()} Brent David. All rights reserved.
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;

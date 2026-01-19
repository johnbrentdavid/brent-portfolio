import { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, useTheme, Drawer, List, ListItem, useMediaQuery, Container } from '@mui/material';
import { MdDarkMode, MdLightMode, MdMenu } from 'react-icons/md';

interface NavbarProps {
    toggleColorMode: () => void;
    mode: 'light' | 'dark';
}

const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Certifications', id: 'certificates' },
    { label: 'Education', id: 'education' },
    { label: 'Events', id: 'events' },
    { label: 'Contact', id: 'contact' },
];

const Navbar: React.FC<NavbarProps> = ({ toggleColorMode, mode }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        if (isMobile) {
            setMobileOpen(false);
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const drawer = (
        <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h6" sx={{ my: 2, fontWeight: 'bold' }}>
                Brent David
            </Typography>
            <List>
                {navItems.map((item) => (
                    <ListItem key={item.id} disablePadding>
                        <Button
                            fullWidth
                            onClick={() => scrollToSection(item.id)}
                            sx={{ color: 'text.primary' }}
                        >
                            {item.label}
                        </Button>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <>
            <AppBar
                position="fixed"
                color="transparent"
                elevation={scrolled ? 4 : 0}
                sx={{
                    backdropFilter: scrolled ? 'blur(10px)' : 'none',
                    backgroundColor: scrolled
                        ? theme.palette.mode === 'light' ? 'rgba(255,255,255,0.8)' : 'rgba(18,18,18,0.8)'
                        : 'transparent',
                    transition: 'all 0.3s',
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar disableGutters>
                        <Typography
                            variant="h6"
                            component="div"
                            sx={{ flexGrow: 1, fontWeight: 800, letterSpacing: 1 }}
                            color="text.primary"
                        >
                            BD.
                        </Typography>

                        {!isMobile && (
                            <Box sx={{ display: 'flex', gap: 2, mr: 2 }}>
                                {navItems.map((item) => (
                                    <Button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        sx={{ color: 'text.primary', fontWeight: 500 }}
                                    >
                                        {item.label}
                                    </Button>
                                ))}
                            </Box>
                        )}

                        <IconButton onClick={toggleColorMode} color="inherit">
                            {mode === 'dark' ? <MdLightMode /> : <MdDarkMode />}
                        </IconButton>

                        {isMobile && (
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={handleDrawerToggle}
                                sx={{ ml: 1 }}
                            >
                                <MdMenu />
                            </IconButton>
                        )}
                    </Toolbar>
                </Container>
            </AppBar>
            <Box component="nav">
                <Drawer
                    anchor="right"
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
                    }}
                >
                    {drawer}
                </Drawer>
            </Box>
        </>
    );
};

export default Navbar;

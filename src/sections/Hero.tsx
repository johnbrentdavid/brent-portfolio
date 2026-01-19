import { Box, Typography, Button, Stack, Avatar, useTheme, IconButton } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { getIcon } from '../utils/getIcon';

const Hero = () => {
    const theme = useTheme();

    return (
        <SectionContainer id="about">
            <Stack
                direction={{ xs: 'column-reverse', md: 'row' }}
                alignItems="center"
                spacing={8}
                justifyContent="space-between"
            >
                <Box flex={1} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                    <Typography
                        variant="overline"
                        sx={{
                            fontWeight: 600,
                            letterSpacing: 2,
                            color: theme.palette.secondary.main
                        }}
                    >
                        WELCOME TO MY PORTFOLIO
                    </Typography>
                    <Typography
                        variant="h1"
                        sx={{
                            mb: 2,
                            fontWeight: 800,
                            background: `linear-gradient(45deg, ${theme.palette.text.primary} 30%, ${theme.palette.primary.main} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        Hi, I'm {portfolioData.name}
                    </Typography>
                    <Typography
                        variant="h3"
                        color="primary"
                        sx={{ mb: 3, fontWeight: 600 }}
                    >
                        {portfolioData.title}
                    </Typography>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ mb: 4, fontSize: '1.2rem', lineHeight: 1.8, maxWidth: 600 }}
                    >
                        {portfolioData.aboutMe}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                            justifyContent: { xs: 'center', md: 'flex-start' }
                        }}
                    >
                        {portfolioData.socials.map((social) => (
                            <IconButton
                                key={social.platform}
                                component="a"
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                color="primary"
                                sx={{
                                    fontSize: '1.5rem',
                                    border: `2px solid ${theme.palette.primary.main}`,
                                    '&:hover': {
                                        backgroundColor: theme.palette.primary.main,
                                        color: theme.palette.common.white,
                                    }
                                }}
                            >
                                {getIcon(social.icon)}
                            </IconButton>
                        ))}
                        <Button
                            variant="contained"
                            size="large"
                            color="secondary"
                            href="#contact"
                            sx={{ px: 4, borderRadius: 50 }}
                        >
                            Contact Me
                        </Button>
                    </Stack>
                </Box>

                <Box flex={1} display="flex" justifyContent="center">
                    <Box
                        sx={{
                            position: 'relative',
                            width: 350,
                            height: 350,
                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: -20,
                                right: -20,
                                width: '100%',
                                height: '100%',
                                borderRadius: '50% 50% 50% 8px', // Organic shape
                                border: `4px solid ${theme.palette.primary.main}`,
                                zIndex: 0,
                            },
                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                bottom: -20,
                                left: -20,
                                width: '100%',
                                height: '100%',
                                borderRadius: '8px 50% 50% 50%',
                                backgroundColor: theme.palette.secondary.light,
                                opacity: 0.2,
                                zIndex: 0,
                            }
                        }}
                    >
                        <Avatar
                            alt={portfolioData.name}
                            src="/brent-avatar.jpg" // Placeholder as requested
                            sx={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '16px', // Modern squircle or custom shape
                                boxShadow: 4,
                                position: 'relative',
                                zIndex: 1,
                            }}
                            variant="rounded"
                        >
                            <Typography variant="h2" color="text.secondary">IMG</Typography>
                        </Avatar>
                    </Box>
                </Box>
            </Stack>
        </SectionContainer>
    );
};

export default Hero;

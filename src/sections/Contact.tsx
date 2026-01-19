import { Box, Typography, Stack, Container, useTheme, Link } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { FaEnvelope, FaPhone, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
    const theme = useTheme();

    return (
        <SectionContainer id="contact" title="Get In Touch" alternate>
            <Container maxWidth="md">
                <Stack spacing={4} alignItems="center" textAlign="center">
                    <Typography variant="h5" color="text.secondary">
                        Feel free to reach out for collaborations or just a friendly hello!
                    </Typography>

                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={4}
                        justifyContent="center"
                        sx={{ width: '100%', mt: 4 }}
                    >
                        <Box
                            sx={{
                                p: 4,
                                borderRadius: 4,
                                bgcolor: theme.palette.background.paper,
                                boxShadow: 2,
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 2
                            }}
                        >
                            <FaEnvelope size={32} color={theme.palette.primary.main} />
                            <Typography variant="h6">Email</Typography>
                            <Link
                                href={`mailto:${portfolioData.contact.email}`}
                                underline="hover"
                                color="text.primary"
                                sx={{ overflowWrap: 'anywhere' }}
                            >
                                {portfolioData.contact.email}
                            </Link>
                        </Box>

                        <Box
                            sx={{
                                p: 4,
                                borderRadius: 4,
                                bgcolor: theme.palette.background.paper,
                                boxShadow: 2,
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 2
                            }}
                        >
                            <FaLinkedin size={32} color={theme.palette.primary.main} />
                            <Typography variant="h6">LinkedIn</Typography>
                            <Link
                                href={`https://${portfolioData.contact.linkedin}`}
                                target="_blank"
                                rel="noopener"
                                underline="hover"
                                color="text.primary"
                                sx={{ overflowWrap: 'anywhere' }}
                            >
                                {portfolioData.contact.linkedin}
                            </Link>
                        </Box>
                    </Stack>

                    <Box
                        sx={{
                            p: 4,
                            borderRadius: 4,
                            bgcolor: theme.palette.background.paper,
                            boxShadow: 2,
                            width: '100%',
                            maxWidth: 400,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <FaPhone size={32} color={theme.palette.primary.main} />
                        <Typography variant="h6">Phone</Typography>
                        {portfolioData.contact.phone.map(p => (
                            <Typography key={p} variant="body1">{p}</Typography>
                        ))}
                    </Box>

                </Stack>
            </Container>
        </SectionContainer>
    );
};

export default Contact;

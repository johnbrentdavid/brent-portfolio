import { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, Stack, Chip, useTheme, TextField, InputAdornment } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { FaCertificate } from 'react-icons/fa';
import { MdSearch } from 'react-icons/md';

const Certificates = () => {
    const theme = useTheme();

    const [searchTerm, setSearchTerm] = useState('');

    const filteredCertificates = portfolioData.certificates.filter((cert) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            cert.name.toLowerCase().includes(searchLower) ||
            cert.provider.toLowerCase().includes(searchLower) ||
            cert.techStack.some(tech => tech.toLowerCase().includes(searchLower))
        );
    });

    return (
        <SectionContainer id="certificates" title="Certifications">
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
                <TextField
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search certifications..."
                    variant="outlined"
                    sx={{
                        width: '100%',
                        maxWidth: 500,
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: 2,
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '& fieldset': {
                                borderColor: theme.palette.divider,
                            },
                            '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                            },
                        }
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <MdSearch size={24} color={theme.palette.text.secondary} />
                            </InputAdornment>
                        ),
                    }}
                />
            </Box>

            <Grid container spacing={4}>
                {filteredCertificates.map((cert) => (
                    <Grid size={{ xs: 12, md: 6 }} key={cert.id}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent sx={{ p: 3 }}>
                                <Stack spacing={2}>
                                    <Stack direction="row" alignItems="center" spacing={2}>
                                        <FaCertificate size={30} color={theme.palette.secondary.main} />
                                        <Box>
                                            <Typography variant="h6" fontWeight="bold">
                                                {cert.name}
                                            </Typography>
                                            <Typography variant="subtitle2" color="primary">
                                                {cert.provider}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Stack direction="row" justifyContent="space-between">
                                        <Typography variant="body2" color="text.secondary">
                                            {cert.location}
                                        </Typography>
                                        <Typography variant="body2" fontWeight="bold">
                                            {cert.year}
                                        </Typography>
                                    </Stack>
                                    {cert.techStack && cert.techStack.length > 0 && (
                                        <Box>
                                            <Typography variant="caption" display="block" sx={{ mb: 1, textTransform: 'uppercase', opacity: 0.7 }}>
                                                Tech Stack
                                            </Typography>
                                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                                {cert.techStack.map((tech) => (
                                                    <Chip
                                                        key={tech}
                                                        label={tech}
                                                        size="small"
                                                        variant="outlined"
                                                        color="primary"
                                                    />
                                                ))}
                                            </Stack>
                                        </Box>
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </SectionContainer>
    );
};

export default Certificates;

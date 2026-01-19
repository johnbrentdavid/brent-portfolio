import { Box, Typography, Card, CardContent, Grid, Stack, useTheme } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { MdWork } from 'react-icons/md';

const Experience = () => {
    const theme = useTheme();

    return (
        <SectionContainer id="experience" title="Experience" alternate>
            <Stack spacing={4}>
                {portfolioData.experience.map((exp) => (
                    <Card
                        key={exp.id}
                        sx={{
                            position: 'relative',
                            overflow: 'visible',
                            borderLeft: `6px solid ${theme.palette.primary.main}`,
                            transition: 'transform 0.2s',
                            '&:hover': {
                                transform: 'translateY(-4px)',
                            }
                        }}
                    >
                        <CardContent sx={{ p: 4 }}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Stack spacing={1}>
                                        <Stack direction="row" alignItems="center" spacing={1}>
                                            <MdWork color={theme.palette.primary.main} size={24} />
                                            <Typography variant="h6" fontWeight="bold">
                                                {exp.title}
                                            </Typography>
                                        </Stack>
                                        <Typography variant="subtitle1" color="secondary" fontWeight="600">
                                            {exp.company}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                                            {exp.dateRange}
                                        </Typography>
                                    </Stack>
                                </Grid>
                                <Grid size={{ xs: 12, md: 8 }}>
                                    <Box component="ul" sx={{ m: 0, pl: 2 }}>
                                        {exp.description.map((desc, i) => (
                                            <Box component="li" key={i} sx={{ mb: 1, color: 'text.primary' }}>
                                                <Typography variant="body2">{desc}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                ))}
            </Stack>
        </SectionContainer>
    );
};

export default Experience;

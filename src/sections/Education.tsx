import { Box, Typography, Card, CardContent, Stack, useTheme } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
    const theme = useTheme();

    return (
        <SectionContainer id="education" title="Education" alternate>
            {portfolioData.education.map((edu) => (
                <Card key={edu.id} sx={{ maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
                    <CardContent sx={{ p: 5 }}>
                        <Stack alignItems="center" spacing={2}>
                            <Box
                                sx={{
                                    p: 2,
                                    borderRadius: '50%',
                                    backgroundColor: theme.palette.primary.light,
                                    color: theme.palette.primary.dark,
                                    display: 'inline-flex'
                                }}
                            >
                                <FaGraduationCap size={40} />
                            </Box>
                            <Typography variant="h4" fontWeight="bold">
                                {edu.university}
                            </Typography>
                            <Typography variant="h5" color="secondary">
                                {edu.degree}
                            </Typography>
                            <Typography variant="h6" color="text.secondary">
                                {edu.dateRange}
                            </Typography>

                            {edu.honors && (
                                <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center" sx={{ mt: 2 }}>
                                    {edu.honors.map((honor, i) => (
                                        <Typography key={i} variant="subtitle1" fontWeight="600" sx={{ color: theme.palette.text.primary }}>
                                            • {honor}
                                        </Typography>
                                    ))}
                                </Stack>
                            )}
                            {edu.activities && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {edu.activities.join(' • ')}
                                </Typography>
                            )}
                        </Stack>
                    </CardContent>
                </Card>
            ))}
        </SectionContainer>
    );
};

export default Education;

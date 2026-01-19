import { Typography, Card, CardContent, Grid, Stack, useTheme } from '@mui/material';
import { portfolioData } from '../data/portfolioData';
import SectionContainer from '../components/SectionContainer';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Events = () => {
    const theme = useTheme();

    return (
        <SectionContainer id="events" title="Events">
            <Grid container spacing={3} justifyContent="center">
                {portfolioData.events.map((event) => (
                    <Grid size={{ xs: 12, md: 4 }} key={event.id}>
                        <Card
                            sx={{
                                height: '100%',
                                borderTop: `4px solid ${theme.palette.secondary.main}`,
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    {event.name}
                                </Typography>
                                <Stack spacing={1} sx={{ mt: 2 }}>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <FaCalendarAlt size={16} color={theme.palette.text.secondary} />
                                        <Typography variant="body2" color="text.secondary">
                                            {event.date}
                                        </Typography>
                                    </Stack>
                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <FaMapMarkerAlt size={16} color={theme.palette.text.secondary} />
                                        <Typography variant="body2" color="text.secondary">
                                            {event.location}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </SectionContainer>
    );
};

export default Events;

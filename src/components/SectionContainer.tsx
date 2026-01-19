import { Box, Container, Typography, useTheme } from '@mui/material';
import React, { type ReactNode } from 'react';

interface SectionContainerProps {
    id: string;
    title?: string;
    children: ReactNode;
    alternate?: boolean; // For alternate background color
}

const SectionContainer: React.FC<SectionContainerProps> = ({ id, title, children, alternate = false }) => {
    const theme = useTheme();

    return (
        <Box
            component="section"
            id={id}
            sx={{
                py: { xs: 8, md: 12 },
                backgroundColor: alternate
                    ? theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.02)' : 'rgba(255, 255, 255, 0.02)'
                    : 'transparent',
                transition: 'background-color 0.3s',
            }}
        >
            <Container maxWidth="lg">
                {title && (
                    <Typography
                        variant="h2"
                        component="h2"
                        sx={{
                            textAlign: 'center',
                            mb: 8,
                            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            color: 'transparent',
                            fontWeight: 800,
                        }}
                    >
                        {title}
                    </Typography>
                )}
                {children}
            </Container>
        </Box>
    );
};

export default SectionContainer;

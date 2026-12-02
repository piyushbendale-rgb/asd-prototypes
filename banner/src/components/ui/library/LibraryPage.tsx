import React from 'react';
import theme from '@/components/theme';
import { ThemeProvider } from '@mui/material';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import GuestLayout from '@/components/layouts/GuestLayout';

type LibraryPageProps = {
    title: string,
    heading: string,
    subHeading?: string,
    children: React.ReactNode,
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ heading, subHeading, children }) => {
    return (
        <ThemeProvider theme={theme}>
            <GuestLayout>
                <Container maxWidth="lg">
                    <Typography variant="h3" component="h1" gutterBottom sx={{ mt: '24px' }}>
                        {heading}
                    </Typography>
                    {subHeading && (
                        <Typography variant="subtitle1" gutterBottom>
                            {subHeading}
                        </Typography>
                    )}

                    {children}
                </Container>
            </GuestLayout>
        </ThemeProvider>

    );
};

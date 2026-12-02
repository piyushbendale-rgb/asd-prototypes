import React from 'react';
import { Box, Grid } from '@mui/material';
import Typography from '@mui/material/Typography';

type LibraryPageSectionProps = {
    heading: string,
    subHeading?: string,
    children: React.ReactNode,
}

export const LibraryPageSection: React.FC<LibraryPageSectionProps> = ({ heading, subHeading, children }) => {
    return (
        <Grid container sx={{ mt: '50px' }}>
            <Grid item xs={12}>
                <Typography variant="h4" component="h2">
                    {heading}
                </Typography>
                {subHeading && (
                    <Typography variant="subtitle1" gutterBottom>
                        {subHeading}
                    </Typography>
                )}

                <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
                    {children}
                </Box>
            </Grid>
        </Grid>
    );
};

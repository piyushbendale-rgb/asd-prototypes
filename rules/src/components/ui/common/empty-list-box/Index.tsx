import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import { Container, Box } from '@/components/ui/common/empty-list-box/styles/Index.style';

const EmptyListBox: React.FC<
    {
        children: React.ReactNode
    }
> = (
    {
        children
    }
) => {
        return (
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}
                data-automationtestid='emptyListBox'
            >
                <Container>
                    <Box >{children}</Box>
                </Container>
            </Grid>
        );
    };

export default EmptyListBox;

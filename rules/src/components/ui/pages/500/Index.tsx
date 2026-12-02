import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Content } from '@/components/ui/pages/500/styles/Index.style';

//TODO: Translations will be supported later

const Custom500Page = () => {
    return (
        <Container>
            <Content>
                <Box>
                    <Typography>500</Typography>
                    <Typography>Something went wrong.</Typography>
                    <Typography>Something went wrong. Please try again later or contact customer support.</Typography>
                    <Button
                        href='/'
                        startIcon={<Icons.KeyboardBackspace />}
                    >
                        Go Back
                    </Button>
                </Box>
            </Content>
        </Container>
    );
};

export default Custom500Page;


import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Content } from '@/components/ui/pages/404/styles/Index.style';

//TODO: Translations will be supported later

const PageNotFound = () => {
    return (
        <Container>
            <Content>
                <Box>
                    <Typography>404</Typography>
                    <Typography>We can&apos;t find this page</Typography>
                    <Typography>The page you&apos;re looking for doesn&apos;t exist or has been removed</Typography>
                    <Button
                        href='/'
                        startIcon={<Icons.KeyboardBackspace />}
                    > Go Back
                    </Button>
                </Box>
            </Content>
        </Container>
    );
};

export default PageNotFound;

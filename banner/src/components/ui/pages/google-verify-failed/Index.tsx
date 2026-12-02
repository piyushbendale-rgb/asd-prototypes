import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Content } from '@/components/ui/pages/google-verify-failed/styles/Index.style';

const GoogleVerifyFailed = () => {
    const { translations } = useTranslation();
    return (
        <Container>
            <Content>
                <Box>
                    <Typography>{translations.googleVerifyFailed!.googleVerifyFailedMessage}</Typography>
                    <Button
                        href='/signin'
                        startIcon={<Icons.KeyboardBackspace />}
                    > {translations.googleVerifyFailed!.googleVerifyFailedButton}
                    </Button>
                </Box>
            </Content>
        </Container>
    );
};

export default GoogleVerifyFailed;

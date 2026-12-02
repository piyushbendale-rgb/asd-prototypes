import React from 'react';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import { refreshSessionAction } from '@/store/auth/action';
import Box from '@/components/ui/common/elements/layout/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Container, Content, LeftContent } from '@/components/ui/pages/asklo/styles/AskloMarketingPage.styles';

const AskloMarketingPage = () => {
    const appDispatch = useAppDispatch();
    const { siteId } = useSelectedWebsite();
    const { translations } = useTranslation();
    const { isSessionRefreshLoading } = useAppSelector((state: RootState) => state.authState);

    const handleClick = async () => {
        await appDispatch(refreshSessionAction());
        window.open(
            `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/external/${siteId}/asklo`,
            '_blank',
            'noopener,noreferrer'
        );
    };

    return (
        <Container>
            <Box>
                <Typography>{translations.asklo!.featurePageHeaderTitle}</Typography>
                <Icons.AskloLogo />
            </Box>
            <Content>
                <LeftContent>
                    <Box>
                        <Typography>{translations.asklo!.featurePageTitle}</Typography>
                        <Typography>{translations.asklo!.featurePageSubTitle}</Typography>
                        <Button
                            variant='contained'
                            onClick={handleClick}
                            data-automationtestid='disable-button'
                            disabled={isSessionRefreshLoading ?? false}
                            endIcon={isSessionRefreshLoading
                                ? <CircularProgress size={18} sx={{ color: theme.palette.black.light2 }} />
                                : <Icons.OpenInNewOutlined />}
                        >
                            {translations.asklo!.featurePageAskloButtonText}
                        </Button>
                    </Box>
                </LeftContent>
            </Content>
        </Container>
    );
};

export default AskloMarketingPage;

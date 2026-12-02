import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import LoginImage from '@/assets/images/login-image.png';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, TopNav, Content, Footer } from '@/components/ui/pages/forgot-password/styles/MarketingPage.style';

const MarketingPage: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return <Container>
        <TopNav>
            <Link
                target='_blank'
                showUnderline={true}
                href={translations.forgotPassword!.contactUsRedirectLink}
            >
                {translations.forgotPassword!.marketingScreenContactUsLink}
            </Link>
            <Link
                target='_blank'
                showUnderline={true}
                href={translations.forgotPassword!.marketingScreenHelpLinkText}
            >
                {translations.forgotPassword!.marketingScreenHelpLink}
            </Link>
        </TopNav>
        <Content>
            <Box>
                <Typography>{translations.forgotPassword!.marketingScreenTitleText}</Typography>
                <Typography>{translations.forgotPassword!.marketingScreenSubTitleText}</Typography>
                <Image src={LoginImage} alt='Marketing Image' />
            </Box>
        </Content>
        <Footer>
            {translations.forgotPassword!.marketingScreenCopyWriteText.replace('__YEAR__', new Date().getFullYear().toString())}
        </Footer>
    </Container>;
};

export default MarketingPage;

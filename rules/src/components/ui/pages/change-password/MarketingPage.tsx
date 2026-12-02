import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import LoginImage from '@/assets/images/login-image.png';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, TopNav, Content, Footer } from '@/components/ui/pages/change-password/styles/MarketingPage.style';

const MarketingPage: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return <Container>
        <TopNav>
            <Link
                target='_blank'
                showUnderline={true}
                href={translations.changePassword!.contactUsRedirectLink}
            >
                {translations.changePassword!.marketingScreenContactUsLink}
            </Link>
            <Link
                target='_blank'
                showUnderline={true}
                href={translations.changePassword!.marketingScreenHelpLinkText}
            >
                {translations.changePassword!.marketingScreenHelpLink}
            </Link>
        </TopNav>
        <Content>
            <Box>
                <Typography>{translations.changePassword!.marketingScreenTitleText}</Typography>
                <Typography>{translations.changePassword!.marketingScreenSubTitleText}</Typography>
                <Image src={LoginImage} alt='Marketing Image' />
            </Box>
        </Content>
        <Footer>
            {translations.changePassword!.marketingScreenCopyWriteText.replace('__YEAR__', new Date().getFullYear().toString())}
        </Footer>
    </Container>;
};

export default MarketingPage;

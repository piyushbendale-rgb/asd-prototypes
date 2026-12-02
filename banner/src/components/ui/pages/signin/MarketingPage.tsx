import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import LoginImage from '@/assets/images/login-image.png';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, TopNav, Content, Footer } from '@/components/ui/pages/signin/styles/MarketingPage.style';

const MarketingPage: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return <Container>
        <TopNav>
            {/* TODO: To Check with Viktor and Parth where these links would redirect to */}
            <Link
                target='_blank'
                showUnderline={true}
                href= {translations.signIn!.contactUsRedirectLink}
            >
                {translations.signIn!.marketingScreenContactUsLink}
            </Link>
            <Link
                target='_blank'
                showUnderline={true}
                href={translations.signIn!.marketingScreenHelpLinkText}
            >
                {translations.signIn!.marketingScreenHelpLink}
            </Link>
        </TopNav>
        <Content>
            <Box>
                <Typography>{translations.signIn!.marketingScreenTitleText}</Typography>
                <Typography>{translations.signIn!.marketingScreenSubTitleText}</Typography>
                <Image src={LoginImage} alt='Marketing Image' />
            </Box>
        </Content>
        <Footer>
            {translations.signIn!.marketingScreenCopyWriteText.replace('__YEAR__', new Date().getFullYear().toString())}
        </Footer>
    </Container>;
};

export default MarketingPage;

import React from 'react';
import Image from 'next/image';
import Icons from '@/components/ui/common/elements/Icons';
import MfaForm from '@/components/ui/pages/signin/MfaForm';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useTranslation, useAppSelector } from '@/store';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, TopNav, FormContainer, Footer, Logo, MailIDBlock } from '@/components/ui/pages/signin/styles/MfaPageContent.style';

const VerifyMfaPage: React.FC = () => {
    const { translations } = useTranslation();
    const { authMFADetails } = useAppSelector((state: RootState) => state.authState);

    return (
        <Container>
            <TopNav>
                <Logo>
                    <Image src={AthosLogo} alt='Athos Logo' />
                </Logo>
            </TopNav>
            <FormContainer>
                <Box>
                    <Icons.LockPersonOutlined />
                    <Typography>
                        {translations.signIn!.mfaVerifyTitle}
                    </Typography>
                    <MailIDBlock>
                        <Typography>
                            {translations.signIn!.mfaVerifyTitleCodeText}
                        </Typography>
                        <Typography>
                            {authMFADetails?.email}
                        </Typography>
                    </MailIDBlock>
                    <MfaForm />
                </Box>
            </FormContainer>
            <Footer>
                {translations.signIn!.marketingScreenCopyWriteText.replace('__YEAR__', new Date().getFullYear().toString())}
            </Footer>
        </Container>
    );
};

export default VerifyMfaPage;

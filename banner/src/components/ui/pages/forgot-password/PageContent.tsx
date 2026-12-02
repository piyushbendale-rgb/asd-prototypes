import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import ForgotPasswordForm from '@/components/ui/pages/forgot-password/ForgotPasswordForm';
import { Container, Content, Title, Logo, SubTitle } from '@/components/ui/pages/forgot-password/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Content>
                <Logo><Image src={AthosLogo} alt='Athos Logo' /></Logo>
                <Title>{translations.forgotPassword!.forgotPasswordSectionTitle}</Title>
                <SubTitle>{translations.forgotPassword!.forgotPasswordSectionSubTitle}</SubTitle>
                <ForgotPasswordForm />
            </Content>
        </Container>
    );
};

export default PageContent;

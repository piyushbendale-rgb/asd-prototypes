import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import SignupConfirmForm from '@/components/ui/pages/signup-confirm/SignupConfirmForm';
import { Container, Content, Title, Logo, SubTitle } from '@/components/ui/pages/signup-confirm/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Content>
                <Logo><Image src={AthosLogo} alt='Athos Logo' /></Logo>
                <Title>{translations.signupConfirm!.signupConfirmSectionTitle}</Title>
                <SubTitle>{translations.signupConfirm!.signupConfirmSectionSubTitle}</SubTitle>
                <SignupConfirmForm />
            </Content>
        </Container>
    );
};

export default PageContent;

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import ChangePasswordForm from '@/components/ui/pages/change-password/ChangePasswordForm';
import { Container, Content, Title, Logo, SubTitle } from '@/components/ui/pages/change-password/styles/PageContent.style';

const PageContent = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Content>
                <Logo><Image src={AthosLogo} alt='Athos Logo' /></Logo>
                <Title>{translations.changePassword!.changePasswordSectionTitle}</Title>
                <SubTitle>{translations.changePassword!.changePasswordSectionSubTitle}</SubTitle>
                <ChangePasswordForm />
            </Content>
        </Container>
    );
};

export default PageContent;

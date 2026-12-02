import React from 'react';
import PageContent from '@/components/ui/pages/signup-confirm/PageContent';
import MarketingPage from '@/components/ui/pages/signup-confirm/MarketingPage';
import { Container } from '@/components/ui/pages/signup-confirm/styles/Index.style';

const SignupConfirm = () => {
    return (
        <Container>
            <PageContent />
            <MarketingPage />
        </Container>
    );
};

export default SignupConfirm;

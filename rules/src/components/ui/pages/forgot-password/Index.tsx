import React from 'react';
import PageContent from '@/components/ui/pages/forgot-password/PageContent';
import MarketingPage from '@/components/ui/pages/forgot-password/MarketingPage';
import { Container } from '@/components/ui/pages/forgot-password/styles/Index.style';

const ForgotPassword = () => {
    return (
        <Container>
            <PageContent />
            <MarketingPage />
        </Container>
    );
};

export default ForgotPassword;

import React from 'react';
import PageContent from '@/components/ui/pages/change-password/PageContent';
import MarketingPage from '@/components/ui/pages/change-password/MarketingPage';
import { Container } from '@/components/ui/pages/change-password/styles/Index.style';

const ChangePassword = () => {
    return (
        <Container>
            <PageContent />
            <MarketingPage />
        </Container>
    );
};

export default ChangePassword;

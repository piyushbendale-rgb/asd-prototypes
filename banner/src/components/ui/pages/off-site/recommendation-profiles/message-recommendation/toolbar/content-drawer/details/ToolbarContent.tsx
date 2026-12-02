import React from 'react';
import { DetailProfileName } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/details/DetailProfileName';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/details/styles/ToolbarContent.style';
import DetailProductCardSettings from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/details/DetailProductCardSettings';

const ToolbarContent: React.FC = () => {
    return (
        <Container>
            <DetailProfileName />
            <DetailProductCardSettings />
        </Container>
    );
};

export default ToolbarContent;

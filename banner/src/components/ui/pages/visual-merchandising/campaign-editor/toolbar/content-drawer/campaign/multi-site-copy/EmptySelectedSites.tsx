import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { Container, IconWrapper, Message } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/EmptySelectedSites.style';

const EmptySelectedSites: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <IconWrapper>
                <Icons.BrowserIcon />
            </IconWrapper>
            <Message>
                {translations.campaignEditor!.copyCampaignEmptySelectedSitesMessage}
            </Message>
        </Container>
    );
};

export default EmptySelectedSites;

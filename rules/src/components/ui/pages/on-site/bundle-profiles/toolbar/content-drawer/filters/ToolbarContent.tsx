import React from 'react';
import { useTranslation } from '@/store';
import InfoBanner from '@/components/ui/common/max-limit-banner/Index';
import FilterList from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/filters/FilterList';
import { Container } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/filters/styles/ToolbarContent.style';

const ToolbarContent: React.FC = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <InfoBanner
                message={translations.bundleProfiles!.formFiltersTabInfoAlert}
                sx={{ fontSize: '12px', marginBlock: '16px', textWrap: 'auto' }}
            />
            <FilterList />
        </Container>
    );
};

export default ToolbarContent;

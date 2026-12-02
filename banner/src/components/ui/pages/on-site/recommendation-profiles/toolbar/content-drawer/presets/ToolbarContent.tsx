import React from 'react';
import { RootState, useAppSelector } from '@/store';
import PresetsLimit from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsLimit';
import PresetsDedupe from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsDedupe';
import PresetsBrands from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsBrands';
import PresetsSearchTerm from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsSearchTerm';
import PresetsCategories from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsCategories';
import PresetsBlockedItems from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/PresetsBlockedItems';
import { Container } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/styles/ToolbarContent.style';

const ToolbarContent: React.FC = () => {
    const { allowedFeatures } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);
    return (
        <Container>
            {allowedFeatures['presets-dedupe'] && <PresetsDedupe />}
            {allowedFeatures['presets-limit'] && <PresetsLimit />}
            {allowedFeatures['presets-search-term'] && <PresetsSearchTerm />}
            {allowedFeatures['presets-categories'] && <PresetsCategories />}
            {allowedFeatures['presets-brands'] && <PresetsBrands />}
            {allowedFeatures['presets-blocked-items'] && <PresetsBlockedItems />}
        </Container>
    );
};

export default ToolbarContent;

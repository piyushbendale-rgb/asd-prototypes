import React from 'react';
import { RootState, useAppSelector } from '@/store';
import PresetsBrands from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/PresetsBrands';
import PresetsSearchTerm from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/PresetsSearchTerm';
import PresetsCategories from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/PresetsCategories';
import PresetsBlockedItems from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/PresetsBlockedItems';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/styles/ToolbarContent.style';

const ToolbarContent: React.FC = () => {
    const { allowedFeatures } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
    return (
        <Container>
            {allowedFeatures['presets-search-term'] && <PresetsSearchTerm />}
            {allowedFeatures['presets-categories'] && <PresetsCategories />}
            {allowedFeatures['presets-brands'] && <PresetsBrands />}
            {allowedFeatures['presets-blocked-items'] && <PresetsBlockedItems />}
        </Container>
    );
};

export default ToolbarContent;

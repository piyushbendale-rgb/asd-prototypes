import React from 'react';
import { useAppSelector, useTranslation, RootState } from '@/store';
import { Title, SubTitle } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/styles/ContentDrawerHeader.style';

const ContentDrawerHeader = () => {
    const { translations } = useTranslation();
    const { activeSection } = useAppSelector((state: RootState) => state.campaignEditorState);

    return (
        <>
            <Title>{translations.campaignEditor![`contentDrawerHeaderName-${activeSection}`]}</Title>
            {
                activeSection
                && !['pins', 'products', 'context', 'campaign'].includes(activeSection)
                && (
                    <SubTitle>
                        {translations.campaignEditor![`contentDrawerHeaderDescription-${activeSection}`]}
                    </SubTitle>
                )
            }
        </>
    );
};

export default ContentDrawerHeader;

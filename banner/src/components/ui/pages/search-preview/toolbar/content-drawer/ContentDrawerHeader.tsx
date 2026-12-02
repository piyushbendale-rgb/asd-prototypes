import React from 'react';
import { useAppSelector, useTranslation, RootState } from '@/store';
import { Title, SubTitle } from '@/components/ui/pages/search-preview/toolbar/content-drawer/styles/ContentDrawerHeader.style';

//TODO: to move to the common component, later think about this file
const ContentDrawerHeader = () => {

    const { translations } = useTranslation();
    const { activeSection } = useAppSelector((state: RootState) => state.searchPreviewState);

    return (
        <>
            <Title>
                {translations.searchPreview![`contentDrawerHeaderName-${activeSection}`]}
            </Title>
            <SubTitle>
                {translations.searchPreview![`contentDrawerHeaderDescription-${activeSection}`]}
            </SubTitle>
        </>
    );
};

export default ContentDrawerHeader;

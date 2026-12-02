import React from 'react';
import { useFormikContext } from 'formik';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, useTranslation, RootState } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { Title, SubTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/styles/ContentDrawerHeader.style';

const LINK_MAP: Record<string, { href: string }> = {
    filters: {
        href: '/data-configurations/field-settings'
    },
};

const ContentDrawerHeader = () => {
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const { activeSection } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
    const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

    const renderDescription = () => {
        const description = translations.marketingAutomation?.[`contentDrawerHeaderDescription-${activeSection}`];
        const link = LINK_MAP[activeSection ?? ''];

        if (!link || !description?.includes('__link__')) {
            return description;
        }

        return (
            <ReplaceStringKeyword inputText={description} searchText="__link__">
                <Box sx={{ display: 'inline-block' }}>
                    {activeSection === 'filters' && values.recType === recTypes.CUSTOM ? (
                        translations.marketingAutomation?.[`contentDrawerHeaderDescriptionLabel-${activeSection}`]
                    ) : (
                        <Link
                            href={link.href}
                            target="_blank"
                            showUnderline
                            label={translations.marketingAutomation?.[`contentDrawerHeaderDescriptionLabel-${activeSection}`]}
                        />
                    )}
                </Box>
            </ReplaceStringKeyword>
        );
    };

    return (
        <>
            <Title>{translations.marketingAutomation![`contentDrawerHeaderName-${activeSection}`]}</Title>
            {activeSection && <SubTitle>{renderDescription()}</SubTitle>}
        </>
    );
};

export default ContentDrawerHeader;

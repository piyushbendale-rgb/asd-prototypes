import React from 'react';
import { capitalizeString } from '@/utils/string';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { openDiscardDialogWhenClickedOnNameAction } from '@/store/email-recommendation-profiles/action';
import { ProfileHeader, PlacementAndType } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/PageTitleHeader.style';

const PageTitleHeader: React.FC = () => {
    const { currentRecommendation, profileEditorFormState } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.emailRecommendationEditorState);
    const { translations } = useTranslation();
    const dispatch = useAppDispatch();

    return (
        <ProfileHeader>
            <PlacementAndType
                disabled={!!currentRecommendation}
                onClick={() => {
                    if (profileEditorFormState.mode === 'create') {
                        dispatch(openDiscardDialogWhenClickedOnNameAction());
                    }
                }}
            >
                {
                    [
                        editorHeaderValues?.emailServiceProvider && capitalizeString(editorHeaderValues.emailServiceProvider),
                        editorHeaderValues?.campaignType && translations.marketingAutomation![`campaignType-${editorHeaderValues.campaignType}`],
                        editorHeaderValues?.recType && translations.marketingAutomation![`recTypes-${editorHeaderValues.recType}`],
                        editorHeaderValues?.trendingType && translations.marketingAutomation![`trendingType-${editorHeaderValues.trendingType}`],
                    ]
                        .filter(Boolean)
                        .join(', ')
                }
            </PlacementAndType>
        </ProfileHeader>
    );
};

export default PageTitleHeader;

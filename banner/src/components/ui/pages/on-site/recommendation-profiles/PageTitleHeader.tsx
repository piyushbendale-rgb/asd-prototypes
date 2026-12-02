import React from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { openDiscardDialogWhenClickedOnNameAction } from '@/store/site-recommendation-profiles/action';
import { ProfileHeader, PlacementAndType } from '@/components/ui/pages/on-site/recommendation-profiles/styles/PageTitleHeader.style';

const PageTitleHeader: React.FC = () => {
    const { translations } = useTranslation();
    const dispatch = useAppDispatch();
    const { currentRecommendation, profileEditorFormState } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.siteRecommendationEditorState);

    const handleClick = () => {
        if (profileEditorFormState.mode !== 'edit') {
            dispatch(openDiscardDialogWhenClickedOnNameAction());
        }
    };

    return (
        <ProfileHeader>
            <PlacementAndType
                disabled={!!currentRecommendation}
                onClick={handleClick}
            >
                {
                    [
                        editorHeaderValues?.placement && translations.recommendationProfiles![`placementOptions-${editorHeaderValues.placement}`],
                        editorHeaderValues?.recType && translations.recommendationProfiles![`recTypes-${editorHeaderValues.recType}`],
                        editorHeaderValues?.trendingType && translations.recommendationProfiles![`trendingType-${editorHeaderValues.trendingType}`],
                        editorHeaderValues?.customType && translations.recommendationProfiles![`customType-${editorHeaderValues.customType}`],
                    ]
                        .filter(Boolean)
                        .join(', ')
                }
            </PlacementAndType>
        </ProfileHeader>
    );
};

export default PageTitleHeader;
